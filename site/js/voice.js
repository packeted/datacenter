// The guide's recorded voice. One file for each shot, and a track of mouth shapes beside it.
const base = new URL('../voice/', import.meta.url).href;
export class Voice {
  constructor(len) { this.len = len; this.a = new Audio(); this.a.preload = 'auto'; this.a.crossOrigin = 'anonymous'; this.on = true; this.got = new Map(); }
  /** Browsers only let sound start from a click: called from the first one. */
  wake() { if (this.woken) return; this.woken = true; const b = new Uint8Array(44 + 800).fill(128), d = new DataView(b.buffer), w = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0)); w(0, 'RIFF'); d.setUint32(4, 836, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, 800, true); this.a.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); this.a.play().catch(() => { }); }
  say(id, s, guide, where) { const v = this.len[id]; this.stop(); if (!v) return; this.id = id; this.live = true; this.held = 0; this.a.src = this.got.get(id) ?? `${base}${id}.m4a`; this.a.currentTime = 0; this.a.muted = !this.on; this.a.play().catch(() => { }); this.guide = guide; if (guide && where) this.mouths(id).then(m => { if (m && this.guide === guide && this.id === id) guide.speak(m, this.a); }); }
  /** Fetch a line before it is wanted, so that it starts at once. The last few are kept. */
  async ready(id) { if (!this.len[id] || this.got.has(id)) return; this.got.set(id, undefined); try { const r = await fetch(`${base}${id}.m4a`); if (!r.ok) throw 0; this.got.set(id, URL.createObjectURL(await r.blob())); } catch { this.got.delete(id); } while (this.got.size > 5) { const [k, u] = this.got.entries().next().value; if (k === this.id) break; this.got.delete(k); if (u) URL.revokeObjectURL(u); } }
  /** Mouth shapes are kept in one file for each chapter, fetched when the chapter begins. */
  async mouths(id) { const [c, s] = id.split('/'); return (await ((this.m ??= {})[c] ??= fetch(`${base}${c}.json`).then(r => r.ok ? r.json() : {}).catch(() => ({}))))[s]; }
  stop() { this.live = false; this.a.pause(); this.guide?.hush?.(); this.guide = null; }
  pause(p) { if (p) this.a.pause(); else if (this.live && !this.a.ended) this.a.play().catch(() => { }); }
  /** Seconds into the line being spoken, or null when there is none to follow. A line that will not start is given up after six seconds. */
  time(id, dt) { const a = this.a; if (!this.live || this.id !== id || a.ended) return null; if (!a.currentTime || a.readyState < 3) { this.held += dt; if (this.held > 6) { this.live = false; return null; } } else this.held = 0; return a.currentTime; }
  mute(m) { this.on = !m; this.a.muted = m; }
}
