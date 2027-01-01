// The guide's recorded voice. One file for each shot, and a track of mouth shapes beside it. Two players take turns, so that the next line is loaded and waiting while this one is spoken.
const base = new URL('../voice/', import.meta.url).href;
export class Voice {
  constructor(len) { this.len = len; this.two = [new Audio(), new Audio()]; for (const a of this.two) { a.preload = 'auto'; a.crossOrigin = 'anonymous'; } this.a = this.two[0]; this.on = true; this.got = new Map(); this.cued = null; this.lag = .03; }
  /** Browsers only let sound start from a click: called from the first one. */
  wake() { if (this.woken) return; this.woken = true; const b = new Uint8Array(44 + 800).fill(128), d = new DataView(b.buffer), w = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0)); w(0, 'RIFF'); d.setUint32(4, 836, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, 800, true); for (const a of this.two) { a.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); a.play().catch(() => { }); } }
  say(id, s, guide, where) {
    const v = this.len[id]; this.stop(); if (!v) return; this.id = id; this.live = true; this.held = 0; this.wait = true; this.paused = false; this.guide = guide; if (!this.got.get(id)?.u) this.got.delete(id);
    this.ready(id).then(u => { if (this.id !== id || !this.live || !this.wait) return; if (!u) { this.live = this.wait = false; return; } this.wait = false; this.held = 0; const a = this.a = this.two.find(q => q.line === u) ?? this.a; if (a.line !== u) { a.src = u; a.line = u; } a.currentTime = 0; a.muted = !this.on; if (!this.paused) a.play().catch((e) => { const o = this.two.find(q => q !== a); if (e.name !== 'NotAllowedError' || this.one || this.a !== a || this.id !== id) return; this.one = o; this.a = o; o.src = u; o.line = u; o.muted = !this.on; o.play().catch(() => { }); }); this.prime(this.after); }); // a phone that won't let the second player speak gets everything from the first
    if (guide && where) this.mouths(id).then(m => { if (m && this.guide === guide && this.id === id) guide.speak(m, () => this.wait ? 0 : this.a.currentTime); });
  }
  /** Start the next line by itself, before the picture has turned to it: a scene that takes a moment to appear then can't hold the voice up. take() makes it the line being spoken. */
  cue(id) { const u = this.got.get(id)?.u, a = this.one ?? this.two.find(q => q !== this.a); if (!u || this.cued || this.paused || (!this.one && (a.line !== u || a.readyState < 3))) return false; if (a.line !== u) { a.src = u; a.line = u; } else if (a.currentTime) a.currentTime = 0; a.muted = !this.on; const c = this.cued = { id, a, t0: performance.now() }; a.play().then(() => c.on = true, () => { if (this.cued === c) this.cued = null; }); return true; }
  take(id, guide, where) { const c = this.cued; if (c?.id !== id) return false; this.cued = null; this.a = c.a; this.id = id; this.live = true; this.wait = false; this.held = 0; this.t0 = c.t0; this.guide = guide; if (guide && where) this.mouths(id).then(m => { if (m && this.guide === guide && this.id === id) guide.speak(m, () => this.a.currentTime); }); return true; }
  /** Put the next line into the player that is resting. */
  prime(id) { if (!id || this.one) return; const now = this.id; this.ready(id).then(u => { if (!u || this.id !== now) return; const b = this.two.find(q => q !== this.a); if (b.line !== u) { b.src = u; b.line = u; b.load(); } }); }
  /** Fetch a line before it is wanted, so that it starts at once. Always whole: iPhones won't play from a host that doesn't send files in parts. The last few are kept. */
  ready(id) {
    if (!this.len[id]) return Promise.resolve(null); let q = this.got.get(id); if (q) return q.p; q = { u: null }; this.got.set(id, q);
    q.p = (async () => { for (let k = 0; k < 3; k++) try { const r = await fetch(`${base}${id}.m4a`); if (!r.ok) throw 0; return q.u = URL.createObjectURL(await r.blob()); } catch { await new Promise(r => setTimeout(r, 400)); } if (this.got.get(id) === q) this.got.delete(id); return null; })();
    for (const [k, o] of this.got) { if (this.got.size <= 5) break; if (k === this.id || k === id) continue; this.got.delete(k); o.p.then(u => u && URL.revokeObjectURL(u)); } return q.p;
  }
  /** Mouth shapes are kept in one file for each chapter, fetched when the chapter begins. */
  async mouths(id) { const [c, s] = id.split('/'); return (await ((this.m ??= {})[c] ??= fetch(`${base}${c}.json`).then(r => r.ok ? r.json() : {}).catch(() => ({}))))[s]; }
  /** keep: leave the line that has been cued alone. */
  stop(keep) { this.live = this.wait = false; if (this.cued && !keep) { this.cued.a.pause(); this.cued = null; } if (this.cued?.a !== this.a) this.a.pause(); this.guide?.hush?.(); this.guide = null; }
  pause(p) { this.paused = p; if (this.cued) p ? this.cued.a.pause() : this.cued.a.play().catch(() => { }); if (p) this.a.pause(); else if (this.cued?.a === this.a) return; else if (this.live && !this.wait && !this.a.ended) this.a.play().catch(() => { }); }
  /** Seconds into the line being spoken, or null when there is none to follow. The tour waits up to fifteen seconds for a line on a slow connection; one that has come but will not start is given up after six. */
  time(id, dt) { const a = this.a; if (!this.live || this.id !== id || this.cued?.a === a) return null; if (this.t0 && a.currentTime > .05) { const l = (performance.now() - this.t0) / 1000 - a.currentTime; if (l < .4) this.lag += (Math.max(0, l) - this.lag) * .4; this.t0 = 0; /* how long this player takes to make a sound, allowed for next time */ } if (this.wait) { this.held += dt; if (this.held > 15) { this.live = this.wait = false; return null; } return 0; } if (a.ended) return null; if (!a.currentTime || a.readyState < 3) { this.held += dt; if (this.held > 6) { this.live = false; return null; } } else this.held = 0; return a.currentTime; }
  mute(m) { this.on = !m; for (const a of this.two) a.muted = m; }
}
