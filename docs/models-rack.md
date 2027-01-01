# The rack, its trays and the chip

Three bundles: `rack` (`models/rack.mjs`, with its neighbours in `models/_side.mjs`), `tray` (`models/tray.mjs`), `chip` (`models/chip.mjs`). Shared shapes, colours and sizes: `models/_hw.mjs`.
Metres. y up, +z front (the cold aisle side), x to the right as seen from the back, so **−x is on the left when you stand in front**. Facts come from `evidence/nvidia.md`; what we worked out ourselves is listed at the end.

## 1. Bundle `rack`

Every piece of the NVL72 rack is drawn **in its own place in the rack**. Put them all at the same position and they fit. For an exploded view, add the offset.

| Model | What | Place in the rack (x, y, z from–to) | Offset to explode | Triangles, levels 0 / 1 / 2 | Level changes at |
|---|---|---|---|---|---|
| `nvl72` | The complete rack, trays in place | ±.299, 0–2.520, ±.688 (body ±.600) | | 323,972 / 5,386 / 504 | 2.4 m, 11 m |
| `frame` | Empty rack: frame, sides, rails, roof, plinth, label E11 | ±.299, 0–2.310, ±.688 | 0, 0, 0 | 10,398 / 352 / 352 | 4, 14 |
| `bezel` | Gold bezel round the trays, RU 10–38 | ±.259, .517–1.802, .330–.383 | 0, 0, +.90 | 1,066 / 192 / 32 | 3, 10 |
| `cables` | Front leads and both side bundles | ±.268, .539–2.314, .382–.506 | 0, 0, +1.20 | 68,096 / 1,828 / 0 | 3, 10 |
| `mgmtswitch` | Both management switches, RU 46 and 47, with small bezel and leads | ±.259, 1.990–2.314, −.248–.520 | 0, +.25, +.70 | 22,340 / 244 / 84 | 3, 10 |
| `powershelf` | One 3U power shelf, **drawn at the lowest place** (RU 4–6) | ±.241, .249–.382, −.515–.389 | 0, 0, +.70 | 8,186 / 72 / 36 | 3, 10 |
| `blanks` | Black cover plates | ±.241, .116–2.249, .300–.382 | 0, 0, +.50 | 784 / 48 / 48 | 3, 10 |
| `busbar` | Copper bus bar, open at the front | ±.021, .228–2.111, −.480–−.396 | 0, 0, −.35 | 5,742 / 48 / 48 | 3, 10 |
| `spine` | The four NVLink cable cartridges | ±.170, .551–1.767, −.529–−.378 | 0, 0, −.70 | 101,744 / 368 / 96 | 3, 10 |
| `manifolds` | Cold (−x, blue) and hot (+x, red), with a socket for each tray | ±.267, .030–2.258, −.560–−.411 | 0, 0, −1.05 | 47,168 / 2,836 / 836 | 3, 10 |
| `ladder` | Steel cross bars that hold the cartridges | ±.223, .527–1.792, −.546–−.530 | 0, 0, −1.30 | 4,004 / 420 / 420 | 3, 10 |
| `whips` | Four power cables from the shelves to the roof | ±.258, .275–2.314, −.555–−.472 | 0, 0, −1.50 | 9,832 / 200 / 0 | 3, 10 |
| `hoses` | Two water hoses above the roof | ±.241, 2.246–2.520, −.539–−.459 | 0, +.40, 0 | 5,504 / 284 / 204 | 3, 10 |
| `rearfins` | Black fins with the copper glowing through | ±.262, .130–2.230, −.624–−.550 | 0, 0, −1.80 | 13,320 / 1,470 / 474 | 3, 10 |

Other shelves: add to y **+.1334** (RU 7), **+1.5557** (RU 39), **+1.6891** (RU 42).
Both were tried in pictures with all 27 trays: everything at zero (`shots/look/hw_together_0.jpg`, `_1.jpg`) and the offsets (`shots/look/hw_exploded.jpg`).
`nvl72` does not hold the real trays and cartridges, only their faces, a dark filling and glowing strips. To take a rack apart, swap it for `frame`, the pieces above and 27 trays.
From the front the swap hardly shows. **From behind it does:** the glowing copper exists only in `nvl72`; the separate `spine` is plain copper, and the steel cross bars of `ladder` become visible. Swap while the visitor stands in front, or put a light behind the fins.

### Where each tray stands

Bottom of the tray, at x = 0 and **z = +.008**. One rack unit (RU) is .04445. Rack unit n starts at .115 + (n − 1) × .04445; the tray lies .0004 above it. Slide a tray out along +z; .82 m takes it clear of the rack.

| RU | Tray | y | RU | Tray | y | RU | Tray | y |
|---|---|---|---|---|---|---|---|---|
| 37 | compute 18 | 1.7156 | 28 | compute 9 | 1.3155 | 19 | switch 1 | .9155 |
| 36 | compute 17 | 1.6712 | 27 | switch 9 | 1.2711 | 18 | compute 8 | .8710 |
| 35 | compute 16 | 1.6267 | 26 | switch 8 | 1.2267 | 17 | compute 7 | .8266 |
| 34 | compute 15 | 1.5823 | 25 | switch 7 | 1.1822 | 16 | compute 6 | .7822 |
| 33 | compute 14 | 1.5378 | 24 | switch 6 | 1.1378 | 15 | compute 5 | .7377 |
| 32 | compute 13 | 1.4933 | 23 | switch 5 | 1.0933 | 14 | compute 4 | .6933 |
| 31 | compute 12 | 1.4489 | 22 | switch 4 | 1.0489 | 13 | compute 3 | .6488 |
| 30 | compute 11 | 1.4044 | 21 | switch 3 | 1.0044 | 12 | compute 2 | .6044 |
| 29 | compute 10 | 1.3600 | 20 | switch 2 | .9599 | 11 | compute 1 | .5599 |

### Where pipes, power and fibre join the NVL72 rack

Exported from `models/rack.mjs` as `HOSE`, `WHIP` and `FIBRE`.

| | x | y | z | |
|---|---|---|---|---|
| Cold water in | −.201 | 2.520 | −.499 | hose end, radius .030, points up |
| Hot water out | +.201 | 2.520 | −.499 | the same |
| Power | −.2445 and +.2445 | 2.314 | −.520 | two cables leave the roof on each side |
| Fibre and network | −.207 and +.207 | 2.314 | +.490 | one bundle on each side: green on the left, yellow on the right |

`cpurack` uses the same points.

### The neighbours

| Model | What | Size (w × h × d) | Triangles 0 / 1 / 2 | Level changes at |
|---|---|---|---|---|
| `netrack` | White network rack: 4 leaf and 2 spine switches, patch panels, finger cable managers, yellow fibre, double doors at the rear | .800 × 2.300 × 1.200 | 199,604 / 3,520 / 60 | 3, 12 |
| `cpurack` | Vera CPU rack: 32 trays, same frame as the NVL72, fins not lit | .600 × 2.294 × 1.200 | 309,636 / 4,662 / 412 | 3, 12 |
| `cdu_row` | Coolant distribution unit, door open | .900 × 2.069 × 1.243 | 49,582 / 4,074 / 282 | 5, 16 |

- `netrack`: fibre leaves at x ±.303, y 2.320, z +.400 (`NETFIBRE` in `_side.mjs`). It has a power shelf at the bottom but no cable to it.
- `cdu_row`, parts `body`, `door`, `fan_pump1`, `fan_pump2`. The door turns about its left hinge and is drawn 112° open: turn it **+112° about y** to close it. The pump parts turn about y by themselves because of their names.
- `cdu_row` pipes end on top at y 2.129, outer radius .0572, z −.360 (`CDUPORT`): building water in x −.315, building water out −.105, to the racks +.105, from the racks +.315.

## 2. Bundle `tray`

Origin: middle of the tray, lowest point at y = 0. Body .438 × .0436 × .766; the face is .494 wide, .501 with its latches. The face rim is at z +.383, handles to +.416; the water plugs at the back reach −.416 and the power clip −.44.
Level changes at 2.2 m and 7 m. The offsets below are exported as `EXPLODE` from `models/tray.mjs` and were tried in pictures.

**`compute`** 105,540 / 5,616 / 146 triangles

| Part | What | Offset |
|---|---|---|
| `chassis` | Steel tray | 0, 0, 0 |
| `drives` | Four flash drives | 0, +.05, +.20 |
| `conn` | Rear edge: NVLink connectors, water plugs, power clip and its long cover | 0, +.06, −.14 |
| `nic_l`, `nic_r` | Network modules, ConnectX-9 | ∓.05, +.10, +.10 |
| `board_l`, `board_r` | Superchips: two Rubin GPUs, one Vera CPU, eight memory modules each | ∓.04, +.13, 0 |
| `dpu` | BlueField-4 module | 0, +.19, +.12 |
| `cold_l`, `cold_r` | Cold plates | ∓.04, +.27, 0 |
| `manifold` | Water distribution block across the middle, with its two hoses | 0, +.40, −.06 |
| `lid` | Lid | 0, +.60, −.30 |
| `face` | Gold face with handles and lights | 0, 0, +.28 |

**`switch`** 53,486 / 4,134 / 74 triangles

| Part | What | Offset |
|---|---|---|
| `chassis` | Steel tray | 0, 0, 0 |
| `mgmt` | Management board with its own cooling loop | 0, +.07, +.13 |
| `board` | Main board, yellow leak-sensing sheet, NVLink connectors | 0, +.10, 0 |
| `chips` | Four NVLink 6 switch chips | 0, +.19, 0 |
| `cold` | Cold plate, copper loops, hoses, water plugs | 0, +.30, 0 |
| `lid` | Lid | 0, +.55, −.30 |
| `face` | Gold face | 0, 0, +.22 |

Hide `lid` to show the inside.

## 3. Bundle `chip`

**`gpu`: the Rubin GPU at ten times life size.** .900 × .750, .045 high without the cold plate, .179 with it. Lies flat on its solder balls. 162,054 / 2,336 / 730 triangles, level changes at 3.5 m and 9 m. Offsets are exported as `EXPLODE` from `models/chip.mjs` and were tried in pictures; lift the whole by .12 so that the balls clear the floor.

| Part | What | Offset |
|---|---|---|
| `balls` | 4,650 solder balls, fewer and larger than life | 0, −.10, 0 |
| `substrate` | Green package board | 0, 0, 0 |
| `caps` | Capacitors | 0, +.07, 0 |
| `frame` | Stiffening ring | 0, +.14, 0 |
| `interposer` | Silicon carrier with bump fields and the fine wires between chips | 0, +.24, 0 |
| `hbm1`–`hbm4`, `hbm5`–`hbm8` | Memory stacks, back row and front row, left to right | 0, +.33, ∓.05 |
| `io_a` | Small chip, left: link to the CPU | −.05, +.36, 0 |
| `die_a`, `die_b` | Compute dies | ∓.015, +.36, 0 |
| `io_b` | Small chip, right: NVLink 6 and PCIe | +.05, +.36, 0 |
| `lid_cold` | Cold plate base, lid cut open to show the channels. **Hide it or lift it to see the silicon** | 0, +.62, −.25 |

- The pattern is shown on top of the silicon, as in NVIDIA's pictures. On the real chip it faces down and the top is plain grey. The guide should say so.
- The layout (two dies, four graphics clusters in each, cache between, memory interfaces along the long edges, die-to-die link in the middle) was read off NVIDIA's Hot Chips 2026 slide. Each die shows 112 small blocks with four bright squares each: 224 SMs and 896 tensor cores in all, as published. What is drawn inside a block is invented.

**`hbm`: one HBM4 stack, front right quarter cut away.** 1.280 × .323 × 1.100: **100 times life size across, 400 times in height**. One base die and 12 memory dies. 73,780 / 12,202 / 916 triangles, level changes at 4 m and 10 m. Copper posts (TSVs) and bumps are drawn far fewer and larger than life; the real stack has more than 20,000 posts and 16,148 bumps.

**`core`: a patch of the compute die, as a diagram.** 1.200 × .285 × .900. **It is not NVIDIA's true floor plan**, and it is not to scale. 53,022 / 3,780 / 492 triangles, level changes at 4 m and 10 m. Each layer stops .2 m before the one below it, from the right.

| Part | What | Bottom at y |
|---|---|---|
| `layer0` | Circuits: grids of multipliers (gold), memory banks (blue), control (green, violet), shared data road (copper) | 0 |
| `layer1` | Finest wires, along x | .058 |
| `layer2` | Wires along z | .078 |
| `layer3` | Thicker wires along x | .102 |
| `layer4` | Thick wires along z | .136 |
| `layer5` | Power grid, copper pillars with solder caps | .184 |

To peel it, lift layer n by n × .10.

## 4. What we worked out ourselves

- **Rack:** height of rack unit 1 above the floor (.115), width and depth of the front recess, size and number of the fins (79), places of the manifolds front to back, hose and cable points on the roof, all cable paths.
- **Trays:** all heights inside. The published pictures look straight down. Flat positions were measured from NVIDIA's top views. The yellow sheet in the switch tray is our reading of the picture.
- **Chip:** package size (90 × 75 mm is not published), strip widths, thickness of package, interposer and ring, number of balls, all of the cold plate. Channels are drawn 2 mm apart, which is 200 micrometres in life.
- **CPU rack:** how the 32 trays and the shelves are stacked.
- **Network rack:** the whole arrangement. It is a typical one.
- **CDU:** size is from the evidence; the inside is typical of such machines, not one product.
- Names on labels are plain text or invented. There are no logos.

## 5. Notes for the page

- The viewer `site/dev/view.html` turns every part whose name starts with `fan` or `spin`. That catches the model `spine` too, so it rotates there. Where the page uses the same rule, write `/^(fan|spin)(?!e)/`.
- The shared shader cuts a surface's own colour to a quarter once its glow passes a fixed step (`e` above .0125). On soft glows this draws a visible ring, so the light spilled on the fins stays at `e` .012 or less. A smooth step there would allow more glow.
- `_hw.mjs` has shapes the kit lacks: `skin` (a surface through rings of points, never dropped at far levels), `strand` (a cable kept at every level), `silicon` (shimmering die surface), `frameOf`, `ribbed`, `sweep`, `plugQD`.
