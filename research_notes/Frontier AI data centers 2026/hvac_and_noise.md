# HVAC (air side) and noise of a large liquid-cooled AI data center, state as of December 2026

Tags used on every number: **[measured]** = someone put a meter there; **[manufacturer]** = maker's data or design guide; **[modelled]** = consultant's prediction in a permit or noise study; **[press]** = news, residents or trade press; **[estimated]** = my own calculation (only in "Inferences"). "Search extract" means the page itself refused automated reading and the fact comes from the text a search engine returned; treat it as weaker.

Lw = sound power (what the machine emits, no distance). Lp = sound pressure (what an ear or meter gets at a stated distance). They are different numbers and must not be mixed.

## What in a liquid-cooled AI data center still needs air, and how much of the heat goes to air?

### Takeaway
About 13% of a GB200/GB300 rack's heat (17–18 kW per rack) and about 4% of a Vera Rubin rack's heat (about 9 kW) still goes to room air. Counting network, storage and power equipment, designers size the air side at roughly 7–12% of the total hall load.

### Cited Findings
- **GB200 NVL72** [manufacturer, Apr 2025]: 115 kW to liquid, 17 kW to air per rack. SSDs, M.2 riser and network cards are air-cooled, and the tray keeps a small fan — [QCT](https://blog.qct.io/wp-content/uploads/2025/04/QCT-Qoolrack-Stand-Alone_Advanced-Liquid-Cooling-for-NVIDIA-GB200-NVL72-Systems.pdf)
- **GB300 NVL72** [manufacturer, search extract]: 118 kW liquid, 18 kW air; "85% of total rack is liquid cooled" — [Lenovo](https://lenovopress.lenovo.com/3dtours/gb300nvl72)
- CoreWeave gives 85% liquid / 15% air for GB200 [operator] — [CoreWeave](https://wf.coreweave.com/blog/why-you-need-liquid-cooling-for-ai-performance-at-scale). Vertiv's GB300 reference is 142 kW per rack with "80% liquid and 20% air" [manufacturer] — [Vertiv](https://www.vertiv.com/en-us/about/news-and-insights/corporate-news/vertiv-develops-energy-efficient-cooling-and-power-reference-architecture-for-the-nvidia-gb300-nvl72/)
- **Vera Rubin NVL72** [manufacturer, 2026]: up to 227 kW (MaxP) or 187 kW (MaxQ) per rack; "approximately 96% to liquid and 4% to air". Compute trays, NVLink switch trays and bus bar are fully liquid-cooled. The air part is rack ancillary: four 3U 110 kW air-cooled power shelves. Management nodes have eight small 1U fans at up to about 34,000 rpm — [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf)
- NVIDIA's own guide confirms four power shelves per rack, each with six "air-cooled 18.3 kW PSUs" — [NVIDIA DGX VR user guide](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)
- **Conflict:** NVIDIA's blog says Rubin is "100% liquid cooling" with no fans and sealed front panels — [NVIDIA blog](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/). The Lenovo and DGX documents show that the power shelves and management nodes still use air. Use "no fans in the compute trays", not "no fans in the rack".
- **Whole-hall example, Vera Rubin** [manufacturer, 2026, search extract]: 64 racks at 227 kW plus 34 air-cooled network racks (24 at 20 kW, 10 at 40 kW); liquid takes 96% of the GPU racks' heat — [Schneider Electric](https://blog.se.com/datacenter/2026/06/12/ai-factory-cooling-vs-cloud-data-centers-why-liquid-cooling-is-essential-for-high-density-ai-workloads/)
- A smaller Schneider reference design (21 Oct 2026): 42–56 AI racks and 32 network racks; fan walls fed with 64 °F (18 °C) chilled water take the residual heat; UPS gives five minutes — [Data Center Frontier, 16 Nov 2026](https://www.datacenterfrontier.com/design/article/55414793/schneider-electrics-ai-factory-strategy-moves-beyond-the-modular-data-hall)
- **Trane 250 MW Vera Rubin reference design** [manufacturer, Nov 2026]: air-side load 19.87 MW against 145.5 MW liquid in block 1, and 11.37 against 132.5 MW in block 2 — [Trane #507](https://www.trane.com/content/dam/trane-commercial/north-america/en/document/reference/trane-reference-design-dsxv2_507.pdf). The air-cooled-chiller version puts 93% of load on the liquid loop and 7% on the fan-wall loop — [Trane TCA](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf)
- **Microsoft Fairwater** [operator, 18 Sep 2025]: over 90% of capacity is on the closed liquid loop; the remaining ~10% (ordinary servers) uses outdoor air, with water only on the hottest days — [Microsoft](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)
- **Meta** [operator, 19 Oct 2026]: Prometheus has both purpose-built liquid halls and older "free-air" buildings where liquid-cooled racks dump heat back into room air (air-assisted liquid cooling). Racks: Catalina GB200 ~120 kW, Clemente GB300 ~135 kW, San Miguel Vera Rubin >170 kW. Meta also has a liquid-cooled network rack, IcePack — [Meta Engineering](https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/)
- **Battery rooms:** lead-acid rooms need continuous exhaust of at least 1 CFM/ft² or exhaust triggered by hydrogen detection, keeping hydrogen below 25% of its lower explosive limit (about 1% by volume), with sensors at the ceiling. Battery life halves for each 8–10 °C above 25 °C. Sealed lithium batteries do not off-gas in normal use; they fall under NFPA 855 with off-gas detection [vendor, 1 Sep 2026] — [AKCP](https://www.akcp.com/2026/09/01/battery-room-ventilation-requirements/)
- Battery makers ask for 77 °F (25 °C) — [Engineered Systems](https://www.esmagazine.com/articles/98828-designing-ventilation-for-battery-rooms)

### Inferences
- [estimated] Vera Rubin rack: 4% of 227 kW = 9 kW to air, half of GB200's 17 kW although the rack uses about 70% more power.
- [estimated] Schneider 64-rack hall: 64 × 9.1 kW + 880 kW of network racks = about 1.46 MW to air, or about 9.5% of the hall. The network racks, not the GPU racks, are then the main air load. This agrees with Trane's combined split (about 10%).
- For the 3D world: the air-cooled network and storage rows are where a visitor should hear and feel fans; the GPU rows should feel calm by comparison.

### Gaps
- No source found for the heat load of power rooms or offices in a named AI building.
- No source found for the Abilene split between liquid and air.

## What air-handling equipment is used, how big is it, and where does it stand?

### Takeaway
The standard is a fan wall: a 4 m-high bank of coils, filters and large slow fans in a service corridor beside the hall, about 500–800 kW each, blowing 27 °C air straight through the wall with no raised floor. Outside, Abilene has 80 air-cooled chillers per building, and Fairwater has 172 twenty-foot fans on cooling "fins" along its sides.

### Cited Findings
**Fan walls and CRAH units**
- Vertiv CoolLoop Thermal Wall CA80 [manufacturer, search extract]: 500 kW, 80,047 CFM, 3.67 m high × 3.96 m wide × 1.48 m deep, EC fans — [Vertiv](https://www.vertiv.com/en-us/products-catalog/thermal-management/room-cooling/vertiv-coolloop-thermal-wall-from-350-to-500-kw-ca80)
- Carrier 500 kW fan wall [manufacturer]: 1.6 m long × about 4.6 m wide × 4.0 m high, 8 EC fans, 23.5 kW fan power — [Carrier](https://www.carrier.com/commercial/en/sg/media/FanWallUnits_Catalogue_tcm178-282373.pdf)
- Trane TCDC fan coil wall [manufacturer, 2026]: up to 800 kW, 110,000+ CFM, return air up to 40 °C (104 °F), 2- or 4-inch MERV 8 or 11 filters, backdraft dampers, fan power under 6% of the heat moved. Trane CRAH units: 50–360 kW, 5,000–50,000 CFM, return air up to 43 °C (110 °F), also used to cool electrical rooms — [Trane #507](https://www.trane.com/content/dam/trane-commercial/north-america/en/document/reference/trane-reference-design-dsxv2_507.pdf)
- Wolf DCA [manufacturer]: up to 500 kW, stands in a technical corridor outside the server room, no raised floor — [Wolf](https://www.wolf.eu/en-de/professional/ahu-products/datencenter-fanwall-dca)

**Filters, outside air, humidity**
- Vera Rubin room air: filter continuously at MERV 8; filter entering outside air at MERV 11, preferably MERV 13; no zinc whiskers [manufacturer, 2026] — [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf)
- Dedicated outdoor-air (DOAS) units control humidity and building pressurisation — [ASHRAE DOAS course](https://www.ashrae.org/file%20library/professional%20development/learning%20portal/instructor-led%20training/online%20instructor-led/final_doas_2021.pdf). Outside air typically brings more than 80% of the yearly dehumidification load — [ASHRAE Handbook](https://handbook.ashrae.org/handbooks/S20/IP/s20_ch51/s20_ch51_ip.aspx)
- Meta's older air path: outside air passes filters, then a misting chamber, in a rooftop penthouse [operator] — [Meta](https://about.meta.com/media-gallery/data-centers/controlling-temperature-and-humidity)

**Fire and gas detection**
- Air-sampling (aspirating) smoke detection, with pipes drawing air from set points, is the preferred type for high-airflow halls, including liquid-cooled ones [vendor] — [ORR Protection](https://orrprotection.com/blog/traditional-smoke-detectors-vs-asd-in-liquid-cooled-data-center-racks-what-works-best/), [Johnson Controls](https://www.johnsoncontrols.com/building-insights/2025/thought-leadership/aspirating-smoke-detection)
- Lithium battery off-gas detectors give an early warning, at or below 10% of the flammable limit for hydrogen [manufacturer] — [Honeywell Li-ion Tamer](https://buildings.honeywell.com/us/en/brands/our-brands/li-ion-tamer/blog-posts/li-ion-tamer-receives-ul-mark)

**Where it stands in the newest buildings**
- **Stargate Abilene** [satellite and permit analysis, Jul–Sep 2026]: 8 buildings, 640 Airedale "OptiChill Free Cool" air-cooled chillers, 1,125.4 MW total cooling, 824 MW IT. Gas turbines stand beside building 2. Buildings 5–6 delivered by 10 Sep 2026; 7–8 estimated for 1 Nov 2026 — [Epoch AI](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIStargateAbilene)
- Each Abilene building has four 106,000 sq ft halls around a central utility hall, 500 racks and 25 MW per hall [trade press] — [ENR](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job). Heat leaves through air-cooled chillers on a closed loop [operator] — [Crusoe](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center)
- **Airedale OptiChill FreeCool, catalogue model** [manufacturer, May 2023; smaller than the Abilene units]: 12.85 m long × 2.2 m wide × 2.6 m high, 14.5–17 t, light grey (RAL 7035), 22 fans of 800 mm with sickle-shaped blades on top — [Airedale manual](https://www.airedale.com/wp-content/uploads/2020/01/TM_OptiChill_Freecool_R134a_7197700_V1.19.0_05_2023.pdf)
- **Munters Geoclima TMA chiller, 603 tons (~2.1 MW)** [manufacturer, in a Feb 2026 study]: 15.3 × 2.1 × 2.6 m, 12.5 t, 28 fans on top, 4 magnetic-bearing compressors, 248,574 CFM — [Sentinel sound study](https://cms2.revize.com/revize/eastwhitelandtownshippa/Planning%20&%20Development/Sentinel,%20Green%20Fig%20Data%20Center%20on%20Swedesford%20Road/6-3-Sound%20Study.pdf)
- **Microsoft Fairwater, Wisconsin** [operator, 18 Sep 2025]: three buildings, 1.2 million sq ft, 315 acres, two-storey halls; hot water goes to cooling fins on each side of the building with 172 twenty-foot (6 m) fans; "second largest water-cooled chiller plant on the planet" — [Microsoft](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)
- **Meta** [operator, Aug 2026]: new AI buildings use a closed loop with dry coolers — [Meta](https://about.fb.com/news/2026/08/closed-loop-cooling-explained-the-plumbing-behind-metas-ai/)

### Inferences
- [estimated] Abilene: 640 ÷ 8 = 80 chillers per building, about 1.76 MW each. An independent Alberta plan uses the same count, 80 per 100 MW building (see worked example).
- [estimated] One 25 MW hall with 13–20% of heat to air needs about 3.3–5 MW of air cooling: 7–10 fan walls of 500 kW, plus spares. Plausible layout: a continuous 4 m-high louvred wall along one or both long sides of the hall.
- [estimated] Air leaves the CA80 face at about 2.6 m/s on average (80,047 CFM over 14.5 m²): a steady light breeze, not a gale.
- [estimated] A 2.1 MW chiller moves about 117 m³/s, so its exhaust is roughly 18 °C warmer than the outside air (assuming about 0.5 MW of compressor heat). Show heat shimmer above the fans.

### Gaps
- Number, make and position of air handlers at Abilene and Fairwater: not found.
- No source for humidifier types, in-row coolers in 2026 AI halls, pressurisation in pascals, air changes per hour, or smoke-exhaust and fan-shutdown sequences. Do not state numbers for these.

## How warm, humid and windy is it in each place, and what does it feel like to stand there?

### Takeaway
Supply air in the newest designs is about 27 °C (81 °F), a warm summer room rather than a cold store. Hot aisles and return air reach about 38–46 °C (100–115 °F), and humidity is kept moderate.

### Cited Findings
- **ASHRAE classes** [standard, 5th edition] — [ASHRAE reference card](https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf)

| Class | Temperature | Humidity |
|---|---|---|
| A1–A4 recommended | 18–27 °C (64–81 °F) | dew point −9 to 15 °C, up to 70% RH (50% if corrosive gases) |
| A1 allowable | 15–32 °C | 8–80% RH, dew point up to 17 °C |
| A2 allowable | 10–35 °C | up to 80% RH, dew point up to 21 °C |
| A3 allowable | 5–40 °C | up to 85% RH, dew point up to 24 °C |
| A4 allowable | 5–45 °C | up to 90% RH, dew point up to 24 °C |
| H1 (dense air-cooled) | 18–22 °C recommended, 15–25 °C allowable | up to 80% RH, dew point up to 17 °C |

- Vera Rubin needs A2/A3 air at 8–85% RH, with liquid supply of 17–45 °C [manufacturer, 2026] — [Lenovo LP2527](https://lenovopress.lenovo.com/lp2527.pdf)
- Fan-wall supply air 27 °C (80.6 °F), fan-wall water 22 °C in and 32 °C out, in both Trane reference designs [manufacturer, Nov 2026] — [Trane #507](https://www.trane.com/content/dam/trane-commercial/north-america/en/document/reference/trane-reference-design-dsxv2_507.pdf), [Trane TCA](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf)
- **Airflow rule:** 158 CFM per kW at a 20 °F rise, 316 at 10 °F; IT equipment usually warms air by 20–35 °F — [Data Center Frontier](https://www.datacenterfrontier.com/special-reports/article/11427261/understanding-the-physics-of-airflow-in-high-density-environments), [Upsite](https://www.upsite.com/blog/equipment-delta-t-flow-rate-impact-data-center/)
- **Working in a hot aisle** [trade press, search extract]: a contained aisle at 105 °F (41 °C) works out to a wet-bulb globe temperature of about 83 °F; the limit quoted for continuous light work is 86 °F, and moderate work is allowed half the time — [TechTarget](https://www.techtarget.com/searchdatacenter/feature/Controversial-hot-aisle-containment-practices)
- Battery rooms: 77 °F (25 °C) — [Engineered Systems](https://www.esmagazine.com/articles/98828-designing-ventilation-for-battery-rooms)

### Inferences
What to show or narrate in each place (all [estimated] from the figures above):

| Place | Temperature | Air movement | Feel |
|---|---|---|---|
| In front of a fan wall | 27 °C / 81 °F | about 2.5 m/s | warm steady breeze |
| Cold aisle, GPU racks | 25–28 °C | light | warm, still; racks blow little |
| Cold aisle, network/storage racks | 25–28 °C | noticeable | draught towards the racks |
| Hot aisle (contained) | 38–46 °C / 100–115 °F | strong at rack height | dry, like standing near a hair-dryer |
| Battery room | about 25 °C | light exhaust | ordinary room |
| Among chillers, 35 °C day | 35 °C at intakes | pulled in at the sides, hot jet upward | hot, windy, loud |

- Air needed per rack at a 20 °F rise: GB200 about 2,700 CFM; GB300 about 2,850; Vera Rubin about 1,400.

### Gaps
- No first-hand temperature readings from a 2026 AI hall. No source for office or electrical-room set points.

## How much energy does the air side use compared with the liquid side?

### Takeaway
In a liquid-cooled AI hall, fan walls should use under about 1% of IT power and coolant pumps under about 2%; chillers and outdoor fans use most of the rest. Overall PUE figures for such sites are 1.05–1.15.

### Cited Findings
- Cooling is 60–80% of non-IT electricity: chillers first, then fans and pumps. Google and Meta run at about 1.1 PUE, Microsoft and AWS about 1.15 [analyst] — [SemiAnalysis](https://newsletter.semianalysis.com/p/datacenter-anatomy-part-2-cooling-systems)
- Moving 75% of heat to liquid cut server-fan power by 80%, facility power by 18.1% and total power by 10.2%; PUE went from 1.38 to 1.34 [manufacturer study, calculated] — [Vertiv](https://www.vertiv.com/en-us/about/news-and-events/articles/blog-posts/quantifying-data-center-pue-when-introducing-liquid-cooling/)
- Liquid-cooled PUE 1.05–1.15 [manufacturer, May 2026] — [Schneider](https://blog.se.com/datacenter/2026/05/14/how-liquid-cooling-redefining-data-center-efficiency-beyond-pue/). A Vera Rubin design is modelled at about 1.1 in San Francisco and Dallas [modelled, Nov 2026] — [Data Center Frontier](https://www.datacenterfrontier.com/design/article/55414793/schneider-electrics-ai-factory-strategy-moves-beyond-the-modular-data-hall)
- Fan walls draw under 6% of the heat they move, coolant distribution units under 2%; free cooling covers 98.1% of hours in Chicago [manufacturer, Nov 2026] — [Trane #507](https://www.trane.com/content/dam/trane-commercial/north-america/en/document/reference/trane-reference-design-dsxv2_507.pdf)
- Meta cut supply-fan energy by 20% in a pilot with learned controls [operator, Aug 2026] — [Meta](https://about.fb.com/news/2026/08/closed-loop-cooling-explained-the-plumbing-behind-metas-ai/)

### Inferences
- [estimated] Fan walls: 6% × 10–13% of load = at most 0.6–0.8% of IT power. Coolant pumps: 2% × 87–90% = at most 1.8%. Per kilowatt moved, air costs about three times as much fan power as liquid costs pump power.
- PUE hides part of the gain, because server fans count as IT load.

### Gaps
- No measured component-by-component PUE breakdown for a named AI site.

## How loud is it inside the halls, and do staff wear ear protection?

### Takeaway
Air-cooled GPU halls are quoted at 85–95 dBA and liquid-cooled halls at 65–75 dBA, but both ranges come from vendors and trade press. I found no independent meter reading from a GB200, GB300 or Vera Rubin hall.

### Cited Findings
- 85–95 dBA in air-cooled aisles, 65–75 dBA in liquid-cooled halls [press/vendor figures, collected in a Harvard review, 2 Oct 2026] — [arXiv 2610.03975](https://arxiv.org/pdf/2610.03975)
- Fans in traditional halls run "at or above 85 decibels" [manufacturer] — [NVIDIA](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/)
- **Air-cooled DGX H100** [manufacturer]: Lw 98.7 dB per server at 80% fan speed, up to 106 dB; 32 servers add up to 113.75 dB of sound power. NVIDIA's guide uses 85 dBA as the 8-hour unprotected limit and 15 minutes at 100 dBA, and says ear protection gives about 18 dBA in practice — [NVIDIA DGX SuperPOD](https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/sound.html)
- Up to 96 dBA inside a data center [press] — [TechTarget](https://www.techtarget.com/it-infrastructure/tip/Understanding-the-impact-of-data-center-noise-pollution). An older hall: 70–79 dB, highest near the HVAC units [measured, press report] — [Computerworld](https://www.computerworld.com/article/1584616/that-sound-you-hear-the-next-data-center-problem.html)
- Liquid-cooled comparison: HPE says Frontier has no fans and is quieter than Summit; the remaining fan noise came from the storage racks — [HPCwire](https://www.hpcwire.com/?p=144503)
- A reporter in an Ashburn AI hall with fan-cooled racks called it "demented white noise" [press, 23 Jul 2026] — [The Next Web](https://thenextweb.com/news/inside-ai-data-centre-ashburn-secrecy-backlash)
- **Microsoft Sydney SYD05** [measured, 11 Dec 2025], outside an air-handler louvre: 59 dBA at the louvre, 57 at 1 m, 55 at 2 m, 53 at 4 m — [Microsoft noise report](https://local.microsoft.com/wp-content/uploads/2026/05/250792-SYD05-Operational-Noise-Verification-Report-R0.pdf)
- **OSHA** [regulation]: at an 8-hour average of 85 dBA the employer must run a hearing-conservation programme and offer free protectors. The limit is 90 dBA for 8 h, then 95 for 4 h, 100 for 2 h, 105 for 1 h, 110 for 30 min, 115 for 15 min or less — [OSHA 1910.95](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.95)

### Inferences
Suggested levels for the 3D world [estimated]:

| Place | dBA | Character |
|---|---|---|
| Vera Rubin row, mid-aisle | 65–70 | low rush from fan walls, faint pumps |
| GB200/GB300 row | 70–75 | same plus small-fan hiss |
| Air-cooled network/storage row | 78–85 | high, thin whine and hiss |
| One metre from a fan wall | 72–80 | broad low roar |
| Older air-cooled GPU row (for contrast) | 88–95 | shouting needed at arm's length |

- At 65–75 dBA ear protection is not required by OSHA. In air-cooled rows at 85–95 dBA it is offered or required depending on exposure time.

### Gaps
- No dBA figure published for any fan wall. No source on what staff at Abilene, Fairwater or Meta actually wear.

## How loud is the outdoor equipment close up?

### Takeaway
One 2 MW-class chiller emits about 96–110 dBA of sound power, which is about 75–87 dBA at 1 m and 65–77 dBA at 10 m. An enclosed diesel generator is about 72–79 dBA at 7 m; an untreated gas turbine is far louder than either.

### Cited Findings
**Chillers**
- Munters 603-ton unit, sound power [manufacturer, Feb 2026]: 102.5 dBA at full fan speed; 98.6 at 60% speed and full load; 96.4 at 60% speed and about half load. Stated pressures are 69.0, 65.2 and 62.9 dBA, distance not given. Jacketing the compressors saves 4 dBA — [Sentinel sound study](https://cms2.revize.com/revize/eastwhitelandtownshippa/Planning%20&%20Development/Sentinel,%20Green%20Fig%20Data%20Center%20on%20Swedesford%20Road/6-3-Sound%20Study.pdf)
- Airedale OptiChill FreeCool, catalogue sizes, sound power [manufacturer, 2023]: 101–104 dBA; an Extra Quiet example 97 dBA. About 4 dB quieter to the sides and 8 dB at the end — [Airedale manual](https://www.airedale.com/wp-content/uploads/2020/01/TM_OptiChill_Freecool_R134a_7197700_V1.19.0_05_2023.pdf)
- Chiller assumed for the Olds, Alberta AI campus: sound power 110 dBA [manufacturer value in a Feb 2026 study] — [Olds noise assessment](https://www.olds.ca/media/xeehshjj/007770-nia-000-synapse-w-04-033-01-w5-olds-data-center-nia-report-1-1_000002.pdf)
- Mitsubishi 500-ton chiller: sound power about 107–108 dBA, pressure 74–75 dBA, distance not given [manufacturer] — [Mitsubishi](https://mitsubishicritical.com/data-center-cooling-solutions/chillers/)
- For scale, a small low-noise Carrier unit: sound power 83 dBA, 51 dBA at 10 m [manufacturer] — [Camden planning file](https://camdocs.camden.gov.uk/CMWebDrawer/Record/3071348/file/document)

**Octave bands for synthesis** (sound power; A-weighted as published)

| Hz | 31.5 | 63 | 125 | 250 | 500 | 1k | 2k | 4k | 8k |
|---|---|---|---|---|---|---|---|---|---|
| Munters, 100% fans, dB(A) | – | 69.3 | 86.4 | 88.3 | 95.0 | 98.7 | 95.5 | 91.1 | 84.9 |
| Munters, 60% fans, full load, dB(A) | – | 61.1 | 74.3 | 84.1 | 89.4 | 94.6 | 92.8 | 89.3 | 81.5 |
| Munters, 60% fans, ~half load, dB(A) | – | 61.0 | 74.1 | 83.4 | 87.7 | 92.3 | 90.5 | 86.8 | 79.2 |
| Olds chiller, each of 2 parts, unweighted dB | 90 | 92 | 105 | 100 | 108 | 101 | 98 | 89 | 82 |
| Olds transformer, unweighted dB | 104 | 106 | 108 | 103 | 101 | 99 | 93 | 88 | 84 |

Sources: [Sentinel](https://cms2.revize.com/revize/eastwhitelandtownshippa/Planning%20&%20Development/Sentinel,%20Green%20Fig%20Data%20Center%20on%20Swedesford%20Road/6-3-Sound%20Study.pdf), [Olds](https://www.olds.ca/media/xeehshjj/007770-nia-000-synapse-w-04-033-01-w5-olds-data-center-nia-report-1-1_000002.pdf)

**Generators**
- Microsoft Sydney, enclosed diesel, no load [measured, 11 Dec 2025]: 75–77 dBA at 1 m, 57–58 at 20 m, 54 at 40 m, 52 at 60 m — [Microsoft noise report](https://local.microsoft.com/wp-content/uploads/2026/05/250792-SYD05-Operational-Noise-Verification-Report-R0.pdf)
- Cat 3516C 2 MW enclosures: 79 or 74 dBA at 7 m (23 ft) [manufacturer, 5 Jun 2024] — [Caterpillar](https://www.cat.com/en_US/news/engine-press-releases/caterpillars-new-enclosures-for-cat-3516c-generator-sets-supply-premium-sound-attenuation-access-security-and-protection-from-elements.html)
- Sentinel project: 72 dBA at 7 m, stacked on two levels, each tested about 1 hour a month [Feb 2026] — [Sentinel](https://cms2.revize.com/revize/eastwhitelandtownshippa/Planning%20&%20Development/Sentinel,%20Green%20Fig%20Data%20Center%20on%20Swedesford%20Road/6-3-Sound%20Study.pdf)

**Gas turbines**
- Untreated 16 MW turbine, sound power: casing 126 dB, air inlet 145 dB, exhaust 145 dB. Inlet energy peaks at 2–4 kHz, exhaust at 125–250 Hz [US military design guide, Dec 2022] — [UFC 3-450-01](https://www.wbdg.org/FFC/DOD/UFC/ufc_3_450_01_2022.pdf)
- Treated 16.5 MW Solar SMT130: 85 dBA at 3 ft from the stack, 72 dBA at 100 ft (30 m) [vendor-sponsored, 3 Jan 2025] — [Power Engineering](https://www.power-eng.com/gas/rapid-deployment-of-solar-turbine-smt130-catalytic-systems-bradens-drive-technology-in-action/)

**Transformers**
- Hum at 120 Hz with harmonics at 240, 360, 480 and 600 Hz; quiet units are 15–20 dB below the standard rating — [UFC 3-450-01](https://www.wbdg.org/FFC/DOD/UFC/ufc_3_450_01_2022.pdf)
- Large substation unit in the Olds study: sound power 103 dBA, 112 dBC [Feb 2026] — [Olds](https://www.olds.ca/media/xeehshjj/007770-nia-000-synapse-w-04-033-01-w5-olds-data-center-nia-report-1-1_000002.pdf). Two small units in Sydney: 56 dBA at 2 m [measured; Australia, so 100 Hz] — [Microsoft noise report](https://local.microsoft.com/wp-content/uploads/2026/05/250792-SYD05-Operational-Noise-Verification-Report-R0.pdf)

**Rooftop exhaust fans**
- Chantilly, Virginia project: 115 fans at sound power 91 dBA by day, 87 at night at 83% speed; untreated intake louvres 85 dBA per m², 71 with silencers [modelled, Aug 2023] — [Fairfax County](https://www.fairfaxcounty.gov/sully/sites/sully/files/Assets/Chantilly%20Premier%20-%20Preliminary%20Sound%20Modeling%20Report%20-%20Fairfax%20County%20-%20August%202023.pdf)

### Inferences
Pressure beside one chiller on its own [estimated, sound power spread over a box around the unit]:

| Unit | 1 m | 3 m | 10 m |
|---|---|---|---|
| Quiet, 98.6 dBA | 75 | 72 | 65 |
| Normal, 102.5 dBA | 79 | 76 | 69 |
| Airedale catalogue maximum, 104 dBA | 81 | 77 | 71 |
| Loud, 110 dBA | 87 | 83 | 77 |

- Standing in the lane between chillers in a 100-unit yard [estimated]: about 84 dBA (quiet), 88 (normal) or 95 (loud). Visitors would need to raise their voices.
- Munters' stated pressure fits an average at about 10 m.
- Large transformer from the Olds data [estimated]: about 75 dBA at 10 m, 61 at 50 m, 55 at 100 m.
- One 75 dBA-at-7 m generator [estimated]: 58 dBA at 50 m, 45 at 200 m, 36 at 500 m.

### Gaps
- Sound data for the actual Abilene chillers (about 1.76 MW) is not published. No sound power found for a large dry cooler; use the 60%-fan chiller without the compressor tone as a stand-in and label it an assumption.

## How does the sound fall off with distance, and what levels reach 50 m, 200 m, 500 m, 1 mile and 2 miles?

### Takeaway
For 100–250 normal chillers running hard, expect about 73–75 dBA at 50 m, 64–67 at 200 m, 56–59 at 500 m, 42–46 at 1 mile and 32–36 at 2 miles, with the wind blowing towards the listener. Loud units add about 8–10 dB, and being upwind can remove up to about 25 dB.

### Cited Findings
**Rules**
- A point source falls 6 dB per doubling of distance. Air absorbs, per 1,000 ft at 59 °F and 70% humidity: 0.1 dB at 63 Hz, 0.2 at 125, 0.4 at 250, 0.7 at 500, 1.5 at 1 kHz, 3.0 at 2 kHz, 7.6 at 4 kHz, 13.7 at 8 kHz — [UFC 3-450-01](https://www.wbdg.org/FFC/DOD/UFC/ufc_3_450_01_2022.pdf)
- Upwind, a shadow zone beyond about 1,000 ft cuts up to about 25 dB when wind exceeds 10–15 mph. Downwind, ground and barrier losses largely disappear beyond about 1,000 ft. A temperature inversion (clear, calm night) raises levels by several dB beyond about half a mile — [UFC 3-450-01](https://www.wbdg.org/FFC/DOD/UFC/ufc_3_450_01_2022.pdf)

**Published predictions to check against** [all modelled]
- **Olds, Alberta, Feb 2026**, 800 chillers at 110 dBA, no mitigation, night: 72.3 dBA at 290 m, 70.8 at 650 m, 65.7 at 920 m, 63.8 at 1,190 m, 61.9 at 1,500 m, 55.4 at 2,280 m. With chillers at 85 dBA and silencers: 47.4 at 290 m, 39.1 at 1,190 m, 37.3 at 1,500 m, 31.1 at 2,280 m. C-weighted levels are 4–5.5 dB above A-weighted before mitigation and 9–16 dB after — [Olds](https://www.olds.ca/media/xeehshjj/007770-nia-000-synapse-w-04-033-01-w5-olds-data-center-nia-report-1-1_000002.pdf)
- **Raylan, Kentucky, Aug 2026**, three buildings at full load: 49 dBA at 3,200 ft, 47 at 4,200 ft, 46 at 4,400 ft, 45 at 5,700 ft (about 1.1 miles); at most 67 dBC — [ERM report](https://psc.ky.gov/pscecf/2026-00115/mkurtz@bkllawfirm.com/08272026040605/Closed/2026.08.25_Raylan_Data_Center_Noise_Summary_Report_.pdf)
- **Sentinel, Pennsylvania, Feb 2026**, two buildings with 112 rooftop chillers each, behind barriers: 45–59 dBA at the property line and nearby homes at full load; 56–67 with all generators running — [Sentinel](https://cms2.revize.com/revize/eastwhitelandtownshippa/Planning%20&%20Development/Sentinel,%20Green%20Fig%20Data%20Center%20on%20Swedesford%20Road/6-3-Sound%20Study.pdf)
- **Chantilly, Virginia, Aug 2023**: 52–61 dBA at the commercial boundary, 40–42 at homes — [Fairfax County](https://www.fairfaxcounty.gov/sully/sites/sully/files/Assets/Chantilly%20Premier%20-%20Preliminary%20Sound%20Modeling%20Report%20-%20Fairfax%20County%20-%20August%202023.pdf)

**Real readings near homes**
- **Great Oak, Virginia (AWS, cloud)**: homes about 600 ft away; 58–65 dBA before fan changes, 48–55 after [measured by residents, over 1,600 readings, Jul 2022–Oct 2024] — [Great Oak update](https://www.pwcva.gov/assets/2024-10/Great%20Oak%20Update%20-%20DCOAG%2023%20Oct.pdf). From Oct 2024 to Mar 2025: about 44–50 dBA but 60–63 dBC [measured by residents, rolling average] — [Great Oak, Mar 2025](https://www.pwcva.gov/assets/2025-03/DCOAG%20Great%20Oak%20Status%20Proposed%20Ordinance%20Levels%20PowerPoint%2020250319.pdf)
- **Vantage VA2, Sterling, Virginia** (on-site gas turbines): 51–53 dBA at the residential line, limit 55 [reported in review, Oct 2026] — [arXiv 2610.03975](https://arxiv.org/pdf/2610.03975)
- No peer-reviewed measurement exists for any US hyperscale site, according to the same review — [arXiv 2610.03975](https://arxiv.org/pdf/2610.03975)

### Inferences
**Worked example** [estimated, my calculation]. Chillers in rows along a 250 m building side; distance from the edge of the yard; standard ISO 9613-2 method, wind towards the listener, 10 °C and 70% humidity, no walls. Each cell: dBA / dBC on mixed ground, then the dBA range from soft to hard ground.

| Case | 50 m | 200 m | 500 m | ½ mile | 1 mile | 2 miles |
|---|---|---|---|---|---|---|
| 100 quiet (98.6) | 69/70 (67–71) | 60/62 (58–63) | 52/54 (49–55) | 47/49 (43–50) | 38/42 (34–42) | 27/34 (23–32) |
| 100 normal (102.5) | 73/77 (71–75) | 64/69 (61–67) | 56/61 (53–60) | 51/56 (47–55) | 42/49 (38–47) | 32/42 (27–37) |
| 100 loud (110) | 81/84 (78–83) | 72/75 (69–76) | 64/68 (60–69) | 59/63 (55–64) | 51/56 (47–57) | 42/48 (37–47) |
| 250 quiet | 71/73 (69–73) | 63/65 (61–66) | 55/58 (52–59) | 50/53 (47–54) | 41/46 (38–46) | 31/38 (26–36) |
| 250 normal | 75/79 (73–77) | 67/72 (64–70) | 59/64 (56–63) | 55/60 (51–59) | 46/53 (42–51) | 36/46 (31–41) |
| 250 loud | 83/86 (80–86) | 75/79 (72–79) | 68/71 (64–72) | 63/67 (59–68) | 55/60 (50–60) | 46/52 (40–51) |
| Whole campus, 640 normal | – | 66/70 | 60/65 | 56/62 | 49/56 | 39/50 |

- **Check:** the same method on an approximate Olds layout gave 64.7 dBA at 1,190 m (study: 63.8) and 56.2 at 2,280 m (study: 55.4). Agreement within about 1 dB is encouraging, though my layout was approximate. The Raylan figures are close to the quiet-unit campus case (my calculation: about 52 dBA at ½ mile and 44 at 1 mile for 640 quiet units).
- **Upwind or daytime with sun:** subtract 10–25 dB beyond about 300 m. At a mile the site can then be inaudible; on a calm clear night it can be plain. This explains residents who say it "comes and goes".
- **Walls** around the yard: about 10 dBA less near the site, assuming a wall that removes 5 dB at 63 Hz rising to 15 dB at 4 kHz (my assumption); much less benefit at a mile downwind.
- **Close to the long side** the level falls only about 3–4 dB per doubling out to about 200 m, then approaches 6 dB or more.
- **Background:** quiet rural night is about 30–35 dBA (general knowledge, not sourced here), so a normal site at 1 mile is faint but audible because it is steady and low-pitched.
- **Gas turbines** [estimated from 72 dBA at 30 m each]: 12 treated units give about 52 dBA at 850 yards; 45 give about 58.

Received spectrum, 100 normal chillers, mixed ground, unweighted dB [estimated]. Use it as the filter curve:

| Hz | 63 | 125 | 250 | 500 | 1k | 2k | 4k | 8k |
|---|---|---|---|---|---|---|---|---|
| 50 m | 69 | 73 | 64 | 68 | 70 | 65 | 59 | 49 |
| 500 m | 55 | 56 | 48 | 52 | 54 | 47 | 30 | gone |
| 1 mile | 46 | 45 | 38 | 40 | 40 | 26 | gone | gone |
| 2 miles | 40 | 38 | 30 | 31 | 28 | 5 | gone | gone |

### Gaps
- No published sound readings at Abilene or Fairwater at any distance. The table is a calculation for a generic site, not a claim about either.

## What does it sound like, and how can it be synthesised?

### Takeaway
Close up it is a broad rushing roar with a hum inside it; far away only the hum and a low rumble remain. The hum comes from fan blades passing (about 50–120 Hz), transformers (120 Hz) and compressors.

### Cited Findings
- **Study of 23 data centers from online videos** [measured from recordings, 16 Dec 2026]: 20 had a clear tone; 15 had strong low-frequency sound, 8 mid-frequency. A-weighted readings may understate the hum by 10–40 dB — [American University, EurekAlert](https://www.eurekalert.org/news-releases/1155232)
- Complaints mostly concern tones at 70–140 Hz; chillers and towers put their energy in the 63–250 Hz bands — [arXiv 2610.03975](https://arxiv.org/pdf/2610.03975)
- **Great Oak spectrum** [measured by residents, 20 Oct 2024]: peaks at 70, 112, 129, 177, 274, 752, 1,367 and 8,964 Hz — [Great Oak, Mar 2025](https://www.pwcva.gov/assets/2025-03/DCOAG%20Great%20Oak%20Status%20Proposed%20Ordinance%20Levels%20PowerPoint%2020250319.pdf). A consultant heard a 90 Hz tone that was clearer farther away — [JMT, 18 Mar 2025](https://www.pwcva.gov/assets/2025-03/DCOAG%20JMT%20Noise%20Ordinance%20Update%20Presentation%2020250318.pdf)
- **Typical condenser fan** [manufacturer]: 910 mm, 5 blades, 1,020 rpm — [ebm-papst](https://docs.rs-online.com/2f0a/A700000014195180.pdf). Airedale's 800 mm fans: 980 rpm maximum, 700 in the Extra Quiet version — [Airedale](https://www.airedale.com/wp-content/uploads/2020/01/TM_OptiChill_Freecool_R134a_7197700_V1.19.0_05_2023.pdf)
- **Atlas Power, North Dakota** (crypto and computing): 6-blade fans at 1,180 rpm give a 118 Hz tone with harmonics, 17 dB above background off site [vendor analysis] — [INVC](https://invc.com/noise-control/atlas-power-data-center-environmental-noise-complaints/)
- CyrusOne Chandler: a pure tone at 630–1,000 Hz — [arXiv 2610.03975](https://arxiv.org/pdf/2610.03975)
- **How people describe it** [press]:
  - Data centers in Virginia: a constant drone, like house air conditioning at industrial scale — [JLARC, 9 Dec 2024](https://jlarc.virginia.gov/pdfs/reports/Rpt598.pdf)
  - Vantage, gas turbines: a "high-pitched hum", a "24/7 whistle", an "ever-present whine" — [KSL, 2026](https://www.ksl.com/article/51594843/life-inside-data-center-alley-what-utah-can-learn-from-loudoun-county-virginia); a monotonous whoosh with a low rumble felt in the body — [Heatmap, 24 Apr 2026](https://heatmap.news/plus/the-fight/spotlight/data-center-noise)
  - xAI Southaven, gas turbines: like an airport runway, turbine "howls" — [NBC News, Feb 2026](https://www.aol.com/articles/elon-musks-makeshift-ai-power-110000341.html)

### Inferences
Blade-pass frequency = blades × rpm ÷ 60 [estimated]:

| Source | Blades × rpm | Tone |
|---|---|---|
| 910 mm fan, full speed | 5 × 1,020 | 85 Hz |
| Same, 60% night speed | 5 × 612 | 51 Hz |
| Airedale-size fan (5 blades assumed) | 5 × 980 / 700 | 82 / 58 Hz |
| Atlas Power | 6 × 1,180 | 118 Hz |
| Fairwater-size 20 ft fan (6 blades, 191 rpm assumed) | 6 × 191 | about 19 Hz: a slow beat, felt more than heard |
| Transformer, US | 2 × 60 Hz | 120, 240, 360, 480, 600 Hz |
| V16 diesel at 1,800 rpm | – | 30 Hz and 240 Hz |

**Recipe**
1. **Chiller yard bed:** pink-to-brown noise shaped to the Munters or Olds octave table.
2. **Fan tones:** 20–30 oscillators near the blade-pass frequency, each detuned by ±1–2%, plus harmonics at 2× and 3× (about −6 and −12 dB). The detuning gives the slow throbbing.
3. **Compressors:** a faint whine in the mid-range on the nearest units only. Exact frequency not sourced.
4. **Transformers:** steady sine tones at 120 Hz and harmonics, no throbbing, near the substation only.
5. **Generator test:** 30 and 240 Hz with a mechanical rattle; starts, runs 30–60 minutes, stops.
6. **Turbines, if shown:** 2–4 kHz whine close up, 63–250 Hz rumble far away.
7. **Distance:** apply the received-spectrum table. By 500 m everything above 4 kHz is gone; at a mile keep only what lies below about 1 kHz.
8. **Wind:** vary far-away level by several dB over 10–60 seconds.
9. **Night:** lower fan speed by about 40%. Total level drops 4–6 dBA and the hum slides from about 85 to 51 Hz.

Small speakers cannot play 50–85 Hz well, so include the 2nd and 3rd harmonics or the hum disappears on phones and laptops.

### Gaps
- Blade counts and speeds for the Abilene and Fairwater fans are not published.

## What are the noise limits, and what happened in the known disputes?

### Takeaway
Typical US limits at homes are 55 dBA at night and 60 by day, and the newest rules add C-weighted or octave limits because the A-weighted number misses the hum. The best-documented AI cases are Fairwater (a fan tone, fixed by limiting fan speed) and xAI Southaven (gas turbines, not cooling); Granbury is a bitcoin mine.

### Cited Findings
**Limits**
- **Loudoun County, Virginia:** 55 dBA at the residential property line; noise studies before and after construction. Tonal and low-frequency rules expected in 2027 — [Loudoun County](https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality)
- **Prince William County, Virginia:** 60 dB day, 55 night; the night exemption for HVAC ended 28 Feb 2023 — [Bristow Beat](https://bristowbeat.com/stories/prince-william-county-updates-noise-ordinance-as-first-step-to-quiet-data-centers,32798). The county's consultant advised octave limits equal to about 43 dBA at night — [memo, 3 Aug 2025](https://www.pwcva.gov/assets/2025-10/M1618-01%202025%20AUG%2003%20PWC%20Noise%20Ordinance%20Criteria%20Basis%20and%20Background.pdf). A new ordinance with C-weighted limits passed 5–2 in October 2025 — [Supervisor's page](https://occoquandistrict.net/?p=5348). Press says its values are 6 dB looser than the consultant's (search extract) — [News From The States](https://www.newsfromthestates.com/node/424168)
- **Chandler, Arizona:** no increase over existing background at the nearest homes; yearly studies for five years; generator tests only Monday–Friday 9–5 with notice [adopted 8 Dec 2022] — [Ordinance 5033](https://www.chandleraz.gov/sites/default/files/departments/development-services/PLH22-0053-Ordinance-No-5033-Data-Center.pdf)
- **Virginia review:** complaints arose at 40–59 dBA, below most limits; about 10% of sites drew complaints; levels are too low to damage hearing — [JLARC, 9 Dec 2024](https://jlarc.virginia.gov/pdfs/reports/Rpt598.pdf)

**Disputes**

| Site | Type | What happened | What was done |
|---|---|---|---|
| Microsoft Fairwater, Mount Pleasant WI | **AI** | Apr 2026: hum heard about 1 mile north, from cooling fans at high speed during start-up. Class action in July 2026 | Fan speed limits by 20 Apr, then sound-reduction parts; called "fully resolved" 18 Jun, still evaluating 20 Jul |
| xAI, Southaven MS (serves Memphis-area AI site) | **AI, gas turbines** | Homes from about 850 yards; city's highest reading 63 dB against a 70 dB limit; residents report about 70 dB indoors. Class action 8 Jun 2026 | $7 million wall; temporary turbines cut from 45 to 12 by end Dec 2026; 64 ft wall due end Jan 2027 |
| Vantage VA2, Sterling VA | Data center on gas turbines; AI use not confirmed | Whine and rumble; 51–53 dBA against a limit of 55. Class action Dec 2026 | $15 million of mitigation claimed; turbines to go once the grid connects |
| Great Oak / AWS, Manassas VA | Cloud, **not AI-specific** | From spring 2022; 424 rooftop fans, homes at 600 ft | New fan blades, motors and software: about −10 dBA; louvre baffles Oct 2024 |
| CyrusOne, Chandler AZ | Colocation | Hum from 2014, 56 chillers | Chiller blankets, about $2 million; led to the 2022 ordinance |
| CyrusOne, Aurora IL | Colocation | City citations, 2025 agreement | 23 ft concrete generator wall, rooftop chiller walls, attenuators; done by Oct 2026 |
| MARA, Granbury TX | **Bitcoin mine, not AI** | 60,000+ computers with fans; residents claim 70–90 dB | 24 ft wall, some machines moved to liquid immersion; manager acquitted Jul 2024; lawsuit Oct 2024 |
| Atlas Power, Williston ND | **Crypto and computing** | 118 Hz tone | $5 million wall did not work; $232,000 in fines |

Sources, in order:
- Fairwater — [Microsoft](https://local.microsoft.com/blog/testing-underway-to-understand-noise-at-our-mount-pleasant-datacenter/), [WPR](https://www.wpr.org/news/microsoft-sued-noise-complaints-at-new-mount-pleasant-data-center), [Spectrum News, 10 Apr 2026](https://spectrumnews1.com/wi/milwaukee/news/2026/04/10/neighbors-frustrated-with-data-center-s-noise)
- xAI — [NeoTeo](https://www.neoteo.com/en/southavens-xai-power-plant-plan-sets-noise-reduction-targets), [Let's Data Science](https://letsdatascience.com/news/spacexsi-plans-64-foot-wall-around-mississippi-data-center-p-b99ff9e4), [American Bazaar, 6 Oct 2026](https://americanbazaaronline.com/2026/10/06/elon-musk-ai-data-centers-noise-mississippi-489506/), [NBC News](https://www.aol.com/articles/elon-musks-makeshift-ai-power-110000341.html)
- Vantage — [arXiv review](https://arxiv.org/pdf/2610.03975), [Northern Virginia Magazine, 23 Dec 2026, search extract](https://northernvirginiamag.com/news/2026/12/23/loudoun-county-residents-file-class-action-lawsuit-against-data-center-developer/), [KSL](https://www.ksl.com/article/51594843/life-inside-data-center-alley-what-utah-can-learn-from-loudoun-county-virginia)
- Great Oak — [Oct 2024 update](https://www.pwcva.gov/assets/2024-10/Great%20Oak%20Update%20-%20DCOAG%2023%20Oct.pdf)
- Chandler — [ABC15](https://www.abc15.com/news/region-southeast-valley/chandler/loud-hum-consuming-chandler-neighborhood), [DCD](https://www.datacenterdynamics.com/en/news/cyrusone-forced-to-take-action-following-noise-complaints-in-chandler-arizona/)
- Aurora — [CyrusOne, 26 Oct 2026](https://www.cyrusone.com/data-centers/north-america/aurora-il-back-up-generator-schedule), [Aurora agreement](https://www.aol.com/articles/aurora-reaches-agreement-cyrusone-address-231500462.html)
- Granbury — [Fox 4](https://www.fox4news.com/news/granbury-bitcoin-mining-lawsuit-noise-complaints), [Decrypt](https://decrypt.co/239380/texas-jury-sides-with-bitcoin-miner-marathon-in-nightmare-noise-dispute), [Earthjustice](https://earthjustice.org/press/2024/granbury-residents-sue-local-bitcoin-mine-over-health-threatening-noise)
- Atlas Power — [INVC](https://invc.com/noise-control/atlas-power-data-center-environmental-noise-complaints/)

- xAI spot checks with an Apple Watch: 60–65 dB outside the plant, 42–55 in neighbourhoods 7–10 minutes' drive away [press, 8 Jan 2026; not a calibrated meter] — [Action News 5](https://www.actionnews5.com/2026/01/08/noise-remains-concern-xai-southaven-location-action-news-5-tests-decibel-readings/)
- Viral claims of 96–105 dB at homes near data centers are wrong, according to one city's fact page — [Linn Valley, Kansas](https://tai.linnvalley.gov/faq/noise/)

### Inferences
- Two different stories should not be merged: **cooling-fan hum** (Fairwater, Great Oak, Chandler) and **on-site gas turbine noise** (Southaven, Vantage).
- Crypto mines are louder for their size because thousands of small air-cooled machines blow straight outdoors. They are a poor guide to a liquid-cooled AI site.
- Being within the limit did not prevent complaints at Great Oak or Vantage; the tone, not the dBA number, is the problem.

### Gaps
- Mount Pleasant's numeric limit, any Fairwater reading, and the final Prince William limits were not found. No confirmed noise dispute was found at Abilene. Granbury's status in 2026 was not found.

## What is done to make data centers quieter?

### Takeaway
The measures that work treat the source: slower, larger, better-shaped fans, silencers on air openings, and fan-speed limits at night. Walls help near the site but do little against low hum far away.

### Cited Findings
- **Slower fans:** the Munters chiller drops from 102.5 to 98.6 dBA at 60% fan speed with full load, and to 96.4 at about half load [manufacturer] — [Sentinel](https://cms2.revize.com/revize/eastwhitelandtownshippa/Planning%20&%20Development/Sentinel,%20Green%20Fig%20Data%20Center%20on%20Swedesford%20Road/6-3-Sound%20Study.pdf)
- **Fan replacement** at Great Oak: about −10 dBA; simple shrouds gave about −1 dBA — [Great Oak update](https://www.pwcva.gov/assets/2024-10/Great%20Oak%20Update%20-%20DCOAG%2023%20Oct.pdf)
- **Silencers** on air intakes: at least 14 dB [modelled] — [Fairfax County](https://www.fairfaxcounty.gov/sully/sites/sully/files/Assets/Chantilly%20Premier%20-%20Preliminary%20Sound%20Modeling%20Report%20-%20Fairfax%20County%20-%20August%202023.pdf). One project puts 10 ft attenuators on chiller exhausts to reach about 34 dBA — [Salas O'Brien](https://salasobrien.com/news/data-centers-acoustics-environmental-noise-control/)
- **More chillers running slower** is offered as a low-noise option [manufacturer, Nov 2026] — [Trane TCA](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf)
- **Walls:** Sentinel plans rooftop barriers 4 ft above the chillers and 50 ft barriers at the ends of the generator yards — [Sentinel](https://cms2.revize.com/revize/eastwhitelandtownshippa/Planning%20&%20Development/Sentinel,%20Green%20Fig%20Data%20Center%20on%20Swedesford%20Road/6-3-Sound%20Study.pdf). A $5 million wall did not stop the tone at Atlas Power — [INVC](https://invc.com/noise-control/atlas-power-data-center-environmental-noise-complaints/)
- **Setbacks, mufflers, walls** and planned generator tests are Microsoft's listed measures — [Microsoft fact sheet](https://local.microsoft.com/wp-content/uploads/2022/10/Noise-fact-sheet.pdf)
- **Generator tests:** Aurora: 30 minutes a month per generator, weekdays 9–5, plus 4 hours a year — [CyrusOne](https://www.cyrusone.com/data-centers/north-america/aurora-il-back-up-generator-schedule). Microsoft Sydney: two at a time, no load — [Microsoft noise report](https://local.microsoft.com/wp-content/uploads/2026/05/250792-SYD05-Operational-Noise-Verification-Report-R0.pdf)

### Inferences
- Slowing fans by 40% saves only 4–6 dBA here, less than fan theory alone would give (about 12 dB). The compressors probably set the floor at night.
- For the 3D world, a day/night switch and a "with and without silencers" switch would show the two measures that matter most.

### Gaps
- No before-and-after measurements found for an AI site. No source for earth-berm performance.
