// Gives the graphics chip the rooms a little at a time while nobody is in them yet. Left until the first step inside, they all go in one frame, and the picture stops while they do.
import * as THREE from 'three';
export class Warm {
  /** roots: what will be needed. skip: what can wait until it is asked for. */
  constructor(r, roots, skip = () => false) {
    this.r = r; this.t = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false }); this.s = new THREE.Scene(); this.s.matrixWorldAutoUpdate = false; this.s.overrideMaterial = new THREE.MeshBasicMaterial({ colorWrite: false, depthTest: false, depthWrite: false }); this.c = new THREE.Camera(); this.c.layers.enableAll(); this.left = []; this.sum = 0;
    const had = new Set(); for (const root of roots) root.traverse((o) => {
      if (!o.isMesh || o.isSkinnedMesh || skip(o)) return; for (const m of [o.material].flat()) for (const t of m?.userData?.tex ?? []) if (t && !had.has(t)) { had.add(t); this.left.push({ t, b: 4e5 }); }
      const g = o.geometry; if (had.has(g)) return; had.add(g); let b = g.index?.array.byteLength ?? 0; for (const a of Object.values(g.attributes)) { if (had.has(a)) continue; had.add(a); b += (a.array ?? a.data.array).byteLength; } this.left.push({ o, b }); this.sum += b;
    });
  }
  /** One frame's share. True when there is nothing left. */
  step(most = 4e5) {
    if (!this.left.length) return true; const { r } = this; let n = 0; while (this.left.length && (n === 0 || n + this.left[0].b <= most)) {
      const q = this.left.shift(); n += q.b; if (q.t) { r.initTexture(q.t); continue; }
      const { o } = q, g = o.geometry, { start, count } = g.drawRange, v = o.visible, f = o.frustumCulled, was = r.getRenderTarget(), kids = o.children; o.visible = true; o.frustumCulled = false; o.children = []; if (!o.isInstancedMesh) g.setDrawRange(0, 0);
      this.s.children = [o]; r.setRenderTarget(this.t); r.render(this.s, this.c); r.setRenderTarget(was); this.s.children = []; o.visible = v; o.frustumCulled = f; o.children = kids; g.setDrawRange(start, count);
    } return !this.left.length;
  }
}
