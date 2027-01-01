// Who is who. base: the Rocketbox figure; head: whose head, if another's; sheets: sizes of the guide's separate pictures (the others share one picture each).
// can: what the figure can put on (everything, if left out). wear: what it has on at first. paint: changes to the colours of its pictures.
const lin = (v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, srgb = (v) => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), step = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/** Dye: whatever passes the test takes a new colour and keeps its light and shade. is: (r, g, b) -> 0..1, base: the cloth's present brightness. */
const dye = (is, base, to, soft = 1) => (d, n) => { const T = to.map(lin); for (let i = 0; i < n * 4; i += 4) { const k = is(d[i], d[i + 1], d[i + 2]); if (k <= 0) continue; const c = [lin(d[i]), lin(d[i + 1]), lin(d[i + 2])], L = (.3 * c[0] + .6 * c[1] + .1 * c[2]) / base, q = L ** soft; for (let e = 0; e < 3; e++) d[i + e] = srgb(clamp(c[e] * (1 - k) + Math.min(T[e] * q, .9) * k)); } };
/** Skin a little less red, as daylight shows it. */
const calm = (k) => (d, n) => { for (let i = 0; i < n * 4; i += 4) { const [r, g, b] = [d[i], d[i + 1], d[i + 2]], m = .3 * r + .6 * g + .1 * b; if (r > g && g > b * .9) { d[i] = r + (m - r) * k; d[i + 1] = g + (m - g) * k; d[i + 2] = b + (m - b) * k; } } };
const pink = (r, g, b) => step(.72, .62, g / (r + 1)) * step(.25, .4, b / (r + 1)) * step(8, 30, r);
const some = (d, w, h) => calm(.13)(d, w * h);
export const CAST = {
  guide: { base: 'Female_Adult_01', head: 'Female_Adult_07', role: 'guide', hat: { size: .96 }, sheets: { head: 2048, body: 2048, opacity: 1024 }, wear: { badge: true }, paint(d, w, h, key) { if (key === 'body') dye(pink, .2, [158, 180, 203], .9)(d, w * h); calm(.24)(d, w * h); } },
  guard1: { base: 'Security_Male_01', role: 'security', can: ['badge'], wear: { badge: true }, paint: some },
  guard2: { base: 'Security_Female_01', role: 'security', drop: /pistol/, can: ['badge'], wear: { badge: true }, paint: some },
  worker1: { base: 'Construction_Male_08', role: 'construction', can: ['glasses'], paint: some },
  worker2: { base: 'Construction_Female_01', role: 'construction', can: ['glasses'], wear: { glasses: true }, paint: some },
  worker3: { base: 'Construction_Male_07', role: 'construction', can: ['glasses'], paint: some },
  worker4: { base: 'Construction_Male_03', role: 'construction', can: ['glasses', 'vest'], wear: { glasses: true }, paint: some },
  tech1: { base: 'Male_Adult_08', role: 'technician', wear: { badge: true }, paint: some },
  tech2: { base: 'Male_Adult_14', role: 'technician', wear: { badge: true }, paint: some },
  tech3: { base: 'Female_Adult_09', role: 'technician', wear: { badge: true }, paint: some },
  desk1: { base: 'Business_Male_06', role: 'operator', can: ['badge'], wear: { badge: true }, paint: some },
  desk2: { base: 'Business_Female_01', role: 'operator', can: ['badge'], wear: { badge: true }, paint: some },
};
