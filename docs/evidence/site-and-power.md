# Site and power: evidence for the data center world

Researched 31 December 2026. Covers siting, the power chain, construction, internal layout and security, with dimensions for 3D modelling, and ends with an invented composite campus. Individual real campuses are covered by other evidence files; this one keeps only what the composite needs.

**How to read the tags**

- **[primary]**: company, permit, utility, government, standards or manufacturer document.
- **[press]**: journalism, trade press or independent analysis (including Epoch AI).
- **[estimate]**: my own inference or arithmetic. Never narrate these as fact.
- **(measured)** after [primary]: I measured the length from the vector lines of a scaled permit drawing. Scale check: the one printed overall dimension (892'-10 5/8") came out at about 892 ft. Treat as ±1-2 ft.
- **†**: I read this only as a search-engine summary and did not open the page. Check before putting it in narration.

## 0. The ten facts that shape the model

1. The best documented building is Stargate Abilene. Its permit contains a scaled site plan: one storey, **484,960 sq ft, 24.2 ft high**, four wings around a core. ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary]
2. Each building has **four data halls of about 106,000 sq ft, 500 racks and up to 25 MW of IT load each**. ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [press]
3. Seen from outside, the equipment yards dominate, not the building. The plan draws **24 identical 13 × 46 ft generator-type units and about 25 transformers beside every wing**, and a strip of about 80 chillers per building. ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary] (measured)
4. Grid power arrives at **345 kV**, drops to **34.5 kV** for the campus, then to low voltage beside the hall. ([Mortenson](https://www.mortenson.com/projects/abilene-data-center-development)) [primary], ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary]
5. The Abilene substation for 1 GW covers **12.5 acres with five main transformers**, one of them an in-service spare. ([Mortenson](https://www.mortenson.com/projects/abilene-data-center-development)) [primary]
6. AI training load can swing by tens to hundreds of megawatts within seconds, so batteries and software smoothing are part of the power story. ([Microsoft/OpenAI/NVIDIA paper](https://arxiv.org/html/2508.14318v1)) [primary]
7. Abilene is closed-loop and air-cooled: no cooling towers and no steam plumes. ([Crusoe Abilene page](https://www.crusoe.ai/about/communities/texas/abilene)) [primary]
8. A building takes about 16 months from clearing to operation. ([Epoch AI, Abilene](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIStargateAbilene)) [press]
9. Peak construction takes thousands of workers, permanent operation takes hundreds to about a thousand. ([Crusoe Abilene page](https://www.crusoe.ai/about/communities/texas/abilene)) [primary]
10. The same campus can be a tax windfall and a housing crisis at once. ([Texas Standard](https://texasstandard.org/stories/abilene-tx-stargate-ai-data-center-economy-housing-crisis/)) [press]

## 1. Siting: what makes a location good

### 1.1 The criteria

| Factor | Evidence |
|---|---|
| Overall list | Microsoft's own training material lists network connectivity, grid power and water, electricity price, permits, a cooler climate, low natural-hazard risk, tax incentives and low crime. ([Microsoft Learn](https://learn.microsoft.com/en-us/training/modules/learn-about-datacenter-design/1-site-selection-design)) [primary] |
| Power first | Ramboll calls power availability the main constraint on site selection. ([Ramboll](https://www.ramboll.com/en-us/insights/resilient-societies-and-liveability/data-center-site-selection-criteria)) [press] † |
| Large-load queue | Texas's grid operator was tracking more than 438 GW of large-load requests in June 2026, nearly 90% from data centers. ([Utility Dive, June 2026](https://www.utilitydive.com/news/texas-facing-438-gw-queue-approves-initial-large-load-interconnection-pro/823367/)) [press] |
| How much of that is real | On 10 December 2026 ERCOT confirmed 344 large loads totalling 180,072 MW as qualified for its first batch study, and disqualified 18 totalling 11,237 MW. ([ERCOT verification report](https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf)) [primary] Results are due in October 2027. ([DCD](https://datacenterdynamics.com/en/news/ercot-pushes-texas-data-center-grid-connection-study-results-back-to-october-2027)) [press] † |
| Generator queue | A US power plant finished in 2025 had typically waited 61 months from grid request to operation, against 36 in 2015 and 22 in 2008. ([LBNL Queued Up 2026](https://eta-publications.lbl.gov/sites/default/files/2026-06/queued_up_2026_edition.pdf)) [primary] **This is for generators, not data centers.** |
| Equipment | High-capacity transformers: up to four years, per PwC (May 2026). ([pv magazine, May 2026](https://pv-magazine-usa.com/2026/05/11/u-s-transformer-market-faces-severe-supply-constraints-as-lead-times-extend-to-four-years/)) [press] Large gas turbines: over five years; smaller ones 18-36 months, per EPRI's Bobby Noble (March 2026). ([Utility Dive, March 2026](https://www.utilitydive.com/news/5-year-waits-and-rising-costs-how-demand-is-redefining-the-gas-turbine-mar/)) [press] |
| Fibre | FiberLight is building 1,400 route miles in West Texas, including a third diverse route into Abilene. ([Broadband Breakfast](https://broadbandbreakfast.com/fiberlight-invests-500m-in-west-texas-ai-data-center-infrastructure/)) [press] |
| Rural shift | Pew: 87% of operating data centers are urban, but 67% of new projects are planned in rural areas. Developers cite access to strong transmission. ([DTN Progressive Farmer, Dec 2026](https://www.dtnpf.com/agriculture/web/ag/news/article/2026/12/01/big-tech-comes-rural-america)) [press] |
| Climate | Microsoft's outside-air halls in Wisconsin need no water below 85°F, and use water less than 5% of the year. ([Microsoft Mount Pleasant boards, June 2026](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)) [primary] |
| Ground | Poor ground costs money: Fairwater Wisconsin needed 46.6 miles of deep foundation piles. ([Microsoft, Sept 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)) [primary] |
| Why Abilene | Crusoe says it chose the site for its wind energy. ([Crusoe 2024 Impact Report](https://drive.google.com/file/d/1oHWA9vmpvFOh-LvDy5fgq_wq5ITuxd1r/view)) [primary] |

**How much land?** Across 428 US sites that report both figures the median is 0.56 acres per MW (middle half 0.33-1.11). ([Breakthrough Institute](https://thebreakthrough.org/issues/food-agriculture-environment/why-land-use-is-the-dumbest-argument-in-the-data-center-fight)) [press; the author argues the land worry is overblown]. Abilene is 1,100 acres for 1.2 GW ([Oracle fact sheet, Sept 2025](https://arrington.house.gov/UploadedFiles/FINAL_Oracle_OAI_Data_Center_Fact_Sheet_092225b.pdf)) [primary], or about 0.92 acres per MW [estimate].

### 1.2 The local argument, both sides

| Issue | The concern | The other side |
|---|---|---|
| **Electricity bills** | PJM's independent monitor attributes $6.3 billion (38%) of the latest $16.4 billion capacity auction to data centers. ([Utility Dive](https://www.utilitydive.com/news/data-centers-pjm-capacity-auction/808951/)) [press] | Berkeley Lab and Brattle found that state-level load growth has tended to *lower* retail prices, while warning that recent PJM prices show this can reverse when supply is tight. ([LBNL/Brattle slides](https://ippsr.msu.edu/sites/default/files/policy/presentations/wiser1225.pdf)) [primary] Columbia's energy centre says it depends on tariff design. ([Columbia CGEP](https://www.energypolicy.columbia.edu/publications/electricity-affordability-and-load-growth-diagnosing-and-fixing-the-problem/)) [press] † Wisconsin approved a "very large customer" tariff in May 2026 meant to make data centers pay their full cost. ([Microsoft Mount Pleasant boards, June 2026](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)) [primary] |
| **Noise** | A December 2026 study found ordinary dBA readings can understate low-frequency hum by 10-40 dB, with tones at 20 of 23 sites. Its sites were drawn from complaints, so it is not a random sample. ([EurekAlert, Boren study](https://www.eurekalert.org/news-releases/1155232)) [press] Microsoft was sued in July 2026 over noise at Mount Pleasant. ([Urban Milwaukee, Oct 2026](https://urbanmilwaukee.com/2026/10/15/microsoft-shrinks-data-center-count-grows-footprint-in-mount-pleasant/)) [press] | Microsoft lists enclosures, sound walls, berms, setbacks and modelling. ([Microsoft Mount Pleasant boards, June 2026](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)) [primary] A 30 ft wall was proposed there to shield cooling equipment. ([search results on the Mount Pleasant plan, e.g. WPR](https://www.wpr.org/news/microsoft-fewer-data-centers-sprawling-mount-pleasant-campus)) [press] † |
| **Water** | US data centers used about 66 billion litres directly in 2023, up from 21.2 billion in 2014, and about 800 billion indirectly through power plants. ([LBNL 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf)) [primary] | Closed loops use little: Oracle says about 12,625 gallons per building per year at Abilene. ([Oracle fact sheet, Sept 2025](https://arrington.house.gov/UploadedFiles/FINAL_Oracle_OAI_Data_Center_Fact_Sheet_092225b.pdf)) [primary] The trade is more electricity for the chillers [estimate]. |
| **Farmland** | Land is selling for $50,000-200,000 an acre, per Oklahoma State's Shannon Ferrell. Residents near Tonganoxie, Kansas fear for farms and agritourism. ([DTN Progressive Farmer, Dec 2026](https://www.dtnpf.com/agriculture/web/ag/news/article/2026/12/01/big-tech-comes-rural-america)) [press] | An upper-bound estimate for 2035 is 0.02% of US farmland. ([Breakthrough Institute](https://thebreakthrough.org/issues/food-agriculture-environment/why-land-use-is-the-dumbest-argument-in-the-data-center-fight)) [press; advocacy]. National share says little about one county [estimate]. |
| **Jobs** | States' own association says 10-20 permanent jobs is typical for a data center. ([NCSL](https://www.ncsl.org/news/details/states-rethink-data-center-tax-breaks-as-costs-energy-demands-rise)) [press] † | Very large campuses are different: Crusoe cites 1,000 permanent jobs at Abilene ([Crusoe Abilene page](https://www.crusoe.ai/about/communities/texas/abilene)) [primary]; Microsoft had hired 379 full-time operations staff in Wisconsin by June 2026. ([Microsoft Mount Pleasant boards, June 2026](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)) [primary] |
| **Tax** | Virginia's exemption cost $1.6 billion in fiscal 2025, and 14 states do not disclose theirs. ([Fortune, Sept 2026](https://fortune.com/2026/09/02/data-center-millions-investment-billions-tax-revenue-loss/)) [press] † Abilene granted an 85% abatement. ([Texas Standard](https://texasstandard.org/stories/abilene-tx-stargate-ai-data-center-economy-housing-crisis/)) [press] | Oracle estimates about $30 million a year to Abilene even so. ([Texas Standard](https://texasstandard.org/stories/abilene-tx-stargate-ai-data-center-economy-housing-crisis/)) [press] |
| **Housing** | Average Abilene rent is almost $2,600, up nearly 50% in a year (Zillow). A shelter worker says placing someone in permanent housing now takes up to six months, against just over one. ([Texas Standard](https://texasstandard.org/stories/abilene-tx-stargate-ai-data-center-economy-housing-crisis/)) [press] | The town's development chief credits the project with helping downtown and schools. Some downtown staff say they have seen no extra trade. ([Texas Standard](https://texasstandard.org/stories/abilene-tx-stargate-ai-data-center-economy-housing-crisis/)) [press] |
| **Air** | Crusoe has applied to expand the Abilene gas plant to about **1,330 MW and 39 turbines**, with 531 tons of NOx and 6.8 million tons of CO2e a year allowed. ([TCEQ preliminary determination, Aug 2026](https://s3.amazonaws.com/s3.documentcloud.org/documents/28574593/air-nsr-airpermits-400428-permits-public-20260811-preliminary-determination-summary-8588007.pdf)) [primary] A resident lives about 500 yards from the plant. ([Floodlight via KEYT](https://keyt.com/?p=1448193)) [press] † | Crusoe says the turbines are for backup. ([Crusoe Abilene page](https://www.crusoe.ai/about/communities/texas/abilene)) [primary] |
| **Opposition** | Data Center Watch counted 75 projects worth $130 billion blocked or delayed in Q1 2026. ([The Next Web](https://thenextweb.com/news/data-center-opposition-75-projects-blocked-q1-2026)) [press] † | Former Missouri Farm Bureau president Blake Hurst welcomes them as a way to keep people in rural areas. ([DTN Progressive Farmer, Dec 2026](https://www.dtnpf.com/agriculture/web/ag/news/article/2026/12/01/big-tech-comes-rural-america)) [press] |

National scale: US data centers used 192 TWh in 2024 (4.7% of US electricity), with a 2030 reference case of 649 TWh (11.8%) and a range of 521-843. ([DOE/LBNL 2025 update](https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update)) [primary]

## 2. The power chain, outside to inside

### 2.1 Overview

`345 kV line → substation → 34.5 kV underground loops → pad-mount transformer beside the hall → 415/480 V switchboard → UPS → overhead busway → rack power shelf → about 50 V DC busbar → chip`

NVIDIA describes today's chain in the same order: about 35 kV, then 415 V AC, UPS, busway, and rack power supplies making 54 V DC. ([NVIDIA 800 V ecosystem blog](https://developer.nvidia.com/blog/building-the-800-vdc-ecosystem-for-efficient-scalable-ai-factories)) [primary]

### 2.2 Equipment dimensions

| Item | Size | Source |
|---|---|---|
| **345 kV steel monopole, double circuit** | 100-150 ft tall, 800-1,000 ft spans, 150 ft easement. Single circuit: 90-130 ft, 750-950 ft spans. Dead-ends on drilled concrete piers | ([Missouri PSC filing](https://efis.psc.mo.gov/Document/Display/791065)) [primary] |
| **Dead-end structure in the substation** | Wires attach at 75 ft or higher; phases 20 ft apart; static wires above | ([CenterPoint specification](https://interchange.puc.texas.gov/Documents/35077_2108_1487450.PDF)) [primary] |
| **Substation rules (CenterPoint, 345 kV)** | Ring bus or breaker-and-a-half; no more than 1 GW lost to one failure; 25 ft access road; gate at least 20 ft wide; bus phases 119 in apart, metal to metal | ([CenterPoint specification](https://interchange.puc.texas.gov/Documents/35077_2108_1487450.PDF)) [primary] |
| **345 kV breaker (Siemens SPS2-362)** | Three horizontal tanks 144 in apart; 218 in high; 178 in deep; two bushings per tank leaning outward | ([Siemens Energy flyer](https://assets.siemens-energy.com/dam/52ea3d58-b61b-44b5-92a4-b05801811a0b/Flyer-SPS-362kV-DT-breaker-US-pdf_Original%20file.pdf)) [primary] |
| ... overall length | About 31 ft | [estimate] |
| **Main transformer, 345-13.8 kV, 300 MVA** | 21 W × 40 L × 27 H ft, 185 tons | ([DOE transformer study 2014](https://www.energy.gov/sites/prod/files/2014/04/f15/LPTStudyUpdate-040914.pdf)) [primary] |
| **Main transformer, 345-138 kV, 500 MVA** | 45 × 25 × 30 ft, 335 tons | ([DOE transformer study 2014](https://www.energy.gov/sites/prod/files/2014/04/f15/LPTStudyUpdate-040914.pdf)) [primary] |
| **Main transformer, 230-115 kV, 300 MVA** | 21 × 27 × 25 ft, 170 tons | ([DOE transformer study 2014](https://www.energy.gov/sites/prod/files/2014/04/f15/LPTStudyUpdate-040914.pdf)) [primary] |
| **35 kV indoor switchgear building** | 150 × 50 ft (at the Abilene gas plant) | ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary] |
| **34.5 kV gas-insulated switchgear (Siemens 8DJH 36)** | Breaker section 23.2 in wide; 70.9-86.6 in high with its control box; 36.2-38.5 in deep | ([Siemens 8DJH 36 flyer](https://assets.new.siemens.com/siemens/assets/api/uuid:947e57ba-4373-4078-9530-b56f08545c4d/ansi-mv-gis-8djh-36-flyer-en.pdf)) [primary] |
| **38 kV metal-clad switchgear (Eaton)** | 42 in wide, 95 or 116 in high, 125-130 in deep per section | ([Eaton VacClad-W](https://eaton.com/us/en-us/catalog/medium-voltage-power-distribution-control-systems/vacclad-w-38-kv-metal-clad-medium-voltage-switchgear.html)) [primary] † |
| **Pad-mount, 2,500 kVA** | 73 H × 72 W × 99 D in; pad 76 × 103 in; 14,000 lb; 500 gal | ([Eaton CA202003EN](https://www.kanecountyil.gov/FDER/Zoning%20Petitions%20Documents/Step-up%20transformer%20datasheet.pdf)) [primary] |
| **Pad-mount, 3,000 kVA** | 73 H × 84 W × 99 D in; pad 88 × 103 in; 18,700 lb; 720 gal | ([Eaton CA202003EN](https://www.kanecountyil.gov/FDER/Zoning%20Petitions%20Documents/Step-up%20transformer%20datasheet.pdf)) [primary] |
| **Pad-mount, 5,000 kVA** | 84 H × 96 W × 108 D in; pad 100 × 112 in; 25,000 lb; 850 gal | ([Eaton CA202003EN](https://www.kanecountyil.gov/FDER/Zoning%20Petitions%20Documents/Step-up%20transformer%20datasheet.pdf)) [primary] |
| **Diesel genset, Cat 3516E, bare** | 276 L × 101 W × 124.5 H in, about 40,750 lb dry | ([Caterpillar](https://www.cat.com/en_US/products/new/power-systems/electric-power/diesel-generator-sets/117341.html)) [primary] |
| **Genset enclosure footprint** | 13 × 46 ft, at 20 ft centres | ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary] (measured) |
| **Genset exhaust (Amazon, 2,750 kW)** | Stack top 36 ft up, 1.83 ft diameter | ([Amazon New Carlisle permit](https://drive.google.com/file/d/1BKiTFNUk2KDaUaiHG7fz0KlkNSBTHzbb/view)) [primary] |
| **Genset belly tank (Amazon)** | 37.1 L × 14.2 W × 1.67 H ft, 6,500 gal | ([Amazon New Carlisle permit](https://drive.google.com/file/d/1BKiTFNUk2KDaUaiHG7fz0KlkNSBTHzbb/view)) [primary] |
| **UPS, 1,500 kW (Eaton 9395XC)** | 106.3 W × 33.5 D × 78.9 H in; lead-acid or lithium batteries | ([Eaton 9395XC brochure](https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/power-xpert-9395/9395xc/eaton-9395XC-ups-brochure-BR153147EN.pdf)) [primary] † |
| **UPS, 2,250 kW** | 186.4 W × 33.6 D × 78.9 H in | ([Eaton 9395XC brochure](https://www.eaton.com/content/dam/eaton/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/power-xpert-9395/9395xc/eaton-9395XC-ups-brochure-BR153147EN.pdf)) [primary] † |
| **Megapack 2 XL** | 8.80 L × 1.65 D × 2.785 H m (28.9 × 5.4 × 9.1 ft), up to 38.1 t, 3.9 MWh | ([Megapack 2 XL datasheet](https://portal.ct.gov/-/media/csc/3_petitions-medialibrary/petitions_medialibrary/mediapetitionnos1601-1700/pe1607/petitionersubmissions/supplement-attachment-a---megapack_2_xl_datasheet.pdf)) [primary] |
| **Megapack density** | 2 MW / 4 MWh each, up to 200 MW / 400 MWh per acre | ([Tesla deck for ERCOT, May 2025](https://www.ercot.com/files/docs/2025/05/15/11-Megapack-at-Data-Centers-_-ERCOT-LLWG_5.16.25_vShare.pdf)) [primary] |
| **Megapack 3** | about 5 MWh; 8.1 × 1.6 × 2.8 m | ([Energy-Storage.news](https://www.energy-storage.news/under-the-hood-inside-teslas-megapack-3-as-texas-production-begins/)) [press] † |

The DOE transformer figures are typical 2011 values, not one maker's drawing. I found no published outline for a 345/34.5 kV unit, so use the 21 × 40 × 27 ft one as the stand-in [estimate].

### 2.3 Notes for narration

- **Delivery.** Large transformers travel on trailers about 70 ft long with 12 axles and 192 wheels. ([DOE transformer study 2014](https://www.energy.gov/sites/prod/files/2014/04/f15/LPTStudyUpdate-040914.pdf)) [primary]
- **Redundancy, "four to make three".** Four power blocks share the load so that any three can carry it. "Block redundant" instead keeps a whole spare block waiting. ([STACK](https://www.stackinfra.com/resources/blog/weighing-in-on-block-vs-distributed-redundancy/)) [primary; written by a developer]
- **Worked example.** Vertiv's 7 MW hall design uses four-to-make-three power with one spare cooling unit. Racks run at 130 kW (compute) and 14 kW (network and storage), with 72% of heat to liquid and 28% to air. ([Vertiv RD020](https://www.vertiv.com/493cf5/globalassets/campaigns/ai-hub/vertiv-reference-design-020-ds-en-na-2024-gr-00109-web.pdf)) [primary]
- **Inside the rack.** A GB200 rack draws about 120 kW through eight power shelves. Each has six 5.5 kW supplies making 50-51 V DC for a busbar. ([NVIDIA GB200 guide](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html)) [primary]
- **800 volts DC.** NVIDIA's plan converts 13.8 kV straight to 800 V DC at the building edge. At 54 V a 1 MW rack would need up to 200 kg of copper busbar. ([NVIDIA 800 V blog](https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/)) [primary] Planned for 2027, but a July 2026 report says the matching Kyber rack has slipped to 2028; NVIDIA replied that its roadmap is intact. ([Tom's Hardware, July 2026](https://www.tomshardware.com/uk/pc-components/gpus/nvidias-kyber-rack-for-rubin-ultra-slips-to-2028)) [press] † **Show 800 V as "coming next", not as installed.**
- **Power swings.** Training makes thousands of GPUs work and pause together. The risky band is about 0.2-3 Hz, near the resonances of generator shafts. Fixes are filler work, GPU ramp limits and storage. ([Microsoft/OpenAI/NVIDIA paper](https://arxiv.org/html/2508.14318v1)) [primary]
- **Batteries.** Tesla says Megapacks can remove over 70% of the variation. ([Tesla deck for ERCOT, May 2025](https://www.ercot.com/files/docs/2025/05/15/11-Megapack-at-Data-Centers-_-ERCOT-LLWG_5.16.25_vShare.pdf)) [primary; seller's claim] 720 Megapacks were counted at Colossus 2 in July 2026. ([Canary Media](https://www.canarymedia.com/articles/batteries/xai-massive-battery-memphis-data-center)) [press]
- **Skipping backup.** Microsoft's Atlanta Fairwater leaves out on-site generation and UPS for its GPU fleet, relying on a very reliable grid connection. ([Microsoft, Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)) [primary] Backup is a choice, not a law of nature.
- **Generators rarely run.** Microsoft says testing is typically well under 24 hours a year, and its exhaust treatment removes over 90% of NOx. ([Microsoft Mount Pleasant boards, June 2026](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)) [primary]
- **Efficiency (PUE).** Uptime 2026: average 1.52, or 1.36 weighted by size. ([Uptime Institute](https://intelligence.uptimeinstitute.com/resource/growing-pue-advantage-larger-data-centers)) [primary] Berkeley Lab put AI facilities at 1.145 in 2024. ([DOE/LBNL 2025 update](https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update)) [primary]
- **How long would the diesel last?** Amazon's figures (6,500 gal; 189 gal/h at full load, 149 at three-quarters ([Amazon New Carlisle permit](https://drive.google.com/file/d/1BKiTFNUk2KDaUaiHG7fz0KlkNSBTHzbb/view)) [primary]) give about 34 h and 44 h [estimate].

### 2.4 On-site gas plant (Abilene, as permitted January 2025)

- Ten simple-cycle turbines: five Solar Titan 350 (38 MW) and five GE LM2500 (34.1 MW) = **360.5 MW**, allowed to run all year. ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary]
- Plot about 1,400 × 656 ft (about 21 acres). Turbine package about 87 ft long; exhaust train about 71 ft; about 12 ft diameter stack on a 21 ft octagonal base; units about 116 ft apart. ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary] (measured). **No stack height found.**
- Around them: 40 ft gravel road, seven load banks, four water tanks, two ammonia tanks, an admin/control/shop building and raised cable trenches. Drawn as *future*: a battery and a 75 ft diameter × 45 ft high diesel tank in a bund. ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary]
- A buried fuel line is labelled as running to the data center's diesel generators. ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary]

## 3. Construction

### 3.1 Sequence at Abilene

| Step | Evidence |
|---|---|
| Start | June 2024; first two buildings energized within a year; live 30 September 2025. ([Crusoe newsroom](https://www.crusoe.ai/resources/newsroom/crusoe-announces-flagship-abilene-data-center-is-live)) [primary] |
| Per building | About 16 months from clearing to operation. ([Epoch AI, Abilene](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIStargateAbilene)) [press] |
| Per hall | About 10 months from start to energizing; crews hop from hall A to C and B to D. ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [press] |
| Steel | Ordered from the mill within 2 weeks of design; on site within 3 months. ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [press] |
| Walls | **672 prefabricated insulated metal panels per building, in only 4 types, at 15-20 a day; enclosed in under 8 weeks.** ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [press] |
| Structure | Steel columns, beams and framing, insulated metal panels, glazed curtain wall. ([TDLR TABS2025011917](https://www.tdlr.texas.gov/TABS/Search/Project/TABS2025011917)) [primary] |
| Prefabrication | Equipment skids, multi-trade overhead racks, two styles of underground duct rack, anchor-bolt templates. ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [press] |
| Substation | 345 kV, 1 GW: begun Q2 2025, first transformer live by 19 December 2025, all five by 10 March 2026. ([Mortenson](https://www.mortenson.com/projects/abilene-data-center-development)) [primary] |
| Shift pattern | Work runs 24 hours; about $10 million of work installed on a typical day. ([Bentley/DPR](https://www.bentley.com/en/blog/in-texas-dpr-construction-rewriting-playbook/)) [press] |
| Workers | 2,785 in the building crew in July 2025 ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [press]; 6,400+ daily by September 2025 ([Oracle fact sheet, Sept 2025](https://arrington.house.gov/UploadedFiles/FINAL_Oracle_OAI_Data_Center_Fact_Sheet_092225b.pdf)) [primary]; 9,000+ jobs at peak ([Crusoe Abilene page](https://www.crusoe.ai/about/communities/texas/abilene)) [primary] |

### 3.2 General facts

- **Two families of shell.** Steel frame with metal panels (Abilene), or concrete wall panels on a steel skeleton. IEEE describes the second as typical, with spans up to 23 m and floor loads up to 3,000 kg/m² (about 615 lb/sq ft). ([IEEE Spectrum](https://spectrum.ieee.org/5gw-data-center)) [press]
- **Tilt-up** (walls cast flat on site and tipped up by crane): data center panels reach about 66 ft and 90 tons. ([Tilt-Up Concrete Association 6721](https://www.tilt-up.org/projects/profile/?id=6721)) [press] † One façade used 69 panels 8 in thick. ([Tilt-Up Concrete Association 6542](https://www.tilt-up.org/projects/profile/?id=6542)) [press]
- **Cranes.** Crawler cranes for steel; all-terrain cranes for generators, chillers and electrical rooms; boom trucks for late lifts. Tower cranes only on tight or tall sites. ([Maxim Crane](https://www.maximcrane.com/blog/crane-services-for-data-center-construction/)) [press] **No crane counts found for any campus.**
- **Quantities at Fairwater Wisconsin (1.2 million sq ft):** 26.5 million lb of structural steel, 120 miles of medium-voltage cable, 72.6 miles of mechanical pipe. ([Microsoft, Sept 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)) [primary]
- **Commissioning, five levels:** factory test; delivery and installation check; pre-functional; functional; integrated systems test, where the whole building is made to fail on purpose. ([ASHRAE](https://www.ashrae.org/technical-resources/topics-and-initiatives/ai-data-center/commissioning-performance-validation)) [primary] † ("on purpose" is my gloss [estimate]).
- **Flushing.** Cleaning the pipework before use takes water; reverse-osmosis treatment cut Abilene's flush water by 75%. ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [press]

### 3.3 Construction stages to model

1. Cleared red-brown ground, graders, silt fence, stormwater pond. 2. Trenches with plastic duct in racks. 3. Slab pours and anchor-bolt templates. 4. Crawler cranes and steel. 5. White wall panels going on, membrane roof. 6. Yard equipment set by all-terrain crane. 7. Overhead pipe and busway modules. 8. Load-bank testing. 9. Racks arrive. Running the buildings at different stages shows all of it at once, which is how Abilene was really built. [estimate, assembled from the facts above]

## 4. Internal layout

### 4.1 Known

- Four halls joined by a central utility hall. ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [press] The filing for Building 2 says "four data hall spaces and an administrative office". ([TDLR TABS2025007742](https://www.tdlr.texas.gov/TABS/Search/Project/TABS2025007742)) [primary]
- Floor: concrete slab. AMD's guide prefers slab for dense AI and calls raised floor impractical above about 6,500 lb per rack; power, network and coolant go overhead. ([AMD design guide](https://instinct.docs.amd.com/projects/dc-design/latest/index.html)) [primary]
- Aisles: at least 36 in, with 48 in recommended for the cold aisle; cable tray supported every 5 ft; clear route from dock to receiving room. ([NVIDIA data center design guide](https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/_downloads/9928713c379aa7ae4ab09fc22506fa01/nvidia-dgx-superpod-data-center-design-dgx-h100.pdf)) [primary]
- Rack: GB200 about 2.2 m tall and 1,553 kg. ([IEEE Spectrum](https://spectrum.ieee.org/5gw-data-center)) [press]
- NVIDIA's repeating unit is eight GPU racks, about 1.2 MW. ([NVIDIA SuperPOD](https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-gb200/latest/dgx-superpod-components.html)) [primary]
- Microsoft runs about 140 kW per rack and 1,360 kW per row at Fairwater, on two storeys to shorten cables. ([Microsoft, Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)) [primary]

### 4.2 What hangs above the racks, top to bottom

From a labelled front view of Vertiv's prefabricated overhead module. ([Vertiv SmartRun brochure](https://www.vertiv.com/4a057f/globalassets/shared/vertiv-smartrun-brochure.pdf)) [primary]

1. Steel strut frame, hung from the roof or standing on posts.
2. Over the hot aisle: two parallel stainless coolant pipes, supply and return, **4 or 6 in**, with an outlet every 2 ft and orange-handled valves.
3. Outboard, above the racks: power busway, up to four runs per row, with plug-in tap-off boxes.
4. Below the busway: up to three tiers of network cable tray.
5. Lowest: yellow fibre tray.
6. Hot-aisle enclosure of clear polycarbonate panels with glazed sliding doors, and a light strip inside.

Modules come in lengths of 8 ft, up to **48 L × 14 W × 6.5 H ft** in one lift, for up to 48 racks. Standard colour black. ([Vertiv SmartRun brochure](https://www.vertiv.com/4a057f/globalassets/shared/vertiv-smartrun-brochure.pdf)) [primary]

A 7.3 ft rack plus a 6.5 ft module is 13.8 ft, which fits under a 24.2 ft roof with room for roof steel, lights and sprinklers [estimate]. This is one maker's product; no source shows what Abilene itself installed.

### 4.3 Proposed room plan for the composite [estimate throughout]

Each wing is 402.5 × 259.5 ft = 104,449 sq ft, close to ENR's 106,000 sq ft per hall. At 500 racks that is about 209 sq ft per rack, far more than racks need. So the 106,000 sq ft must include plant rooms.

| Zone | Size | Contents |
|---|---|---|
| Electrical rooms, along the generator yard | 400 × 50 ft | 24 switchboards, 24 UPS units with lithium cabinets, in six fire-separated rooms |
| Data hall, middle | 400 × 150 ft | 10 pods, each two rows of 25 racks around one hot aisle |
| Mechanical gallery, along the open court | 400 × 50 ft | coolant distribution units, pumps, fan walls |
| Corridor | 10 ft wide, at the core end | |
| Core | about 317 × 314 ft overall | lobby, security, offices, operations room, two meet-me rooms, network rooms, storage and staging, fire riser room, loading dock |

**Not found:** published sizes for meet-me rooms, network rooms or corridors, and no clear height other than the 24.2 ft overall.

## 5. Security, fence to rack

Google's six layers ([Google, six layers](https://www.datacenters.google/advancing-security)) [primary], with details from others:

| Layer | What to show |
|---|---|
| 1. Property boundary | Signs and outer fence |
| 2. Secure perimeter | Anti-climb fence, vehicle crash barrier, overlapping thermal cameras, 24-hour patrols ([Google, six layers](https://www.datacenters.google/advancing-security)) [primary]; fence motion sensors and guard kiosks ([Google video transcript](https://www.datacenters.google/discovering-data-centers/how-does-google-secure-its-data-centers)) [primary] |
| 3. Building access | Checkpoint, ID badge, iris scan ([Google, six layers](https://www.datacenters.google/advancing-security)) [primary]; a glass "circle lock" tube that admits one person ([Google video transcript](https://www.datacenters.google/discovering-data-centers/how-does-google-secure-its-data-centers)) [primary] |
| 4. Security operations center | Camera wall, staffed all day |
| 5. Data center floor | Under 1% of Google staff ever enter ([Google video transcript](https://www.datacenters.google/discovering-data-centers/how-does-google-secure-its-data-centers)) [primary]. Microsoft puts cameras on the front and back of every rack ([Microsoft physical security](https://learn.microsoft.com/en-us/azure/security/fundamentals/physical-security)) [primary] |
| 6. Disk destruction | Drives pass through a two-way locker and are erased or crushed ([Google video transcript](https://www.datacenters.google/discovering-data-centers/how-does-google-secure-its-data-centers)) [primary] |

- Full-body metal detection on the way in and out of the floor; visitors always escorted. ([Microsoft physical security](https://learn.microsoft.com/en-us/azure/security/fundamentals/physical-security)) [primary]
- Crash-rated wedge barrier: stops a 15,000 lb truck at about 50 mph. ([Delta HD300](https://deltascientific.com/product/wedge-barricade-hd300/)) [primary] † A maker suggests placing it behind the gate. ([Delta Scientific](https://deltascientific.com/2026/01/20/bollards-for-data-centers)) [primary] †
- Abilene: **8 ft steel perimeter fence and a second 8 ft steel fence round the equipment yards**, bollards 6 ft apart at corners and gates ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary]; guard house about 300 sq ft ([TDLR TABS2025013785](https://www.tdlr.texas.gov/TABS/Search/Project/TABS2025013785)) [primary].
- Weighing people in and out: I found no reliable source, so leave it out. I could not read the TIA-942 standard, so do not quote it.

## 6. What it looks like

Colours are from the published aerial rendering ([ENR rendering](https://www.enr.com/ext/resources/Issues/TXSE/August/TXSE-DigDPRConstruction-August2025-1.jpg)) [press] unless stated. Anything marked (est.) is my suggestion.

### 6.1 Building

| Part | Detail |
|---|---|
| Overall | 1,085 × 597 ft, 24.2 ft high. ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary] (plan measured; height printed) |
| Shape | A wide "H": four wings about 402.5 × 260 ft, core about 317 × 314 ft, core's two end heads about 122 ft wide (measured) |
| Courts | Two open utility courts between wing pairs, about 74 ft wide × 370 ft deep, each with three larger generator-and-transformer sets and a double gate (measured) |
| Walls | Flat insulated metal panels, light grey to white, almost no windows. Joints every 3-4 ft (est.) |
| Roof | Flat white membrane, nearly bare. Cooling plant is on the ground |
| Entrance | Core front only: dark glazed curtain wall and canopy, U-shaped drop-off, two rows of 8 spaces, EV chargers |
| Rear | Loading dock with apron about 51 × 97 ft, 103'-10" truck court, angled waste enclosure, fire riser room ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary] |

### 6.2 Yards

| Item | Detail |
|---|---|
| Generator row | 24 per wing, 13 × 46 ft, 20 ft centres, short ends facing the wall. The row is about 473 ft long, so it overhangs the 402.5 ft wing at both ends. ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary] (measured) |
| Enclosure | White or pale box, about 12-13 ft high on its tank (est.), louvres and radiator at one end, twin exhausts on the roof |
| Transformers | About 25 (counted beside wing A) between generators and wall: 14 in a single row, 11 in two staggered rows at the outer end, on 13 × 9 ft pads ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)) [primary] (measured). Catalogue colour **ANSI Bell Green** ([Eaton CA202003EN](https://www.kanecountyil.gov/FDER/Zoning%20Petitions%20Documents/Step-up%20transformer%20datasheet.pdf)) [primary]; the rendering shows them white |
| Wall stubs | Narrow 2.6 × 10.7 ft items every 10 ft along the wall, probably cable entries (measured; purpose est.) |
| Chillers | One strip per building down the plot's short side: about 80 units in two staggered columns, each **45.7 × 7.9 ft with 24 fans in 2 rows of 12**, 11.1 ft apart (measured). About 8-9 ft high on a steel frame (est.) |
| Chiller model | Airedale OptiChill, 80 per building, about 1.76 MW each ([Epoch AI, Abilene](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIStargateAbilene)) [press] |
| Extra chillers | Four on a raised steel deck, about 55 × 83 ft with a stair, beside the dock (measured) |
| Ground | Pale concrete yards, dark asphalt 24 ft fire lane looping the building, hydrants, grass beyond |

### 6.3 Substation

- 12.5 acres of grey crushed stone inside chain-link with barbed wire (surface and fence type est.; area ([Mortenson](https://www.mortenson.com/projects/abilene-data-center-development)) [primary]).
- From the line inward: steel dead-end frames 75 ft or higher, disconnect switches on lattice or tube stands, breakers, aluminium tube bus on tall insulators, then transformers.
- Breakers: three grey horizontal drums with paired insulators leaning out in a V, about 18 ft high. ([Siemens Energy flyer](https://assets.siemens-energy.com/dam/52ea3d58-b61b-44b5-92a4-b05801811a0b/Flyer-SPS-362kV-DT-breaker-US-pdf_Original%20file.pdf)) [primary]
- Transformers: **light grey (ANSI 70)** ([PacifiCorp specification](https://pscdocs.utah.gov/electric/20docs/2003505/A-7.04.2_EBU_PX-S02_Substation_Equipment%20Collector_Substation_Main_Power.pdf)) [primary], banks of radiators and fans on the long sides, three tall bushings on top, an oil tank above, concrete fire walls between units and a stone-filled oil pit (walls and pit est.).
- Control house: single-storey prefabricated metal box, about 20 × 60 ft (est.; no source found).
- Tall slim lightning masts (est.).

### 6.4 Gates and edges

- 8 ft steel fence, guard house about 300 sq ft, fire-pump house about 875 sq ft ([TDLR TABS2025013785](https://www.tdlr.texas.gov/TABS/Search/Project/TABS2025013785)) [primary].
- Wedge barrier or rising bollards behind the gate, turnstile, separate truck lane (est.).
- Stormwater ponds and planted berms (ponds appear on Amazon's plan ([Amazon New Carlisle permit](https://drive.google.com/file/d/1BKiTFNUk2KDaUaiHG7fz0KlkNSBTHzbb/view)) [primary]).

## 7. Contradictions and open questions

| Topic | Conflict | My reading |
|---|---|---|
| **Diesels at Abilene** | The plan draws about 96 generator-type units per building (August 2024). The permit lists only 18 diesels on site (January 2025). Oracle says gas replaces diesels as backup ([Oracle fact sheet, Sept 2025](https://arrington.house.gov/UploadedFiles/FINAL_Oracle_OAI_Data_Center_Fact_Sheet_092225b.pdf)) [primary] | The plan probably predates the switch to gas. As-built yards may differ. Biggest unknown for the model |
| **Gas plant size** | 340 MW ([ENR, Aug 2025](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)), 360.5 MW ([Abilene air permit](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view)), "1.2 GW" ([Bentley/DPR](https://www.bentley.com/en/blog/in-texas-dpr-construction-rewriting-playbook/)), 1,330 MW applied for ([TCEQ preliminary determination, Aug 2026](https://s3.amazonaws.com/s3.documentcloud.org/documents/28574593/air-nsr-airpermits-400428-permits-public-20260811-preliminary-determination-summary-8588007.pdf)) | 360.5 MW is the first permit. The larger figures probably describe the proposed expansion |
| **"Backup" turbines** | Described as backup, yet permitted for 8,760 hours a year | Say both |
| **Building area** | 474,000 (ENR), 479,721 and 484,960 sq ft (filings) | Use 484,960, the figure on the drawing |
| **GPUs per building** | Crusoe writes "50,000 GB200 NVL72s" ([Crusoe 2024 Impact Report](https://drive.google.com/file/d/1oHWA9vmpvFOh-LvDy5fgq_wq5ITuxd1r/view)) | Must mean GPUs: 50,000 racks would need 6 GW |
| **Permanent jobs** | 1,000 (Crusoe), about 1,700 including expansion (Oracle), 357 required by the tax deal ([search results including Texas Standard](https://texasstandard.org/stories/abilene-tx-stargate-ai-data-center-economy-housing-crisis/)) [press] † | Say "about 1,000, by the company's estimate" |
| **Water** | 12,625 gal per building a year (Oracle) against "under 20 households" (Crusoe) | Both can be true; households use far more |
| **800 V benefit** | 85% more power through the same copper ([NVIDIA 800 V blog](https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/)), or 157% ([NVIDIA 800 V ecosystem blog](https://developer.nvidia.com/blog/building-the-800-vdc-ecosystem-for-efficient-scalable-ai-factories)) | Different comparisons; avoid the number |
| **1.2 GW against 824 MW** | Ratio 1.46, far above an AI PUE of 1.145 | 1.2 GW is connected capacity for the worst hour, not average use |
| **Generator queue** | The 61-month figure is often quoted for data centers | It is for power plants |

**Still missing:** stack height of the gas plant, duct-bank cross-section, static transfer switch details, UPS battery run time, crane counts, slope and flood limits, free-cooling hours.

## 8. The invented composite campus

Everything here is **[estimate]** unless linked. It is Abilene with the gaps filled. Give it its own name, and do not use Crusoe, Oracle or OpenAI branding.

### 8.1 IT load

| Quantity | Arithmetic | Result |
|---|---|---|
| Buildings, halls | 8 × 4 | **8 buildings, 32 halls** |
| IT power | 25.75 MW × 4 = 103 MW; × 8 | **824 MW** (matches Epoch's estimate ([Epoch AI, Abilene](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIStargateAbilene))) |
| Racks | 500 × 32 | **16,000** |
| GPU racks per hall | 174 × 132 kW | 22.97 MW |
| Other racks per hall | 326 × 8.5 kW | 2.77 MW |
| Hall total | 22.97 + 2.77 | 25.74 MW ✓ |
| GPUs | 174 × 72 = 12,528 a hall; × 4 = 50,112 a building; × 8 | **400,896, say "about 400,000"** |

132 kW is a provisioning figure per rack, above the roughly 120 kW NVIDIA quotes ([NVIDIA GB200 guide](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html)). For tidy modelling, 176 racks a hall gives exactly 22 of NVIDIA's eight-rack units.

### 8.2 Power in each hall: four to make three, in six groups of four

| Link in the chain | Installed | Usable at 3 of 4 | Needed |
|---|---|---|---|
| Pad-mount transformers | 24 × 2.5 MVA = 60 MVA | 45 MVA | 30.9 MW ÷ 0.95 = 32.5 MVA ✓ |
| Diesel generators | 24 × 2.0 MW = 48 MW | 36 MW | 25.75 × 1.2 = 30.9 MW ✓ |
| UPS | 24 × 1.5 MW = 36 MW | 27 MW | 25.75 MW ✓ |

So each numbered lineup is one generator, one transformer, one switchboard and one UPS: easy to model and to explain.

### 8.3 Campus totals

| Item | Arithmetic | Result |
|---|---|---|
| Generators | 24 × 4 = 96 a building; × 8 | **768 units, 1,536 MW** |
| Pad-mounts | same | **768 units** |
| Fuel | 768 × about 4,000 gal | about 3.1 million gal; about 29 h at full load (137 gal/h, scaled from Amazon's unit) |
| Chillers | 80 × 8 = 640; × 1.758 MW | **640 units, 1,125 MW of cooling**, 37% above IT load |
| Running power | 824 × 1.15 to 1.2 | about 950-990 MW at full load |
| Connected power | as Abilene | **1.2 GW** |
| 345 kV substation | 5 × 300 MVA, one spare: 4 × 300 × 0.95 = 1,140 MW | covers its 1 GW ✓, 12.5 acres ([Mortenson](https://www.mortenson.com/projects/abilene-data-center-development)) |
| 138 kV substation | 3 × 110 MVA, one spare: 2 × 110 × 0.95 = 209 MW | covers its 200 MW ✓ |
| Battery | 100 Megapack 2 XL | 200 MW / 400 MWh, about 2 acres with access |

### 8.4 Land

| Use | Acres |
|---|---|
| Eight building plots, 1,395 × 893 ft = 28.6 acres each | 229 |
| Substations | about 17 |
| Battery yard | 2 |
| Optional 360 MW gas plant | 21 |
| Ponds, roads, laydown, parking, line corridor | about 180 |
| Buffer, pasture or crops left in place | about 650 |
| **Total** | **about 1,100**, as at Abilene ([Oracle fact sheet, Sept 2025](https://arrington.house.gov/UploadedFiles/FINAL_Oracle_OAI_Data_Center_Fact_Sheet_092225b.pdf)) |

Only about 40% is developed, so the edge can show real fields.

### 8.5 People and time

About 16 months a building, overlapping, so roughly 2.5 years in all. Several thousand workers at peak; about 1,000 permanent jobs. Both follow Abilene's published figures in section 3.1 and ([Crusoe Abilene page](https://www.crusoe.ai/about/communities/texas/abilene)).

### 8.6 Where it departs from Abilene

1. **Diesel backup for every hall.** Abilene's plan draws the 24 positions, but its permit lists 18 diesels for the whole site and relies on gas turbines. This is the largest departure. Saying so on screen would be honest and interesting.
2. **Generator size.** 2 MW is my choice; the plan gives none. At 1.86 MW of diesel per MW of IT this is generous: Amazon's Indiana buildings have about 1.24 (71.5 MW for about 57.6 MW of IT, from ([Amazon New Carlisle permit](https://drive.google.com/file/d/1BKiTFNUk2KDaUaiHG7fz0KlkNSBTHzbb/view)) and ([Epoch AI, Rainier](https://epoch.ai/data/data-centers/satellite-explorer/AnthropicAmazonProjectRainierNewCarlisleIndiana))).
3. **Battery yard.** Abilene shows one only as "future", at the gas plant.
4. **Room plan inside the wings**, transformer ratings, rack mix and UPS sizes are invented.
5. **Uniform halls.** In reality later halls may hold newer, denser racks.
6. **Location.** Move it to generic rural America. If it goes to a cold or wet place, change soil, foundations and landscaping, and the wind turbines seen near Abilene may not fit.
7. **Optional gas plant.** Include it only if the story covers how campuses get power before the grid is ready. With it, the diesels could fall sharply.
