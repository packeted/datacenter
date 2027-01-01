# Cooling and water: evidence file

Research date: 2026-12-31. Web reading only. This file is for two uses: modelling the equipment in 3D, and writing careful narration about water.

**How to read the tags**

- **[primary]**: the company, agency, manufacturer, utility or paper itself. A company's claim about its own site is primary, but it is still a claim and is rarely metered by anyone else.
- **[press]**: news, analysts, trade sites.
- **[estimate]**: worked out here, or by a named analyst. The arithmetic is shown.
- *(search summary)*: I saw the figure in a search result but did not open the page. Check it before using it in narration.

Units: 1 US gallon = 3.785 L. 1 Mgal = 1 million gallons = 3.785 million L (ML). 1 Bgal = 1 billion gallons = 3.785 billion L. 1 acre-foot = 325,851 gal = 1.233 ML.

**Two words that get mixed up.** *Withdrawal* is water taken in. *Consumption* is the part that does not come back (mostly evaporated). In Google's 2025 site list, consumption is mostly 60–90% of withdrawal, and 78% overall. Many wrong headlines come from swapping them.

---

## 0. The short version

| Question | Answer | Basis |
|---|---|---|
| Where does a modern closed-loop AI hall lose water? | Almost nowhere. Heat leaves through fans and metal fins, not by evaporation. | sections 1, 3a |
| One-time fill, 1 GW-class campus | about 8–10 Mgal (30–38 ML) | Abilene: 8 Mgal |
| Yearly water, 1 GW closed loop | about 5–10 Mgal (19–38 ML), mostly people and cleaning, not the loop | section 3d |
| Yearly water, 1 GW fully evaporative | about 3 Bgal (11 billion L), range 2.6–3.9 Bgal | section 3d |
| Peak day, 1 GW fully evaporative | about 12–16 Mgal (47–62 ML) | section 3d |
| Water at the power plants for the same campus | near zero to about 10 Bgal/yr, depending on the plant and on the accounting method | section 3e |

The honest one-line story: **a closed loop nearly removes the water use on site, at the price of more fans, more steel and, on hot days, more electricity. Some of the water question then moves to the power plant.**

---

## 1. The heat path, chip to sky

### 1.1 Step by step

| Step | What happens | Typical numbers | Source |
|---|---|---|---|
| 1. Chip → cold plate | Copper plate with very fine channels sits on the chip. Liquid runs through the channels. | Channels roughly 0.2–0.3 mm wide; fin gaps ≤0.5 mm, fin height ≥3 mm. No NVIDIA primary figure found. | **[press]** [Alliance Chemical](https://alliancechemical.com/blogs/articles/gpu-thermal-density-b200-gb200-coolant-flow-specs) *(search summary)* **[press]** [FiberMall](https://www.fibermall.com/blog/nvidia-gb200-liquid-cooling-plate.htm) *(search summary)* |
| 2. Tray → rack manifold | Blind-mate quick disconnects at the back of each tray. No drips when pulled. | UQDB04 couplings on Vera Rubin NVL72 trays; 30 psi (2.1 bar) static at the coupling | **[primary]** [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf) |
| 3. Rack manifold | Two vertical stainless pipes at the rear, supply and return. | 304L/316L stainless, rear left and right, fed from top or bottom | **[primary]** [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf) |
| 4. Row manifold (TCS, the "technology cooling system") | Stainless headers follow the rack line, one branch with valves per rack. | 1.5 L/min per kW is the rule of thumb; design rise 10 °C, some now 20 °C; branch speed about 2.3 m/s, may exceed 3 m/s | **[primary]** [OCP Modular TCS](https://www.opencompute.org/documents/ocp-modular-tcs-rev-1-final-2025-pdf) |
| 5. CDU | Plate heat exchanger plus pumps. The clean glycol loop gives its heat to the building's water. The two liquids never touch. | 2.3 MW per cabinet at a 4 °C approach | **[primary]** [Vertiv CDU data sheet](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf) |
| 6. Facility water loop | Plain treated water (sometimes glycol) in large pipes to the yard. | 26 °C out / 36 °C back in Trane's design; warmer in Rubin-class designs | **[primary]** [Trane reference design 504](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf) |
| 7. Outdoor plant → air | Fans pull air through finned coils. Compressors help only when the air is too hot. | see section 2 | |

### 1.2 Temperatures

- Rubin-generation supply can be as warm as **45 °C (113 °F)**, and the liquid leaves at about **55 °C (131 °F)**. **[primary]** [NVIDIA blog](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/)
- Lenovo's Vera Rubin NVL72 guide allows inlet water from **17 to 45 °C**. **[primary]** [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf)
- The older GB200 NVL72: max inlet 45 °C, max return 65 °C. **[primary]** [QCT GB200 paper](https://blog.qct.io/wp-content/uploads/2025/04/QCT-Qoolrack-Stand-Alone_Advanced-Liquid-Cooling-for-NVIDIA-GB200-NVL72-Systems.pdf)
- Trane's 1 GW reference design runs cooler: TCS **30 °C supply / 40 °C return**, facility water 26/36 °C for the liquid side and 22/32 °C for the air side, hall supply air 27 °C. **[primary]** [Trane reference design 504](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf)
- A CDU needs the facility water about 4 °C colder than the liquid it supplies. So 45 °C to the racks needs facility water at about **41 °C or cooler**. Trane states this pairing for its large CDU. **[primary]** [Trane reference design 504](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf)
- Why warm water matters: at 41 °C, outdoor air can cool the water directly almost all year. NVIDIA says chillers may be needed for about 1% of the year in some climates. **[primary]** [NVIDIA blog](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/) For Abilene I get about 6% of hours (section 8.4), so **do not apply "1%" to west Texas**. **[estimate]**

### 1.3 Flow rates

- Rule of thumb **1.5 L/min per kW**. **[primary]** [OCP Modular TCS](https://www.opencompute.org/documents/ocp-modular-tcs-rev-1-final-2025-pdf) NVIDIA's facility design asks for at least the same. **[primary]** [NVIDIA DSX facility design](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)
- Check: 1.5 L/min/kW with 25% glycol gives a rise of about 10 °C. 1 kW ÷ (0.025 kg/s × 3.93 kJ/kg·K) ≈ 10 °C. **[estimate]**
- GB200 rack: up to 130 L/min for 115 kW of liquid heat, about 1.1 L/min per kW. **[primary]** [QCT GB200 paper](https://blog.qct.io/wp-content/uploads/2025/04/QCT-Qoolrack-Stand-Alone_Advanced-Liquid-Cooling-for-NVIDIA-GB200-NVL72-Systems.pdf)
- A 227 kW Rubin rack at 1.5 L/min/kW: about **340 L/min (90 gpm)**, like a garden hose at full flow times fifteen or so. **[estimate]**

### 1.4 Pressures

- TCS (rack side): about 60 psi / 4 bar maximum. Facility side: about 100 psi / 6.5–7 bar. **[primary]** [OCP Modular TCS](https://www.opencompute.org/documents/ocp-modular-tcs-rev-1-final-2025-pdf)
- Vertiv CDU2300 limits: primary 0.5–10 bar, secondary 0.5–6 bar; 3.2 bar available to push liquid round the racks at 3,400 L/min. **[primary]** [Vertiv CDU2300 manual](https://www.vertiv.com/49bfb5/globalassets/shared/vertiv-coolchip-cdu2300_installation-commissioning-and-maintenance_gl-english_sl-80095_rev0625.pdf)

### 1.5 Pipe sizes

- Rack branch 1 in / DN25 carries about 55 kW; 2 in / DN50 about 170–220 kW (at 10 °C rise). **[primary]** [OCP Modular TCS](https://www.opencompute.org/documents/ocp-modular-tcs-rev-1-final-2025-pdf)
- Rack side pipe: stainless 304/316, thin wall (Schedule 5/10). Facility side: carbon steel, stainless, copper or plastic. **[primary]** [OCP Modular TCS](https://www.opencompute.org/documents/ocp-modular-tcs-rev-1-final-2025-pdf)
- CDU connections: 2.5 in (600 kW), 4 in (1,350 kW), 6 in sanitary flanges (2,300 kW). **[primary]** [Vertiv CDU data sheet](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf)
- Abilene's loop pipes are carbon steel and copper. **[primary]** [Crusoe, Abilene](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center)
- Main yard headers about 24 in / DN600: worked out in section 8. **[estimate]**

### 1.6 The liquid

- Rack loop: 75% water, 25% propylene glycol ("PG25"). **[primary]** [NVIDIA blog](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/)
- It contains corrosion inhibitors, antifoam and sometimes **dye**. Filters take 5–15% of the flow in a side stream. **[primary]** [OCP PG25 guidelines](https://www.opencompute.org/wp-content/uploads/2026/10/OCP-PG25-Guidelines-V1.0.0.pdf) No standard dye colour was found, so colour is an artistic choice.
- Filters: 25 µm on the rack side **[primary]** [OCP Modular TCS](https://www.opencompute.org/documents/ocp-modular-tcs-rev-1-final-2025-pdf); 25/50 µm secondary and 500 µm primary in Vertiv's CDU. **[primary]** [Vertiv CDU data sheet](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf)
- New pipes are flushed, cleaned and passivated before the final fill. Each loop should be lab-tested at least once a year. **[primary]** [OCP PG25 guidelines](https://www.opencompute.org/wp-content/uploads/2026/10/OCP-PG25-Guidelines-V1.0.0.pdf)

### 1.7 CDU sizes

| Unit | H × W × D | Wet weight | Connection | Power | Source |
|---|---|---|---|---|---|
| Vertiv 600 kW | 2,000 × 600 × 1,200 mm | 550 kg | 2.5 in | 9 kW | **[primary]** [Vertiv CDU data sheet](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf) |
| Vertiv 1,350 kW | 2,122 × 900 × 1,243 mm | 1,086 kg | 4 in | 20.5 kW | **[primary]** [Vertiv CDU data sheet](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf) |
| Vertiv 2,300 kW | 2,400 × 1,200 × 1,200 mm | 1,793 kg | 6 in | 47.8 kW | **[primary]** [Vertiv CDU data sheet](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf) |
| Trane GigaModular | modular, up to 14 MW, 316 stainless plates | – | – | under 2% of capacity | **[primary]** [Trane reference design 504](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf) |

- CDU2300 details: two pumps, max 3,400 L/min, 145 L inside on the primary side and 220 L on the secondary, 20 L top-up tank. **[primary]** [Vertiv CDU2300 manual](https://www.vertiv.com/49bfb5/globalassets/shared/vertiv-coolchip-cdu2300_installation-commissioning-and-maintenance_gl-english_sl-80095_rev0625.pdf)
- NVIDIA pairs 640 kW-class CDUs with one scalable unit and 1,350 kW-class with two. **[primary]** [NVIDIA Vera Rubin data center design](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design) CDUs are liquid-to-liquid with one spare (N+1) and stand in **mechanical galleries beside the hall, not among the racks**. **[primary]** [NVIDIA DSX facility design](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)

### 1.8 How much heat is in liquid, and what cools the rest

| Rack | Liquid | Air | Source |
|---|---|---|---|
| GB200 NVL72 (132 kW) | 115 kW, 87% | 17 kW, 13% | **[primary]** [QCT GB200 paper](https://blog.qct.io/wp-content/uploads/2025/04/QCT-Qoolrack-Stand-Alone_Advanced-Liquid-Cooling-for-NVIDIA-GB200-NVL72-Systems.pdf) |
| Vera Rubin NVL72 (Lenovo, 187–227 kW) | about 96% | about 4% | **[primary]** [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf) |
| Vera Rubin (NVIDIA's public claim) | "100%", no fans | – | **[primary]** [NVIDIA blog](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/) |
| Whole block, Trane 1 GW design | 102.4 MW, 88% | 13.74 MW, 12% | **[primary]** [Trane reference design 504](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf) |
| Load split option, same design | 93% | 7% | **[primary]** [Trane reference design 504](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf) |

Even a fully liquid-cooled rack stands in a hall with network, storage and power gear that still needs air. Use **about 90% liquid, 10% air** for a hall. **[estimate]**

What cools the air part:

- Hot-aisle containment stays, because the non-liquid racks stand next to the compute racks. **[primary]** [NVIDIA GTC talk](https://www.nvidia.com/assets/nvod/md/gtcberlin26-sb61141.md)
- CRAHs or fan walls in the side galleries, fed by a **separate, cooler water loop** than the CDUs. **[primary]** [NVIDIA DSX facility design](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview) **[primary]** [Trane reference design 504](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf)
- Supply air about 27 °C. **[primary]** [Trane reference design 504](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf)
- Fan wall sizes: Airedale AireWall ONE 200–650 kW, 2 to 12 centrifugal fans of 630 mm, flanged pipes at the top. **[primary]** [Airedale AireWall ONE](https://www.airedale.com/products/precision-ac/airewall-one/) Munters 380–550 kW, about 4.3 × 1.5 × 4.0 m **[primary]** [Munters](https://www.munters.com/globalassets/inriver/resources/ps-data-center-mcw2-202305-en.pdf) *(search summary)*.
- Noise: fully air-cooled halls are 85 dB or more. **[primary]** [NVIDIA blog](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/) A liquid-cooled hall should sound much calmer. Good detail for the sound design.

### 1.9 What happens if the power blips

- NVIDIA's design does not put the cooling plant for the GPU side on battery power. It rides through on the cold stored in the loop water. **[primary]** [NVIDIA DSX facility design](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)
- Vertiv's 3 MW chiller restarts in under 150 seconds. **[primary]** [Vertiv CoolLoop Prime](https://www.vertiv.com/4aeb3c/globalassets/shared/vertiv-coolloop-prime-chiller-3000ma_data-sheet_na-english_sl-80505.pdf)
- In the composite campus, one building's loop would warm by about 1 °C in 150 seconds: 4.73 million kg × 4.18 kJ ÷ 131,000 kW ≈ 151 s per °C. **[estimate]**

---

## 2. Outdoor plant types compared

### 2.1 The trade-off

| Type | Water on site | Electricity | Looks like |
|---|---|---|---|
| Dry cooler | none | lowest when water can be warm; cannot go below air temperature | long V-shaped coil banks, fans on top |
| Air-cooled chiller with free cooling | none | low in cool weather, highest on hot afternoons | long grey boxes, 18–36 fans on top |
| Adiabatic / hybrid | small yearly, large on hot days | between | dry cooler with wet pads on the sides |
| Evaporative tower (with water-cooled chillers) | highest | lowest on hot days | tall louvred boxes with one big fan each, white plume in cool weather |

Numbers behind this:

- LBNL's modelled averages, **read off its chart**, so approximate. Liquid cooling with water-cooled chillers and towers: WUE about 2.0 L/kWh, PUE about 1.13. Liquid with dry cooler plus adiabatic help: about 0.15 L/kWh, PUE about 1.09. Liquid with dry cooler or air-cooled chiller: about 0 L/kWh, PUE about 1.09. **[primary]** [LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf)
- Surprise: with warm-water liquid cooling, **the dry option does not cost more energy over the year** in LBNL's model. The penalty is at the peak, not in the average.
- Amazon: on hot hours chillers need 25–35% more electricity than evaporative cooling. **[primary]** [Amazon](https://aboutamazon.com/news/sustainability/amazon-data-center-water-usage) Ren and co-authors give the same 25–35% range for peak electricity demand in a Louisiana example. **[primary]** [Ren et al. 2026](https://arxiv.org/html/2603.02705v2)
- NVIDIA: about 4% less cooling energy for each 1 degree of warmer chiller water. **[primary]** [NVIDIA blog](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/)
- "Closed loop" does **not** always mean "no water". Meta El Paso is closed loop but may evaporate water outside on hot days (section 3a). Fairwater Wisconsin is over 90% closed loop, and the rest uses water on the hottest days. **[primary]** [Microsoft, Fairwater](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)

### 2.2 Equipment sizes

| Equipment | L × W × H | Weight | Fans | Capacity | Source |
|---|---|---|---|---|---|
| Trane TCAA330 chiller | 12.14 × 2.24 × 2.69 m | 14.5 t (32,000 lb) | 18 | 330-ton class | **[primary]** [Trane TCA sheet](https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Sales/TCA-SLB001-EN_05072026.pdf) |
| Trane TCAB570 chiller | 15.85 × 2.24 × 2.69 m | 18.1 t (40,000 lb) | 24 | 400–600 tons (1.4–2.1 MW) | **[primary]** [Trane TCA sheet](https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Sales/TCA-SLB001-EN_05072026.pdf) |
| Trane TCAB850 chiller | 17.07 × 3.05 × 2.69 m | 22.7 t (50,000 lb) | 36 | 650–850 tons (2.3–3.0 MW) | **[primary]** [Trane TCA sheet](https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Sales/TCA-SLB001-EN_05072026.pdf) |
| Airedale TurboChill DCS, 24 fans | 14.39 × 2.2 × 2.9 m | 18.7 t running | 24 | 1.6 MW nominal, 1.76 MW max | **[primary]** [Airedale TurboChill DCS](https://www.airedale.com/products/chillers/turbochill-dcs/) |
| Airedale TurboChill DCS, 28 fans | 16.21 × 2.2 × 2.84 m | 13.2 t running | 28 | 1.85–2.0 MW | **[primary]** [Airedale TurboChill DCS](https://www.airedale.com/products/chillers/turbochill-dcs/) |
| York YDAM | fits a 53-ft flatbed | – | – | up to 3.5 MW, can supply about 45 °C water | **[primary]** [York YDAM](https://www.johnsoncontrols.com/building-insights/thought-leadership/vertical-cooling-smaller-footprint-york-ydam) |
| Vertiv CoolLoop Prime | – | – | – | 1.2–3 MW, free cooling, no glycol | **[primary]** [Vertiv CoolLoop Prime](https://www.vertiv.com/4aeb3c/globalassets/shared/vertiv-coolloop-prime-chiller-3000ma_data-sheet_na-english_sl-80505.pdf) |
| Supermicro dry cooler | 12.2 × 2.45 × 2.9 m | 26 t | spare fans included | range 1–50 MW (system) | **[primary]** [Supermicro](https://www.supermicro.com/datasheet/datasheet_Dry_Cooler.pdf) *(search summary)* |
| Güntner V-shape dry cooler | – | – | up to 2 × 12 | 75–2,040 kW | **[primary]** [Güntner](https://guntner.com/en-gb/products/dry-coolers/v-shape-vario-dc) *(search summary)* |
| BAC S3E-1424-14W tower, one cell | 7.34 × 4.27 × 6.83 m | 22.8 t running | 1 large | 1,394 nominal tons | **[primary]** [BAC Series 3000](https://baltimoreaircoil.com/download_api_endpoint/536/b8_ct_s3000_20150914.pdf) |

Notes:

- Airedale's page swaps its height and width labels. I read 2.2 m as the width (road limit) and 2.9 m as the height. **[estimate]**
- Fan layout on the 24-fan unit: two rows of 12, about 1.2 m apart (14.385 ÷ 12). On the 36-fan Trane unit, three rows of 12 about 1.4 m apart fits the 3.05 m width. **[estimate]**
- Chiller fans are about 800 mm across, with sickle-shaped blades and wire guards, blowing straight up. **[primary]** [Airedale OptiChill manual](https://www.airedale.com/wp-content/uploads/2020/01/TM_OPTICHILL_FREECOOL_R134a_750-1250kW_7197700_v1.11.1_04_2019.pdf)
- NVIDIA's 250 MW example has two utility buildings, one at each end of the data hall, with chillers and pumps inside and paired dry coolers outside. Site 157 acres, 972,500 sq ft building, two stormwater basins, no tower blowdown. **[primary]** [NVIDIA DSX facility design](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)

### 2.3 What real sites chose

- **Abilene (Crusoe/Oracle/OpenAI):** Epoch AI counts **640 Airedale air-cooled free-cooling chillers, 1,125 MW in total**. That is 80 per building and about 1.76 MW each. **[estimate]** [Epoch AI, Abilene](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIStargateAbilene) The 1.76 MW matches the 50 Hz maximum rating of Airedale's 24-fan unit (its 60 Hz table, the one for the US, is lower), **[primary]** [Airedale TurboChill DCS](https://www.airedale.com/products/chillers/turbochill-dcs/) though Epoch names the older OptiChill range. Treat the exact model as uncertain.
- **Fairwater Wisconsin:** a very large chilled-water plant building, with hot water piped out to two long cooling "fins" carrying **172 fans, each 20 ft (6.1 m) across**. 315 acres, 3 buildings, 1.2 million sq ft. **[primary]** [Microsoft, Fairwater](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/) A very different look from Abilene's rows of boxes. Epoch also counts 172 units and a second set of 172 to come. **[estimate]** [Epoch AI, Fairwater](https://epoch.ai/data/ai-data-centers/directory/microsoft-fairwater-wisconsin)
- Epoch once mistook those dry fans for evaporative towers and got an impossible 1.5 GW. **[estimate]** [Epoch AI, methods](https://epoch.ai/data/data-centers-documentation/methodology) A good lesson: **from above, dry fans and wet towers look alike.**
- **Vantage Frontier (Shackelford County, Texas), 1.4 GW, 10 buildings:** closed-loop chillers, air handlers in two galleries on opposite sides of each module. **[primary]** [Vantage](https://vantage-dc.com/data-center-locations/north-america/shackelford-county-tx) *(search summary)* No fill volume published that I could find.

---

## 3. Water numbers

### 3a. Closed-loop and mostly-dry sites

| Site | One-time fill | Yearly use | Peak day | Source |
|---|---|---|---|---|
| **Abilene**, 8 buildings | 1 Mgal (3.8 ML) per building, **8 Mgal (30.3 ML)** total | about 50,000 gal (189,000 L) per building: 0.4 Mgal (1.5 ML) total | not published | **[primary]** [Crusoe, Abilene](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center) |
| Abilene, earlier fact sheet | same | 12,625 gal (47,800 L) per building | – | **[primary]** [Oracle/OpenAI fact sheet](https://arrington.house.gov/UploadedFiles/FINAL_Oracle_OAI_Data_Center_Fact_Sheet_092225b.pdf) |
| Abilene, mayor's figure, whole campus | – | about 10 Mgal (38 ML) | – | **[press]** [Yahoo News](https://www.yahoo.com/news/articles/inside-look-abilene-data-center-031405132.html) |
| Crusoe, typical building | 1.7 Mgal (6.4 ML) | – | – | **[primary]** [Crusoe, water](https://crusoe.ai/resources/blog/water-stewardship-at-our-data-centers) |
| Crusoe, a 200 MW facility, all uses | – | 910,000 gal (3.4 ML) | – | **[primary]** [Crusoe 2025 impact report](https://www.crusoe.ai/resources/blog/crusoes-2025-impact-report) |
| **Oracle Project Jupiter**, New Mexico, 4 buildings | 2.5 Mgal (9.5 ML) each, 10 Mgal total, plus 0.96 Mgal for fuel cells | 0–1,000 gal top-up; fuel cells 167,000 gal (0.63 ML) | – | **[primary]** [Oracle, Project Jupiter](https://www.oracle.com/news/announcement/blog/the-facts-about-project-jupiter-water-usage-2026-06-16/) |
| **Fairwater Wisconsin**, phase 1 | – | 2.8 Mgal (10.6 ML) | 234,000 gal (0.89 ML) | **[press]** [Wisconsin Public Radio](https://www.wpr.org/news/microsoft-4-billion-investment-data-center-racine-county-mount-pleasant) |
| Fairwater Wisconsin, full build | – | up to 8.4 Mgal (31.8 ML) | 468,000 gal (1.8 ML) | **[press]** [Urban Milwaukee](https://urbanmilwaukee.com/2026/05/27/microsoft-doesnt-fear-review-of-its-data-centers-by-great-lakes-compact/) |
| **Fairwater Atlanta** | one year of use by 20 homes, about 2.2 Mgal (8.3 ML) at 300 gal/day each | no refill planned for 6+ years | – | **[primary]** [Microsoft, Atlanta](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/), conversion **[estimate]** |
| **Meta El Paso**, 1 GW | – | forecast average 400,000–500,000 gal/day = 146–183 Mgal/yr (553–691 ML) | contract cap 750,000 gal (2.8 ML), later 1.5 Mgal (5.7 ML) | caps **[primary]** [El Paso Water](https://www.epwater.org/epwater-discusses-water-service-to-meta); forecast **[press]** [Blockspace](https://blockspace.media/insight/meta-el-paso-data-center-water-demand/) *(search summary)* |
| **Meta Hyperion**, Louisiana | – | Meta expects 500–600 Mgal (1.9–2.3 billion L) | registered up to about 23 Mgal (87 ML); 8.4 Bgal/yr registered | **[press]** [WBRZ](https://www.wbrz.com/news/meta-s-louisiana-data-center-causing-concern-over-water-usage/) |
| **Project Blue**, Arizona (after redesign) | – | up to 31 Mgal (117 ML) from two wells | – | **[press]** [KJZZ, Project Blue](https://www.kjzz.org/fronteras-desk/2026-05-29/project-blue-data-center-could-use-up-to-31-million-gallons-of-water-per-year) |
| **QTS Fayetteville**, Georgia | – | expected 9,000–12,000 gal **per month** once running; 109 Mgal (413 ML) billed since Feb 2024, **for construction** | – | **[press]** [Atlanta News First](https://www.atlantanewsfirst.com/2026/07/13/records-raise-questions-about-georgias-largest-data-center-its-water-use/) |

Points to keep straight:

- **The fill is small next to a city.** 8 Mgal is about 36% of one day's use in Abilene (22 Mgal/day average). **[press]** [Texas Tribune](https://www.texastribune.org/2025/09/25/texas-data-center-water-use/), share **[estimate]**
- **Abilene's top-up figure quadrupled.** The first public number was 12,625 gal per building a year. Crusoe's page now says about 50,000. Both are tiny, but use the newer one.
- **"Loop top-up" is not "campus water use".** The gap between 0.4 Mgal (loop) and 10 Mgal (the mayor's campus figure) is most likely toilets, kitchens, cleaning, humidifying and landscaping. **[estimate]**
- **Registered or contracted maximum is not expected use.** Hyperion's registered 23 Mgal/day is about 15 times what Meta says it will use on average (550 Mgal ÷ 365 = 1.5 Mgal/day). **[estimate]** Independent researchers told WBRZ that the state does not monitor actual use. **[press]** [WBRZ](https://www.wbrz.com/news/meta-s-louisiana-data-center-causing-concern-over-water-usage/)
- **Construction uses real water too.** Dust control, concrete and pipe flushing. Meta's 2024 construction water worldwide was 1,019 ML (269 Mgal), a quarter of what its running data centers withdrew. **[primary]** [Meta 2025 data index](https://sustainability.atmeta.com/wp-content/uploads/2025/10/Meta_2025-Environmental-Data-Index.pdf)

### 3b. Evaporative sites: real yearly use

**Google, 2025, site by site** (million gallons; billion litres in brackets). **[primary]** [Google 2026 environmental report](https://sustainability.google/google-2026-environmental-report/) A copy was read through **[press]** [PPC Land PDF copy](https://ppc.land/content/files/2026/07/7f477eb723fe0c23d03f94b90a08882b9f28187d.pdf).

| Site | Withdrawn | Consumed | Cycles implied |
|---|---|---|---|
| Council Bluffs, Iowa | 1,746 (6.61) | **1,346 (5.10)** | 4.4 |
| Mayes County, Oklahoma | 1,397 (5.29) | 1,081 (4.09) | 4.4 |
| New Albany, Ohio | 1,008 (3.82) | 836 (3.16) | 5.8 |
| Berkeley County, South Carolina | 989 (3.74) | 902 (3.41) | 11 |
| The Dalles, Oregon | 654 (2.48) | **469 (1.78)** | 3.5 |
| Papillion, Nebraska | 678 (2.57) | 548 (2.08) | 5.2 |
| Douglas County, Georgia (mostly reclaimed water) | 441 (1.67) | 367 (1.39) | 6.0 |
| Henderson, Nevada | 402 (1.52) | 239 (0.91) | 2.5 |
| Midlothian, Texas | 264 (1.00) | 220 (0.83) | 6.1 |
| Mesa, Arizona (air-cooled) | 19 (0.07) | 10 (0.04) | – |
| **All data centers** | **13,562 (51.3)** | **10,523 (39.8)** | 4.5 |

- "Cycles implied" = withdrawn ÷ (withdrawn − consumed). It is my calculation and a rough one, because some sites have other uses. **[estimate]**
- Google's total consumption, offices included, rose 34% on 2024, to 10.9 Bgal (41 billion L). Google says 28% of its freshwater came from sources at medium or high risk. **[primary]** [Google 2026 environmental report](https://sustainability.google/google-2026-environmental-report/)
- I found no electricity figure by site in this report, so the WUE of Council Bluffs cannot be worked out from it.

**Microsoft, fiscal 2025.** **[primary]** [Microsoft 2026 data fact sheet](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-Environmental-Data-Fact-Sheet-PDF.pdf)

| Site | Withdrawn | Electricity | Litres per kWh |
|---|---|---|---|
| Phoenix | 981 ML (259 Mgal) | 954 GWh | 1.03 |
| Quincy, Washington (74% non-drinking water) | 1,292 ML (341 Mgal) | 1,382 GWh | 0.94 |
| San Antonio (79% non-drinking water) | 420 ML (111 Mgal) | 1,441 GWh | 0.29 |
| Des Moines | 264 ML (70 Mgal) | 2,152 GWh | 0.12 |
| **All sites** | 13,266 ML (3.50 Bgal); consumed 8,170 ML (2.16 Bgal) | – | 0.27 for 2025 **[primary]** [Microsoft water blog](https://blogs.microsoft.com/blog/2026/06/24/inside-microsofts-two-decade-push-to-cut-water-intensity-while-scaling-for-growth/) |

Half of Microsoft's withdrawals are in water-stressed areas, and most sites have no meter on the discharge side, so consumption is partly estimated. **[primary]** [Microsoft 2026 data fact sheet](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-Environmental-Data-Fact-Sheet-PDF.pdf)

**Meta, 2024.** Data centers withdrew 4,145 ML (1.10 Bgal) and consumed 2,974 ML (786 Mgal). WUE 0.19 L/kWh, which Meta bases on withdrawal. Water used at power plants for its electricity: 72,207 ML (19.1 Bgal), before credit for its renewable contracts. **[primary]** [Meta 2025 data index](https://sustainability.atmeta.com/wp-content/uploads/2025/10/Meta_2025-Environmental-Data-Index.pdf)

**Amazon, 2025.** 2.5 Bgal (9.5 billion L) withdrawn, WUE 0.12 L/kWh. **[primary]** [Amazon](https://aboutamazon.com/news/sustainability/amazon-data-center-water-usage) No site-by-site list found.

**xAI Memphis.** Peak about 381,000 gal/day (1.4 ML) in Aug–Sept 2025, against 1 Mgal/day first projected. **[press]** [Daily Memphian](https://dailymemphian.com/article/58474/analyzing-xai-mlgw-bills)

### 3c. WUE averages (litres per kWh of IT electricity)

| Figure | Who | Source |
|---|---|---|
| 0.12 | Amazon 2025 | **[primary]** [Amazon](https://aboutamazon.com/news/sustainability/amazon-data-center-water-usage) |
| 0.19 | Meta 2024 | **[primary]** [Meta 2025 data index](https://sustainability.atmeta.com/wp-content/uploads/2025/10/Meta_2025-Environmental-Data-Index.pdf) |
| 0.27 | Microsoft 2025 (2.3 in the early 2000s) | **[primary]** [Microsoft water blog](https://blogs.microsoft.com/blog/2026/06/24/inside-microsofts-two-decade-push-to-cut-water-intensity-while-scaling-for-growth/) |
| **0.36** | US average 2023; 0.45–0.48 expected after | **[primary]** [LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf) |
| 0.32 / 0.61 / 0.67 | LBNL: hyperscale / AI-specialised / mid-size and colocation | **[primary]** [LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf) |
| 0.84 | "industry average" as quoted by Amazon | **[primary]** [Amazon](https://aboutamazon.com/news/sustainability/amazon-data-center-water-usage) |
| about 2.0 | LBNL model: liquid cooling with towers and water-cooled chillers | **[primary]** [LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf) |

The US averages differ by more than a factor of two. Prefer LBNL's 0.36, because its method is published; I did not trace the source behind Amazon's 0.84. Company averages also mix cool and hot climates.

LBNL puts direct US data center water at **66 billion L (17.4 Bgal) in 2023**, up from 21.2 billion L in 2014. **[primary]** [LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf) LBNL's 2025 update has **no new water figures**. **[primary]** [LBNL 2025 update](https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update)

### 3d. Worked calculation: 1 GW of IT, fully evaporative against closed loop

**Assumptions** **[estimate]**: 1,000 MW of IT, 85% average load → 1,000,000 kW × 8,760 h × 0.85 = **7.446 billion kWh a year**.

**Fully evaporative, per year, three ways:**

| Method | Sum | Result |
|---|---|---|
| A. NVIDIA's figure for tower-cooled plants, 2.6 Mgal/MW/yr **[primary]** [NVIDIA blog](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/) | 2.6 × 1,000 | **2.6 Bgal (9.8 billion L)** |
| B. Physics, warm water straight to towers, all heat leaves by evaporation (2.43 MJ per litre → 1.48 L/kWh) **[estimate]** | 7.446 × 1.48 = 11.0 billion L | **2.9 Bgal (11.0 billion L)** |
| C. LBNL's 2.0 L/kWh for towers plus chillers **[primary]** [LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf) | 7.446 × 2.0 = 14.9 billion L | **3.9 Bgal (14.9 billion L)** |

**Use "about 3 billion gallons (11 billion litres) a year", range 2.6–3.9.** These are mainly water evaporated. Water drawn from the supply is higher by one third at 4 cycles of concentration (about 4 Bgal).

**Fully evaporative, peak day (100% load, hot):**

- With chillers: 1,000 MW = 284,345 tons of cooling. EPA's rule is about 1.8 gal evaporated per ton-hour, **[primary]** [EPA WaterSense guide](https://19january2021snapshot.epa.gov/sites/static/files/2017-12/documents/ws-commercialbuildings-waterscore-mechanical-systems-guide.pdf) which already allows for the chiller's own heat **[estimate]**. 284,345 × 1.8 × 24 = **12.3 Mgal (46.5 ML) evaporated**. Supply needed at 4 cycles: × 4/3 = **16.4 Mgal (62 ML)**. Blowdown to the sewer: 4.1 Mgal (15.5 ML). **[estimate]**
- Warm water straight to towers, no chillers: 24 million kWh × 1.48 = 35.6 ML = 9.4 Mgal evaporated, 12.5 Mgal (47 ML) supplied. **[estimate]**
- So: **12–16 Mgal (47–62 ML) on the hottest day.** That is 57–75% of what the whole city of Abilene uses on an average day.

**Closed loop, per year:**

- Loop top-up at 5% of a 10 Mgal fill: **0.5 Mgal (1.9 ML)**.
- People, cleaning, humidifying, testing: about **6.5 Mgal (25 ML)**, set between two real figures. Crusoe's 910,000 gal for 200 MW scales to about 4.6 Mgal per GW; the Abilene mayor's campus figure is about 10 Mgal.
- Total **about 7 Mgal (26.5 ML)**, range 5–10. **[estimate]**
- Peak day about **60,000 gal (0.23 ML)**. **[estimate]**

**Ratio: about 400 to 1** (3,000 ÷ 7).

**Hybrid is the awkward middle.** A "closed loop with evaporative help" can look tiny over a year and still need a big pipe:

- Ren and co-authors: peak-day demand for dry systems with evaporative help is often 6–10 times the daily average, and over 30 times at Fairwater Wisconsin. For towers it is a little over 2. Meta's Lebanon, Indiana site has 8 Mgal/day of capacity planned despite its closed loop. **[primary]** [Ren et al. 2026](https://arxiv.org/html/2603.02705v2) (preprint)
- So ask two questions of any site: how much per year, and **how much on the worst day?**

### 3e. Indirect water, at the power plant

- LBNL 2023: about **800 billion L (211 Bgal)** for US data centers, 12 times their direct use. That is 4.52 L/kWh. **[primary]** [LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf)
- This figure includes evaporation from hydropower reservoirs, which many people argue should not be charged to electricity. It also leaves out on-site generation. **[primary]** [LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf)
- By plant type, water consumed per MWh: **[primary]** [NREL/Macknick](https://www.osti.gov/servlets/purl/1219149)

| Plant | gal/MWh | L/kWh |
|---|---|---|
| Nuclear, cooling tower | 672 | 2.54 |
| Gas steam, tower | 826 | 3.13 |
| Gas combined cycle, tower | 198 (130–300) | 0.75 |
| Gas combined cycle, dry-cooled | 2 | 0.01 |
| Simple-cycle gas turbine | close to none (not checked in this paper) | ~0 |
| Wind, solar PV | close to none (not checked in this paper) | ~0 |

For a 1 GW-IT campus using about 8.2 TWh a year (average PUE 1.10): **[estimate]**

| Supply | Water per year |
|---|---|
| LBNL's US data center average | 9.8 Bgal (37 billion L) |
| Tower-cooled gas combined cycle | 1.6 Bgal (6.1 billion L) |
| Dry-cooled gas combined cycle | 16 Mgal (62 ML) |
| On-site simple-cycle turbines, wind, solar | close to zero |

**So a campus can honestly claim near-zero water on site and still cause billions of gallons of use elsewhere.** Meta says 96% of its 2024 water was indirect. **[press]** [Bloomberg via Insurance Journal](https://www.insurancejournal.com/news/national/2026/10/13/888682.htm)

### 3f. Comparisons

| Thing | Water per year | Source | How many equal 3 Bgal (evaporative) | Closed loop's 7 Mgal equals |
|---|---|---|---|---|
| US household (300 gal/day) | 109,500 gal (415,000 L) | **[primary]** [EPA](https://www.epa.gov/watersense/how-we-use-water) | 27,400 | 64 homes |
| Golf course, desert Southwest (459 acre-ft) | 150 Mgal (566 ML) | **[primary]** [Google 2026 environmental report](https://sustainability.google/google-2026-environmental-report/) citing USGA 2012 | 20 | 1/21 |
| Golf facility, US median (66.3 acre-ft) | 21.6 Mgal (82 ML) | **[press]** [GCSAA survey](https://www.gcmonline.com/research/news/water-management-study-results-2022) *(search summary)* | 139 | 1/3 |
| Alfalfa circle, 125 acres, Dawson County TX (27.05 in) | 91.8 Mgal (348 ML) | **[primary]** [TWDB Report 378](https://www.twdb.texas.gov/publications/reports/numbered_reports/doc/R378_IrrigationMetering.pdf) | 33 | 1/13 |
| Alfalfa circle, Texas Panhandle (19.08 in) | 64.8 Mgal (245 ML) | **[primary]** [TWDB Report 378](https://www.twdb.texas.gov/publications/reports/numbered_reports/doc/R378_IrrigationMetering.pdf) | 46 | 1/9 |
| Alfalfa circle, Hudspeth County TX (45.59 in) | 154.7 Mgal (586 ML) | **[primary]** [TWDB Report 378](https://www.twdb.texas.gov/publications/reports/numbered_reports/doc/R378_IrrigationMetering.pdf) | 19 | 1/22 |
| Corn circle, Texas Panhandle (14.44 in) | 49.0 Mgal (186 ML) | **[primary]** [TWDB Report 378](https://www.twdb.texas.gov/publications/reports/numbered_reports/doc/R378_IrrigationMetering.pdf) | 61 | 1/7 |
| City of Abilene (22 Mgal/day) | 8.0 Bgal (30 billion L) | **[press]** [Texas Tribune](https://www.texastribune.org/2025/09/25/texas-data-center-water-use/) | 0.37 | 0.09% |

Arithmetic for a circle: 125 acres × inches ÷ 12 = acre-feet, × 325,851 gal. Example: 125 × 27.05 ÷ 12 = 281.8 acre-ft = 91.8 Mgal. **[estimate]**

Good narration line: *"Run dry, this campus uses less water in a year than one field of corn. Run wet, it would use as much as thirty fields of alfalfa."* Both halves are true only with the assumptions above.

A caution about comparisons: farm water is usually raw groundwater, while data centers often take treated drinking water. Peak-day load on a town's pipes matters as much as the yearly total.

---

## 4. Where water comes from and where it goes

### 4.1 Sources

- **Town drinking water** is the usual one. Google 2025: 10.9 Bgal drinking water, 1.7 Bgal non-drinking, 0.9 Bgal reclaimed. **[primary]** [Google 2026 environmental report](https://sustainability.google/google-2026-environmental-report/) In Texas, 98% of data centers that answered the state survey buy from public systems. Only 17% had answered at that point. **[press]** [Texas Public Radio](https://www.tpr.org/text/environment/2026-06-26/most-data-centers-wont-share-data-about-water-use-with-texas-lawmakers)
- **Wells:** Project Jupiter uses treated non-drinking well water. **[primary]** [Oracle, Project Jupiter](https://www.oracle.com/news/announcement/blog/the-facts-about-project-jupiter-water-usage-2026-06-16/) Hyperion is to draw on the Mississippi River Alluvial Aquifer. **[press]** [WBRZ](https://www.wbrz.com/news/meta-s-louisiana-data-center-causing-concern-over-water-usage/)
- **Reclaimed wastewater:** Google in Douglas County, Georgia (394 of 441 Mgal). **[primary]** [Google 2026 environmental report](https://sustainability.google/google-2026-environmental-report/) Amazon uses only reclaimed water at 26 sites. **[primary]** [Amazon](https://aboutamazon.com/news/sustainability/amazon-data-center-water-usage) xAI's $80M recycling plant in Memphis was paused, with restart promised by early 2027. **[press]** [Data Center Dynamics](https://www.datacenterdynamics.com/en/news/spacexai-to-restart-work-on-wastewater-treatment-facility-to-serve-memphis-data-centers-by-q1-2027/) *(search summary)*
- **Long supply contracts:** Fermi America's deal with Amarillo allows up to 2.5 Mgal/day (9.5 ML) for 20 years. **[primary]** [Amarillo–Fermi agreement](https://www.amarillo.gov/wp-content/uploads/2025/11/Fermi-America-Water-Supply-Agreement_10302025_accessible.pdf)

### 4.2 Where it goes: evaporative plant

- **Evaporation:** about 1% of the circulating flow for each 10 °F (5.6 °C) of cooling. **[primary]** [EPA WaterSense, towers](https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.3_Cooling_Towers.pdf)
- **Drift** (fine droplets): 0.05–0.2% of flow in older towers, under 0.005% in modern ones. **[primary]** [EPA WaterSense, towers](https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.3_Cooling_Towers.pdf)
- **Blowdown:** minerals build up as water evaporates, so some is drained off. Typical 2–4 cycles of concentration; 6 or more is possible. Going from 3 to 6 cycles cuts make-up by 20% and blowdown by half. **[primary]** [EPA WaterSense, towers](https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.3_Cooling_Towers.pdf)
- Blowdown normally goes to the town sewer. Fairwater reuses its water 2–5 times, then sends it to the city treatment plant. **[primary]** [Microsoft Wisconsin fact sheet](https://local.microsoft.com/wp-content/uploads/2025/10/Microsoft-datacenters-in-Wisconsin.pdf)
- **Chemicals:** scale and corrosion inhibitors, biocides, acid for pH. **[primary]** [EPA WaterSense, towers](https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.3_Cooling_Towers.pdf)

### 4.3 Where it goes: closed loop

- **Almost nowhere.** Small losses at seals, vents, filters and repairs. Crusoe can isolate a section and drain about 5,000 gal (19,000 L) for a repair, instead of the whole loop. **[primary]** [Crusoe, water](https://crusoe.ai/resources/blog/water-stewardship-at-our-data-centers)
- Abilene's loop is never fully drained, and its corrosion inhibitors are described as safe for the town sewer. **[primary]** [Crusoe, Abilene](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center)
- **Glycol is different.** The Open Compute guideline says never to put it in sewers, on the ground or in water. It goes to a recycler or licensed disposal. **[primary]** [OCP PG25 guidelines](https://www.opencompute.org/wp-content/uploads/2026/10/OCP-PG25-Guidelines-V1.0.0.pdf) Microsoft hauls its glycol away. **[primary]** [Microsoft Local](https://local.microsoft.com/blog/understanding-water-use-at-microsoft-datacenters/)
- No fixed replacement interval: fluid is changed when it fails its tests. **[primary]** [OCP PG25 guidelines](https://www.opencompute.org/wp-content/uploads/2026/10/OCP-PG25-Guidelines-V1.0.0.pdf)

### 4.4 On-site treatment

- Make-up water is treated for hardness and bacteria. **[primary]** [Microsoft Local](https://local.microsoft.com/blog/understanding-water-use-at-microsoft-datacenters/)
- A real example: a multi-gigawatt AI campus in the south-central US with no town water. Wells fill a **lined storage pond**, then filters and nanofiltration bring hardness below 30 ppm, with dosing skids for chemicals. **[primary]** [Xylem case study](https://amp.xylem.com/asset/a9670542-52da-4639-91c3-22ac5b49c565/High-Performance-Data-Center-reduces-cooling-risk.pdf) (vendor case study, site not named)
- Softening and side-stream filters are the standard extras. **[primary]** [EPA WaterSense, towers](https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.3_Cooling_Towers.pdf)
- I did not find a primary source for typical tank sizes or for how common reverse osmosis is. Model these as plausible, not documented.

### 4.5 People, humidity, rain

- On a closed-loop campus, domestic use is probably the largest single use. **[estimate]** Crusoe compares each Abilene building's yearly use to fewer than 20 homes. **[primary]** [Crusoe, Abilene community page](https://www.crusoe.ai/about/communities/texas/abilene)
- I found no measured figure for humidification at an AI site. DOE and ASHRAE guidance allows wide humidity ranges, which keeps it small. **[primary]** [DOE FEMP](https://www.energy.gov/cmei/femp/cooling-water-efficiency-opportunities-federal-data-centers)
- Stormwater: the large hard surface needs ponds. NVIDIA's example sets aside 5 acres in two basins, under a federal discharge permit. **[primary]** [NVIDIA DSX facility design](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)

---

## 5. Honest controversies

### 5.1 Real local stress

- **Texas.** Reservoirs serving the Abilene area were 39.4% full on 2026-12-31. **[primary]** [Water Data for Texas](https://www.waterdatafortexas.org/reservoirs/municipal/abilene) The Houston Advanced Research Center put Texas data centers at about 25 Bgal in 2025, 0.4% of state use, and up to 2.7% by 2030. **[press]** [Texas Tribune](https://www.texastribune.org/2025/09/25/texas-data-center-water-use/)
- **Georgia, Newton County.** Residents near Meta's site report dry and dirty wells since construction. Meta's own study says its site is unlikely to be the cause. A study before construction was never done. The county was on track for a water deficit by 2030. **[press]** [New York Times via NZ Herald](https://www.nzherald.co.nz/world/their-water-taps-ran-dry-when-meta-built-next-door/Z3AOHULFLZA3ZGKWXXMCY7P5TQ) Families sued in September 2026. **[press]** [Atlanta Journal-Constitution](https://www.ajc.com/news/2026/09/georgia-families-sue-meta-accuse-its-data-center-of-tainting-their-water/) *(search summary)* **Cause not proven.**
- **Georgia, Fayette County.** QTS used about 29 Mgal (110 ML) without being billed for about a year, through a metering mistake. It paid $147,474. The county says this did not cause the low pressure residents noticed. **[press]** [Fortune](https://www.fortune.com/2026/05/13/data-center-georgia-arizona-water-wars/) **[primary]** [Fayette County](https://www.fayettecountyga.gov/news_detail_T2_R185.php)
- **Arizona.** Tucson refused Project Blue in August 2025. **[press]** [Fortune](https://www.fortune.com/2026/05/13/data-center-georgia-arizona-water-wars/) It returned as an air-cooled design outside the city. **[press]** [KJZZ, Project Blue](https://www.kjzz.org/fronteras-desk/2026-05-29/project-blue-data-center-could-use-up-to-31-million-gallons-of-water-per-year) Arizona's Colorado River share was cut by 27%. **[press]** [Bloomberg via Insurance Journal](https://www.insurancejournal.com/news/national/2026/10/13/888682.htm) Arizona State University water experts say on-site use is modest, similar to bottlers and golf courses, and that power plants are the larger part. **[press]** [KJZZ, Oct 2026](https://kjzz.org/science/2026-10-28/arizona-data-centers-drive-up-water-demand-but-not-the-way-you-might-think)
- Bloomberg found about two-thirds of data centers built or planned since 2022 are in high water-stress areas. **[press]** [Bloomberg](https://www.bloomberg.com/graphics/2025-ai-impacts-data-centers-water-data/) *(search summary)*

### 5.2 What is disclosed and what is not

- Google lists every site. Microsoft lists sites with electricity. Meta lists sites. Amazon gives a total. Sources as in 3b.
- **The Dalles:** the city fought for 13 months to keep Google's water use secret, then settled in December 2022. It handed over 10 years of data and now releases it yearly. Google paid the legal costs. **[press]** [GovTech](https://www.govtech.com/analytics/the-dalles-ore-settles-lawsuit-over-google-data-centers)
- **Racine, Wisconsin:** Fairwater's figures came out only after a lawsuit. **[press]** [Urban Milwaukee](https://urbanmilwaukee.com/2026/05/27/microsoft-doesnt-fear-review-of-its-data-centers-by-great-lakes-compact/)
- **Texas:** the state survey is compulsory, but response rates were 17–30% depending on date, and **[press]** [Texas Public Radio](https://www.tpr.org/text/environment/2026-06-26/most-data-centers-wont-share-data-about-water-use-with-texas-lawmakers) **[press]** [Texas Tribune via Route Fifty](https://route-fifty.com/infrastructure/2026/09/gov-greg-abbott-orders-texas-water-agency-penalize-data-centers-dont-report-their-water-usage/415989) the maximum fine is $500. **[press]** [Newsweek](https://www.newsweek.com/texas-data-centers-face-crackdown-calls-as-500-fine-derided-12566809) *(search summary)* In September 2026 the governor told the water agency to penalise those who do not answer. **[press]** [Texas Tribune via Route Fifty](https://route-fifty.com/infrastructure/2026/09/gov-greg-abbott-orders-texas-water-agency-penalize-data-centers-dont-report-their-water-usage/415989) I found no law that requires closed loops.
- **Power plants:** Arizona does not make utilities report water used for generation. **[press]** [KJZZ, Oct 2026](https://kjzz.org/science/2026-10-28/arizona-data-centers-drive-up-water-demand-but-not-the-way-you-might-think)

### 5.3 Figures that were wrong, and what is right

| Claim | Problem | Better figure |
|---|---|---|
| A Google site in Chile would use "more than 1,000 times" the local population's water (*Empire of AI*) | A government document wrote litres where it meant cubic metres, a factor of 1,000. Author Karen Hao confirmed and corrected it. **[press]** [The Intercept, Hao interview](https://theintercept.com/2026/01/02/empire-ai-sam-altman-colonialism/) | About the same as the residents' use: 104.5% of Cerrillos's 2019 residential water, at the permit's maximum. **[press]** [AI Weekly](https://aiweekly.co/alerts/the-atlantic-examines-ai-data-centers-real-water-use) **[press]** [Andy Masley](https://blog.andymasley.com/p/empire-of-ai-is-wildly-misleading) |
| "Every AI question uses a 500 mL bottle" | The study said 500 mL for **10–50** medium answers from GPT-3, in 2023, **including water at power plants**. **[primary]** [Ren et al. 2023](https://arxiv.org/pdf/2304.03271) | see 5.4 |
| Meta's Georgia site uses 500,000 gal/day | The article said this of "a data centre like Meta's". **[press]** [New York Times via NZ Herald](https://www.nzherald.co.nz/world/their-water-taps-ran-dry-when-meta-built-next-door/Z3AOHULFLZA3ZGKWXXMCY7P5TQ) | Meta reports 146 ML for 2024 at Stanton Springs = 38.6 Mgal/yr = **about 106,000 gal/day**. **[primary]** [Meta 2025 data index](https://sustainability.atmeta.com/wp-content/uploads/2025/10/Meta_2025-Environmental-Data-Index.pdf), sum **[estimate]** |
| Hyperion "will use 23 million gallons a day" | That is the registered maximum. | Meta expects about 1.5 Mgal/day. **[press]** [WBRZ](https://www.wbrz.com/news/meta-s-louisiana-data-center-causing-concern-over-water-usage/) |
| Closed loops "evaporate" their water | Some press describes it this way. It is wrong: closed-loop water stays in the pipes. | – |

On the Georgia row: the local utility's "10% of the county's water" does not fit easily with Meta's own number either. I could not resolve it. **[press]** [New York Times via NZ Herald](https://www.nzherald.co.nz/world/their-water-taps-ran-dry-when-meta-built-next-door/Z3AOHULFLZA3ZGKWXXMCY7P5TQ) **[primary]** [Meta 2025 data index](https://sustainability.atmeta.com/wp-content/uploads/2025/10/Meta_2025-Environmental-Data-Index.pdf)

### 5.4 Water per question

| Who | Figure | Covers | Source |
|---|---|---|---|
| Google, median Gemini text prompt, 2025 | 0.26 mL | on site only | **[primary]** [Google paper](https://arxiv.org/abs/2508.15734) |
| Sam Altman, average ChatGPT query, 2025 | 0.000085 gal = 0.32 mL | not explained | **[primary]** [Altman blog](https://blog.samaltman.com/the-gentle-singularity) |
| OpenAI study, Dec 2026, median | 0.002 mL on site; 0.91 mL at power plants | a quarter of its capacity, one month, no training | **[press]** [ABC](https://6abc.com/story/how-energy-water-does-chatgpt-answer-use-openai-says-depends-heavily-request/20146369/) |
| OpenAI study, mean | 0.97 mL on site | same | **[press]** [ABC](https://6abc.com/story/how-energy-water-does-chatgpt-answer-use-openai-says-depends-heavily-request/20146369/) |
| Ren et al. 2023, GPT-3, US average | 2.2 mL on site + 14.7 mL at power plants = 16.9 mL | older, larger model per answer | **[primary]** [Ren et al. 2023](https://arxiv.org/pdf/2304.03271) |

Fair sentence: *"Estimates run from a few thousandths of a millilitre to around 17 millilitres per answer, depending on the model, the length, the place, and whether the power plant is counted."* The mean in OpenAI's study is hundreds of times its median, so a few heavy requests dominate. Two of these five come from companies measuring themselves and choosing the boundary.

### 5.5 Waste heat

- It is real heat but lukewarm. Air-cooled halls give about 38 °C; heat pumps lift it to 70–75 °C for district heating. **[press]** [Ramboll](https://www.ramboll.com/en-us/insights/decarbonise-for-net-zero/the-emerging-role-of-data-center-heat-reuse) *(search summary)* Rubin-class liquid at about 55 °C is more useful. **[estimate]**
- Working examples are in Europe: Stockholm heats about 30,000 flats, Mäntsälä in Finland about 2,500 homes. **[press]** [EESI](https://www.eesi.org/articles/view/thermal-energy-networks-turn-data-center-waste-heat-into-a-hot-commodity)
- In rural west Texas there is no district heating network and little winter demand. Greenhouses are the plausible use. **[estimate]** Do not show this as normal practice.

---

## 6. What it looks like (for modelling)

Items marked **[estimate]** here are modelling judgement, not documented facts.

### 6.1 In the hall

- **Rack:** 600 mm wide, 2,294 mm high, 1,068 mm deep (1,200 with rear extension), 48U. 18 compute trays and 9 switch trays. Trays 438 × 43.6 × 766 mm, 29 kg. **[primary]** [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf)
- **Rear of rack:** two vertical brushed-stainless manifolds, one at each side, with a row of small couplings. **[primary]** [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf) Quick disconnects are colour-marked **blue and red**. **[primary]** [Danfoss UQD](https://assets.danfoss.com/documents/572390/AI423953312825en-001001.pdf) *(search summary)* I read that as cold and warm.
- **Hoses:** black braided or EPDM, 2 in (50 mm), from overhead headers, with a sanitary clamp at the rack end. Clamp type from **[primary]** [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf); hose colour **[estimate]**.
- **Row header:** polished or brushed stainless, 6 in (168 mm outside) typical, hung from the ceiling or under the floor. Size from **[primary]** [OCP Modular TCS](https://www.opencompute.org/documents/ocp-modular-tcs-rev-1-final-2025-pdf). Each branch has a hand valve, strainer and an electric control valve. **[primary]** [NVIDIA GTC talk](https://www.nvidia.com/assets/nvod/md/gtcberlin26-sb61141.md)
- **Leak trays and sensing cable** under joints. **[estimate]**
- **Hot aisle:** clear panels and doors closing the aisle between rack backs. **[primary]** [NVIDIA DSX facility design](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview) for its use; panel look **[estimate]**.

### 6.2 Mechanical gallery

- **CDU:** black or dark grey cabinet, 1.2 × 1.2 × 2.4 m, 7-inch touchscreen at eye level, 6 in pipes at top or bottom. **[primary]** [Vertiv CDU data sheet](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf) Cabinet colour **[estimate]**. Stand them in rows of six.
- **Inside the CDU:** a brazed stack of thin stainless plates, two vertical pumps, filters. Good cutaway subject.
- **Fan wall:** a flat steel wall about 4.3 m wide and 4 m high, **[primary]** [Munters](https://www.munters.com/globalassets/inriver/resources/ps-data-center-mcw2-202305-en.pdf) *(search summary)* with 6 or 8 centrifugal fans of 630 mm in a grid, coil and filter behind, flanged pipes at the top. **[primary]** [Airedale AireWall ONE](https://www.airedale.com/products/precision-ac/airewall-one/)
- **Pipe colours:** Google paints hall pipes **blue (cold) and red (hot)**, and tower pipes **green (cold) and yellow (hot)**. **[primary]** [Google blog](https://blog.google/outreach-initiatives/sustainability/getting-heat-out-look-at-evaporative/) Most sites use plain insulated pipe with coloured bands and flow arrows. **[estimate]**

### 6.3 Cooling yard, closed loop

- **Chillers:** light grey (**RAL 7035**) powder-coated panels on a galvanised base frame. Fans in rows on top, about 800 mm, black sickle blades under wire guards, air blown straight up. Control panels at one short end. **[primary]** [Airedale OptiChill manual](https://www.airedale.com/wp-content/uploads/2020/01/TM_OPTICHILL_FREECOOL_R134a_750-1250kW_7197700_v1.11.1_04_2019.pdf) Blade colour **[estimate]**.
- Sides are V-shaped banks of dark finned coil, with dust-coloured staining after a summer. **[estimate]**
- Size for the campus: 17.07 × 3.05 × 2.69 m, 36 fans, 22.7 t. **[primary]** [Trane TCA sheet](https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Sales/TCA-SLB001-EN_05072026.pdf)
- Stand them side by side, short end to the building, about 6 m from centre to centre, on concrete strips with gravel between. **[estimate]**
- **Headers:** DN600 steel in bright aluminium jackets on low steel racks, with a flanged branch, two butterfly valves and a flexible joint at each chiller. **[estimate]**
- **Motion:** shimmering air above the fans, no white cloud. Fans at different speeds. In winter many stand still. **[estimate]**
- **Sound:** 65 dBA at 10 m for one large York unit, the YVAM. **[primary]** [York YVAM](https://www.york.com/commercial-equipment/chilled-water-systems/air-cooled-chillers/yvam_ch/yvam-air-cooled-magnetic-bearing-centrifugal-chiller) *(search summary)*

### 6.4 Evaporative alternative

- **Tower cell:** 7.34 m long, 4.27 m wide, 6.83 m high. Galvanised steel frame, pale fibreglass panels and **horizontal louvres on two sides**. One very large fan in a round collar on top, with guard, ladder and handrail. **[primary]** [BAC Series 3000](https://baltimoreaircoil.com/download_api_endpoint/536/b8_ct_s3000_20150914.pdf)
- Water falls inside through plastic fill into a basin. **[estimate]**
- White plume in cool, damp weather. Google shows plumes at The Dalles. **[primary]** [Google 2026 environmental report](https://sustainability.google/google-2026-environmental-report/) On a hot, dry Texas afternoon there is usually **no visible plume**. **[estimate]**
- Needs next to it: water tanks, chemical store with bunded tanks, sand filters, blowdown line.

### 6.5 Water objects on a closed-loop campus

- One or two fire-water tanks, a small treatment building, a fill connection, glycol totes on spill pallets, two stormwater ponds that are often dry. **[estimate]** Ponds follow **[primary]** [NVIDIA DSX facility design](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview).
- Scale for the fill: **10 Mgal is about 15 Olympic pools** (2,500 m³ each), or one pond 100 × 100 × 3.8 m. **[estimate]**

---

## 7. Contradictions and doubts

1. **Abilene top-up:** 12,625 or 50,000 gal per building per year. Same project, later figure four times higher.
2. **Fill per building:** 1.0 Mgal (Abilene), 1.7 (Crusoe typical), 2.5 (Jupiter). Buildings differ in size, and the definition of "loop" may differ.
3. **Yearly top-up:** "0–1,000 gal" (Oracle, Jupiter) against 50,000 (Crusoe). Oracle's figure looks very optimistic to me. **[estimate]**
4. **"100% liquid-cooled"** (NVIDIA) against **96%** (Lenovo) for the same rack family.
5. **Rubin rack power:** 187, 198, 227 or 330 kW, depending on document and mode. This file uses 227 kW.
6. **Vertiv CDU2300 height:** 2,400 mm (data sheet), 2,300 mm (manual).
7. **Industry WUE:** 0.36 (LBNL) against 0.84 (quoted by Amazon).
8. **Evaporative 1 GW:** 2.6–3.9 Bgal by three methods. LBNL's 2.0 L/kWh is above the all-evaporation limit for a plant without chillers, so it must include compressor heat. **[estimate]** My peak day is 1.5–2 times the daily average (8 Mgal), a little under the 2.2 that Ren and co-authors give for towers, **[primary]** [Ren et al. 2026](https://arxiv.org/html/2603.02705v2) so the peak could be somewhat higher.
9. **Fairwater Wisconsin** was said to use as little water a year as one restaurant, **[press]** [Tom's Hardware](https://www.tomshardware.com/tech-industry/big-tech/microsoft-ceo-says-new-ai-data-centers-use-as-little-water-annually-as-a-restaurant-closed-loop-cooling-system-aims-to-slash-consumption-from-millions-of-gallons-as-ai-infrastructure-faces-mounting-environmental-scrutiny) *(search summary)* yet its full-build peak day is 468,000 gal.
10. **Texas 2025 total:** 25 Bgal **[press]** [Texas Tribune](https://www.texastribune.org/2025/09/25/texas-data-center-water-use/) or 49 Bgal **[press]** [Fortune](https://www.fortune.com/2026/05/13/data-center-georgia-arizona-water-wars/), both credited to the same research centre.
11. **QTS Georgia:** 29 Mgal (unbilled) and 109 Mgal (all billed since 2024) are different things. Both are mostly construction water.
12. **Meta Georgia:** "10% of county use" against Meta's 106,000 gal/day.
13. **Abilene chillers:** Epoch's count comes from satellite images, and the exact model is uncertain.
14. **Abilene weather data** used here covers 1973–1996. Summers are hotter now, so free-cooling hours are probably overstated.

---

## 8. Proposed design for the composite campus

Everything in this section is **[estimate]**: invented, but built from the sourced figures above. One consistent set of numbers.

### 8.1 Campus

| Item | Value |
|---|---|
| Total power at peak | 1,200 MW |
| IT power | 1,000 MW, 8 buildings × 125 MW |
| PUE | 1.20 on the hottest afternoon, about 1.10 over the year |
| Average load | 85% |
| Electricity per year | 7.45 TWh IT, 8.2 TWh total |
| Racks | about 516 compute racks per building at 227 kW (117 MW), plus 8 MW network, storage and other |

### 8.2 One building (125 MW IT)

| Item | Value | How |
|---|---|---|
| Heat to liquid | 112.5 MW | 90% |
| Heat to air in the hall | 12.5 MW | 10% |
| Extra heat from pumps and electrical rooms | about 6 MW | makes 131 MW total |
| **Rack loop (PG25)** | 45 °C out, 55 °C back | Rubin-class |
| Rack loop flow | 168,750 L/min (44,600 gpm) | 112,500 kW × 1.5 |
| **CDUs, 2.3 MW class** | **60 installed, 50 needed** | 10 groups of 5+1; 2,250 kW and 3,375 L/min each (limit 3,400) |
| **Warm facility loop** | 40 °C out, 50 °C back, 115 MW | 41 °C is the maximum for 45 °C racks |
| Warm loop flow | 167,000 L/min (44,000 gpm) | 115,000 ÷ (4.18 × 10) |
| Warm loop mains | 4 circuits, each DN600 (24 in) supply and return | 2.5 m/s |
| **Cool facility loop** | 22 °C out, 32 °C back, 16 MW | feeds fan walls, electrical rooms |
| Cool loop flow | 23,200 L/min (6,100 gpm) | 16,000 ÷ (4.18 × 10) |
| Cool loop mains | 2 circuits, each DN300 (12 in) | 2.7 m/s |
| **Fan walls, 400 kW** | 40 installed, 32 needed | 20 in each side gallery |
| **Outdoor units, 3 MW class** | **56 installed, 46 needed** | warm: 40 needed + 8 spare; cool: 6 needed + 2 spare |
| Yard layout | 28 units on each long side (24 warm + 4 cool) | about 170 m × 20 m per side at 6 m spacing |
| Fans | 2,016 | 56 × 36 |
| **Facility water fill** | **1.25 Mgal (4.73 ML)** | Abilene 1.0, Crusoe typical 1.7 |
| PG25 in rack loops | about 150,000 L (40,000 gal) | rough guess, about 1.3 L per kW |

Time for the facility water to go round once: 4.73 million L ÷ 190,000 L/min ≈ **25 minutes**.

### 8.3 Whole campus

| Item | Value |
|---|---|
| CDUs | 480 |
| Fan walls | 320 |
| Outdoor units | **448**, with 16,128 fans |
| One-time fill | **10 Mgal (37.9 ML)**, plus about 0.3 Mgal (1.2 ML) of PG25 |
| Loop top-up | 0.5 Mgal (1.9 ML) a year, 5% of the fill |
| People, cleaning, humidity, testing | 6.5 Mgal (24.6 ML) a year |
| **Total water per year** | **7 Mgal (26.5 ML)** |
| **Peak day, running** | **60,000 gal (0.23 ML)** |
| Peak day, filling one building over 10 days | 125,000 gal (0.47 ML) |
| WUE on site | 0.0036 L/kWh |

The busiest water day in the campus's life is a filling day, not a hot day. Worth a line in the narration.

If you prefer Abilene's look, use 80 smaller units per building (24 fans, 14.4 × 2.2 × 2.9 m, 1.76 MW). That makes 640 units and 15,360 fans at campus level. Their published supply temperature stops at 26 °C **[primary]** [Airedale TurboChill DCS](https://www.airedale.com/products/chillers/turbochill-dcs/), so they suit a cooler-water design like Abilene's rather than the 40 °C loop above. Do not mix the two.

### 8.4 How it runs through the year

Abilene temperatures for an average year, 1973–1996. **[primary]** [NOAA engineering weather data, Abilene](https://www.ncei.noaa.gov/pub/data/EngineeringWeatherData_CDROM/engwx/abilene_tx.pdf)

| Outdoor air | Hours | Share | What the warm loop does |
|---|---|---|---|
| below 90 °F (32 °C) | 8,200 | 94% | fans only, no compressors (assumes water 8 °C above air) |
| 90 °F and above | 561 | 6.4% | fans plus compressors |
| 95 °F (35 °C) and above | 191 | 2.2% | the hard afternoons |

- Design day 99 °F (37 °C), with a wet bulb of 71 °F (22 °C). **[primary]** [NOAA engineering weather data, Abilene](https://www.ncei.noaa.gov/pub/data/EngineeringWeatherData_CDROM/engwx/abilene_tx.pdf) That large gap is why evaporation is so tempting here.
- On the design day the coils bring 50 °C water down to about 45 °C, and compressors do the last 5 °C: about 57 MW of chilling per building. At 5 units of cooling per unit of electricity that is 11.5 MW.
- Peak overhead per building: compressors 11.5 + cool loop chillers 4 + CDU pumps 2.4 + fans 2.2 + yard pumps 1.5 + electrical losses 3.5 ≈ 25 MW. 125 + 25 = 150 MW, and 8 × 150 = **1,200 MW**. It closes.
- The cool loop (22 °C) needs compressors for much more of the year.
- The outdoor unit is a stand-in: Trane's published size, **[primary]** [Trane TCA sheet](https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Sales/TCA-SLB001-EN_05072026.pdf) with the warm-water ability York claims for its YDAM. **[primary]** [York YDAM](https://www.johnsoncontrols.com/building-insights/thought-leadership/vertical-cooling-smaller-footprint-york-ydam) The Trane sheet itself only lists supply water up to 85 °F (29 °C).

### 8.5 The evaporative alternative, same campus

| | Closed loop (built) | Evaporative (not built) |
|---|---|---|
| Water evaporated per year | near zero | **about 3 Bgal (11 billion L)** |
| Water supplied per year | 7 Mgal (26.5 ML) | about 4 Bgal (15 billion L) at 4 cycles |
| Peak day supply | 60,000 gal (0.23 ML) | **12–16 Mgal (47–62 ML)** |
| To the sewer per peak day | a few tens of thousands of gallons | 3–4 Mgal (12–16 ML) |
| Outdoor equipment | 448 long boxes, 16,128 small fans | about 171 tower cells plus spares, say 190, one big fan each |
| Cooling electricity on the hottest hours | higher | lower by 25–35% |
| Needs from the town | a small pipe | a new water plant or reclaimed-water line, and sewer capacity |

Tower count: 1,050 MW ÷ 4.396 kW per tower ton = 238,800 tons ÷ 1,394 per cell = 171.

Peak supply of 12–16 Mgal is more than half of what the whole city of Abilene uses on an average day. That is the reason a west Texas campus would not choose it, even though it saves power.

### 8.6 The water the campus does not show

At 8.2 TWh a year, the power plants would use between about 16 Mgal (dry-cooled gas) and 1.6 Bgal (tower-cooled gas), or 9.8 Bgal by LBNL's US average. If the campus has its own simple-cycle turbines, the added water is close to zero. **The campus story must say which one it is.**

### 8.7 Lines that are safe to narrate

- "The water in these pipes goes round and round. It was filled once, and about one part in twenty is added each year." (composite figure)
- "Ten million gallons sounds like a lot. It is less than half of what the nearby city uses in a day, and it is used once."
- "Evaporating water would save electricity on the hottest days. Here, water is the scarcer of the two."
- "Not every data center is like this. Google's site at Council Bluffs, Iowa, evaporated about 1.3 billion gallons in 2025."
- "And the power has to come from somewhere. Depending on the power plant, that can use far more water than the campus does."

Avoid: "zero water", "uses no water", "a bottle per question", "1,000 times", and any registered maximum given as actual use.

---

## 9. Not found

- NVIDIA's own channel width for its cold plates.
- Metered water data from any running gigawatt-class closed-loop campus. Abilene's figures are the operator's and the mayor's.
- Fill volume for Vantage Frontier, Meta El Paso or Hyperion.
- Typical on-site tank sizes, how common reverse osmosis is, and measured humidification water.
- A current ASHRAE design temperature for Abilene. The 1973–1996 federal data is used instead.
- Results of the 2026 Texas audit of data centers.
