# Physical form of the newest US frontier AI data centres: modelling reference

Main reference: Stargate Abilene (Crusoe / Lancium, Texas). Comparisons: Microsoft Fairwater Atlanta and Wisconsin, Meta Hyperion, Amazon Rainier. State of things: 31 December 2026.

**Tags.** [measured] = taken from a map polygon, a scaled permit drawing or an aerial image. [documented] = stated in a filing, permit, data sheet or owner's page. [press] = reported by journalists or analysts. [estimate] = worked out here. Where a figure is measured from imagery the error is about ±0.3 m in plan unless stated.

**Coordinates used here.** Local metres, x east and y north, origin 32.50 N, 99.78 W. x = (lon + 99.78) × 93,781. y = (lat − 32.50) × 111,195. The same numbers are in `abilene_osm.json` beside this file.

**Credits a public model must carry.** "© OpenStreetMap contributors" (ODbL 1.0) for the building outlines. "Epoch AI, CC BY 4.0" if the chiller yard, generator and substation shapes are used.

**Source short names**
- PERMIT = [TCEQ Title V application O4721, 331-page PDF](https://www.tceq.texas.gov/assets/public/permitting/air/reports/applications/37589-tc.pdf). Page 175 is the turbine plant layout. Pages 176 and 177 are the HKS architects' site plan for Building 2, sheet B2-A101, 30 Aug 2024, scale 1 inch = 40 ft.
- OSM = [OpenStreetMap](https://www.openstreetmap.org/copyright), queried 31 Dec 2026, outlines last edited June 2026.
- EPOCH = [Epoch AI Abilene page](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene). Its aerial and satellite layers (June 2025 to July 2026) were viewed in the browser and not saved.

---

## 1. Abilene building and site: shape, size, materials, equipment positions

### Takeaway
Each of the eight buildings is one storey, about 331 m north to south by 182 m east to west, and shaped like four separate halls joined by a cross-shaped core. White insulated metal panel walls, a tan flat-looking roof, and a continuous row of about 40 chillers along both the north and the south end.

### Cited Findings

**The building shell**
- One storey, 484,960 sq ft (45,054 m²), structural steel frame, insulated metal panel walls, glazed curtain wall. [documented] [TDLR filing, Building 3](https://www.tdlr.texas.gov/TABS/Search/Print/TABS2025011917)
- Outline area on the map: 44,983 to 45,027 m² per building, within 0.2% of the filing. This confirms one storey and supports the outlines. [measured] OSM
- Overall 1,086.7 ft (331.2 m) N–S × 598.3 ft (182.4 m) E–W. [measured] PERMIT p.176. OSM gives 331.0–331.9 × 187–188.5 m (slight rotation and entrance canopy included); Epoch gives 333.6 × 182.1 m.
- Four wings, each 402.5 × 262.5 ft (122.7 m N–S × 80.0 m E–W). [measured] PERMIT
- Gap between the two wings on the same side (the north and south "courts"): 73.6 ft (22.4 m). Gap between north and south wings, filled by the core: 281.7 ft (85.9 m). [measured] PERMIT
- Core: a cross. East–west bar 314.4 × 122.2 ft (95.8 × 37.3 m), main entrance at one end and loading dock at the other. North–south bar about 158 ft wide × 315 ft (48.2 × 96 m), poking about 5.3 m into each court. [measured] PERMIT
- The press says 474,000 sq ft, four halls of 106,000 sq ft (9,848 m²), 672 prefabricated wall panels on each of the first two buildings, four panel types. [press] [ENR](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job). The total conflicts with the filing; use 484,960.
- Permit sheet text: Type IIB construction, height 24.2 ft (7.38 m), finished floor 1,760 ft above sea level. [documented] PERMIT p.176

**Height**
- Permit height 24.2 ft (7.38 m). [documented] PERMIT
- Shadows give 8.0–8.5 m to the top of the hall parapet and about 7.0 m at the front of the core. [measured, ±0.5 m] from EPOCH layers of June 2025 and January 2026.

**Plan for one building, metres from the centroid of the core (the type whose entrance faces west)** [measured] OSM
- Core: (15.3,-42.2) (-8.1,-42.4) (-21.0,-42.5) (-21.2,-19.3) (-57.0,-19.6) (-57.3,18.1) (-22.3,18.4) (-22.5,42.9) (-9.6,43.1) (13.9,43.3) (25.6,43.4) (25.8,18.1) (42.8,18.3) (43.1,-18.6) (26.2,-18.7) (26.4,-42.1)
- NW wing: (-9.6,43.1) (-22.5,42.9) (-89.1,42.4) (-90.2,164.4) (-10.7,165.1)
- NE wing: (93.5,44.0) (25.6,43.4) (13.9,43.3) (12.8,165.9) (92.4,166.6)
- SW wing: (-7.0,-163.8) (-87.1,-164.5) (-88.1,-43.1) (-21.0,-42.5) (-8.1,-42.4)
- SE wing: (96.8,-162.8) (16.3,-163.5) (15.3,-42.2) (26.4,-42.1) (95.7,-41.5)
- The other type is the mirror image (entrance faces east). Rotation from true north is 0.5–0.8°.

**Where the eight buildings stand** [measured] OSM and EPOCH

| Building | Core centroid (x, y) | x range | y range | Entrance faces |
|---|---|---|---|---|
| 1 | -100, 565 | -190 to -3 | 401 to 732 | West |
| 2 | 163, 569 | 66 to 254 | 402 to 734 | East |
| 3 | 305, -105 | 207 to 396 | -272 to 60 | East |
| 4 | 9, -109 | -82 to 105 | -274 to 57 | West |
| 5 | -278, -109 | -376 to -187 | -276 to 56 | East |
| 6 | -573, -114 | -663 to -476 | -279 to 52 | West |
| 7 | -1094, -275 | -1192 to -1008 | -442 to -108 | East |
| 8 | -1412, -280 | -1505 to -1323 | -440 to -106 | West |

- So: a pair in the north (1, 2), a row of four to the south (6, 5, 4, 3 from west to east), a pair to the west (8, 7).
- Wall-to-wall gaps: B1–B2 68 m; B6–B5 100 m; B5–B4 106 m; B4–B3 102 m; B8–B7 about 131 m; north pair to south row about 340 m. [measured]

**Walls, roof and entrance: what photographs show**
- Walls are white to off-white flat metal panels, with a thin dark line at the roof edge. Visible in an [aerial of several buildings under construction](https://abileneaidatacenter.com/assets/construction.jpg) and in an [entrance photo](https://abileneaidatacenter.com/assets/datacenter.jpg), both on a community site. [described from photo]
- Entrance: a deep, flat, dark grey canopy on slim dark grey square columns, over a white panel wall. One wide band of green-tinted glazing in the middle and one narrower glazed bay each side. Concrete drive in pale tan, red-painted kerb by the door, yellow-striped crossing, tall grey light poles, black steel picket fence and gates each side with the white hall walls behind. A mown lawn with brown mulch beds and ornamental grass in front. The photo is not labelled by building; the lawn, crossing and set-back wings match the aerial plan. [described from photo] [same photo](https://abileneaidatacenter.com/assets/datacenter.jpg)
- Forecourt: an oval lawn about 45 × 22 m inside a loop road, with a parking bay each side. [measured] EPOCH layers
- Roof: reads orange-tan in most aerials ([Oracle page image](https://www.oracle.com/a/ocom/img/cbgmd-sh02-data-centers-abilene-v3.webp)) and light beige in the June 2025 aerial. Newer roofs look paler, some white. Shallow slope, with a north–south ridge down the middle of each wing and diamond-shaped drainage crickets along the long edges. Hall roofs are almost empty. [described / measured] EPOCH layers
- Core roof: one packaged unit about 7.5 × 2.6 m, three or four smaller units, one louvre or skylight about 7.5 × 3.2 m, one hatch. [measured] EPOCH layers

**Loading dock (on the side opposite the entrance)** [documented / measured] PERMIT p.176–177
- Three dock doors, a stair at the side, 12 × 30 ft (3.7 × 9.1 m) marked berths, apron about 52 × 98 ft (15.8 × 30 m), dock court 103 ft 10 in (31.6 m) wide, 44 ft (13.4 m) radius turning circle, 11 parking stalls.
- Beside the dock: a raised steel-grating platform 57.2 × 84.7 ft (17.4 × 25.8 m) with a stair, carrying 4 more chillers at 22.2 ft (6.77 m) spacing.

**Chillers (Building 1)** [measured] EPOCH layers, June 2025
- North yard 40 (39 in a row, one alone at the west end). South yard 40. Dock platform 4. **Total 84.** Epoch counted [80 per building](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene); [Citrini](https://www.citriniresearch.com/p/stargate-a-citrini-field-trip-bde) counted 39 per side [press].
- Each is about 2.2 m wide × 13.9 m long, long side running north–south, with 2 rows of 12 fans = 24 fans. Spacing 6.76 m centre to centre. Top about 3.5–3.9 m above ground including base [estimate from shadow].
- Later buildings have slightly larger units; Epoch records 28 fans at Building 2. [press] EPOCH
- Position, Building 1: north wall y 731.5; header pipes y 760–765; chillers y 766–780. South wall y about 400; pipes y 366–370; chillers y 348–362. So about 28 m from wall to pipes and 34 m from wall to chillers, with the perimeter road in between.
- Each yard is about 262–278 × 25–31 m. [measured] EPOCH shapes
- Colour: black fan decks, pale grey to grey-green sides. Flat sheet covers about 4.6 × 14 m fill the gaps between units, level with the fan decks, on most yards by July 2026. They look blue, but that image is tinted blue, so the real colour is unknown.

**Pipes and tanks** [measured] EPOCH layers
- Two to four parallel large silver (metal-clad) pipes on low supports along the building side of each chiller row, U-shaped at the ends, with an expansion loop part-way. Each chiller has a pair of silver branches.
- Eight upright cylinders per building: two at the outer end of each wing, about 3.7 m across and 10–12 m tall. Brown primer in June 2025, silver cladding by January 2026. Building 1, south side: x -157, -125, -67, -35 at y 390.
- Closed loop, 1 million US gallons (3,785 m³) first fill per building, carbon steel and copper pipe. [documented] [Crusoe](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center)

**Transformers and electrical gear**
- Dark green pad transformers in a single row along the outer east and west walls of each wing, 8–9 m from the wall, about 7.7 m apart, each with a grey cable tray or busway to the wall. [measured] EPOCH layers
- Plan: about 14 in the row per wing, plus a two-row cluster of 10–11 at the outer corner. About 24–25 per wing, 96–100 per building. Pads 13 × 9 ft (4.0 × 2.7 m). [measured] PERMIT
- A bare grey steel frame about 16 × 35 m stands over each corner cluster. [measured] EPOCH layers; also visible in the [Oracle image](https://www.oracle.com/a/ocom/img/cbgmd-sh02-data-centers-abilene-v3.webp)

**Generators beside the halls**
- Six per building are visible: three in the north court and three in the south. North court, Building 1: beige enclosures about 3.5 × 10.5–11 m, 6.4 m apart, 67–77 m north of the core centroid. South court: grey enclosures 3.6–4.2 × 12.6–14.5 m, 66–81 m south. [measured] EPOCH layers
- The permit plan shows a much larger set: about 24 generator pads per wing, 13 × 46 ft (4.0 × 14.05 m) at 20 ft (6.1 m) spacing. [documented as planned] PERMIT. In the aerials these aprons are empty concrete.
- Permitted in 2025: 62 diesel generators of 2–3 MW for the whole site (Cat C175, Cat 3516, Baudouin), each with a belly tank. [documented] PERMIT. How many were installed is not known.

**Fences, roads, yards** [documented] PERMIT p.176
- 8 ft (2.44 m) steel perimeter security fence and 8 ft steel yard fence. Yard fence about 101.7 ft (31 m) from the wing's outer wall.
- 24 ft (7.3 m) fire lanes all round; corner radii 40 ft inside, 64 ft outside. Hydrants all round, bollards at corners, electric vehicle chargers, waste enclosure, gates numbered G101–G125.

**The rest of the site**
- Campus boundary about 2,923 × 1,840 m. [measured] OSM way 1432100334
- **345 kV substation**: fence about 305 m E–W × 190 m N–S, 51,619 m², x -652 to -347, y 358 to 551. Not a full rectangle; centroid (-534, 461). [measured] OSM. 12.5 acres, 1 GW, five main transformers. [documented] [Mortenson](https://www.mortenson.com/projects/abilene-data-center-development)
- Inside it, July 2026: five transformers in an east–west row at y 398, x -595, -555, -503, -450, -412. A long 34.5 kV bus structure at y 375. Control building about 6 × 19 m near (-375, 388). [measured] EPOCH layers
- Older 138 kV substation 70 × 83 m, centre (-802, 416). Utility substation 81 × 59 m, centre (-928, 307). [measured] OSM
- **Turbine plant**: east of Building 2. Equipment area about 100 × 201 m, x 385–488, y 401–602. [measured] EPOCH shapes
- Ten gas turbines in two columns: five GE LM2500 on the west, five Solar Titan 350 on the east, 360.5 MW in all. [documented] PERMIT p.175 and [TCEQ review](https://records.tceq.texas.gov/cs/idcplg?IdcService=TCEQ_EXTERNAL_SEARCH_GET_FILE&dID=8600163&Rendition=Web)
- Stack base positions: west column x 400, y 571, 536, 491, 456, 412. East column x 470, y 600, 564, 519, 484, 439. [measured, ±1.5 m; two checked against June 2025 foundations, the rest shifted by the same amount]
- Stacks about 4 m across and **about 24 m tall (±3 m)**. [estimate] from shadows: 21–24 m from June 2025, 24–26 m from July 2026, 19–21 m from image lean in March 2026.
- Stack look: dark grey-green steel tube with ring stiffeners roughly every 2 m [estimate], an eight-sided mesh-railed platform near the top on diagonal brackets, a short plain ring above it. [described] [Oracle video, 0:34](https://www.youtube.com/watch?v=WkkgqXrg-Xg)
- Other plant parts: ribbed exhaust duct about 4.5 × 9 m next to each stack, filter house about 5 × 17 m, light grey-green electrical buildings 4.7 × 13–21 m, pale gravel loop roads around grey gravel pads, light poles about 10 m [estimate]. Design drawing: 118 ft (36 m) between units, 40 ft (12.2 m) central road. [documented as design] PERMIT p.175
- A row of trailer generators, 206 × 26 m, stood just east of the plant from June 2025 (x 489–518). [measured] EPOCH shapes
- **Water tanks**: pairs of white panelled tanks with low conical roofs, 14–15 m across, with a white pump house beside them (about 4 × 13 m [estimate]). Pairs at (221,135)+(239,135), near (-360,130) and near (-1160,-35). [measured] EPOCH layers; look from [Oracle video, 1:06](https://www.youtube.com/watch?v=WkkgqXrg-Xg). Height about 9 m [estimate from the video's proportions].
- Main east–west road at y about 210. Gatehouse and canopies near (184,165) and (184,125). [measured] EPOCH layers
- Green drainage swales about 27 m wide between B3–B6. Laydown and trailer yard x -830 to -700, y -300 to 100. Large car parks x -772 to -93, y -617 to -422. Pond around x 200–550, y -480. [measured] OSM and EPOCH layers
- Ground is brick-red to orange-brown soil with pale caliche roads, and green mesquite scrub outside the fence. [described] [aerial](https://abileneaidatacenter.com/assets/1.webp)
- **Status**: Oracle announced all eight buildings complete on 14 Dec 2026. [press] [Baxtel](https://baxtel.com/news/oracle-delivers-832mw-abilene-stargate-campus-to-openai-ahead-of-schedule). Buildings 9 and 10 to the south are for Microsoft, due late 2027. [documented] [TDLR](https://www.tdlr.texas.gov/TABS/Search/Print/TABS2026008308)

### Inferences
- Model the parapet at **8.2 m**. The permit's 7.38 m is probably the code height to the average roof surface, not the parapet.
- The tan roof is probably a pale membrane coloured by red dust, since newer roofs are paler. Suggested starting colours: roof #CFA878, walls #EEEDE8, canopy #4A4B4D, soil #A4593A. These are judged by eye, not sampled from a finish schedule.
- The six court generators probably back up the core and controls, not the GPUs. Crusoe describes the gas turbines as the backup supply.

### Gaps
- No finish schedule, panel joint spacing or wall section found.
- Gap-cover colour, installed generator count and stack height are not documented anywhere found.
- Building 7 and 8 yards were still being finished in the July 2026 image. Nothing newer was available, so December 2026 landscaping is unknown.

---

## 2. How can these be measured?

### Takeaway
Three independent sources agree to within 1–2 m: OSM outlines, the scaled HKS permit drawing, and Epoch's shapes. Use the permit drawing for the building and its yards, and OSM for where things stand.

### Cited Findings
- **Permit drawing**: vector PDF, so lengths can be read off exactly. Check: the 892 ft 10 5/8 in bay scales to 893 ft. Building 2 only, and a design drawing. PERMIT p.176–177
- **OSM**: saved as `abilene_osm.json`, 445 elements: 42 buildings, 202 power features, 187 roads, 16 barriers. The 40 main building parts are labelled with building number and wing. OSM
- **Epoch AI**: annotated shapes (CC BY 4.0) are embedded in each site's page, and high-resolution images can be viewed in its explorer. Method: [documentation](https://epoch.ai/data/data-centers-documentation/methodology)
- **State filings**: search "Project Ludicrous" or the address (Lancium Way) in Texas TDLR TABS. Gives areas, costs and materials, not drawings. [Building 1](https://www.tdlr.texas.gov/TABS/Search/Print/TABS2024023596)
- Cross-checks that passed: chiller spacing 6.76 m (aerial) against 6.77 m (plan); wing area 9,700–9,770 m² (OSM), 9,816 m² (plan), 9,848 m² (press); substation 12.75 acres (OSM) against 12.5 (Mortenson).

### Inferences
- Heights can only come from shadows or photos. Shadow heights here are good to about ±0.5 m for walls and ±3 m for stacks.

### Gaps
- No recent public-domain aerial was found: the USGS NAIP search returned only overview records.
- No city or county planning drawings were found for the other seven buildings.

---

## 3. Inside the halls

### Takeaway
No public plan of an Abilene hall was found, and cameras are mostly kept out. Video gives the finishes and the order of things overhead; rack rows, aisle widths and ceiling height have to be designed from the hall size and standard equipment.

### Cited Findings

**Abilene**
- Hall: 122.7 × 80.0 m, one open room with columns. [measured] PERMIT. Four per building, up to 500 racks and 25 MW each. [press] [ENR](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)
- Up to 50,000 GPUs per building. [documented] [Crusoe impact report, p.18–19](https://cdn.prod.website-files.com/6855c1aa175582ee23e0aa19/68710273a71bb7c11049ba28_Crusoe_Impact_Report_2024.pdf). That is about 700 GPU racks of 72, or about 175 per hall. [estimate]
- Hall before fit-out ([Bloomberg video, 12:58–13:16](https://www.youtube.com/watch?v=GhIJs4zbH0o), published 2025): grey polished concrete slab with saw-cut joints and no raised floor; square grey-painted steel columns; dark exposed roof deck and joists; a dense grid of strut and tray hung below; white wall linings on metal studs with mineral wool; small round high-bay lights during construction; tall grey electrical cabinets along the side wall with orange conduit above. [described]
- Service corridor beside the hall (same video, 12:22): long and straight, white walls, grey polished floor, silver ducts and tray overhead. [described]
- Hall during fit-out ([Oracle video, 0:26 and 0:50–0:58](https://www.youtube.com/watch?v=WkkgqXrg-Xg)): a black steel frame over and around the rows with clear panels; white cabinets with tall black vent panels standing in the same line as open black racks; rows of linear LED strip lights across the aisle; wire-mesh tray overhead with yellow fibre; black hoses with blue and red bands hanging in loops at rack-top level; pale grey concrete floor. The video is about Abilene but does not label the room. [described]
- Network racks ([photo on community site](https://abileneaidatacenter.com/assets/2.webp)): black open-fronted racks standing apart, yellow fibre bundles down the left side, red power cords, green-tabbed plugs, silver wire-mesh tray above, white dome cameras, a "CAUTION NOISE AREA" sign on a rack side, bare pale concrete floor. [described]
- Lobby ([photo](https://abileneaidatacenter.com/assets/datacenterint.jpg)): cream walls, large cream stone-look floor tiles, recessed ceiling with hidden warm lighting, a grey metal screen with circuit-board lines, two glass security portals, a reception window, brown sofa, Oracle door mat. Not labelled by site, but the same gallery calls it the Abilene interior. [described]

**Fairwater (Microsoft)**
- Two storeys; about 140 kW per rack and 1,360 kW per row. [documented] [Microsoft, Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- Network row ([photo](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)), **order from the ceiling down**: dark structure; large silver-grey insulated pipes; grey busway with tap-off boxes and yellow and black labels; two tiers of wire-mesh tray with yellow, teal and white cable; white racks. Polished grey concrete floor with a yellow line along the row. [described]
- GPU row, rear (same page): white racks without doors; many black hoses and power whips down both sides of a narrow aisle; silver quick couplings with red and blue tags at rack tops; silver manifolds overhead; a black end door. [described]
- Main aisle (same page): wide, glossy grey concrete; white square columns; white ceiling with recessed square LED panels; yellow fibre passing through a kerbed floor opening with yellow guard rails; clear containment panel at the side. [described]

**Standard equipment inside**
- GB200 NVL72 rack: 600 wide × 1,068 deep × 2,236 mm high, 125–135 kW. [documented] [Supermicro](https://www.supermicro.com/datasheet/datasheet_SuperCluster_GB200_NVL72.pdf)
- In-row coolant unit (CDU), about 1.35 MW: 900 wide × 1,243 deep × 2,069 mm high. 2.3 MW: 1,200 × 1,200 × 2,400 mm. [documented] [Vertiv](https://www.vertiv.com/4a247f/globalassets/shared/vertiv-coolchip-cdu-br-en-gl-sl-80233-web.pdf). The make used at Abilene is not confirmed.

### Inferences
- Fairwater has about 10 racks per row (1,360 ÷ 140). [estimate]
- A reasonable Abilene hall, all [estimate]: about 175 GPU racks in rows of 16–20, paired around a contained hot aisle 1.2–1.8 m wide, cold aisles 1.8–2.4 m, CDUs at row ends or along the side walls, network racks in rows near the middle, a 3–4 m main aisle.
- Clear height under the structure is probably 5.5–6.5 m, given an 8.2 m parapet. Suggested heights above floor, all [estimate]: rack top 2.24 m, hoses and couplings 2.3–2.6 m, cable tray 2.7–3.2 m, busway 3.2–3.5 m, pipes 3.7–4.5 m, sprinklers and lights just below the joists.

### Gaps
- Rows, racks per row, aisle widths, column grid, ceiling height, CDU count and position, pipe colour coding and wall signs at Abilene: no source found.
- Whether CDUs stand in the halls or in side galleries is not known.

---

## 4. Dimensions of typical outdoor equipment

### Takeaway
Chillers, generators, pad transformers and small e-houses have solid data sheet sizes that match what is seen on site. The 345 kV transformer and the large fluid cooler are the weak ones.

### Cited Findings

| Item | Length × width × height | Look | Basis |
|---|---|---|---|
| Air-cooled chiller, 22 fans (Airedale OptiChill FreeCool) | 12.85 × 2.20 × 2.60 m | Light grey RAL 7035 panels, galvanised base, black fans in 2 rows | [documented] [Airedale manual](https://www.airedale.com/wp-content/uploads/2020/01/TM_OptiChill_Freecool_R134a_7197700_V1.19.0_05_2023.pdf) |
| Same, 16 / 18 / 20 fans | 9.85 / 10.85 / 11.85 m long | as above | [documented] same |
| Same, 24 fans (Abilene B1) | 13.85 × 2.20 × 2.60 m | as above | [estimate] at 0.5 m per fan; 13.9 m [measured] on site |
| Same, 28 fans (Abilene B2) | 15.85 × 2.20 × 2.60 m | as above | [estimate], not checked on site |
| Generator enclosure, Cat 3516C (2–2.5 MW) | 13.87 × 2.67 × 4.23 m, or 5.01 m with more silencing (546 × 105.2 × 166.6 / 197.1 in) | Galvannealed steel, silencer inside, doors along both sides; on a fuel tank base | [documented] [Cat](https://www.cat.com/en_US/products/new/attachments/electric-power-genset-enclosures/enclosures/125120.html) |
| Cat C175-16 generator, no enclosure (3 MW) | 6.17–8.13 × 2.10–3.12 × 3.23–3.61 m, 19.4–20.5 t | Yellow or white | [documented] sizes, [Warren Cat](https://www.warrencat.com/new/power-systems/electric-power/diesel-generator-sets/c175-16-tier-4-final/) |
| Pad transformer, 2.5 MVA | 2.24 wide × 2.44 deep × 2.21 m high (88 × 96 × 87 in), 6.3 t | Olive green, Munsell 7GY 3.29/1.5; radiator fins on the back | [documented] [Prolec GE](https://www.gevernova.com/grid-solutions/products/brochures/CommercialThreePhasePadMounted.pdf) |
| Pad transformer, 3–4 MVA | about 2.5 × 2.8 × 2.4 m | as above | [estimate], scaled up |
| Substation transformer, 230/34.5 kV, 88 MVA | 10.4 × 5.15 × 8.7 m (34 × 16.9 × 28.6 ft), 112 t | Light grey | [documented] [surplus listing](https://surplusrecord.com/listing/53000-70500-88000-kva-230000-wye-primary-34500-wye-secondary-weg-ltc-substation-1051636/) |
| Substation transformer, 345/34.5 kV, 200+ MVA | about 12 × 8 × 9.5 m to bushing tips | Light grey, ANSI 70 (Munsell 5.0BG 7.0/0.4) | size [estimate]; colour [documented] for a US utility, [PacifiCorp spec](https://pscdocs.utah.gov/electric/20docs/2003505/A-7.04.2_EBU_PX-S02_Substation_Equipment%20Collector_Substation_Main_Power.pdf) |
| E-house, 20 ft module (ABB EcoFlex) | 6.06 × 2.44 × 2.90 m | Container form | [documented] [ABB](https://library.e.abb.com/public/b4fcf797cfbe40ba8f81346c49ef5daf/EcoFlex_Product_Overview_Data_Sheet_1VPN310008S0001_Rev_B.pdf) |
| E-house at the Abilene turbine plant | 13–21 × 4.7 m; height about 4 m [estimate] | Light grey-green, flat roof | [measured] EPOCH layers |
| V-shaped fluid cooler, two fan rows (Alfa Laval VDD) | up to 10.8 × 2.23 × 2.28 m | Pale grey or galvanised | read only from a search excerpt; the [catalogue page](https://pdf.directindustry.com/pdf/alfa-laval/alfa-v-800-910-1000-mm-dry-cooler-vdd-vdd6/16602-132742.html) refused to open |

- Epoch says the Abilene chillers bear a "strong resemblance" to the 1,758.5 kW OptiChill. The maker is not confirmed. [press] EPOCH
- Units of 135/180/225 MVA at 345/34.5 kV exist, but the listing gives no size. [documented] [listing](https://surplusrecord.com/listing/225-mva-345kv-34-5kv-1048930)

### Inferences
- The permit's 4.0 × 14.05 m generator pads fit the 2.67 × 13.87 m Cat 3516C enclosure, so that is a safe choice for the south court units.
- Chiller body 2.6 m plus a raised base and pipework gives the 3.5–3.9 m seen from shadows.

### Gaps
- No outline drawing found for a 345/34.5 kV transformer, a 3 MW C175 enclosure or a 2.5 MW power skid.

---

## 5. Comparison sites

### Takeaway
Abilene is the low, white, single-storey, four-hall type. Fairwater is the two-storey compact type, Hyperion the long box with very deep cooling yards, and Rainier the long narrow box with generators down both sides.

### Cited Findings
- **Fairwater Atlanta**: GPU buildings 243 × 141 m and 246 × 137 m; long storage and CPU buildings 349 × 102 m and 300 × 99 m; 672 air-cooled chillers. All four operating by June 2026. [measured by Epoch] [Epoch](https://epoch.ai/data/ai-data-centers/directory/microsoft-fairwater-atlanta)
- Look: large white box, flat white roof, pale panels with regular vertical grey cable risers; dark green transformers in rows of two or three at right angles to the wall; silver pipe bridges on steel frames over the road; upright silver tanks; chiller banks like the teeth of a comb; grey gravel. [described] [Microsoft](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)
- **Fairwater Wisconsin**: first building complex 478 × 422 m overall (74,038 m²); second 402 × 215 m; fan yards 164–234 × 40–44 m. First building operating April 2026. [measured by Epoch] [Epoch](https://epoch.ai/data/ai-data-centers/directory/microsoft-fairwater-wisconsin)
- It has 315 acres, 1.2 million sq ft in three buildings, two-storey halls, and 172 fans of 20 ft (6.1 m) on cooling fins on each side. [documented] [Microsoft, Sep 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)
- **Hyperion**: nine buildings of about 336–442 × 122–159 m; cooling yards about 500–564 × 152–162 m; planned 432 chillers and 224 dry coolers. Three shells complete in September 2026, none operating. [measured by Epoch] [Epoch](https://epoch.ai/data/ai-data-centers/directory/meta-hyperion)
- **Rainier (New Carlisle)**: buildings about 304 × 66 m (about 20,200 m²); generator rows 287–294 × 24–34 m along the long sides; 18 operating by October 2026. [measured by Epoch] [Epoch](https://epoch.ai/data/ai-data-centers/directory/anthropic-amazon-new-carlisle)

### Inferences
- None needed for the Abilene model. These are for scale and contrast.

### Gaps
- Building heights were not found for any of the four.

---

## 6. What is known and what must be worked out

### Takeaway
The outside of an Abilene building can be modelled to about half a metre in plan. The inside of the halls cannot: only its size, finishes and typical contents are known.

### Cited Findings

| Feature | Status |
|---|---|
| Building outline, wings, core, courts | Known: [measured] in three sources |
| Position of all eight buildings | Known: [measured] OSM |
| Storeys, floor area, frame and wall type | Known: [documented] |
| Dock, fire lanes, fence, platform | Known for Building 2: [documented] design drawing |
| Chiller count, size, spacing, position | Known for Building 1: [measured]. Assume the same for the others, slightly longer units |
| Header pipes, tanks | Position and diameter [measured]; heights [estimate] |
| Pad transformers | Spacing [measured]; count per building from the plan |
| Court generators | Count and plan size [measured]; make and height [estimate] |
| Substation and turbine plant layout | Position [measured]; equipment heights [estimate] |
| Parapet height | 8.0–8.5 m from shadows against 7.38 m in the permit: use 8.2 m |
| Stack height | About 24 m [estimate] |
| Wall, roof, canopy colours | Seen in photos; exact shades [estimate] |
| Floor, columns, lights, tray, hoses, rack colours | Seen in video and photos; not dimensioned |
| Hall size | Known: [measured] |
| Rows, aisles, ceiling height, overhead heights, CDU positions | Must be worked out: no source |

### Inferences
- A public model should say that the hall interior is a reconstruction.

### Gaps
- The best next step for the interior would be an electrical or mechanical plan, or a dimensioned vendor reference design for GB200 halls.
