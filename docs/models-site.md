# Site models: gate, construction, countryside

Bundles `gate` (16 models), `plant` (46) and `rural` (29). Sources: `models/gate.mjs`, `models/plant.mjs`, `models/rural.mjs` and the helper files named at the end.

Unless the table says otherwise: metres, y up, the origin is the middle of the model on the ground, and the front faces +z. The box is the full extent at level 0, mirrors, hoses and foundations included. A little geometry below y 0 is a footing or a skirt. "Worked out" means that I set the size from the usual size of such things, not from a source for this site.

## Gate

| Model | Box: x, y, z (m) | Triangles | Parts and pivots | Front, use | Size |
|---|---|---|---|---|---|
| `fence` | -3.16…3, -0.3…2.77, -0.16…0.31 | 13,134 / 268 / 116 | none | 6 m along x, post at the −x end, next panel starts at x = 3. Outside +z: the barbed top leans that way | 2.44 m steel fence: documented at Abilene |
| `fence_sign` | -3.16…3, -0.3…2.77, -0.16…0.31 | 13,180 / 282 / 116 | none | The same with a warning sign, outside +z | as `fence` |
| `fence_corner` | -0.2…1.04, -0.3…2.77, -1.04…0.24 | 740 / 204 / 48 | none | Corner post with both barbed arms and a short return along −z; put at the corner point | as `fence` |
| `fence_chain` | -1.85…1.85, 0.01…1.85, -0.45…0.38 | 5,516 / 880 / 8 | none | Temporary fence, 3.66 m along x, green screen, on feet | worked out |
| `fence_chain_black` | -1.85…1.85, 0.01…1.85, -0.45…0.38 | 5,516 / 880 / 8 | none | The same, black screen | worked out |
| `camerapole` | -0.83…0.82, -0.25…6.14, -0.35…0.3 | 9,898 / 801 / 192 | none | Cameras and call box face +z | worked out |
| `gatehouse` | -8.7…8.7, -0.3…5.78, -32…32 | 38,234 / 5,726 / 1,440 | none | Lanes run along z at x ±5.5. Entrance lane is +x (drive towards −z), exit lane −x. See below | about 300 sq ft: documented at Abilene |
| `barrier` | -0.49…4.65, -0.04…1.17, -0.25…0.28 | 2,026 / 156 / 72 | `arm` [0, 0.93, 0.24] | Post at x 0, arm 4.6 m to +x. Lift: turn `arm` about z by 0 to +1.45 | worked out |
| `wedge` | -2.67…2.67, -0.83…1.43, -1.1…1.1 | 2,370 / 514 / 72 | `plate` [0, 0.03, -0.75] | Vehicles come from +z. Plate is drawn flat and its hinge is at −z; raise it by turning `plate` about x by −0.6 | worked out |
| `slidegate` | -4.01…7.06, -0.3…2.81, -0.44…0.66 | 16,674 / 736 / 256 | `leaf` | Opening 7.3 m along x. Open: move `leaf` by up to +7.6 in x | worked out |
| `bollard` | -0.2…0.2, -0.3…1.07, -0.2…0.2 | 552 / 209 / 96 | none | Round, any way | 1.07 m high worked out; spacing of 1.83 m documented at Abilene |
| `turnstile_out` | -0.95…0.95, -0.09…2.35, -0.85…0.85 | 4,312 / 1,412 / 132 | `spin_rotor` | Walk through along z. Rotor turns about y by itself (name starts with `spin`) | worked out |
| `sign_site` | -4.12…3.85, -0.3…2.68, -0.55…1.25 | 6,574 / 1,086 / 76 | none | "Mesquite Flat", reads from +z | worked out |
| `sign_rules` | -0.95…0.95, -0.3…2.4, -0.16…0.16 | 582 / 158 / 86 | none | Reads from +z | worked out |
| `lightpole` | -0.3…0.3, -0.3…9.11, -0.81…0.81 | 7,330 / 740 / 108 | none | Arms along z | worked out |
| `flagpole` | -0.35…2.43, -0.04…10.88, -0.35…0.35 | 1,864 / 342 / 234 | `flag` [0.06, 8.98, 0] | `flag` flies to +x; turn it about y with the wind | worked out |

### How the gate fits together

- The gatehouse brings its own paving: 8.4 m wide at z ±32, widening to 17 m between z ±18. The canopy is 17.4 × 8.8 m with 5 m clear height. The island is 6.2 × 8.8 m.
- The fence needs a gap of 9 m to each side of the middle of the road.
- `site/js/campus.js` turns the gatehouse by +90°, so the lanes lie at world z ±5.5. Its barrier posts stand at z ±5.4, in the middle of the lanes. Better: `barrier` at (gate x − 13, z +7.9) and (gate x + 13, z −7.9), turned as now; `wedge` at z ±5.4.

## Plant

Left out because `models/rise.mjs` has them: `steel_bay`, `deck_bay`, `panel_wall`, `slabform`, `footing`.

Names that differ from the first list: `steelbundle` is `steel_stack`, `panelstack` is `panel_stack`, `pipestack` is `pipe_stack`, `cablereel` is `cable_reel`, `lighttower` is `light_tower`, `officetrailer` is `portable_office`, `portajohns` is `toilets` (and one `toilet`), `siltfence` is `silt_fence`.

### Machines

| Model | Box: x, y, z (m) | Triangles | Parts and pivots | Front, use | Size |
|---|---|---|---|---|---|
| `crawlercrane` | -3.5…3.5, -0.03…58.72, -6.17…17.09 | 61,174 / 16,732 / 3,136 | `upper` [0, 1.62, 0], `hook` [0, 43.92, 16.35] | Boom over +z, 44 m, leaning 20° forward. See "Cranes" | class of 250 t crane, looked up |
| `rtcrane` | -4.07…4.07, -0.04…32, -3.97…12.62 | 29,070 / 7,602 / 2,212 | `upper` [0, 1.95, 0], `hook` [0, 25, 12.38] | Boom over +z, 26 m. See "Cranes" | class of 80 t crane, looked up |
| `excavator` | -1.75…1.75, -0.01…6.17, -3.51…7.56 | 37,394 / 9,982 / 1,432 | `upper` [0, 1.2, 0] | Arm to +z; turn `upper` about y | class of 36 t machine, looked up |
| `dozer` | -1.67…1.67, -0.02…3.22, -2.75…2.65 | 33,798 / 8,084 / 780 | none | Blade at +z | worked out |
| `motorgrader` | -1.64…1.71, -0.02…3.37, -4.43…4.68 | 37,910 / 6,036 / 900 | none | Front wheels at +z | worked out |
| `roller` | -1.22…1.22, -0.03…3.12, -3.02…2.52 | 17,368 / 3,271 / 563 | `drum` [0, 0.75, 1.55] | Drum at +z; turn `drum` about x (radius 0.75, so travel / 0.75) | worked out |
| `mixer` | -1.46…1.46, -0.01…4, -5.22…4.54 | 70,208 / 6,967 / 1,878 | `drum` [0, 2.42, -1.4] | Cab at +z. Drum axis is (0, 0.199, −0.980), not vertical | worked out |
| `concretepump` | -4.5…4.5, -0.01…18.14, -6.75…28.1 | 73,882 / 7,523 / 2,612 | `boom` [0, 2.85, 1.35] | Cab at +z, boom unfolded to z 28; turn `boom` about y | worked out |
| `telehandler` | -1.49…1.26, -0.02…2.96, -2.85…4.85 | 27,032 / 6,026 / 564 | none | Forks at +z | worked out |
| `boomlift` | -1.22…1.22, -0.02…20.38, -2.45…14.39 | 16,534 / 3,940 / 604 | `upper` [0, 1.05, 0] | Boom to +z; turn `upper` about y | worked out |
| `scissorlift` | -0.98…0.98, -0.02…9.89, -1.55…2.32 | 21,746 / 5,564 / 788 | none | Platform raised to about 8.7 m, slides out to +z | worked out |
| `dumptruck` | -1.46…1.46, -0.01…3.44, -4.61…4.49 | 76,158 / 5,861 / 1,454 | none | Cab at +z | worked out |
| `watertruck` | -1.46…1.46, -0.01…3.61, -5.01…4.49 | 57,710 / 5,475 / 1,872 | none | Cab at +z | worked out |

### Cranes

- `upper` and `hook` are separate parts side by side. When `upper` turns by a, the hook must be carried round: for a hook pivot [0, y, z], move it by (z sin a, −h, z cos a − z), where h is how far the hook hangs below the boom tip.
- The origin of `hook` is the inside of the hook itself, so a hanging load goes exactly there.
- Undriven, the hook sits at the boom tip and its rope sticks up above the boom. Always lower it. The rope looks right for h from 16.8 to 29.8 m (`crawlercrane`) and from 8.1 to 14 m (`rtcrane`). Higher than that, rope hangs below the hook or stands above the boom; lower, there is a gap.
- `site/js/rise.js` uses 14 to 30 m and 4 to 14 m. `23 + 6 * sin` and `11 + 2.9 * sin` stay inside the range.

### Mixer drum

The drum slopes up to the back. Turn it about (0, 0.199, −0.980). `site/js/rise.js` turns it about (0, 0.26, 0.966), which is 26° off, so the drum wobbles.

### Hanging loads

| Model | Box: x, y, z (m) | Triangles | Parts and pivots | Front, use | Size |
|---|---|---|---|---|---|
| `panel_hoist` | -2.01…2.01, -13.7…0.03, -0.12…1.01 | 4,738 / 1,380 / 448 | none | Hook at origin, hangs down. Panel 3.0 × 8.2 × 0.12 m, top at y −3.3, bottom −11.5. White outside face is −z | panel from `rise.mjs` |
| `beam_hoist` | -10.61…10.61, -10.7…0.03, -0.22…1.31 | 5,980 / 1,572 / 520 | none | Hook at origin, hangs down. Truss 20 m along x, top at y −6.5, 1.25 m deep, slings at x ±4.25 | worked out |
| `gen_lift` | -6.21…6.21, -12.6…0.06, -2.35…3.46 | 8,568 / 2,624 / 600 | none | Hook at origin. Frame 11.7 × 4.5 m at y −6.8, lower shackles at y −12.6, for an enclosure of 14 × 4 m, long way x | worked out |

### Stacks and materials

| Model | Box: x, y, z (m) | Triangles | Parts and pivots | Front, use | Size |
|---|---|---|---|---|---|
| `panel_stack` | -4.19…4.12, 0…1.37, -1.43…1.43 | 6,830 / 348 / 60 | none | Eight wall panels, long way x, −x end in film | worked out |
| `steel_stack` | -6.19…6.14, 0…1.51, -1.35…1.35 | 5,140 / 640 / 288 | none | Long way x | worked out |
| `pipe_stack` | -3.12…3.12, 0…1.88, -1.55…1.55 | 9,918 / 4,746 / 300 | none | Nine 0.6 m blue water pipes, 6 m along x | worked out |
| `conduit_stack` | -3.07…3.07, 0.01…1.18, -1.35…1.35 | 19,964 / 1,144 / 312 | none | Orange and grey pipes, 6.1 m along x | worked out |
| `cable_reel` | -0.69…0.69, 0…2.14, -1.07…1.07 | 10,508 / 400 / 272 | none | Axle along x | worked out |
| `deckbundle` | -4.58…4.56, 0…0.87, -1.1…1.1 | 14,750 / 144 / 144 | none | Roof deck sheets, long way x | worked out |
| `rebar` | -6.06…6.06, 0…0.27, -0.85…0.8 | 3,306 / 816 / 144 | none | 12 m bundles along x | worked out |
| `rebar_mat` | -3.05…3.1, 0…0.29, -1.55…1.59 | 13,006 / 948 / 8 | none | Tied mat, long way x | worked out |
| `formwork` | -1.95…4.72, 0…2.45, -1.65…1.64 | 8,140 / 1,536 / 660 | none | Panel face is +z | worked out |
| `palletstack` | -2.96…3.06, 0…1.47, -0.54…0.67 | 8,420 / 5,784 / 1,116 | none | Row of pallets along x | worked out |
| `spoilheap` | -6.89…6.71, -0.03…3.23, -4.08…4.25 | 10,944 / 1,178 / 270 | none | Long way x, skirt runs below the ground | worked out |

### Trenches, services and site things

| Model | Box: x, y, z (m) | Triangles | Parts and pivots | Front, use | Size |
|---|---|---|---|---|---|
| `ductbank` | -6.02…6, -0.01…0.72, -0.5…0.5 | 8,428 / 1,676 / 876 | none | 12 m along x, 4 × 3 pipes of 168 mm at 210 mm. Half at −x is in concrete. Lies on y 0 | as `rise.mjs` |
| `conduitbank` | -6…6, -1.52…1.91, -4.2…4.11 | 29,526 / 3,306 / 1,322 | none | Needs a hole. 12 m along x, ends join | worked out |
| `pipe_trench` | -6…6, -1.82…1.21, -5.32…3.27 | 13,440 / 2,454 / 1,176 | none | Needs a hole. 12 m along x, ends join | worked out |
| `loadbank` | -1.16…3.4, -0.01…3.27, -4.68…4.3 | 29,688 / 3,140 / 1,084 | `glow` [0, 2.9, 0] | Trailer, draw bar to +z, cables leave at the back (−z). `glow` = hot wires, show or hide | worked out |
| `flush_skid` | -4.33…3.81, 0…2.07, -1.09…2.9 | 14,886 / 4,612 / 2,064 | none | Long way x, hoses reach z 2.9 | worked out |
| `overhead_module` | -6.26…6.26, 0…3, -1.26…1.26 | 24,116 / 2,200 / 1,084 | none | 12 m along x, on castors | worked out |
| `silt_fence` | -5.03…5, -0.38…0.98, -0.5…0.8 | 4,482 / 840 / 372 | none | 10 m along x, dirty side +z, ends join | worked out |
| `light_tower` | -1.61…1.61, 0…7.6, -1…2.3 | 10,452 / 2,270 / 558 | `head` [0, 7.35, 1.04] | Draw bar to +z. `head` = the lamps; turn about y | worked out |
| `portable_office` | -10.19…9.64, -0.04…3.48, -1.96…3.2 | 11,298 / 3,106 / 1,166 | none | 18.3 m along x, doors and steps at +z | worked out |
| `toilet` | -0.62…0.62, 0…2.55, -0.64…0.65 | 1,250 / 296 / 164 | none | Door at +z | worked out |
| `toilets` | -2.94…3.35, 0…2.55, -0.66…0.66 | 5,904 / 1,412 / 692 | none | Four and a hand wash, doors at +z | worked out |
| `welfare_tent` | -6.5…6.5, 0…3.75, -4.1…4.1 | 19,496 / 6,708 / 1,436 | none | Open side +z | worked out |
| `dumpster` | -3.45…3.45, 0…2.11, -1.3…1.3 | 11,290 / 1,984 / 240 | none | Long way x | worked out |
| `seacan` | -6.15…6.1, 0…2.59, -1.22…1.22 | 13,522 / 1,116 / 176 | none | Red, doors at −x | ISO 40 ft container |
| `seacan_b` | -6.15…6.1, 0…2.59, -1.22…1.22 | 13,522 / 1,116 / 176 | none | The same in blue, doors at −x | ISO 40 ft container |
| `surveyor_tripod` | -0.52…0.53, -0.05…1.73, -0.6…0.33 | 4,026 / 696 / 28 | `head` [0, 1.44, 0] | Display faces −z; turn `head` about y | worked out |

Holes that the ground needs: `conduitbank` 12 m along x, z ±1.05, 1.5 m deep. `pipe_trench` 12 m along x, 3.5 m wide at the top, 1.8 m deep. Earth and pipes beside them lie on the ground outside the hole.

### Lorries

| Model | Box: x, y, z (m) | Triangles | Parts and pivots | Front, use | Size |
|---|---|---|---|---|---|
| `lowloader` | -1.46…1.46, -0.01…3.94, -11.78…11.74 | 86,926 / 6,195 / 1,408 | none | Cab at +z, carries a wrapped chiller | worked out |
| `racktruck` | -4.2…4.2, -0.1…4.11, -13.82…13.29 | 105,074 / 12,141 / 2,926 | none | Cab at +z, trailer stands at a dock at −z. Dock top y 1.34, 8.4 m wide | worked out |
| `ductbank_truck` | -1.46…1.46, -0.01…3.94, -10.3…10.24 | 92,788 / 9,451 / 3,120 | none | Cab at +z | worked out |

## Rural

| Model | Box: x, y, z (m) | Triangles | Parts and pivots | Front, use | Size |
|---|---|---|---|---|---|
| `pickup_a` | -1.26…1.26, 0…1.95, -2.98…2.97 | 51,179 / 2,726 / 256 | none | Front +z, white, chrome | 5.89 × 2.03 m body, wheelbase 3.69 m: looked up |
| `pickup_b` | -1.24…1.24, 0…3, -2.98…2.97 | 51,391 / 3,386 / 292 | none | Front +z, white work truck with rack and flag | 5.89 × 2.03 m body, wheelbase 3.69 m: looked up |
| `pickup_c` | -1.26…1.26, 0…1.95, -2.98…2.97 | 51,179 / 2,726 / 256 | none | Front +z, silver | 5.89 × 2.03 m body, wheelbase 3.69 m: looked up |
| `pickup_d` | -1.26…1.26, 0…1.95, -2.98…2.97 | 50,171 / 2,726 / 256 | none | Front +z, black | 5.89 × 2.03 m body, wheelbase 3.69 m: looked up |
| `pickup_e` | -1.26…1.26, 0…1.95, -2.98…2.97 | 51,179 / 2,726 / 256 | none | Front +z, grey | 5.89 × 2.03 m body, wheelbase 3.69 m: looked up |
| `pickup_f` | -1.26…1.26, 0…1.95, -2.98…2.97 | 51,179 / 2,726 / 256 | none | Front +z, red | 5.89 × 2.03 m body, wheelbase 3.69 m: looked up |
| `pickup_g` | -1.26…1.26, 0…1.95, -2.98…2.97 | 52,443 / 2,834 / 256 | none | Front +z, blue, tool box | 5.89 × 2.03 m body, wheelbase 3.69 m: looked up |
| `pickup_h` | -1.26…1.26, 0…1.95, -2.98…2.97 | 51,179 / 2,726 / 256 | none | Front +z, tan | 5.89 × 2.03 m body, wheelbase 3.69 m: looked up |
| `suv_a` | -1.29…1.29, 0…1.95, -2.67…2.68 | 52,521 / 2,609 / 248 | none | Front +z, large, black | worked out |
| `suv_b` | -1.19…1.19, 0…1.71, -2.35…2.36 | 48,296 / 2,324 / 248 | none | Front +z, smaller, silver | worked out |
| `suv_c` | -1.29…1.29, 0…1.95, -2.67…2.68 | 52,521 / 2,609 / 248 | none | Front +z, large, white | worked out |
| `sedan_a` | -1.18…1.18, 0…1.46, -2.47…2.46 | 43,879 / 2,310 / 248 | none | Front +z, grey | worked out |
| `van_a` | -1.23…1.23, 0…2.7, -3.01…2.99 | 47,051 / 3,104 / 248 | none | Front +z, white, "Llano Mechanical & Controls" | worked out |
| `semi` | -1.46…1.46, -0.01…4.11, -11…10.93 | 83,518 / 6,229 / 1,438 | none | Front +z, blue tractor, "Caprock Freight" | 53 ft trailer, 2.6 × 4.11 m: looked up |
| `semi_b` | -1.46…1.46, -0.01…4.11, -11…10.93 | 83,512 / 6,225 / 1,438 | none | Front +z, white tractor | 53 ft trailer, 2.6 × 4.11 m: looked up |
| `farmhouse` | -12.27…8.93, -0.4…6.14, -5.17…7.4 | 50,332 / 4,027 / 1,782 | none | Porch and door at +z | worked out |
| `barn` | -6.54…10.55, -0.1…7.28, -9.56…9.56 | 47,692 / 6,632 / 1,052 | none | Big doors at +z, lean-to at +x | worked out |
| `windpump` | -1.3…1.3, -0.3…11.07, -2.75…3 | 8,140 / 2,340 / 268 | `rotor` [0, 9.85, 0.42] | Wheel at +z; turn `rotor` about z | worked out |
| `stocktank` | -2.72…2.82, -0.01…0.7, -2.72…2.72 | 6,764 / 740 / 280 | none | Any way | worked out |
| `barbedfence` | -5.11…5, -0.4…1.43, -0.2…0.2 | 34,168 / 108 / 48 | none | 10 m along x, ends join | worked out |
| `mailbox` | -0.2…0.2, -0.23…1.39, -0.2…0.45 | 1,592 / 160 / 160 | none | Door at +z | worked out |
| `roadsign_county` | -0.47…0.47, -0.3…2.98, -0.03…0.04 | 352 / 84 / 44 | none | Reads from +z | worked out |
| `waterTower` | -8.72…8.72, -0.3…44.9, -8.72…8.72 | 10,454 / 4,618 / 1,658 | none | "Tarlow" on +z and −z | worked out |
| `haybale` | -0.8…0.8, -0.05…1.6, -0.8…0.81 | 19,568 / 288 / 144 | none | Axis along x | worked out |
| `pumpjack` | -2.35…2.54, -0.2…5.95, -4.62…4.02 | 9,506 / 2,998 / 1,198 | `beam` [0, 4.6, 0.3], `crank` [0, 1.75, -2.14], `pitman` [0, 4.58, -2.14], `bridle` [0, 4.6, 3.12], `rod` [0, 2.15, 3.12] | Horse head and well at +z. See "Pump jack" | worked out |
| `celltower` | -5.23…9.83, -0.35…57.3, -6.03…6.03 | 41,870 / 7,490 / 2,308 | none | 54.9 m mast at the origin, compound to +x | worked out |
| `fibrehut` | -3.49…3.59, -0.3…3.92, -7.26…5.56 | 5,346 / 2,048 / 176 | none | Door at +z, standby generator at −z | worked out |
| `handhole` | -1.25…1.25, -0.3…1.33, -0.93…0.93 | 1,272 / 225 / 108 | none | Lid closed, orange marker post at (−1, −0.55) | worked out |
| `handhole_open` | -2…2, -0.2…0.68, -1.59…1.8 | 12,450 / 2,880 / 276 | none | Lid off, cables and splice case beside it | worked out |

### Pump jack

Turn the crank by t, and the rest follows. All turns are about x. Points are (y, z).

```js
const O = [4.6, .3], K = [1.75, -2.14], A = 2.82, C = 2.44, R = .94, P = 2.87, a = PI - .1441 - t;
const p = [K[0] + R * sin(a), K[1] + R * cos(a)];                       // crank pin
const dy = p[0] - O[0], dz = p[1] - O[1], d = hypot(dy, dz);
const tau = (atan2(dy, dz) + TAU) % TAU - acos((C * C + d * d - P * P) / (2 * C * d)), beam = PI - tau;
const tail = [O[0] + C * sin(tau), O[1] + C * cos(tau)], lift = -A * beam;
const pitman = atan2(1.8850 - 4.58, -3.0703 + 2.14) - atan2(p[0] - tail[0], p[1] - tail[1]);
// crank: turn t.  beam: turn beam.  pitman: move by tail - [4.58, -2.14], then turn pitman.
// rod: move up by lift.  bridle: scale y by (2.45 - lift) / 2.45.
```

Checked with numbers over a full turn, not with pictures: stroke 2.24 m, beam −22° to +23°, pitman end within 2 cm of the crank pin.

## Distances

Level 0 up to the first distance, level 1 up to the second, level 2 up to the third, then gone.

Gate:
- 26 / 95 / never m: `fence`, `fence_sign`, `fence_corner`
- 22 / 90 / never m: `fence_chain`, `fence_chain_black`
- 24 / 90 / never m: `camerapole`
- 45 / 220 / never m: `gatehouse`
- 30 / 120 / never m: `barrier`, `wedge`, `slidegate`
- 16 / 70 / never m: `bollard`
- 26 / 110 / never m: `turnstile_out`, `lightpole`
- 40 / 200 / never m: `sign_site`
- 25 / 120 / never m: `sign_rules`
- 30 / 150 / never m: `flagpole`

Plant:
- 60 / 260 / never m: `crawlercrane`
- 45 / 170 / never m: `rtcrane`, `concretepump`, `boomlift`
- 28 / 110 / 2500 m: `excavator`, `dozer`, `motorgrader`, `roller`, `mixer`, `telehandler`, `scissorlift`, `dumptruck`, `watertruck`, `lowloader`, `racktruck`, `ductbank_truck`
- 40 / 160 / never m: `panel_hoist`, `beam_hoist`, `ductbank`, `loadbank`, `overhead_module`, `gen_lift`
- 22 / 90 / 1800 m: `panel_stack`, `steel_stack`, `pipe_stack`, `conduit_stack`, `cable_reel`, `rebar_mat`, `rebar`, `flush_skid`, `silt_fence`, `light_tower`, `toilet`, `toilets`, `deckbundle`, `formwork`, `palletstack`, `dumpster`
- 30 / 130 / never m: `portable_office`, `welfare_tent`, `seacan`, `seacan_b`, `spoilheap`
- 10 / 40 / 600 m: `surveyor_tripod`
- 32 / 130 / never m: `conduitbank`, `pipe_trench`

Rural:
- 14 / 42 / 700 m: `pickup_a`, `pickup_b`, `pickup_c`, `pickup_d`, `pickup_e`, `pickup_f`, `pickup_g`, `pickup_h`, `suv_a`, `suv_b`, `suv_c`, `sedan_a`, `van_a`
- 26 / 110 / 2500 m: `semi`, `semi_b`
- 60 / 260 / never m: `farmhouse`, `barn`
- 30 / 130 / never m: `windpump`, `stocktank`
- 18 / 70 / 900 m: `barbedfence`
- 15 / 60 / 900 m: `mailbox`
- 25 / 100 / 1500 m: `roadsign_county`
- 150 / 700 / never m: `waterTower`
- 16 / 70 / 2500 m: `haybale`
- 40 / 180 / never m: `pumpjack`
- 90 / 400 / never m: `celltower`
- 35 / 150 / never m: `fibrehut`
- 14 / 50 / 900 m: `handhole`, `handhole_open`

## Glass and other things the kit does not have

- `GL` in `models/_site.mjs` makes glass from the cut-out layers: a tile size of 900 m and `m: 0` turn a layer into an even, finely dotted cover, so you can see into cabs and the gatehouse.
- Also there: lofted bodies, tyres, wheels, crawler tracks, lattice booms, rails and road dust. `_cars.mjs` and `_trucks.mjs` build the vehicles, `_machines.mjs` the machines, `_stacks.mjs`, `_services.mjs` and `_materials.mjs` the rest of `plant`, `_country.mjs` the countryside.

## Known weak points

- `pickup_b` (3,386) and `van_a` (3,104) are over the 3,000 triangles asked for at level 1.
- At level 2 the rack of `pickup_b` and the steps of `portable_office` lose their posts.
- All names on vehicles and signs are invented.
