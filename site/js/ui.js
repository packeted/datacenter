// Words and buttons. The words stand in a strip under the picture and never cover it.
import * as THREE from 'three'; const $ = (s) => document.querySelector(s), el = (t, o = {}, ...k) => { const e = document.createElement(t); Object.assign(e, o); e.append(...k); return e; };
export const ui = {
  $, el, on: {}, cap: $('#cap'), fade: $('#fade'),
  /** The sentence being spoken. */
  say(t) { if (this.last !== t) { this.last = t; this.cap.textContent = t || ''; } },
  /** One figure beside the words: [big, what it is, how we know it] or { svg }. */
  fact(f) { const k = JSON.stringify(f ?? 0); if (k === this.fk) return; this.fk = k; const b = $('#fact'); b.replaceChildren(); if (!f) return; if (f.svg) { b.innerHTML = f.svg; return; } b.append(el('b', { textContent: f[0] }), el('span', { textContent: f[1] ?? '' })); if (f[2]) b.append(el('small', { textContent: f[2] })); },
  /** What you are standing in front of, while walking about: [name, text, fact, scene] or nothing. */
  card(q, hear, ask) { const c = $('#card'); c.replaceChildren(); c.classList.toggle('on', !!q); this.fact(q?.[2] ?? null); if (!q) { c.append(el('p', { className: 'idle', textContent: 'Walk up to anything, and you’ll read here what it does.' })); return; } const h = el('div', {}, el('b', { textContent: q[0] })); if (q[3]) h.append(el('button', { innerHTML: 'Hear about it<span> on the tour</span>', onclick: () => hear(q[3]) })); if (q[4]) h.append(el('button', { className: 'ask', innerHTML: `<kbd>E</kbd>${q[4]}`, onclick: (e) => { e.currentTarget.blur(); ask(); } })); c.append(h, el('p', { textContent: q[1] })); },
  hint(t, secs = 5) { const h = $('#hint'); clearTimeout(this.ht); if (!t) return h.classList.remove('on'); h.textContent = t; h.classList.add('on'); this.ht = setTimeout(() => h.classList.remove('on'), secs * 1000); },
  // ---- names pinned to things
  pins: [], setPins(a) { const k = JSON.stringify(a ?? []); if (k === this.pk) return; this.pk = k; $('#pins').replaceChildren(); this.pins = (a ?? []).map(([x, y, z, t, s]) => { const e = el('div', { className: 'pin' }, el('b', { textContent: t }, ...(s ? [el('em', { textContent: s })] : []))); $('#pins').append(e); return { p: new THREE.Vector3(x, y, z), e, v: new THREE.Vector3 }; }); },
  drawPins(cam, w, h) { const box = []; for (const q of this.pins) { q.v.copy(q.p).project(cam); const ok = q.v.z < 1 && Math.abs(q.v.x) < .97 && q.v.y < .96 && q.v.y > -.98; let x = (q.v.x * .5 + .5) * w, y = (.5 - q.v.y * .5) * h; const bw = (q.bw ??= q.e.firstChild.offsetWidth || 90) / 2 + 4; x = Math.min(w - bw, Math.max(bw, x)); const hit = ok && box.some(b => Math.abs(b[0] - x) < b[2] + bw && Math.abs(b[1] - y) < 27); q.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; q.e.style.opacity = ok && !hit ? 1 : 0; if (ok && !hit) box.push([x, y, bw]); } },
  line(k) { $('#line i').style.transform = `scaleX(${k.toFixed(4)})`; }, marks(a) { $('#line').querySelectorAll('u').forEach(u => u.remove()); for (const k of a) { const u = el('u'); u.style.left = (k * 100).toFixed(2) + '%'; $('#line').append(u); } },
  where(t) { $('#where').textContent = t; }, play(p) { const b = $('#b-play'); b.textContent = p ? 'Pause' : 'Play'; b.setAttribute('aria-label', p ? 'Pause' : 'Play'); },
  open(d) { const q = $(d); q.showModal(); q.onclick = (e) => { if (e.target === q) q.close(); }; },
};
