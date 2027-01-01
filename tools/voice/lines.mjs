// What Nora says, shot by shot, and how it is asked for. The captions are never changed: only what is sent to the voice.
export const NORA = { id: 'GrGZY9w6IXhm3DAtiPXT', name: 'Jennica (ElevenLabs voice library)' };
/** Written one way, read another. */
export const SAID = [['NVL72', 'N V L seventy-two'], ['UPS units', 'U P S units'], ['Hall A,', 'Hall “A”,'], ['GPT-6.3', 'G P T six point three']];
/** How a shot begins, where it should not be plain: kept few, or it sounds acted. */
export const HOW = { 'arrive/air': 'warmly', 'arrive/hello': 'warmly', 'build/start': 'warmly', 'backup/ask': 'playfully', 'backup/hall': 'quietly', 'secure/list': 'amused', 'hall/in': 'warmly', 'chip/chip': 'quietly', 'dogs/desk': 'warmly', 'dogs/bug': 'curious', 'dogs/fix': 'amused', 'dogs/done': 'delighted', 'close/ask': 'thoughtfully', 'close/end': 'warmly' };
const { chapters } = await import('../../site/js/story/index.js'); const { lineOf, parts } = await import('../../site/js/lines.js');
export const SHOTS = chapters.flatMap(c => c.shots.filter(s => s.say).map(s => ({ id: c.id + '/' + s.id, c: c.id, s: s.id, text: lineOf(s).join(' '), parts: parts(s) })));
export const spoken = (q) => (HOW[q.id] ? `[${HOW[q.id]}] ` : '') + SAID.reduce((t, [a, b]) => t.replaceAll(a, b), q.text);
/** Requests: whole runs of shots from one chapter, as many as fit, so that the voice stays the same across them. */
export const TAKES = (() => { const T = []; for (const q of SHOTS) { const n = spoken(q).length, t = T.at(-1); if (t && t.c === q.c && t.n + n <= 1900) { t.q.push(q); t.n += n; } else T.push({ c: q.c, q: [q], n }); } const k = {}; for (const t of T) t.id = `${t.c}-${k[t.c] = (k[t.c] ?? 0) + 1}`; return T; })();
