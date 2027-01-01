// The guide's recorded voice. One file for each shot, and a track of mouth shapes beside it.
const base = new URL('../voice/', import.meta.url).href;
export class Voice {
  constructor(len) { this.len = len; this.a = new Audio(); this.a.preload = 'auto'; this.a.crossOrigin = 'anonymous'; this.on = true; }
  /** Browsers only let sound start from a click: called from the first one. */
  wake() { if (this.woken) return; this.woken = true; this.a.muted = true; this.a.play().catch(() => { }).finally(() => { this.a.pause(); this.a.muted = !this.on; }); }
  say(id, s, guide, where) { const v = this.len[id]; this.stop(); if (!v) return; this.a.src = `${base}${id}.m4a`; this.a.currentTime = 0; this.a.muted = !this.on; this.a.play().catch(() => { }); this.guide = guide; if (guide && where) this.mouths(id).then(m => { if (m && this.guide === guide && this.id === id) guide.speak(m, this.a); }); this.id = id; }
  /** Mouth shapes are kept in one file for each chapter, fetched when the chapter begins. */
  async mouths(id) { const [c, s] = id.split('/'); return (await ((this.m ??= {})[c] ??= fetch(`${base}${c}.json`).then(r => r.ok ? r.json() : {}).catch(() => ({}))))[s]; }
  stop() { this.a.pause(); this.guide?.hush?.(); this.guide = null; }
  pause(p) { if (p) this.a.pause(); else if (this.a.src && !this.a.ended && this.guide !== undefined) this.a.play().catch(() => { }); }
  mute(m) { this.on = !m; this.a.muted = m; }
}
