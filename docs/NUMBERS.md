# Every number and claim in the tour, and where it comes from

Checked on 31 December 2026 against the narration (`say`), the figures on screen (`fact`) and the labels (`pins`) in `site/js/story/*.js`. The quotations are the words as they stood that day.

**Basis**
- **Documented**: an official filing, a standard, a maker's data sheet, a research paper, or a company describing its own plain facts.
- **The company's figure**: a claim by a company about itself or its product that nobody outside has confirmed.
- **Reported**: journalism or independent analysis.
- **Worked out by us**: arithmetic, shown in the "how" column.
- **Our design**: a choice made for the invented campus.

**Source column**: "opened" means the page was opened and read during this check. "evidence" means the claim rests on our evidence files, which cite the page; it was not opened again. "search extract" means only a search result was seen.

**Verdict**: "ok", or "change" (the words should be altered before recording).

**Constants used**: one US home uses 10,791 kWh a year (US Energy Information Administration). One US gallon is 3.785 liters. Light in glass travels about 204,000 km a second.

## 1. arrive

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| arrive/air | 1,100 acres, 8 buildings, 1,000 MW of computers, up to 200 MW more | Our design, after Abilene | evidence: [Crusoe](https://www.crusoe.ai/about/communities/texas/abilene) | 8 × 4 × 31.25 MW = 1,000 MW | ok |
| arrive/air | As much electricity as three quarters of a million homes | Worked out by us | EIA average home use | 1,000 MW × 0.85 × 1.10 × 8,760 h = 8.19 TWh; ÷ 10,791 kWh = 759,000 homes | ok |
| arrive/air | Abilene has about 830 MW of computers | Reported | opened: [Epoch AI](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIStargateAbilene) gives 824 MW; Oracle's own total is 832 MW (evidence) | | ok |
| arrive/real | Stargate Abilene, completed in December 2026; 8 buildings of four halls | The company's figure | evidence: [Oracle earnings call, Dec 2026](https://www.fool.com/earnings/call-transcripts/2026/12/15/oracle-orcl-q2-2027-earnings-call-transcript/); [air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view) | | ok |
| arrive/hello | A chip about the size of your palm | Documented | evidence: `docs/evidence/nvidia.md` | | ok |
| arrive/wires | 345,000 volts | Documented | opened: [Mortenson](https://www.mortenson.com/projects/abilene-data-center-development) | | ok |
| arrive/wires | 438 GW asked for in Texas by June 2026, nearly 90% data centers | Documented | opened: [Utility Dive](https://www.utilitydive.com/news/texas-facing-438-gw-queue-approves-initial-large-load-interconnection-pro/823367/) | | ok |
| arrive/wires | By December ERCOT had accepted 180 GW "of those" as real enough to study | Documented | opened: [ERCOT report, 10 Dec 2026](https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf) | 344 loads, 180,072 MW qualified. That includes 110 loads (9,022 + 15,496 = 24,518 MW) already switched on, so it is not simply a part of the 438 | change |
| arrive/wind | The company that built the real campus chose Abilene for its wind | The company's figure | opened: [Crusoe](https://www.crusoe.ai/about/communities/texas/abilene) ("plentiful in Abilene"); evidence: Crusoe 2024 Impact Report | | ok |
| arrive/ground | 1,100 acres, about 40% built on | Our design | | about 450 ÷ 1,100 = 41% | ok |
| arrive/ground | Wisconsin: softer soil; 46 miles of piles "before they could start" | Documented (the miles only) | opened: [Microsoft, Sept 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/) | 46.6 miles of deep foundation piles. Nothing about soft soil, or about timing | change |
| arrive/glass | Three separate fiber routes | Documented (planned) | evidence: [FiberLight](https://www.fiberlight.com/?p=7844) | | ok |
| arrive/farm | Farmhouse half a mile away | Our design | | | ok |

## 2. build

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| build/start, earth, steel, yard | Month 0, 1–2, 5–7, 9–11, "seen from satellites by Epoch AI" | Worked out by us (not Epoch) | opened: both Epoch AI pages on Abilene | Epoch dates only the clearing (31 May 2024), chillers in place (28 June 2025, month 13) and running (26 Sept 2025, month 16). It gives no dates for foundations or steel | change |
| build/paper | The steel was ordered within two weeks of the design | Reported | opened: [ENR](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job) | ENR: the engineers had two weeks to deliver first designs so the steel could be ordered | change |
| build/paper | A big transformer can take four years | Reported | opened: [pv magazine, quoting PwC](https://pv-magazine-usa.com/2026/05/11/u-s-transformer-market-faces-severe-supply-constraints-as-lead-times-extend-to-four-years/) | "as long as four years" | ok |
| build/earth | 29 acres for each building | Worked out by us | evidence: air permit plan | 1,395 × 893 ft ÷ 43,560 = 28.6 acres | ok |
| build/under | "In one Microsoft building", 120 miles of cable and 72 miles of pipe | Documented | opened: [Microsoft, Sept 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/) | The figures are for the whole site: three buildings, 1.2 million sq ft | change |
| build/slab | 4,000 lb for a loaded rack; "Lenovo" | Documented, by NVIDIA | opened: [NVIDIA](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) | "roughly 4,000 lbs, or about the weight of a pickup truck" | change (source name) |
| build/skin | 672 panels, 4 types, 15–20 a day, closed in under 8 weeks | Reported | opened: ENR | 672 ÷ 17.5 = 38 working days | ok |
| build/crews | More than 9,000 people at the peak | The company's figure | opened: [Crusoe](https://www.crusoe.ai/about/communities/texas/abilene); [Marketplace](https://www.marketplace.org/story/2026/12/15/data-center-construction-is-raising-housing-costs-in-abilene-texas) | | ok |
| build/crews | $10 million of work on a typical day; day and night | The company's figure | opened: [Bentley/DPR](https://www.bentley.com/en/blog/in-texas-dpr-construction-rewriting-playbook/) | | ok |
| build/yard | 80 chillers, 96 transformers, 96 generators a building | Our design | 80 is Epoch AI's count at Abilene (640 ÷ 8) | 24 × 4 = 96 | ok |
| build/inside | Ready-made frames as long as a truck | Documented | evidence: [Vertiv](https://www.vertiv.com/4a057f/globalassets/shared/vertiv-smartrun-brochure.pdf), up to 48 ft | | ok |
| build/inside | 75% less flushing water, "by cleaning it and using it again" | Reported | opened: ENR | ENR: a "high-flow reverse osmosis flushing system" that "can cut" use by 75%. It does not mention using it again | change |
| build/test | Five levels of testing "before the first computer arrives"; ASHRAE | Documented | evidence: [ASHRAE](https://www.ashrae.org/technical-resources/topics-and-initiatives/ai-data-center/commissioning-performance-validation) (the page refused to open) | The five levels are in our evidence, from a search extract. The timing is our own gloss | change |
| build/racks | About sixteen months | Reported | opened: Epoch AI | 31 May 2024 to 26 Sept 2025 = 16 months | ok |

## 3. power

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| power/sub | 12.5 acres for a one-gigawatt substation | Documented | opened: [Mortenson](https://www.mortenson.com/projects/abilene-data-center-development) | | ok |
| power/volts | Ten times the volts: a tenth of the current, a hundredth of the loss | Worked out by us | Physics | loss = current² × resistance; (1/10)² = 1/100 | ok |
| power/volts | 345,000 → 34,500 → 480 → 50 → about 1 V | Documented | evidence: `site-and-power.md` | | ok |
| power/main | Five transformers; four carry the load | Documented, for Abilene | opened: Mortenson ("in-service spare") | 1,200 MW ÷ 4 ÷ 0.95 = 316 MVA each | ok |
| power/main | 185 tons for one "of this size" | Documented | evidence: [US Department of Energy, 2014](https://www.energy.gov/sites/prod/files/2014/04/f15/LPTStudyUpdate-040914.pdf) | The figure is a typical 300 MVA unit; ours would need about 316 | ok |
| power/lineup | 24 lineups a hall, 768 on the campus | Our design | evidence: air permit's first plan | 24 × 32 = 768 | ok |
| power/room | 31 MW a hall; Abilene up to 25 | Our design; Reported | opened: ENR ("500 racks and up to 25MW") | 128 × 227 kW = 29.06 MW, + 320 racks × 6.9 kW = 31.25 MW | ok |
| power/bus | Eight heavy plugs for each rack | Documented | opened: [Lenovo](https://lenovopress.lenovo.com/lp2527.pdf) | | ok |
| power/rack | "Only at the rack does it become direct current" | Documented | evidence | An always-on UPS turns it into direct current and back on the way | change |
| power/rack | 227 kW; as much as 180 homes | Documented; Worked out by us | opened: Lenovo; evidence: NVIDIA data sheet | 10,791 kWh ÷ 8,760 h = 1.232 kW; 227 ÷ 1.232 = 184 | ok |

## 4. backup

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| backup/hall | No gap at all | Documented | evidence: how a double-conversion UPS works | | ok |
| backup/start | About ten seconds; NFPA 110 Type 10 | Documented | search extract: [Consulting-Specifying Engineer](https://www.csemag.com/articles/nfpa-110-2016-design-considerations/) | Type 10 = at most 10 seconds without power | ok |
| backup/cool | Chillers need two or three minutes | Documented | evidence: [Vertiv](https://www.vertiv.com/4aeb3c/globalassets/shared/vertiv-coolloop-prime-chiller-3000ma_data-sheet_na-english_sl-80505.pdf), under 150 s | | ok |
| backup/cool | The water warms by about one degree | Worked out by us | | 4.73 million kg × 4.18 kJ ÷ 131,000 kW = 151 s for 1 °C; in 150 s, 0.99 °C = **1.8 °F** | change |
| backup/three | Any three of four carry the load | Documented | evidence: [STACK](https://www.stackinfra.com/resources/blog/weighing-in-on-block-vs-distributed-redundancy/) | | ok |
| backup/fuel | 6,500 gallons; 34 hours | Documented; Worked out by us | evidence: [Amazon permit, Indiana](https://drive.google.com/file/d/1BKiTFNUk2KDaUaiHG7fz0KlkNSBTHzbb/view) | 6,500 ÷ 189 gal an hour = 34.4 h | ok |
| backup/rare | Testing is less than a day a year | The company's figure | evidence: [Microsoft](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf) (too large to open) | | ok |
| backup/rare | Ten gas turbines, 360 MW, and 62 diesels at Abilene | Documented | opened: [Texas Tribune](https://www.texastribune.org/2026/07/09/texas-data-centers-ai-power-plants-pollution-state-permits/); evidence: air permits (360.5 MW) | | ok |
| backup/none | No generators and "no batteries" behind the AI chips in Atlanta | Documented | opened: [Microsoft, Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/) | It gives up on-site generation and UPS, but the same post describes on-site energy storage to smooth the load | change |

## 5. secure

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| secure/gate | 8 ft steel fence, and a second one round the machinery | Documented | evidence: [air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view) | | ok |
| secure/wedge | Stops a seven-ton truck at 50 mph | Documented | opened: [Delta Scientific](https://deltascientific.com/product/wedge-barricade-hd300/) | 15,000 lb ÷ 2,000 = 7.5 tons; rated M50/P1 | ok |
| secure/portal | Badge, iris, one person at a time; six layers | Documented | opened: [Google](https://www.datacenters.google/discovering-data-centers/how-does-google-secure-its-data-centers) | | ok |
| secure/scan | Metal detection in and out | Documented | evidence: [Microsoft](https://learn.microsoft.com/en-us/azure/security/fundamentals/physical-security) | | ok |
| secure/few | Fewer than one in a hundred Google staff | The company's figure | opened: Google ("less than one percent of googlers ever get to set foot here") | | ok |

## 6. layout

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| layout/shape | H shape, one floor, three football fields long | Documented; Worked out by us | evidence: air permit | 1,086 ÷ 360 ft = 3.0 | ok |
| layout/shape | 1,086 × 597 ft "and only 27 feet high", all from the permit | Mixed | evidence: `physical_form.md` | The permit prints 24.2 ft. The 27 ft is ours, from shadows in aerial pictures | change |
| layout/heat | 31 MW in, 31 MW of heat out | Worked out by us | Physics | | ok |
| layout/close | 5 billionths of a second a yard | Worked out by us | Physics | 0.914 m ÷ 204,000 km/s = 4.5 billionths (5 is for a meter) | change |
| layout/many | 32 halls, 4,096 racks, 294,912 chips | Our design | | 8 × 4; × 128; × 72 | ok |
| layout/many | Abilene: about 455,000 older chips | The company's figure | evidence: `openai_stargate.md` | | ok |
| layout/measure | OpenAI has the use of about five gigawatts at the end of 2026 | Reported; no official figure | opened: [Fractual](https://fractual.co) 5.7 (21 Dec 2026); SemiAnalysis at least 5 and Spear about 4.8, both relayed; [NextBigFuture](https://nextbigfuture.substack.com/p/weekly-tracking-ai-gigawatts-revenue) "near 3". The last figure from OpenAI itself is about 1.9 for 2025: [OpenAI](https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/) | 1 ÷ 5.7 = 18%, 1 ÷ 4.8 = 21%. On the lowest estimate it would be a third | ok |
| layout/measure | The newest chips do about twice as much with each watt | Worked out by us | evidence: [Epoch AI on Abilene](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene): 1,019,000 H100 equivalents on 824 MW | 2.61 million ÷ 1,000 MW against 1,019,000 ÷ 824 MW = 2.1 times | ok |
| layout/measure | Two and a half million H100s; the share is more like two fifths | Worked out by us | [NVIDIA](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/); method: [Epoch AI](https://epoch.ai/data/ai-chip-users-documentation/methodology) | One Rubin 17.5 ÷ one H100 1.98 (8-bit, petaflops) = 8.84; × 294,912 = 2.61 million. OpenAI's fleet, our estimate: 5.5 to 6.4 million, so 40 to 47%. Peak figures, not real use | ok |

## 7. hall

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| hall/in | 65–75 dB; air-cooled halls 85 dB and more | Worked out by us; Reported | evidence: [arXiv review](https://arxiv.org/pdf/2610.03975) | | ok |
| hall/gold | 128 racks, 9,216 chips | Our design | opened: [NVIDIA](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) for 72 a rack | 128 × 72 | ok |
| hall/cdu | One coolant unit for every eight racks | Our design | | 128 ÷ 16 = 8; 8 × 227 × 0.96 = 1.74 MW, under 2.3 MW | ok |
| hall/plain | 320 supporting racks | Our design | | 320 ÷ 448 = 71% of racks | ok |
| hall/plain | "Nvidia and Oracle plan a similar share" | Reported, in part | opened: NVIDIA blog (40 racks); evidence: 1,152 chips, so 16 AI racks | 24 ÷ 40 = 60%. Nothing published by Oracle supports the claim | change |
| hall/plain | Most websites and email live in other, ordinary data centers | Documented | evidence: `storage-and-cloud.md` | | ok |
| hall/hot | 100–115 °F | Worked out by us | | from the air flow | ok |

## 8. cool

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| cool/all | 96% of the rack's heat leaves in liquid | Documented | opened: [Lenovo](https://lenovopress.lenovo.com/lp2527.pdf) | | ok |
| cool/plate | Channels 0.1 mm apart; one part in four glycol | Reported | evidence: SemiAnalysis; `cooling-and-water.md` | | ok |
| cool/cdu | 2.3 MW through one cabinet | Documented | evidence: [Vertiv](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf) | | ok |
| cool/yard | 80 chillers a building, 640 on the campus | Reported, for Abilene | opened: Epoch AI | 8 × 80 | ok |
| cool/hot | Water at 113 °F | Documented | opened: NVIDIA blog (45 °C), Lenovo (17–45 °C) | 45 × 1.8 + 32 = 113 | ok |
| cool/hot | Chips like to be cool, but are so much hotter than the water that warm water will do | Documented | evidence: `cooling-and-water.md`, `nvidia.md` | | ok |
| cool/fill | About 10 million gallons, once; Abilene 8 million | Worked out by us; The company's figure | evidence: [Crusoe](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center) | 8 × 1.25 million | ok |
| cool/fill | Round once every 25 minutes; one part in twenty added a year | Worked out by us | | 4.73 million L ÷ 190,000 L a minute = 24.9 min; 0.5 ÷ 10 million gal = 5% | ok |
| cool/field | About 7 million gallons a year | Worked out by us | | 0.5 top-up + 6.5 taps, cleaning, testing | ok |
| cool/field | Alfalfa, 125 acres: about 90 million gallons | Worked out by us | evidence: [Texas Water Development Board](https://www.twdb.texas.gov/publications/reports/numbered_reports/doc/R378_IrrigationMetering.pdf) | 125 acres × 27.05 in = 91.8 million gal | ok |
| cool/evap | "boil away" about 3 billion gallons; "less electricity" | Worked out by us | evidence: `cooling-and-water.md` | range 2.6–3.9 billion. Cooling towers evaporate water, they don't boil it. The saving in electricity is on hot days; over a year it is small | change |
| cool/evap | Council Bluffs: more than 1.25 billion gallons in 2025 | The company's figure | evidence: [Google](https://sustainability.google/google-2026-environmental-report/) | 1,346 million gal consumed | ok |
| cool/hidden | Gas plants: more than a billion gallons a year | Worked out by us | evidence: [NREL rates](https://www.osti.gov/servlets/purl/1219149) | 8.19 TWh × 198 gal/MWh = 1.62 billion gal | ok |
| cool/hidden | "0 to 1.6 billion gal… depending on the plant" | Worked out by us | as above | 1.6 is for gas. Nuclear, at 672 gal/MWh, would be 5.5 billion | change |

## 9. air

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| air/wall | About a tenth of the heat; ten fan walls of 400 kW, 14 ft wide | Our design | evidence: Munters, Airedale | 29.06 × 0.04 + 2.19 = 3.4 MW ÷ 31.25 = 11%; 10 × 400 kW = 4 MW; 4.3 m = 14 ft | ok |
| air/round | 81 °F | Documented | evidence: [Trane](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf) | | ok |
| air/close, fifty, edge, porch | 88, 75, 59 and 55 dB | Worked out by us | evidence: worked table in `hvac_and_noise.md` | 250 chillers, wind toward the listener; 84–95 dB between them | ok |
| air/porch | Right at the legal limit at night in many towns | Documented, for some counties | evidence: [Loudoun County](https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality), Prince William County | | ok |
| air/hum | Meters turn down the low notes | Documented | opened: [EurekAlert](https://www.eurekalert.org/news-releases/1155232) (by 10 to 40 dB) | | ok |
| air/hum | Heard a mile away; fans limited; "solved" in June; sued in July | Reported; The company's figure | opened: [Microsoft](https://local.microsoft.com/blog/testing-underway-to-understand-noise-at-our-mount-pleasant-datacenter/), [WPR](https://www.wpr.org/news/microsoft-sued-noise-complaints-at-new-mount-pleasant-data-center), [Spectrum News](https://spectrumnews1.com/wi/milwaukee/news/2026/04/10/neighbors-frustrated-with-data-center-s-noise) | Each part is right, but it stops before the end: a settlement was reported on 3 Dec 2026, terms not public or final ([Insurance Journal](https://www.insurancejournal.com/news/national/2026/12/03/894339.htm), opened) | change |
| air/hum | 20 of 23 had a clear tone; "All 23 had drawn complaints" | Documented (the count only) | opened: EurekAlert | 15 + 8 = 23 sites, 20 with a tone. The sites came from videos posted online. The release does not say that all had drawn complaints | change |

## 10. rack

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| rack/whole | 600 × 2,294 mm; about 4,000 lb | Documented | opened: Lenovo (size), NVIDIA blog (weight) | 2,294 mm = 7.5 ft; 600 mm = 2 ft | change (name both sources) |
| rack/front, count | 8 + 9 + 10 trays; 72 + 36 chips | Documented | opened: [NVIDIA](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) for the chips; evidence for the order | 18 × 4 = 72 | ok |
| rack/back | 5,000 copper cables, over two miles | Documented | opened: NVIDIA blog | | ok |
| rack/why | 216 TB a second | The company's figure | opened: NVIDIA | 72 × 3 = 216 | ok |
| rack/pipes | Up to 5,000 amps | Worked out by us | evidence: `nvidia.md` | 227,000 W ÷ 50 V = 4,540 A | ok |
| rack/pipes | 90 gallons a minute | Worked out by us | | 227 × 1.5 = 340 L = 90 gal | ok |
| rack/pull | "Power, liquid and data all connect at the back" | Documented | evidence: `nvidia.md` | The copper links do. The glass network cables plug in at the front | change |
| rack/pull | Five minutes instead of two hours to assemble a tray | The company's figure | opened: NVIDIA blog | | ok |

## 11. chip

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| chip/tray | 1.7 inches thick; no fans, no loose wires | Documented | opened: Lenovo, NVIDIA blog | 43.6 mm ÷ 25.4 = 1.7 in | ok |
| chip/tray | 29 kg | Documented, by Lenovo only | opened: Lenovo (29 kg, 63.93 lb) | `nvidia.md` warns that it may be carried over from the older tray. The rest of the tour uses US units | change |
| chip/chip | 336 billion transistors | Documented | evidence: [NVIDIA](https://developer.nvidia.com/blog/inside-nvidia-rubin-gpu-architecture-powering-the-era-of-agentic-ai/) | | ok |
| chip/memory | 8 stacks of 12; 0.775 mm | Documented | evidence: [ServeTheHome](https://www.servethehome.com/sk-hynix-hbm-packaging-at-hot-chips-2026/) | a credit card is 0.76 mm | ok |
| chip/sums | 50 million billion sums a second | The company's figure | opened: NVIDIA (50 PFLOPS) | 50 × 10¹⁵ | ok |
| chip/feed | 19.2 TB a second | The company's figure | opened: NVIDIA | | ok |
| chip/watts | Up to 2,300 W | Reported | search extract: [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-reportedly-boosts-vera-rubin-performance-to-ward-hyperscalers-off-amd-instinct-ai-accelerators-increased-boost-clocks-and-memory-bandwidth-pushes-power-demand-by-500-watts-to-2300-watts); evidence: [SemiAnalysis](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) | a strong hair dryer is about 1,875 W | ok |

## 12. network

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| network/far | 19.2, 3.0 and 0.45 TB a second | The company's figure | opened: NVIDIA | | ok |
| network/strands | 1,152 strands a rack | Reported | evidence: [AFL, in DCD](https://www.datacenterdynamics.com/en/marketwatch/fiber-cant-be-an-afterthought-for-ai-data-centers/) | 72 × 16 = 1,152 | ok |
| network/switch | Two layers, 131,072 chips, three switches, millionths of a second | Documented | evidence: [OpenAI, Microsoft and others](https://cdn.openai.com/pdf/resilient-ai-supercomputer-networking-using-mrc-and-srv6.pdf) | measured 5.09–6.54 millionths | ok |
| network/campus | 6,912 strands; half a mile adds four millionths of a second | Documented; Worked out by us | evidence: AFL, Prysmian | 805 m ÷ 204,000 km/s = 3.9 millionths | ok |
| network/much | A million readers fill a thousandth of one pair | Worked out by us | evidence: [Meta](https://engineering.fb.com/2025/10/16/data-center-engineering/10x-backbone-how-meta-is-scaling-backbone-connectivity-for-ai/) | 1 million × 64 kb/s = 64 Gb/s; ÷ 51,200 = 0.125% | ok |
| network/world | Wisconsin to Atlanta, 700 miles | The company's figure | evidence: [Microsoft](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/) | | ok |
| network/world | 41 ms to New York and back | Worked out by us | evidence: [WonderNetwork](https://wondernetwork.com/pings/Dallas) | 36.8 from Dallas + about 4 = 41 | ok |

## 13. genome

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| genome/edge | Cloudflare first, then one of several data centers | Documented | evidence: [OpenAI](https://openai.com/policies/sub-processor-list/) | | ok |
| genome/edge | "In glass, the trip takes less than twenty thousandths of a second" | Worked out by us | | 1,000 miles ÷ 204,000 km/s = 7.9 thousandths in a straight line; 13 to 18 by real routes | ok |
| genome/read | About five million differences; hundreds of millions of tokens; the model holds about one million | Documented; worked out by us | evidence: `genome.md` §1 | 5 million × 45 = 225 million. Window: 1,050,000 | ok |
| genome/think, sift, left, done | Clock: 0:42, 4:36, 8:11, 9:02 | Worked out by us | evidence: `genome.md` §4 | 18,500 tokens ÷ 49 a second = 6.3 min, plus the program's run and the overhead | ok |
| genome/write | 49 tokens a second | Reported | opened: [Artificial Analysis](https://artificialanalysis.ai/models/gpt-6-3-astra) | On 31 Dec 2026 it showed 45 to 50 across all the settings. It moves from week to week | ok |
| genome/write | "the whole rack goes to work"; more than a hundred hops for each token | Worked out by us, from another design | evidence: [DeepSeek paper](https://arxiv.org/abs/2505.09343) | 58 layers × 2 = 116. OpenAI has not published how this model is built | ok |
| genome/sift | More than nineteen in twenty are common; about thirty are linked to an illness | Documented | evidence: [Nature 2015](https://doi.org/10.1038/nature15393) | | ok |
| genome/check | 30 readings, 5 show it, half should | Documented rule, invented case | evidence: `genome.md` §2 | 5 ÷ 30 = 0.17, below gnomAD's 0.2 | ok |
| genome/left | A heart drug, blood clots, a carrier | Documented facts, invented person | evidence: `genome.md` §3 | | ok |
| genome/cost | 18,500 tokens, about 20 Wh, sixty times a quick question, a teaspoon of water | Worked out by us; the company's figure | evidence: [OpenAI](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) (0.33 Wh) | range 10 to 50 Wh; 20 ÷ 0.33 = 61; 10 W × 2 h = 20 Wh; 7 mL | ok |

## 14. modes

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| modes/night | Chat more than three times as heavy at its busiest | Documented | evidence: [Microsoft cloud study](https://arxiv.org/abs/2408.00741) | 3.3 times | ok |
| modes/only | "in xAI's building for inference… Less than half the fiber" | The company's figure | opened: [Digg, quoting Elon Musk](https://digg.com/ai/gwzohb8f) | The quotation is right. The building was still planned when he wrote, nobody has confirmed that it is running, and the company is now called SpaceXSI | change |
| modes/both | Five buildings learning, three answering | Our design | | 5 + 3 = 8 | ok |

## 15. train

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| train/all | Largest run described: 220,000 chips | The company's figure | opened: [SpaceXSI](https://spacexsi.com/news/grok-5) | | ok |
| train/text | 100 trillion tokens; more than half a million years to read | The company's figure; Worked out by us | opened: SpaceXSI | 100 trillion × 0.75 words ÷ 250 a minute = 570,000 years | ok |
| train/split | One copy of the model on each rack, "across its seventy-two chips" | Documented | evidence: [Microsoft AI](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf) | Microsoft used 64 of the 72 and kept the rest as spares | change |
| train/step | About ten seconds a step, 300,000 steps | Worked out by us | evidence: Microsoft AI, about 7.9 s on 16,000 chips | 37 days × 86,400 s × 0.88 ÷ 10 = 281,000 | ok |
| train/swing | Load falls by tens of megawatts or more | Documented | evidence: [Microsoft, OpenAI and NVIDIA](https://arxiv.org/abs/2508.14318) | | ok |
| train/fail | A failure every 18 minutes on 100,000 chips | The company's figure | opened: [Meta](https://arxiv.org/abs/2602.00277) | | ok |
| train/sum | 37 days, 761 GWh, 70,000 homes, half a million gallons; "out by half, in either direction" | Worked out by us | `request-and-training.md` | The 761 and the half million belong to a different, 831 MW campus with 187 kW racks. For ours: (4,096 × 227 kW × 0.86 + 70 MW) × 1.10 = 956 MW; × 888 h = **849 GWh** = 78,700 homes. Water: 7 million × 37 ÷ 365 = **710,000 gal**. The range of 18 to 70 days is half to nearly double | change |
| train/sum | If evaporated, more than 300 million gallons | Worked out by us | | 3 billion × 37 ÷ 365 = 304 million (264 to 395) | ok |
| train/after | "That takes months more" | No source | opened: SpaceXSI gives no time | | change |

## 16. money

All sums are in `docs/evidence/economics.md`. Prices are from outside estimates: no maker publishes them.

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| money/total | A little over $50 billion, ten more or less | Worked out by us | evidence §8a | $53 billion, range 43 to 66. Bernstein's $47 billion for 3,557 racks, scaled to ours, gives 54 | ok |
| money/total | "Nvidia says sixty" | The company's figure | evidence §1: earnings call, 26 August 2026 | | ok |
| money/racks | $7 to 8 million a rack; about $31 billion | Reported; worked out by us | evidence §3: Epoch AI, Morgan Stanley, Bernstein | 4,096 × $7.5 million = $30.7 billion | ok |
| money/other | About $6 billion more; seventy cents of every dollar | Worked out by us | evidence §2, §8a | 20% of the racks, as Brookings has it. 37 ÷ 53 = 70%. Barclays: 65 to 70% | ok |
| money/rest | Power 6, cooling 2, buildings and the rest 8 | Worked out by us | evidence §8a: Cushman & Wakefield, Bernstein | 4 for buildings and land + 4 for design and contingency | ok |
| money/land | 1,100 acres for less than two racks | Worked out by us | evidence §3: asking prices of $9,000 to 11,000 an acre | $12 million against $15 million | ok |
| money/land | Transformers: a few million dollars each | Reported, a planning price from 2024 | evidence §3 | $6,880 per MVA × 300 = $2 million. No price actually paid in 2026 was found | ok, "probably" |
| money/year | Electricity $1.5 million a day | Worked out by us | evidence §5a: US Energy Information Administration, 6.83 cents | 8.19 TWh × $68.3 ÷ 365 | ok |
| money/year | People, upkeep and taxes about as much again | Worked out by us, weak | evidence §5b | $0.5 billion ÷ 365 = $1.4 million | ok |
| money/year | Wear: about $20 million a day over five years; some say five is hopeful | Worked out by us | evidence §5c: company accounts up to six years, critics two to three | $37 billion ÷ 5 ÷ 365 = $20.3 million | ok |
| money/income | A quick question about a cent, the genome nearer a dollar | Documented prices; worked out by us | evidence §7: OpenAI's price list | GPT-6.2 Sol: $0.009. Astra, 18,500 tokens: 80 cents to $1. These are prices, not costs | ok |
| money/income, pay | $13 billion a year, at 10% | Worked out by us | evidence §8c | Oracle's contract with OpenAI: $300 billion ÷ 5 years ÷ 4.5 GW = $13 billion | ok |
| money/pay | More than a third of what OpenAI was expected to take in during 2026 | Reported | evidence §6c: The Information, by way of PYMNTS | 13 ÷ 35 = 37% | ok |

## 17. close

| Shot | Claim | Basis | Source | How worked out | Verdict |
|---|---|---|---|---|---|
| close/gain | "the company promises about a thousand" permanent jobs | The company's figure | opened: [Crusoe](https://www.crusoe.ai/about/communities/texas/abilene) (1,000), [Texas Standard](https://texasstandard.org/stories/abilene-tx-stargate-ai-data-center-economy-housing-crisis/) (Oracle: "expected to create 1,000") | It is an expectation. [Another Texas Standard report](https://texasstandard.org/stories/stargate-data-center-abilene-texas-construction-ai-artificial-intelligence/) (opened) says about 300 | change |
| close/gain | The city gave up 85% of the property tax for ten years | Reported | opened: both Texas Standard reports | The city and Taylor County both did | change |
| close/gain | About $30 million a year | The company's figure | opened: Texas Standard, [KUT](https://www.kut.org/energy-environment/2026-08-12/abilene-tx-stargate-ai-data-center-economy-housing-crisis) | It was Oracle that said so, so the narration should name it | change |
| close/cost | Rents up 14% to 66% in a year | Reported | opened: [Marketplace](https://www.marketplace.org/story/2026/12/15/data-center-construction-is-raising-housing-costs-in-abilene-texas) (Zillow, 66%, Dec 2025 to Dec 2026); search extract: [CoStar, 19 Aug 2026](https://www.costar.com/article/1112050005/abilene-texas-posts-second-fastest-apartment-rent-growth-in-us) (14%, apartments; the page refused to open) | | ok |
| close/cost | Shelter: a month before, up to six now | Reported | opened: KUT, Texas Standard | "just over a month", from a case manager at Abilene Hope Haven | ok |
| close/cost | "let the gas plant grow to nearly four times its size" | Documented | opened: [Texas regulator's summary](https://s3.amazonaws.com/s3.documentcloud.org/documents/28574593/air-nsr-airpermits-400428-permits-public-20260811-preliminary-determination-summary-8588007.pdf), [San Angelo LIVE](https://sanangelolive.com/news/business/2026-12-22/abilene-residents-question-crusoe-air-permits-stargate-power-plant-expansion) | It is a **new** plant of 1,330 MW and 39 turbines, on top of the 360.5 MW there now. 1,330 ÷ 360.5 = 3.7 times as big; the two together would be 4.7 times today's | change |
| close/share | 4.7% in 2024; 11.8% by 2030 | Documented | evidence: [US Department of Energy](https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update) | the middle estimate | ok |

## 18. exploring (the texts beside machines, and the About page)

Everything in `site/js/info.js` that is not listed here is the tour's own number, with the scene it comes from named beside it. Storage and ordinary cloud work: `docs/evidence/storage-and-cloud.md`.

| Where | Claim | Kind | Source | Working | |
|---|---|---|---|---|---|
| storrack | "5 football fields" of storage systems | Documented | opened: [Microsoft](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/) | The storage systems, not the building | ok |
| storrack | 128 storage racks a hall, 112 processor, 80 network | Our design | | Nothing is published about Abilene's storage | ok |
| cpurack | One processor rack for each AI rack | Documented | opened: [NVIDIA](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/workload-specific-cluster-extensions) | A sample layout; the processor racks are optional | ok |
| spine | Pipes 24 inches across | Our design | | A hall needs about 790 L/s, which is 2.9 m/s in a 23-inch bore. 3 m/s is a usual limit | ok |
| tank_expansion | Eight tanks beside a building | Documented | seen in aerial pictures of Abilene | What they hold is not published, so "expansion tank" is our reading | ok |
| pump_end | Eight pumps, one of them spare | Our design | | | ok |
| header | 25 minutes round | Worked out by us | | See cool/fill | ok |
| About | An ordinary rack most often uses 4–5 kW | Documented | opened: [Uptime Institute 2026](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0), page 9 | The most common answer, 28% of sites | ok |
| About | ChatGPT's app data is in about forty cloud regions | Documented | opened: [OpenAI](https://openai.com/index/scaling-storage-one-billion-users-part-one/) | Account and app data. Nothing says where whole conversations are kept | ok |

## 19. talk (people you can talk to)

| Line | Claim | Basis | Source |
|---|---|---|---|
| link | A fiber link that keeps dropping out is one of the most common faults | Reported | [Network World](https://www.networkworld.com/article/4065844/cisco-ai-demands-more-reliable-optical-networking-components.html), [Fierce Network](https://www.fierce-network.com/broadband/how-one-bad-optical-link-can-stall-entire-ai-cluster) |
| link | Thousands of chips end up waiting for the slowest | Reported | Fierce Network, as above |
| link | Very often it is dirt | Documented | [Dell](https://www.dell.com/support/kbdoc/en-us/000246018/contaminants-such-as-dust-on-fiber-optic-connector-end-face-causes-poor-io-performance) |
| link | The light comes through a part about a tenth as wide as a hair | Documented; worked out by us | [NVIDIA](https://docs.nvidia.com/dgx-superpod/design-guide-cabling-data-centers/latest/ndr-maintenance.html): about 9 thousandths of a millimeter. A hair is 50 to 100 |
| link | Pull it out, clean both ends, inspect, put it back; then replace the transceiver; then test | Documented | [NVIDIA cluster maintenance guide](https://docs.nvidia.com/networking/display/IBClusterOpMainGuide/List+of+Scenarios), [link diagnostic](https://docs.nvidia.com/networking/display/nvidiamlnxosusermanualv3114002/link+diagnostic+per+port) |
| the card beside them | 466 stops in 54 days of training Llama 3 on 16,000 chips, about four in five of them hardware | Documented | [Meta, 2024](https://arxiv.org/abs/2407.21783) |

## Right, but fragile

These are fine today. Look at them again before any later re-recording.

- **Completed in December 2026** rests on Oracle's word alone. Marketplace still spoke of construction on 15 December.
- **640 chillers** is Epoch AI's count from pictures. We measured 84 at Building 1, four of them perhaps not in use.
- **1,152 strands a rack** was said of the previous generation of rack. The sum gives the same for the new one.
- **2,300 watts** is reported, not published by NVIDIA.
- **216 and 19.2 trillion bytes a second** were both revised by NVIDIA during 2026.
- **About 49 tokens a second** is a live measurement.
- **14% and 66%** measure different things: asking rents for apartments to August, and Zillow's wider index to December.
- **Grok 5's figures** are the company's own, on a page dated 31 December 2026.
- **The ten-second start** is the standard for life-safety systems. Data centers choose to meet it.
