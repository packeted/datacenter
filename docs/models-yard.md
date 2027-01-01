# Yard and grid models

Two bundles: `yard` (`models/yard.mjs`, `models/_yard_wet.mjs`) and `grid` (`models/grid.mjs`, `models/_grid_sub.mjs`, `models/_grid_line.mjs`, `models/_grid_gas.mjs`). Shared helpers are in `models/_power.mjs`. Files that start with `_` are not built on their own.

Metres, y up, ground at y = 0. "Turn" is the rotation about y: a turn a sends the model's +x to (cos a, 0, -sin a). Triangles are given for levels 0 / 1 / 2. **(w)** marks a size that was worked out, not found in a source.

## Before you place them

1. **Chiller: the pipe end is +x.** It must point at the building. North row: turn -PI/2. South row: turn +PI/2. `campus.js` has these two the other way round at the moment.
2. **Rack: the supply pipe is at z = -0.55 and should be on the chiller side.** North rack: turn 0. South rack: turn PI.
3. **Use `piperack_ch`, not `piperack`, beside the chillers.** It is 6.76 m long, the chiller spacing. Put its middle at the same x as each chiller. Its frame then stands halfway between two chillers, and no branch pipe meets a column. `piperack` has a 6 m bay and will collide with some branches.
4. **`chiller_link` joins the two.** Same place and turn as the chiller. It expects the rack's middle line 10.9 m from the chiller's middle, which is what `plan.js` has (206.5 - 195.6).
5. **Battery is 8.8 m long in x.** At the 4.7 m spacing in `campus.js` the units overlap. Turn them PI/2, which leaves 3.05 m between them, or space them 11 m apart in x.
6. **The first 345 kV tower in `plan.js` (-800, -640) stands within about 10 m of the middle entrance frame (-792, -634).** The frames also expect the wires from -z, and the line leaves to the west. A first tower at about (-792, -730), then the turn west, would fit.
7. **The bare wires inside the substation are in `bay_wires`**, one for each bay. Without it the equipment stands unconnected. Also add `mainbus` and `lvbus`. Places are in the substation table.

Parts named `fan1`... turn about y. At levels 1 and 2 the fans are drawn into `body`, and each fan part is a single invisible speck, because the loader would otherwise use the close version.

`ups_cont` was not made. The evidence has the UPS and its batteries indoors.

## yard: cooling

| Model | Triangles | Size (x, y, z) | Change-over |
|---|---|---|---|
| `chiller` | 61 418 / 4 870 / 496 | 15.3 x 3.48 x 2.5 with pipes; machine 13.9 x 2.2 x 2.58 | 42, 150 |
| `chiller_cover` | 712 / 192 / 12 | 12.9 x 3.2 x 4.5 | 42, 150 |
| `chiller_link` | 4 136 / 1 184 / 356 | 3.65 long | 24, 80 |
| `drycooler` | 30 614 / 3 058 / 554 | 12.85 x 2.79 x 2.9 | 42, 150 |
| `tower` | 8 006 / 2 971 / 622 | 4.27 x 6.83 x 7.34 | 45, 170 |
| `tower_open` | 8 872 / 3 248 / 914 | same | 60, 200 |

**chiller.** 1.76 MW (500 tons), 24 fans, twin screw compressors. Long side +z, controls at -x, water at +x. Stands on a steel frame 0.9 m high **(w)**, so the top is at 3.48 m; shadows at Abilene give 3.5 to 3.9 m. Spacing 6.76 m.
- Water flanges, open faces at x = 8.11, y = 1.49: supply (blue) z = -0.42, return (red) z = +0.42. Pipe 219 mm.
- Power: four conduits from the ground at (-7.06, 0, 0.35).
- Fans: `fan1`..`fan24`, pivots (-5.52 + i, 3.355, z) for i = 0..11, odd numbers z = +0.54, even numbers z = -0.54.

**chiller_cover.** The sheet that closes the gap between two chillers, level with the fan decks, as seen at Abilene from 2026. Middle of the gap, same turn as the chillers. Its legs and colour are **(w)**.

**drycooler.** Flat bed, 16 fans of 910 mm, water only. For comparison. Water at +x: open faces near x = 6.84, y = 0.75, z = -0.45 (out) and +0.45 (in). Fans `fan1`..`fan16`, pivots (-5.206 + 1.4875 i, 2.66, +/-0.6).

**tower / tower_open.** One evaporative cell of 1 394 nominal tons, shown only as the alternative. Louvres on +z and -z. Cells stand side by side at 4.27 m in x. `tower_open` has the +x side off and labels for the fill, the drift eliminators and the basin. Part `fan1`, pivot (0, 6.2, 0). Cold water out at (-2.58, 0.62, 1.5), hot water in at (-2.74, 0.5, 2.8).

## yard: power

| Model | Triangles | Size (x, y, z) | Change-over |
|---|---|---|---|
| `genset` | 19 214 / 4 674 / 124 | 14.6 x 8.96 x 4.5 (stairs to z = 2.96) | 40, 150 |
| `genset_open` | 45 882 / 13 120 / 124 | same | 60, 200 |
| `padmount` | 5 324 / 608 / 52 | pad 3.96 x 2.74; top 2.03 | 22, 80 |
| `unitsub` | 11 620 / 696 / 252 | 4.9 x 3.37 x 4.6 | 26, 90 |
| `eroom` | 12 232 / 2 972 / 972 | 15.5 x 4.25 x 6.1 | 40, 140 |
| `mvswitch` | 10 792 / 516 / 78 | 6.0 x 3.2 x 4.1 | 28, 100 |
| `battery` | 11 880 / 1 690 / 88 | 8.8 x 3.17 x 2.0 | 32, 120 |

**genset.** 2.75 MW diesel in a sound enclosure on its own fuel tank. Doors, stairs and platform on +z. The radiator blows out at +x: keep that end clear. Air intake and cable box at -x, cables at about (-7.15, 0, -0.6). Fuel filler on +z at x = 5.9. Spacing 6.1 m. Stack outlet at x = 2.5, 8.6 m up **(w)**.

**genset_open.** The same with the +z panels off: engine, generator, batteries, radiator.

**padmount.** 3 MVA, 34.5 kV to 480 V, dark green. Doors on +z, high voltage on the left, low voltage on the right. Fins on the other sides. Cables come up through the pad under the doors. Spacing 5.95 m or more.

**unitsub.** Liquid-filled unit substation. Front +z. High-voltage box at -x. The bus duct leaves at +x, goes back and ends in a wall flange at about (1.35, 3.15, -3.0), so the wall stands at z = -3.0.

**eroom.** Electrical room on piers, floor at 0.95 m. Doors, stairs and air conditioners on +z, bus and tray entries on -z. Layout of openings **(w)**.

**mvswitch.** Five sections of 34.5 kV metal-clad switchgear in an outdoor case, 1.067 m each. Front +z. Cables from below. Needs 2 m clear in front.

**battery.** One 3.9 MWh unit. Doors on +z, control cabinet at the +x end, cables from the ground at (3.7, 0, -0.3). Needs about 2.4 m clear in front **(w)**.

## yard: pipes, pumps, tanks, water

| Model | Triangles | Size (x, y, z) | Change-over |
|---|---|---|---|
| `piperack_ch` | 7 486 / 1 080 / 156 | bay 6.76 x 3.4 x 3.06 | 26, 90 |
| `piperack` | 7 462 / 1 080 / 156 | bay 6.0 x 3.4 x 3.06 | 26, 90 |
| `rack_end` | 4 908 / 1 656 / 392 | 0.84 long | 26, 90 |
| `rack_frame` | 576 / 108 / 72 | one frame | 26, 90 |
| `pipe_corner` | 8 520 / 1 064 / 656 | 4.5 x 3.4 x 4.5 | 26, 90 |
| `pipe_elbow` | 3 560 / 740 / 220 | 2.0 x 1.5 x 2.0 | 24, 80 |
| `pumpskid` | 23 980 / 7 760 / 1 360 | 7.0 x 2.6 x 3.7 | 26, 90 |
| `tank_expansion` | 14 958 / 5 629 / 579 | 3.7 across, 11.0 to the top of the shell | 40, 160 |
| `vessel` | 2 630 / 1 012 / 348 | 3.2 x 3.3 x 1.9 | 22, 70 |
| `watertank` | 11 138 / 4 203 / 459 | 14.5 across, 9.35 to the roof peak | 50, 200 |
| `pumphouse` | 2 232 / 708 / 238 | 13.6 x 3.9 x 5.1 | 36, 140 |
| `watertreat` | 6 414 / 1 938 / 996 | 8.0 x 3.3 x 4.0 | 26, 90 |
| `num_0`..`num_9`, `num_CH`, `num_GEN`, `num_TX`, `num_SW`, `num_ER`, `num_BESS`, `num_P` | 2 | 0.2 high | 30, 60 |

**Rack.** Runs along x, open at both ends so that bays join.

| Pipe | Radius with insulation | y | z |
|---|---|---|---|
| Chilled water supply, DN600 | 0.355 | 1.07 | -0.55 |
| Chilled water return, DN600 | 0.355 | 1.07 | +0.55 |
| Fan wall supply, DN300 | 0.212 | 2.84 | +0.30 |
| Fan wall return, DN300 | 0.212 | 2.84 | +0.86 |
| Cable tray, 0.6 wide | | 2.62 | -0.55 |

Columns at z = +/-1.28. The frame is at x = 0 in `piperack` and at x = -3.38 in `piperack_ch`. The real site has low supports only; the upper deck and all pipe sizes are **(w)**. Supply arrows point to +x, return arrows to -x.

**rack_end.** Closes the rack with domed caps. Its x = 0 meets the +x end of the last bay; turn PI for the other end (the two z sides then change places, which does not show).

**pipe_corner.** In at x = -3 heading +x, out at z = +3 heading +z. A pipe at z = d on the way in leaves at x = -d.

**pipe_elbow.** Open flange faces at (-1.5, 1.07, 0) and (0, 1.07, 1.5).

**pumpskid.** Three 150 kW pumps. Flanges at x = 3.5: suction (y 0.87, z -1.35), delivery (y 2.35, z -0.55), pipe radius 0.165. Front +z. Sizes **(w)**.

**tank_expansion.** The silver tanks in the courts, 11 m high (measured 10 to 12). Pipe flanges on +z, about z = 2.95, y = 0.95, x = -0.5 (return) and +0.5 (supply). Ladder at +x. What the real ones hold is not documented.

**vessel.** A small bladder tank with an air separator and a glycol feeder, for plant rooms.

**watertank.** About 370 000 US gallons **(w)**. Outlet on +z, going into the ground. Pairs 20 m apart or more.

**num_...** Loose number plates, so that identical machines can carry their own numbers. Middle at 0, facing +z. For a chiller, about 2 cm in front of the cabinet.

## grid: substation

Line side -z, transformer side +z, phases A, B, C at x = -4.57, 0, +4.57 (15 ft). Live parts 6.1 m up. Distances below are z from the north fence, as in `campus.js`.

| Model | Triangles | Size (x, y, z) | Place | Connections |
|---|---|---|---|---|
| `deadend` | 47 022 / 7 848 / 3 480 | 23.1 x 30.4 x 7.7 | 24 | Line wires at y 22.07, z -4.48, x -6.1, 0, 6.1. Lightning wires at y 28.9, x +/-10.2. Loops to the yard at y 19.1, z 0 |
| `disconnect_345` | 48 280 / 8 084 / 864 | 10.6 x 7.1 x 4.9 | 44, 78 | y 6.16, z -2.13 and +2.4 |
| `disconnect_345_open` | same | top 10.2 | | The same with the blades up |
| `ct_vt` | 26 676 / 3 792 / 1 248 | 10.0 x 6.25 x 0.9 | 50 | y 6.25 |
| `breaker_345` | 57 210 / 8 308 / 1 920 | 12.3 x 5.54 x 3.8 | 60 | Poles at x -3.658, 0, 3.658; y 5.53, z +/-1.67 |
| `buswork` | 45 234 / 7 302 / 1 068 | 13.2 x 6.3 x 20.2 | 96 | Tubes along z at y 6.2, ends at z +/-10 |
| `mainbus` | 47 412 / 10 542 / 4 872 | 50 x 11.2 x 11.6 | 96 | Tubes along x at y 11.1; one piece a bay, 50 m |
| `arrester` | 28 392 / 3 972 / 876 | 10.3 x 6.16 x 1.2 | 112 | y 6.18 |
| `xfmr_main` | 128 104 / 16 176 / 1 830 | 15.7 x 9.06 x 11 with its oil pit | 130 | High voltage y 9.07, z -0.7, x -2.9, 0, 2.9. Low voltage tubes y 6.0, x -1, 0, 1, ending at z 5.9 |
| `lvbus` | 25 326 / 5 946 / 656 | 5.4 x 6.0 x 5.2 | 140 | Tubes meet the transformer's at z -4.2. Cables go down at z 0.62 |
| `bay_wires` | 15 816 / 4 656 / 1 608 | 12.4 x 19 x 105 | 77 | All wires of one bay, for exactly these distances |
| `firewall` | 1 124 / 324 / 132 | 0.9 x 9.56 x 14.2 | | |
| `controlhouse` | 5 106 / 1 378 / 244 | 19 x 4.6 x 6 (aerial to 7.4) | | Doors +z, cable trench -z |
| `lightningmast` | 850 / 228 / 142 | 24.4 high | | |

Change-over 60, 220 for most; 70, 260 for `deadend`, `mainbus` and `bay_wires`.

- `xfmr_main`: 180/240/300 MVA, 345/34.5 kV. Parts `body` and `firewall` (at x = 8.9). Oil tank at +x, controls and tap changer at -x. Use the separate `firewall` at x = -8.9 for the first transformer. No outline drawing was found, so its proportions are **(w)** within 12 x 8 x 9.5 m.
- `ct_vt` has voltage transformers only. The current transformers sit round the breaker's bushings, as is normal for this type.
- `breaker_345` follows a maker's outline drawing. The 2.69 m posts follow the standard size for 1 300 kV. Phase spacing, bus height and steelwork are **(w)**.
- `mainbus` has stands at x = -25, -8.33 and +8.33. The last bay needs something at its +25 end.
- For more bays, keep 50 m between bay middles.

## grid: lines

Wire attachment points as [height, sideways offset z], with the line along x. They equal the defaults in `campus.js`. The build does not pass them on.

- `tower345`: `[[24,7],[24,-7],[32,8.5],[32,-8.5],[40,7],[40,-7],[46,5],[46,-5]]`. The last two are lightning wires. Each of the other six is a pair of wires 0.46 m apart: add +/-0.229 to the offset for two.
- `pole138`: `[[19,2.4],[22.4,2.4],[25.8,2.4],[28,0]]`. The last is the lightning wire.
- `pole_dist`: `[[10.02,-1.07],[10.67,0],[10.02,1.07],[8.55,0.2]]`. The last is the neutral.

| Model | Triangles | Size | Change-over | Spacing |
|---|---|---|---|---|
| `tower345` | 54 518 / 5 528 / 2 968 | 46.2 high, 17.6 wide, feet 9.1 apart | 160, 700 | 250 to 350 m |
| `pole138` | 27 504 / about 4 800 / 156 | 28 high | 120, 500 | 150 to 200 m |
| `pole_dist` | 4 356 / 1 418 / 450 | 10.67 high | 45, 180 | 60 to 90 m |
| `windturbine` | 8 002 / 2 059 / 542 | hub 89 m, rotor 127 m | 600, 2500 | 400 m or more |

- `tower345`: lattice, two circuits, 18 discs a string. Member sizes and arm lengths **(w)**.
- `pole_dist`: transformer on -z, 50 kVA.
- `windturbine`: faces +z. Part `rotor`, pivot (0, 89, 4.6), turns about z; seen from the front it goes clockwise, so `rotation.z` must get smaller, up to about 13 turns a minute **(w)**. Tower and nacelle sizes **(w)**. Door on +z.

## grid: gas

| Model | Triangles | Size (x, y, z) | Change-over |
|---|---|---|---|
| `turbine_gas` | 41 516 / 15 045 / 2 166 | 46.1 x 24 x 22.3 | 90, 350 |
| `gasyard` | 49 328 / 15 838 / 1 624 | 24.4 x 6.2 x 9 | 50, 200 |
| `stack_gas` | 10 578 / 4 029 / 738 | 24 high | 90, 350 |

- `turbine_gas`: about 35 MW. Stack at -x (x = -20.4), then catalyst housing, turbine, generator, oil cooler at +x. Inlet filter house above the generator. Fuel gas comes out of the ground at (-6.2, 0, 6.0). Generator voltage goes to the control building at z = -10.2. Turn 0 for the west column and PI for the east one puts the stacks on the outside, as at Abilene. At least 36 m between units in z. The stack follows pictures and shadows of the site; the arrangement of the rest is **(w)** from the plan's lengths.
- `gasyard`: gas in at (-12.2, 0, 0), out at (11.9, 0, 0). Two meter runs, two regulator runs, filter, water-bath heater, analyser hut. Gravel is not included. Pressures on the labels and the layout are **(w)**.
