# Indoor models

Three bundles: `overhead` (`models/overhead.mjs`), `plant_in` (`models/plant_in.mjs`, `models/_water.mjs`) and `rooms` (`models/rooms.mjs`, `models/_rooms_net.mjs`, `_rooms_sec.mjs`, `_rooms_dock.mjs`). Shared helpers are in `models/_inside.mjs`. Files that start with `_` are not built on their own.

Metres, y up, floor at y = 0. Unless the table says otherwise: origin on the floor under the middle, front to +z, things on a wall have their back at z = 0, and lengths run along z from -3 to +3. "Turn" is the rotation about y: turn PI/2 sends +z to +x. Everything in `overhead` from pipes to containment already has its true height, so place it at y = 0. Sizes in the tables are the outside of everything, hoses and hangers included. Where several names share a line, the numbers are those of the first. An empty change-over means the kit's own rule (by size).

## Before you place them

1. **Use the right pipe for each aisle.** `pipe_hot_w` at xc - 4.3, `pipe_hot` at xc + 4.3, no turn. `inside.js` has this right.
2. **Hoses end at the back of the racks, not at their middle.** x = 1.15 m from the aisle middle, 0.2 m each side of a rack's centre line. The first request said 0.35 m, which is wider than a 0.6 m rack.
3. **`busduct` is now a plain length.** Every piece used to carry a wall plate, which would have hung in mid-air every 6 m in a run. The piece that comes through a wall is `busduct_wall`.
4. **A bus duct from the east wall to the switchboards at x = 77**, turn -PI/2 for all three: `busduct_wall` x = 87.8, `busduct_short` x = 83.705, `busduct_drop` x = 79.61. The run ends exactly on the cabinet. For z, take the switchboard's z + 2.5, which is its main breaker. It crosses the trays at x = 80 and 87.5 at the same height (3.0 to 3.4 m), so lift those trays 0.6 m.
5. **Fans in `fanwall` turn about z**, not y. At levels 1 and 2 they are drawn into the body and the parts are specks.
6. **`/dev/view.html` turns anything whose name begins with `fan` or `spin`.** That includes the whole models `fanwall` and `spine`. Only the viewer does this; do not copy that test into the world.
7. **Labels repeat.** Every copy of a model carries the same name (each UPS is UPS-A1-07, each frame ODF-07). In long rows this shows from close up.
8. **Glass is see-through by dots** (`t: 900`), as in the kit. It is faint on purpose; the rim, the handles and the dotted strip tell you it is there.

## overhead

Seen across, from the middle of a hot aisle: containment 1.0, hose ends 1.15, busway 1.42, mesh tray 1.85, yellow tray or duct 1.95, edge of the frame 2.2 m. For the row on -x use the same distances and turn PI.

| Model | Triangles 0 / 1 / 2 | Size x, y, z (m) | Lowest y | Change-over | What to know |
|---|---|---|---|---|---|
| `pipe_hot`, `pipe_hot_w` | 65 324 / 1 580 / 272 | 1.62 x 1.65 x 6.03 | 2.35 | 9, 28, 260 | Two stainless mains, 168 mm, and the hoses of ten places (8 racks and the coolant unit). `pipe_hot` serves the row on -x (aisle at xc + 4.3), `pipe_hot_w` the row on +x (aisle at xc - 4.3). Supply (blue) x = -0.22, return (red) x = +0.22, middle y 3.6. Hose ends at x = -1.15 (or +1.15), y 2.35, at each rack centre z +/-0.2. Big tie-in for the coolant unit at z = -2.4 +/-0.3, going down to y 2.42 |
| `pipe_hot_all` | 126 440 / 3 152 / 544 | 2.47 x 1.54 x 6.03 | 2.35 | 9, 28, 260 | Racks on both sides, 20 places. Over budget at level 2 and not needed in this plan |
| `pipe_short` | 6 324 / 224 / 64 | 0.72 x 0.21 x 2.43 | 3.48 | 9, 28, 260 | 2.4 m of the mains without hoses, for a cross aisle |
| `pipe_end` | 4 024 / 716 / 228 | 0.69 x 0.56 x 0.48 | 3.42 |  | Closed end with vent and drain; the pipe continues to -z |
| `pipe_corner` | 3 824 / 1 240 / 240 | 0.95 x 0.26 x 0.92 | 3.46 |  | 90 degrees: from -z round to +x |
| `busway` | 24 936 / 636 / 196 | 0.2 x 1.16 x 6 | 2.3 | 8, 26, 220 | Over the rack tops. Tap-off boxes at every second rack, whips down to y 2.3. Status lights and labels on +x, which should look away from the hot aisle |
| `busway_short` | 458 / 22 / 12 | 0.13 x 0.28 x 2.4 | 3.18 | 8, 26, 220 | Cross aisle |
| `busway_end` | 1 128 / 192 / 12 | 0.31 x 1.07 x 0.46 | 3.06 |  | Feed end at z = 0, cable up to y 4.13; the bar goes on to -z |
| `tray_net` | 33 792 / 308 / 20 | 0.44 x 0.81 x 6.01 | 2.3 | 8, 26, 220 | Wire-mesh tray, black and aqua bundles, drops to y 2.3 on +x. **The one to use**: real halls have mesh |
| `tray_yellow` | 50 612 / 712 / 60 | 0.43 x 0.53 x 6.01 | 2.3 | 8, 26, 220 | The same mesh, lower and filled with yellow fibre |
| `tray_fibre` | 34 640 / 508 / 48 | 0.42 x 0.53 x 6 | 2.3 | 8, 26, 220 | Closed yellow duct with waterfalls on +x |
| `tray_ladder` | 28 812 / 456 / 24 | 0.42 x 0.8 x 6 | 2.3 | 8, 26, 220 | The ladder tray of the first request; kept for plant rooms and corridors |
| `tray_net_short`, `tray_yellow_short`, `tray_fibre_short`, `tray_ladder_short` | 10 240 / 244 / 20 | 0.44 x 0.11 x 2.41 | 2.99 | 8, 26, 220 | Cross aisle, 2.4 m, no drops |
| `tray_net_end`, `tray_yellow_end`, `tray_fibre_end`, `tray_ladder_end` | 362 / 6 / 4 | 0.41 x 0.11 x 0.01 | 2.99 |  | Cap for an open end, at z = 0 |
| `tray_net_corner`, `tray_yellow_corner`, `tray_fibre_corner`, `tray_ladder_corner` | 16 248 / 384 / 160 | 0.96 x 0.11 x 0.96 | 2.99 | 8, 26, 220 | From -z round to +x. Ends at z = -0.75 and x = +0.75 (fibre: 0.57) |
| `strut` | 4 752 / 352 / 104 | 4.43 x 4.03 x 0.12 | 2.6 | 9, 26, 220 | One frame, whole width over one hot aisle, hung from y 6.6. Put one every 2.4 m from the start of a bay (0, -2.4 ... -12) |
| `contain` | 2 332 / 76 / 76 | 0.05 x 1 x 6.01 | 2.3 | 8, 26, 220 | Clear panels from 2.3 to 3.3 m, one side. Panel plane at x = 0: put it 1.0 m from the aisle middle |
| `contain_short` | 952 / 40 / 40 | 0.05 x 1 x 2.41 | 2.3 | 8, 26, 220 | Cross aisle |
| `contain_roof` | 1 960 / 76 / 76 | 2.04 x 0.05 x 6 | 3.29 | 8, 26, 220 | Clear roof at y 3.3, whole aisle width |
| `contain_door` | 3 460 / 184 / 184 | 3.86 x 3.3 x 0.21 | 0 | 9, 30, 220 | Front +z (cold side). Leaves slide outwards along x, up to 0.95 m each, in front of the end racks |
| `lamp_line` | 1 004 / 34 / 12 | 0.07 x 1.7 x 2.39 | 0 | 7, 24, 300 | y = 0 is the glowing face; wires go 1.7 m up. At y 4.9 they reach 6.6 |
| `lamp_panel` | 192 / 24 / 10 | 0.6 x 0.01 x 1.2 | -0.01 | 7, 24, 200 | y = 0 is the ceiling |
| `exit_sign` | 254 / 56 / 16 | 0.33 x 0.29 x 0.13 | -0.29 | 9, 30, 160 | y = 0 is the ceiling. Two faces, +z and -z |
| `sprinkler`, `sprinkler_black` | 3 468 / 204 / 14 | 0.14 x 0.77 x 6.02 | -0.17 | 7, 26, 200 | y = 0 is the pipe middle; hangers 0.6 m up, heads down |
| `smoke_pipe` | 2 168 / 20 / 12 | 0.04 x 1.73 x 6 | -1.13 | 6, 20, 90 | Air-sampling pipe with capillary drop; y = 0 pipe middle |
| `camera_dome` | 950 / 432 / 262 | 0.13 x 0.1 x 0.13 | -0.1 | 5, 16, 60 | y = 0 is the ceiling |
| `cablelabel` | 132 / 72 / 48 | 0.06 x 0.03 x 0.03 | -0.01 | 3, 8, 20 | Flag tag for one cable along z |

Middle of each group of eight racks and a coolant unit: z = rowZ - 14.4 b - 3 and - 9. Middle of a cross aisle: z = rowZ - 14.4 b - 13.2.

## plant_in

| Model | Triangles 0 / 1 / 2 | Size x, y, z (m) | Lowest y | Change-over | What to know |
|---|---|---|---|---|---|
| `ups` | 22 682 / 968 / 330 | 5 x 2.03 x 0.95 | 0 | 9, 30, 200 | 2 MW. Front +z. Five power sections, touch screen, green light bar |
| `battery` | 15 056 / 186 / 44 | 0.65 x 2.1 x 0.62 | 0 | 7, 22, 160 | Front +z. Pitch 0.67 m in a row |
| `battery_open` | 15 056 / 328 / 274 | 0.65 x 2.1 x 0.62 | 0 | 8, 24, 160 | Same cabinet; part `door` turns about y (0 shut, -1.9 open) |
| `switchboard` | 25 858 / 932 / 648 | 6.02 x 2.31 x 1.66 | 0 | 9, 30, 200 | 4,000 A. Front +z. One breaker is drawn out 0.45 m, so keep 1.1 m free. The main breaker is the section at x about -2.5 |
| `ats` | 4 402 / 142 / 140 | 1.1 x 2.3 x 1.04 | 0 | 8, 26, 160 | Front +z |
| `pdu` | 8 802 / 340 / 96 | 1.5 x 2 x 0.93 | 0 | 7, 24, 160 | Front +z |
| `busduct` | 1 292 / 216 / 12 | 0.46 x 3.47 x 6.11 | 3.03 | 9, 28, 200 | Plain 6 m length for runs |
| `busduct_wall` | 1 598 / 228 / 24 | 0.46 x 3.52 x 6.11 | 2.98 | 9, 28, 200 | The length that comes through a wall: plate and red fire seal at -z |
| `busduct_short` | 584 / 84 / 12 | 0.46 x 3.47 x 2.3 | 3.03 | 9, 28, 200 | 2.19 m, closes the run below |
| `busduct_drop` | 1 712 / 176 / 44 | 0.5 x 4.2 x 5.95 | 2.3 | 9, 28, 200 | From -z to a drop at z = 2.61, foot at y 2.3 on the switchboard |
| `cabletray_big` | 17 436 / 440 / 24 | 0.8 x 3.51 x 6 | 2.99 | 8, 26, 200 | 0.6 m ladder tray, seven triple groups of 500 kcmil |
| `cabletray_drop` | 31 832 / 560 / 36 | 0.8 x 4.22 x 5.79 | 2.28 | 8, 26, 200 | Cables go down at z = 2.67, ends at y 2.28 |
| `fanwall` | 61 368 / 5 804 / 550 | 4.3 x 4.53 x 1.64 | 0 | 10, 34, 200 | Front +z blows. Width 4.3, height 4.0, then pipes at the top: x = -1.45 supply, -0.95 return, to y 4.5. Filters and coil at the back. Fans turn about **z** |
| `cdu` | 6 318 / 1 374 / 170 | 1.21 x 2.76 x 1.24 | 0 | 7, 24, 160 | Free-standing, 2.3 MW. Front +z. Pipes end at y 2.76: facility water in (-0.38, -0.33) blue, out (-0.38, 0.1) red; rack loop return (0.38, -0.33) red, supply (0.38, 0.1) blue (x, z) |
| `cdu_open` | 33 668 / 10 158 / 2 932 | 1.2 x 2.76 x 1.22 | 0 | 9, 30, 160 | Same box without skins, for teaching. One only: it is heavy at levels 1 and 2 |
| `pump_end` | 7 988 / 2 814 / 1 274 | 2.05 x 1.35 x 0.91 | 0 | 8, 26, 160 | Suction face (-1.05, 0.62, 0), discharge up at (-0.62, 1.22, 0.2) |
| `header` | 12 356 / 3 316 / 272 | 1.76 x 2.66 x 6 | 0 | 9, 30, 200 | DN600 pair along z, middles x = +/-0.52, y 0.95, 0.71 m over the insulation. Supply -x blue, return +x red. Risers to y 2.65 at z = -1.3 and -0.6 |
| `header_end` | 2 784 / 816 / 270 | 1.76 x 1.07 x 0.23 | 0.24 | 7, 24, 160 | Domed caps, pipe comes from -z |
| `header_elbow` | 3 936 / 872 / 264 | 2.42 x 1.31 x 2.43 | 0 | 9, 30, 200 | From -z round to +x, radius 1.3 |
| `valve_big` | 3 012 / 1 386 / 408 | 0.95 x 1.87 x 1.2 | 0 | 8, 26, 160 | In a line along z, y 0.95 |
| `tank_buffer` | 9 624 / 3 182 / 362 | 2.2 x 3.45 x 1.63 | 0 | 9, 30, 200 | Nozzles at x = +/-1.1, y 0.95 and 2.55 |
| `dosing` | 5 268 / 1 308 / 830 | 1.5 x 1.93 x 0.85 | 0 | 7, 24, 120 | Front +z |
| `vfd` | 10 484 / 528 / 252 | 3.6 x 2.4 x 0.54 | 0 | 8, 26, 160 | Six pump drives on a wall. Front +z |
| `leakpanel` | 2 516 / 26 / 26 | 0.65 x 3 x 0.17 | 0 | 6, 20, 80 | On a wall: back at z = 0 |

Fans: `zfan0` to `zfan7`, pivots (1.055 (i - 1.5), 0.76 + 1.66 j, 0.55), i = 0..3, j = 0..1, number i + 4 j.

`busduct` hangers reach y 6.5; the power room's ceiling is at 6.9.

## rooms

| Model | Triangles 0 / 1 / 2 | Size x, y, z (m) | Lowest y | Change-over | What to know |
|---|---|---|---|---|---|
| `odf` | 126 258 / 1 852 / 838 | 0.9 x 2.6 x 0.45 | 0 | 5, 18, 120 | Front +z. Pitch 0.92 m. Yellow trunks leave at the top to y 2.6 |
| `mmr_cage` | 1 698 / 342 / 342 | 3.07 x 3 x 0.14 | 0 | 8, 26, 120 | Front +z, pitch 3.0 m. Part `door` |
| `router` | 47 886 / 810 / 202 | 0.6 x 2.65 x 1.1 | 0 | 5, 18, 120 | Front +z, pitch 0.65 m |
| `spine` | 94 014 / 1 494 / 472 | 0.8 x 2.7 x 1.2 | 0 | 5, 18, 140 | Front +z. Ten switches, 64 ports each. 0.8 m wide, so three of them fill four rack places |
| `splicebox` | 10 372 / 282 / 78 | 0.58 x 1.47 x 0.23 | 0.59 | 5, 18, 80 | On a wall. Part `door` |
| `fibre_entry` | 29 896 / 4 754 / 1 050 | 2.85 x 2.56 x 0.29 | 0.19 | 7, 22, 80 | On a wall, cables go up at x about 1.4 |
| `portal` | 3 980 / 1 442 / 720 | 1.51 x 2.3 x 1.52 | 0 | 8, 26, 120 | Lobby side +z. The booth is 2.3 m high and the opening 2.5 |
| `turnstile` | 1 472 / 504 / 264 | 0.99 x 1.01 x 1.31 | 0 | 7, 24, 120 | People walk to -z. One lane; pitch 0.82 m, neighbours share a cabinet |
| `scanner_body` | 2 568 / 130 / 80 | 1.03 x 2.25 x 0.7 | 0 | 7, 24, 100 | Walk along z, 0.76 m clear |
| `scanner_bag` | 6 952 / 512 / 168 | 3.09 x 1.86 x 0.91 | 0 | 7, 24, 100 | Bags go to +x. People on +z, officer on -z |
| `reader_badge` | 72 / 12 / 0 | 0.09 x 0.14 x 0.03 | -0.07 | 3, 10, 40 | On a wall, y = 0 is its middle (put at 1.15) |
| `reader_iris` | 844 / 26 / 12 | 0.2 x 0.26 x 0.06 | -0.13 | 3.5, 12, 40 | On a wall, y = 0 is its middle (put at 1.5) |
| `desk_reception` | 8 442 / 604 / 120 | 3.24 x 1.28 x 0.89 | 0 | 7, 24, 120 | Visitors on +z, staff on -z |
| `sofa` | 8 780 / 2 092 / 48 | 2.16 x 0.84 x 0.87 | 0 | 7, 24, 120 | Front +z |
| `plant_pot` | 3 620 / 1 136 / 556 | 1.56 x 1.89 x 1.74 | 0 | 7, 22, 120 | Turn it freely |
| `lockers` | 5 846 / 96 / 96 | 1.2 x 1.99 x 0.49 | 0 | 6, 20, 100 | Front +z, twelve doors |
| `bench` | 704 / 192 / 96 | 1.5 x 0.45 x 0.4 | 0 | 7, 22, 100 | Long side x |
| `tv_wall` | 164 / 40 / 40 | 6.12 x 3.46 x 0.11 | 0 | 14, 40, 160 | On a wall. Screens y 0.9 to 3.4. Its figures follow the narration |
| `desk_ops` | 5 150 / 520 / 268 | 2.86 x 1.58 x 1.12 | 0 | 7, 22, 100 | Operator sits on +z and looks to -z |
| `chair_office` | 9 710 / 2 232 / 144 | 0.69 x 1.29 x 0.73 | 0 | 6, 20, 90 | Faces +z. For a desk at (x, z) turned PI: (x, z - 0.78), turn 0 |
| `whiteboard` | 422 / 26 / 26 | 2.04 x 1.25 x 0.09 | 0.87 | 7, 20, 90 | On a wall, real height |
| `door_steel` | 1 912 / 196 / 136 | 1.42 x 2.2 x 0.46 | 0 | 7, 24, 140 | Opening 1.05 x 2.2. Part `leaf` |
| `door_double` | 2 588 / 272 / 176 | 2.27 x 2.67 x 0.46 | 0 | 7, 24, 140 | Opening 1.9 x 2.5. Parts `leafL`, `leafR` |
| `door_double_wide` | 2 588 / 272 / 176 | 2.96 x 2.87 x 0.46 | 0 | 7, 24, 140 | Opening 2.6 x 2.7. Same parts |
| `door_slide` | 676 / 164 / 68 | 2.3 x 2.4 x 0.51 | 0 | 7, 24, 120 | Glass, opening 1.8 x 2.4. Parts `slideL`, `slideR` |
| `door_roll` | 5 296 / 546 / 252 | 3.63 x 4 x 0.34 | -0.04 | 9, 30, 160 | Opening 2.75 x 3.05, seen from +z. Part `curtain` |
| `dock_leveller` | 874 / 132 / 132 | 2.68 x 0.32 x 2.91 | -0.31 | 7, 24, 120 | y = 0 is the floor; outer edge -z |
| `pallet` | 572 / 120 / 12 | 1.2 x 0.14 x 1 | 0 | 6, 20, 100 |  |
| `pallet_rack` | 9 402 / 2 576 / 308 | 2.94 x 3.6 x 1.12 | 0 | 8, 26, 140 | Long side x |
| `crate_rack` | 2 198 / 374 / 302 | 1.08 x 2.62 x 1.6 | 0 | 7, 24, 140 | A rack in its crate. Front +z |
| `lift_rack` | 2 538 / 562 / 132 | 0.74 x 1.93 x 2.08 | 0 | 7, 24, 120 | Handle -z, load on +z |
| `toolcart` | 3 036 / 240 / 24 | 0.84 x 1.09 x 0.49 | 0 | 5, 18, 90 | Front +z |
| `ladder` | 1 870 / 384 / 132 | 0.65 x 2.01 x 1.27 | 0 | 7, 22, 100 | Goes up towards -z |
| `extinguisher` | 1 760 / 452 / 144 | 0.24 x 1.16 x 0.23 | 0.62 | 5, 16, 70 | On a wall, real height |
| `firealarm` | 392 / 76 / 24 | 0.14 x 1.11 x 0.07 | 1.12 | 5, 16, 70 | On a wall, real height |
| `sign_lobby`, `sign_secure`, `sign_ops`, `sign_meet`, `sign_hall`, `sign_cooling`, `sign_battery`, `sign_power`, `sign_network`, `sign_dock`, `sign_storage`, `sign_staff`, `sign_toilet` | 118 / 14 / 14 | 0.35 x 0.25 x 0.01 | -0.13 | 6, 20, 70 | On a wall, y = 0 is the middle (put at 1.6). The shell already draws its own signs at the main doors |

## Parts that move

Pivots are in the model's own axes. Every part is drawn shut at zero.

| Model | Parts and pivots |
|---|---|
| `contain_door` | `leafL` (-0.478, 0.012, 0.085); `leafR` (0.478, 0.012, 0.085) |
| `battery_open` | `door` (-0.319, 0.086, 0.273) |
| `mmr_cage` | `door` (-0.48, 0.02, 0) |
| `splicebox` | `door` (-0.292, 1.45, 0.2) |
| `portal` | `doorIn` (0, 0, 0); `doorOut` (0, 0, 0) |
| `turnstile` | `wingL` (-0.325, 0, 0); `wingR` (0.325, 0, 0) |
| `door_steel` | `leaf` (-0.475, 0.006, 0.13) |
| `door_double` | `leafL` (-0.9, 0.006, 0.13); `leafR` (0.9, 0.006, 0.13) |
| `door_double_wide` | `leafL` (-1.25, 0.006, 0.13); `leafR` (1.25, 0.006, 0.13) |
| `door_slide` | `slideL` (-0.437, 0.012, 0.2); `slideR` (0.437, 0.012, 0.2) |
| `door_roll` | `curtain` (0, 0, 0.09) |

- **Double doors:** the push bars are on +z, so they open away from you, to -z: `leafL` + 1.4, `leafR` - 1.4 rad about y. The other signs open them to +z.
- **`door_steel`:** `leaf` + 1.4 opens to -z, - 1.4 to +z.
- **Cabinets and cage** (`door`): always negative, about - 1.9 for `battery_open` and `splicebox`, - 1.3 for `mmr_cage`.
- **Sliding** (`slideL`, `slideR`, `contain_door`): move along x, left leaf to -x, right leaf to +x, 0.9 m.
- **Portal**: `doorIn` is the lobby door (+z), `doorOut` the inner one. Turn about y by 0.95 rad, either way; the leaf goes behind the fixed glass. Open one, shut it, then open the other.
- **Turnstile**: `wingL` + 1.5, `wingR` - 1.5 rad about y: the wings fold away from the person.
- **Dock door**: `curtain` goes straight up in y by 2.9 m. It does not bend, so it needs wall up to y 6, or hide it once it is up.

## Suggested places

World metres, ready to paste. Checked by script against the room walls, all racks and the machines in `inside.js`: nothing overlaps except things meant to (turnstiles and cage lengths share a post, chairs are pushed in). The four rooms were then built from this list and photographed along the story's own camera lines.

```js
export const PLACES = { // [model, x, y, z, turn in degrees]
  lobby: [
    ['portal', 40.45, 0, -3.2, 90],
    ['portal', 40.45, 0, 3.2, 90],
    ['reader_badge', 40.72, 1.15, -2.2, 90],
    ['reader_iris', 40.72, 1.5, -2.2, 90],
    ['reader_badge', 40.72, 1.15, 4.2, 90],
    ['reader_iris', 40.72, 1.5, 4.2, 90],
    ['desk_reception', 43.6, 0, 0.4, 90],
    ['turnstile', 42.9, 0, 3.61, 90],
    ['turnstile', 42.9, 0, 2.79, 90],
    ['sofa', 48.2, 0, 9.2, 180],
    ['sofa', 46.2, 0, 11.6, 90],
    ['sofa', 50.2, 0, 11.6, -90],
    ['plant_pot', 42.2, 0, 16.9, 0],
    ['plant_pot', 53.6, 0, -16.6, 0],
    ['plant_pot', 42.2, 0, -16.9, 0]
  ],
  secure: [
    ['door_slide', 33.35, 0, 0, 90],
    ['scanner_body', 36.9, 0, -0.6, 90],
    ['scanner_bag', 36.6, 0, 2.5, 180],
    ['lockers', 33.75, 0, -3.4, 90],
    ['lockers', 33.75, 0, -4.6, 90],
    ['lockers', 33.75, 0, -5.8, 90],
    ['bench', 35.1, 0, -4.6, 90],
    ['reader_badge', 33.51, 1.15, 1.35, 90],
    ['extinguisher', 40.28, 0, 6.4, -90],
    ['firealarm', 40.28, 0, 5.9, -90]
  ],
  ops: [
    ['door_steel', 22.6, 0, 1.95, 0],
    ['tv_wall', 27.4, 0, 18.37, 180],
    ['desk_ops', 24.2, 0, 13.4, 180],
    ['desk_ops', 27.4, 0, 13.4, 180],
    ['desk_ops', 30.6, 0, 13.4, 180],
    ['desk_ops', 24.2, 0, 9.4, 180],
    ['desk_ops', 27.4, 0, 9.4, 180],
    ['desk_ops', 30.6, 0, 9.4, 180],
    ['chair_office', 24.2, 0, 12.62, 0],
    ['chair_office', 27.4, 0, 12.62, 12],
    ['chair_office', 30.6, 0, 12.62, 0],
    ['chair_office', 24.2, 0, 8.62, -14],
    ['chair_office', 27.4, 0, 8.62, 0],
    ['chair_office', 30.6, 0, 8.62, 0],
    ['whiteboard', 21.62, 0, 7.5, 90],
    ['plant_pot', 32.2, 0, 3.1, 0]
  ],
  meet: [
    ['door_steel', 17.45, 0, -23, -90],
    ['odf', 14, 0, -28.2, 0],
    ['odf', 14.92, 0, -28.2, 0],
    ['odf', 15.84, 0, -28.2, 0],
    ['odf', 16.76, 0, -28.2, 0],
    ['fibre_entry', 6.22, 0, -29.5, 90],
    ['splicebox', 6.22, 0, -31.6, 90],
    ['splicebox', 6.22, 0, -32.4, 90],
    ['splicebox', 6.22, 0, -33.2, 90],
    ['mmr_cage', 12.75, 0, -33.5, 0],
    ['mmr_cage', 15.75, 0, -33.5, 0],
    ['mmr_cage', 11.2, 0, -35.1, -90],
    ['mmr_cage', 11.2, 0, -38.1, -90],
    ['router', 12.3, 0, -36.6, 0],
    ['router', 12.95, 0, -36.6, 0],
    ['router', 13.6, 0, -36.6, 0],
    ['router', 15.1, 0, -36.6, 0],
    ['router', 15.75, 0, -36.6, 0],
    ['router', 16.4, 0, -36.6, 0]
  ],
  doors: [
    ['door_double_wide', 44, 0, -46.95, 0],
    ['door_double_wide', 21, 0, -46.95, 0],
    ['door_double_wide', 80, 0, -46.95, 0],
    ['door_double', 63, 0, -46.95, 0],
    ['door_double', 31.35, 0, -109, 90],
    ['door_double', 69.75, 0, -60, 90]
  ],
  hall: [
    ['spine', 53.8, 0, -80.8, -90],
    ['spine', 53.8, 0, -81.6, -90],
    ['spine', 53.8, 0, -82.4, -90],
    ['crate_rack', 49.5, 0, -110.6, 0],
    ['crate_rack', 51.1, 0, -110.6, 0],
    ['pallet', 52.7, 0, -110.6, 0],
    ['lift_rack', 47.2, 0, -110.2, 0],
    ['ladder', 54.9, 0, -110.8, 0]
  ],
  plant: [
    ['toolcart', 20.5, 0, -71, 90],
    ['ladder', 16.6, 0, -83, 0],
    ['ats', 70.42, 0, -78, 90],
    ['ats', 70.42, 0, -79.2, 90],
    ['ats', 70.42, 0, -80.4, 90],
    ['ats', 70.42, 0, -81.6, 90],
    ['pdu', 70.4, 0, -85, 90],
    ['pdu', 70.4, 0, -86.7, 90]
  ]
};
```

- **Lobby.** The guide walks to the portal at z = -3.2, so the turnstiles stand in front of the other one. If the sofas are in the way of a camera, leave them out first.
- **Secure.** The guide's path [38.9, -1.4] to [35.4, 0] crosses the metal detector at a slant and would clip its side. Walk [38.9, -0.6], [36, -0.6], [35.4, 0] instead. The bag scanner is south of the line, so the camera at (39.3, 2) sees past it.
- **Operations.** The back row's screens cover the lowest part of the video wall from the door. From between the rows, for example camera (25.7, 1.7, 10.6) looking at (27.4, 1, 13.2), the whole wall is clear.
- **Meet-me room.** The cable entry and the splice cabinets are on the west wall, the frames where the guide points (14.2, 1.7, -28), the carriers' cage behind them with the routers in it.
- **Hall.** The three `spine` racks replace four server racks in the outer east row: x = 53.8, bay 2, i = 0 to 3. Leave those four out. They stand where the "switch" shot looks.
- **Hall, north end.** There is no dock or store in the plan, so the crated racks and the rack mover stand in the free strip beyond the last bay (z below -107.5), clear of the door at x = 31.35.
- **No place yet:** `door_roll`, `dock_leveller`, `pallet_rack`, `cdu`, `cdu_open`, `battery_open`, `valve_big`, `header_elbow`, and the signs. `cdu_open` and `battery_open` suit a close-up or a studio shot.
