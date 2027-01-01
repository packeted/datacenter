# Making models for this world

Everything you see is built by code in `models/<bundle>.mjs` with the tools in `tools/kit.mjs`, then packed by `node tools/build.mjs <bundle>` into `site/data/<bundle>.bin` and `site/tex/l_<bundle>.webp` (labels). No Blender, no downloads, no textures of your own. The bar is **very high fidelity**: it has to hold up to a close camera and to an engineer who works with the real thing.

## Rules

- Metres, y up. A model stands on y = 0 with its middle at x = z = 0 unless its note says otherwise. Its front faces **+z**.
- `export const models = { name: model(fn, { lod: [near, far, gone] }) }`. `fn(level)` is called three times, for level 0 (close), 1 (across a room or yard) and 2 (far). Return a `G`, or `{ part: G, ... }`, or `{ part: { pivot: [x, y, z], g: G } }` for a part that moves about its pivot (`g` is then drawn round 0, 0, 0). Call the still part `body`. Name things that spin `fan...` or `spin...` (they turn about y).
- The kit drops small parts, lowers the number of sides and leaves out bevels at levels 1 and 2 by itself. You still have to think about it: use `Q.level` to swap dense detail for a flat stand-in of the right average colour. Rough budgets for something repeated hundreds of times: level 0 under 60k triangles, level 1 under 6k, level 2 under 800. For a one-off hero object level 0 may go to 400k.
- Keep random numbers repeatable: `const r = rng(7)` **inside** the function.
- Coplanar faces flicker. Keep at least 2 mm between layers close up, and 10 mm on things seen only from far away.
- No real company logos or trade dress. Invented or generic names on labels. The exception is plain text needed to say what a part is (for example "Vera Rubin NVL72"), with no logo.
- Colours are ordinary sRGB hex. Real paint is rarely pure: white paint is about `#dcdedd`, black plastic about `#1b1c1e`, galvanised steel about `#b4b9bd`. Never use `#fff` or `#000` for a surface.

## Tools (read `tools/kit.mjs`, it is short)

`M(layer, colour, { r, m, e, led, t })` makes a surface. Layers: `plain paint brushed galv cast plastic rubber concrete polished precast asphalt gravel soil rust plate rib carpet tile fabric wood pcb braid insul copper dieA dieB hbm fin` and the cut-outs `perf` (round holes), `hex` (hexagon mesh), `chain` (chain-link), `grate` (floor grating), `wire` (wire mesh), `slot` (slotted panel). `r` roughness, `m` metalness, `e` glow 0 to 1, `t` texture scale. Calling a surface with a number gives a lighter or darker one: `W(.8)`. `led`: 1 steady, 2 network flicker, 3 slow pulse, 4 load, 5 rare fault, 6 breathing strip, 7 brightness by load; with `e` as strength.

Shapes: `box(w,h,d,m,{b,no})` (round its middle, bevelled), `block(x0,y0,z0,x1,y1,z1,m)` (by corners), `cyl(r,h,m,{r2,open,seg})`, `lathe(profile,m,sides)`, `tube(points,r,m,{R,smooth})`, `bar(p,q,a,m,b)`, `slab(outline,depth,m,{holes})`, `plane(w,h,m,{flat,two})`, `steel('I'|'C'|'L'|'T',len,h,w,m)`, `tray(len,w,h,m)`, `louvre(w,h,m)`, `fan(r,blades,m)`, `bolts(places,r,m)`, `label(w,h,text,{bg,fg,svg,size,weight,align,e})`, `rect`, `rrect`, `disc` for outlines. Combine with `join(...)`, `many(g, places)`, `row(n, i => ...)`. Move with `.at .rx .ry .rz .scale .mirror .up .tint .shade`.

Labels are real printed artwork: `text` lines, or `o.svg` (an SVG body in a box 1000 wide). Use them generously: rating plates, warning signs, port numbers, pipe markers, cable tags. They are what makes a model believable.

## Looking at your work

    node tools/build.mjs <bundle>
    node tools/look.mjs <bundle> <model> <picture name> "azimuth,height,distance[,x,y,z[,fov]]" ...

Azimuth 0 looks at the front (+z side), 90 at the +x side; angles in degrees, distance in metres to the point x, y, z. `ROOM=1` gives soft indoor light, `HOUR=late` a low sun, `LEVEL=1` or `2` the simpler versions, `W=1400 H=900` the size. Pictures land in `shots/look/`. `node tools/sheet.mjs out.jpg columns width a.jpg b.jpg ...` puts several side by side. Look at level 0 from far, middle and very close, and at levels 1 and 2 from the distance where they take over. Work in rounds: build, look hard, list what is wrong or too plain compared with the real thing, fix, look again. At least three rounds for anything a visitor will stand next to.

Common faults: things that float or sink into each other, parts with nothing holding them, pipes that end in nothing, perfectly empty panels, everything the same grey, edges too sharp, labels upside down or mirrored, parts of the wrong size. Check sizes against the evidence files.

## Evidence

`docs/evidence/` and `research_notes/Frontier AI data centers 2026/` hold sourced facts and dimensions. Use them, and say in a comment where a size comes from when it is not obvious. When something had to be worked out, say so in the comment.

## Manners

Several people work here at once. Change only your own `models/*.mjs` files (and add `docs/models-<bundle>.md` with a list of your models, their sizes, parts, pivots and connection points). Do not change `tools/` or `site/js/`; if the kit lacks something, write a helper in your own file and mention it in your report. Do not run git commands. Do not stop other people's servers or browsers.

## Nothing may lie in the same plane

Two faces of different colours at the same depth flicker, because the picture can't decide which is in front. `tools/build.mjs` therefore ends by calling `tools/settle.mjs`, which finds such faces in every model and level of detail and moves the smaller one out by 0.4 to 30 mm, depending on the size of the model. `node tools/coplanar.mjs` lists what is left, and `node tools/flick.mjs` measures the picture itself. Things laid out in the page (roads, land, markings) are not covered by this: keep them apart by hand. `cam.near` in `site/js/main.js` is kept as far out as each view allows, because that is what decides how finely depth can be told apart.
