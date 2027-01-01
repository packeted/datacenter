// Drive the page in headless Chrome and take pictures.
//   node shot.mjs <profileDir> <url> <outDir> <script.json|-> [w] [h]
// script: [{ "eval": "js", "wait": ms, "shot": "name" }, ...]; the page sets window.__ready when loaded.
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [,, prof, url, outDir, scriptArg, W='1600', H='900'] = process.argv;
const steps = JSON.parse(scriptArg === '-' ? fs.readFileSync(0, 'utf8') : fs.readFileSync(scriptArg, 'utf8'));
// Many hands share this machine: no more than four browsers at once, the rest wait their turn. A slot left by a program that has gone is taken over.
const SLOTS = new URL('../shots/.slots/', import.meta.url).pathname, HOLD = +(process.env.BROWSERS || 4); fs.mkdirSync(SLOTS, { recursive: true }); let slot = null; const alive = (p) => { try { process.kill(p, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
for (const t0 = Date.now(); slot == null && Date.now() - t0 < 150000;) { for (let i = 0; i < HOLD && slot == null; i++) { const f = SLOTS + i; try { fs.writeFileSync(f, String(process.pid), { flag: 'wx' }); slot = f; } catch { try { const p = +fs.readFileSync(f, 'utf8'); if (p && !alive(p)) fs.unlinkSync(f); } catch { } } } if (slot == null) await new Promise(r => setTimeout(r, 250 + Math.random() * 300)); }
process.on('exit', () => { try { if (slot && +fs.readFileSync(slot, 'utf8') === process.pid) fs.unlinkSync(slot); } catch { } });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--autoplay-policy=no-user-gesture-required', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--no-first-run', '--mute-audio', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${W},${H}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
for (const q of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(q, () => { chrome.kill(); process.exit(1); }); // never leave a browser behind
const ws = await new Promise((ok, no) => { let b = ''; chrome.stderr.on('data', d => { b += d; const m = b.match(/DevTools listening on (ws:\S+)/); if (m) ok(m[1]); }); setTimeout(() => no(new Error('chrome did not start: ' + b)), 45000); });
const port = new URL(ws).port; const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const sock = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => sock.onopen = r); let id = 0; const pend = new Map(); const logs = [];
sock.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { pend.get(d.id)?.(d); pend.delete(d.id); return; }
  if (d.method === 'Runtime.consoleAPICalled') logs.push(d.params.type + ': ' + d.params.args.map(a => a.value ?? a.description ?? '').join(' '));
  if (d.method === 'Runtime.exceptionThrown') logs.push('EXCEPTION: ' + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text));
  if (d.method === 'Log.entryAdded') logs.push(d.params.entry.level + ': ' + d.params.entry.text + ' ' + (d.params.entry.url || '')); };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) logs.push('EVAL: ' + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text)); return r.result?.result?.value; };
const sleep = ms => new Promise(r => setTimeout(r, ms)); const flush = () => { const seen = {}; for (const l of logs.splice(0)) { const k = l.slice(0, 1600); seen[k] = (seen[k] || 0) + 1; } for (const k in seen) console.log((seen[k] > 1 ? `(${seen[k]}x) ` : '') + k); };
try {
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable'); await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +(process.env.DPR || (process.env.PHONE ? 2 : 1)), mobile: !!process.env.PHONE }); if (process.env.PHONE) { await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }); await send('Emulation.setEmitTouchEventsForMouse', { enabled: true, configuration: 'mobile' }); }
  if (process.env.SLOW) await send('Emulation.setCPUThrottlingRate', { rate: +process.env.SLOW }); // a slower processor, as in a phone
  const t0 = Date.now(); await send('Page.navigate', { url }); let ready = false;
  for (let i = 0; i < 250 && !ready; i++) { await sleep(100); ready = await ev('!!window.__ready'); if (logs.some(l => /^EXCEPTION|^error: \w*Error/.test(l)) && i > 15) break; }
  console.log(ready ? `ready in ${((Date.now() - t0) / 1000).toFixed(1)}s` : 'NOT READY'); flush();
  fs.mkdirSync(outDir, { recursive: true });
  for (const s of steps) { if (s.eval) { const v = await ev(s.eval); if (v !== undefined && v !== null) console.log('=', typeof v === 'object' ? JSON.stringify(v) : v); } if (s.wait) await sleep(s.wait);
    if (s.shot) { const r = await send('Page.captureScreenshot', { format: 'png' }); const f = `${outDir}/${s.shot}.png`; fs.writeFileSync(f, Buffer.from(r.result.data, 'base64')); execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '88', f, '--out', f.replace('.png', '.jpg')], { stdio: 'ignore' }); fs.unlinkSync(f); console.log('shot', f.replace('.png', '.jpg')); } flush(); }
} finally { chrome.kill(); }
process.exit(0);
