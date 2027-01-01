// What Nora says, shot by shot, and how it is asked for. The captions are never changed: only what is sent to the voice.
export const NORA = { id: 'GrGZY9w6IXhm3DAtiPXT', name: 'Jennica (ElevenLabs voice library)' }; export const VOICES = { tech1: 'nZzQDMogjqjlMOFgWkpb' }; // the technician: Lucas S
/** Written one way, read another. */
export const SAID = [['NVL72', 'N V L seventy-two'], ['UPS units', 'U P S units'], ['Hall A,', 'Hall “A”,'], ['GPT-6.3', 'G P T six point three'], ['H100s', 'H one hundreds']];
/** How a shot begins, where it should not be plain: kept few, or it sounds acted. */
export const HOW = { 'arrive/air': 'warmly', 'arrive/hello': 'warmly', 'build/start': 'warmly', 'backup/ask': 'playfully', 'backup/hall': 'quietly', 'secure/list': 'amused', 'hall/in': 'warmly', 'chip/chip': 'quietly', 'genome/desk': 'warmly', 'genome/check': 'curious', 'money/pay': 'thoughtfully', 'close/ask': 'thoughtfully', 'close/end': 'warmly', 'talk/link': 'friendly' };
const { chapters } = await import('../../site/js/story/index.js'); const { lineOf, parts } = await import('../../site/js/lines.js'), { TALKS } = await import('../../site/js/chat.js');
export const SHOTS = chapters.flatMap(c => c.shots.filter(s => s.say).map(s => ({ id: c.id + '/' + s.id, c: c.id, s: s.id, text: lineOf(s).join(' '), parts: parts(s) })));
for (const [k, t] of Object.entries(TALKS)) SHOTS.push({ id: 'talk/' + k, c: 'talk', s: k, who: t.who, text: lineOf(t).join(' '), parts: parts(t) }); // people you can talk to while walking about
export const spoken = (q) => (HOW[q.id] ? `[${HOW[q.id]}] ` : '') + SAID.reduce((t, [a, b]) => t.replaceAll(a, b), q.text);
/** Requests: whole runs of shots from one chapter, as many as fit, so that the voice stays the same across them. */
export const TAKES = (() => { const T = []; for (const q of SHOTS) { const n = spoken(q).length, t = T.at(-1); if (t && t.c === q.c && t.n + n <= 1900) { t.q.push(q); t.n += n; } else T.push({ c: q.c, q: [q], n }); } const k = {}; for (const t of T) t.id = `${t.c}-${k[t.c] = (k[t.c] ?? 0) + 1}`; return T; })();
