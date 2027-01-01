# Frontier AI Campuses Outgrow Their Buildings

At the end of December 2026, by Epoch AI's estimates and Oracle's own figure, five US campuses each run more than 600 megawatts of computing: SpaceX/xAI's Colossus 2, Amazon's New Carlisle, Meta's Prometheus, Oracle and OpenAI's Stargate Abilene, and Microsoft's Fairwater Atlanta. Most of the other announced gigawatts are still bare earth, steel frames or permits. **Stargate Abilene, Texas, is the best basis for the 3D model.** Oracle declared it fully delivered on 14 December 2026, it stands on former scrub pasture at the edge of a small city, and it is the one site in this research where a scaled permit drawing, a public map and aerial images agree to within one or two metres. What a visitor would notice is not the buildings, which are low, white, windowless and about eight metres tall, but the equipment around them: for each building some 80 chillers and about 100 transformers, and for the campus a gas turbine plant and a 12.5-acre substation. Power arrives at 345,000 volts, passes through racks of 72 GPUs, and leaves as warm air blown upward by fans, with almost no water evaporated on site. Backup is a choice rather than a rule, and the leading campuses have chosen differently. The outside of an Abilene building can be modelled to about half a metre. The inside of its halls cannot, because no floor plan was found, so any interior must be presented as a reconstruction.

**How to read the labels.** *[Documented]* means a permit, filing, regulator, measured drawing or map, manufacturer's dimension, published technical paper, or named independent reporting. *[Claim]* means a company speaking about itself or its products. *[Estimate]* means a third party's calculation (mostly Epoch AI, from satellite images and permits) or arithmetic done for this report. **†** means the research notes saw the fact only in a search summary or extract, not on the opened page, so it needs checking before it goes on screen. "Tracker" marks a secondary tracking site. Everything describes the position on 31 December 2026 unless dated.

## Five campuses top 600 megawatts, and most gigawatts are still plans

### Two kinds of megawatt cause most of the confusion

"IT power" reaches the computers. "Facility power" adds cooling and losses. Abilene's "832 megawatts" and "1.2 gigawatts" describe the same place: the first is Oracle's figure for computing load ([Oracle call, 14 Dec 2026](https://www.fool.com/earnings/call-transcripts/2026/12/15/oracle-orcl-q2-2027-earnings-call-transcript/)), the second is the size of its grid connection ([Crusoe](https://www.crusoe.ai/resources/newsroom/crusoe-expands-ai-data-center-campus-in-abilene-to-1-2-gigawatts)) [both claims]. In the table below, facility power runs 1.2 to 1.4 times IT power. No metered figure was found for any site, and Epoch says only about 80% of its IT figures fall within a factor of 1.4 of the truth ([Epoch AI](https://epoch.ai/data/data-centers)).

| Operating site | IT / facility MW | As of | Accelerators | Basis |
|---|---|---|---|---|
| Colossus 2, Memphis and Southaven (SpaceX/xAI) | 1,246 / 1,680 | 28 Oct 2026 | about 585,000 GB200 and GB300 | Estimate |
| New Carlisle, Indiana (Amazon, for Anthropic) | 1,037 / 1,244 | 19 Oct 2026 | about 1,045,000 Trainium2 | Estimate |
| Prometheus, New Albany, Ohio (Meta) | 833 / 1,083 | 30 Nov 2026 | about 381,000 GB200 and GB300 | Estimate |
| **Abilene, Texas (Oracle, for OpenAI)** | **832** / about 1,154 | 14 Dec 2026 | **455,000 GB200** | Claim (Oracle); Epoch estimates 824 MW and about 403,000 |
| Fairwater Atlanta, Georgia (Microsoft) | 636 / 859 | 14 Jun 2026 | about 304,000 GB200 | Estimate |
| Fairwater Wisconsin (Microsoft) | 369 / 442 | 16 Apr 2026 | about 176,000 GB200 | Estimate |
| Pryor North, Oklahoma (Google) | 368 / 442 | 6 Sep 2026 | TPU count not updated | Estimate |
| Colossus 1, Memphis (SpaceX, used by Anthropic) | 340 / 425 | 15 Jun 2026 | 230,000 older NVIDIA GPUs | Estimate; GPU count is a claim |

Sources: [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv), [Epoch chip counts](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv), [Oracle call](https://www.fool.com/earnings/call-transcripts/2026/12/15/oracle-orcl-q2-2027-earnings-call-transcript/). Chip counts cannot be compared across types, because one Trainium2 does far less work than one NVIDIA GPU.

Colossus 2 leads New Carlisle by about 20%, which is inside Epoch's margin, so "the two largest" is safer than "the largest". On 30 December Elon Musk claimed more than 1.2 million Blackwell GPUs were operating, roughly double Epoch's October count. The report of that claim notes that SpaceX's quarterly results give no such number ([TechTimes, 31 Dec 2026](https://www.techtimes.com/articles/333211/20261231/musk-says-spacex-runs-12-million-newer-nvidia-chips-quarterly-results-give-no-count.htm)) [claim, unverified, and the sites were not specified]. Meta says Prometheus has finished its first phase and trained its Muse models there ([Meta Engineering, 19 Oct 2026](https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/)) [claim]. Microsoft declared its first Wisconsin facility fully operational on 23 June 2026 ([Microsoft](https://news.microsoft.com/source/2026/06/23/microsoft-completes-construction-on-first-datacenter-facility-in-mount-pleasant-wisconsin/)) [claim]. Anthropic mostly rents: its own build program had about 210 MW delivered at Lake Mariner, New York, by mid-December ([TeraWulf](https://investors.terawulf.com/news-events/press-releases/detail/151/terawulf-delivers-168-mw-ai-data-center-at-lake-mariner-increasing-average-annual-run-rate-lease-revenue-to-approximately-500-million)) [claim].

### The next wave is larger, sometimes off-grid and often late

| Under construction | Planned IT / facility MW (Epoch estimate) | Position at year end |
|---|---|---|
| Hyperion, Richland Parish, Louisiana (Meta) | 2,064 / 2,786 by Dec 2029 | Nothing computing; three shells complete in September. Meta now plans 5 GW ([Meta](https://datacenters.atmeta.com/2026/07/deepening-our-investment-in-richland-parish-louisiana/)) [claim] |
| Fairwater Wisconsin expansion (Microsoft) | 2,347 / 2,816 by Mar 2030, including the running facility | Second facility roofed, due 2028 |
| Project Jupiter, New Mexico (Oracle, for OpenAI) | 1,750 / 2,450 by Dec 2028 | Rising, but the state air permit is undecided ([tracker](https://stargate.how/news/project-jupiter-permit-hearing-vacated-deadline-waived)) |
| Frontier, Shackelford County, Texas (Vantage, for Oracle and OpenAI) | 1,400 / 1,960 by Nov 2028 | Oracle says Vera Rubin capacity starts in January 2027 ([call](https://www.fool.com/earnings/call-transcripts/2026/12/15/oracle-orcl-q2-2027-earnings-call-transcript/)) [claim]; Epoch expects the first building in August 2027 ([Epoch](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-shackelford)) [estimate] |
| Goodnight, Claude, Texas (Crusoe, for Google) | 1,006 / 1,294 by Oct 2027 | None operating at 20 September |
| Saline Township, Michigan (Oracle, for OpenAI) | 988 / 1,383 by Dec 2028 | Delivery from summer 2027 ([call](https://www.fool.com/earnings/call-transcripts/2026/12/15/oracle-orcl-q2-2027-earnings-call-transcript/)) [claim] |
| Port Washington, Wisconsin (Vantage, for Oracle and OpenAI) | 902 / 1,300 by Dec 2028 | 25–30% complete on 9 December; slowed to match the arrival of power ([Ozaukee Press](https://www.ozaukeepress.com/content/last-beam-last-building)) [documented] |
| Abilene Buildings 9 and 10 (Crusoe, for Microsoft) | 672 / 941 by Nov 2027 | Two buildings and a 900 MW plant with batteries ([Crusoe](https://www.crusoe.ai/resources/newsroom/crusoe-announces-new-900-mw-ai-factory-campus-in-abilene-texas-to-support-microsoft-ai-infrastructure)) [claim] |

Unlinked figures: [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv). Meta's 1 GW campuses in El Paso and Lebanon, Indiana, and Google's 2.7 GW plan at Cheyenne are also unfinished ([MeasuredAI](https://measuredai.substack.com/p/meta-blackrock-el-paso-data-centers), [Cowboy State Daily](https://cowboystatedaily.com/2026/07/08/google-revealed-as-owner-of-wyomings-largest-data-center-now-project-tembo/)).

Two headline projects stumbled in December. OpenAI reportedly withdrew from Lordstown, Ohio, leaving a 42 MW pilot; that comes from a tracker citing the Wall Street Journal, and OpenAI was not found confirming it ([Baxtel](https://baxtel.com/news/openai-s-lordstown-stargate-site-is-down-to-a-42-mw-pilot-and-that-is-in-doubt)). Nscale paused its West Virginia campus on 9 December until financing closes ([WV MetroNews](https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/)) [documented]. The pattern matters for the model: **an honest "today" scene has finished halls beside a live construction site**, which is exactly what Abilene shows. This research concentrated on the United States. It did not survey China or other countries in any depth.

## Abilene can be measured outside and only reconstructed inside

### The shell is a low white "H", 331 metres long

Each of the eight buildings is four separate halls joined by a cross-shaped core. The state filing records **484,960 square feet on one storey, with a structural steel frame, insulated metal panel walls and glazed curtain wall** ([Texas TDLR](https://www.tdlr.texas.gov/TABS/Search/Print/TABS2025011917)) [documented]. Outline areas calculated from the map come within 0.2% of that, which independently confirms the single storey ([OpenStreetMap](https://www.openstreetmap.org/copyright)) [documented].

| Feature | Value | Basis |
|---|---|---|
| Overall plan | 331.2 m north–south × 182.4 m east–west | Measured from [permit drawing](https://www.tceq.texas.gov/assets/public/permitting/air/reports/applications/37589-tc.pdf) |
| Each of four wings (one hall each) | 122.7 × 80.0 m | Measured, same |
| Open court between paired wings | 22.4 m wide | Measured, same |
| Core bar with entrance and loading dock | 95.8 × 37.3 m | Measured, same |
| Parapet height | **use 8.2 m** | Shadows give 8.0–8.5 m ([Epoch imagery](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene)); the permit prints 7.38 m, probably to the average roof surface [estimate] |
| Chillers, Building 1 | 40 at the north end, 40 at the south end, 4 on the dock platform | Measured from aerials, same |
| One chiller | 2.2 × 13.9 m, 24 fans in two rows, 6.76 m between centres; top about 3.5–3.9 m | Plan measured; height estimate |
| Chiller position | pipes about 28 m from the end wall, chillers about 34 m | Measured from aerials |
| Upright cylinders | 8 per building, 3.7 m across, 10–12 m tall, silver-clad | Measured from aerials; heights estimate |
| Pad transformers | about 24–25 per wing, 96–100 per building, 8–9 m from the side walls | Measured from drawing and aerials |
| Generators visible | 6 per building, three in each court | Measured from aerials |
| Loading dock | three doors, 31.6 m wide truck court | Documented, permit drawing |
| Fences and fire lane | 2.44 m steel perimeter and yard fences; 7.3 m lane all round | Documented, permit drawing |

One correction matters for the yards. A site visitor described the chillers as lining each "long side" ([Citrini](https://www.citriniresearch.com/p/stargate-a-citrini-field-trip-bde)), and that wording was carried into some of the notes. The aerial measurements put them **across the short north and south ends**, in rows about 262–278 m long that overhang a building only 182 m wide. The long east and west walls carry the transformers.

### Eight buildings stand in three groups

Positions are in metres from 32.50° N, 99.78° W, with x east and y north, taken from the saved OpenStreetMap extract. A public model must credit "© OpenStreetMap contributors", and Epoch AI under CC BY 4.0 if its yard shapes are used.

| Building | x range | y range | Entrance faces |
|---|---|---|---|
| 1 | −190 to −3 | 401 to 732 | West |
| 2 | 66 to 254 | 402 to 734 | East |
| 3 | 207 to 396 | −272 to 60 | East |
| 4 | −82 to 105 | −274 to 57 | West |
| 5 | −376 to −187 | −276 to 56 | East |
| 6 | −663 to −476 | −279 to 52 | West |
| 7 | −1192 to −1004 | −442 to −110 | East |
| 8 | −1502 to −1315 | −444 to −113 | West |

The boundary is about 2,923 × 1,840 m. The 345 kV substation sits west of Building 1 and north of the row of four (fence about 305 × 190 m, centre near −534, 461). The gas plant stands directly east of Building 2, with an equipment area about 100 × 201 m. Its ten exhaust stacks are about 4 m across and **about 24 m tall, give or take 3 m** [estimate from shadows; no published height was found]. Pairs of white water tanks, 14–15 m across, stand beside small pump houses ([OpenStreetMap](https://www.openstreetmap.org/copyright), [Epoch imagery](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene)).

Colour comes from photographs, not a finish schedule. Walls are white to off-white flat panels with a thin dark roof line. The entrance has a deep, flat, dark grey canopy on slim square columns over a wide band of green-tinted glass, behind a mown lawn ([community site photo](https://abileneaidatacenter.com/assets/datacenter.jpg)). Roofs read orange-tan in most aerials and paler when new, probably pale membrane stained by red dust [estimate]. Chillers have black fan decks and pale grey sides, transformers are dark green, pipes are silver, and the ground is brick-red soil with pale roads and green mesquite scrub beyond the fence ([aerial photo](https://abileneaidatacenter.com/assets/1.webp)). **There are no cooling towers and no steam.**

### Hall finishes are known, but rack positions are not

Videos and photographs fix the materials: a grey polished concrete slab with no raised floor, square grey columns, an exposed dark roof deck, and dense tray and pipe overhead ([Bloomberg video](https://www.youtube.com/watch?v=GhIJs4zbH0o)). During fit-out the rows had black steel frames with clear panels, black hoses banded blue and red, wire-mesh tray with yellow fibre, and strip lights along the aisles ([Oracle video](https://www.youtube.com/watch?v=WkkgqXrg-Xg)). Microsoft's Fairwater photographs give the clearest vertical order, from the ceiling down: insulated pipes, then busway with tap-off boxes, then two tiers of cable tray, then racks ([Microsoft](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)). A commercial prefabricated module follows nearly the same order and hangs 4- or 6-inch coolant pipes over a hot aisle closed with clear polycarbonate panels ([Vertiv](https://www.vertiv.com/4a057f/globalassets/shared/vertiv-smartrun-brochure.pdf)) [documented, for that product].

Density needs care. Trade press gives each hall **500 rack positions and up to 25 MW** ([ENR](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [documented]. Oracle's delivered total implies about 6,320 GPU racks of 72, or **about 197 GPU racks per hall** and 26 MW per hall [estimate: 455,000 ÷ 72 ÷ 32]. The remaining positions must be network, storage, cooling or empty space. A hall packed with 500 glowing GPU racks would be wrong. Rows of 16–20 racks, hot aisles of 1.2–1.8 m and a clear height of 5.5–6.5 m are reasonable, but all of these are design choices [estimate].

### The rack is the hero object, and it has two generations

Abilene runs GB200 racks: 600 mm wide, 1,068 mm deep and 2,236 mm high, drawing 125–135 kW ([Supermicro](https://www.supermicro.com/datasheet/datasheet_SuperCluster_GB200_NVL72.pdf)) [documented]. The newest system is **Vera Rubin NVL72**, which NVIDIA reported as shipped in the quarter ending 25 October 2026 and running at CoreWeave, Google Cloud, Microsoft Azure, Oracle and Nebius ([NVIDIA results](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000088/q3fy27pr.htm)) [claim]. No source places it in Abilene's eight buildings.

A Vera Rubin rack is 600 × 2,294 × 1,068 mm ([Lenovo](https://lenovopress.lenovo.com/lp2527.pdf)) [documented] and weighs about 1,800 kg ([NVIDIA](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)) [claim]. From the bottom it holds two power shelves, eight compute trays, nine switch trays, ten compute trays, two more power shelves and two management switches ([NVIDIA rack elevation](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)) [documented]. NVIDIA rates it at 227 kW, or 187 and 156 kW in its two efficiency modes ([datasheet](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf)) [claim]. In NVIDIA's own version the 27 trays share one tall champagne-gold front in a black frame ([NVIDIA image](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-configuration-VRNVL72.png)). Lenovo's has silver tray faces ([Lenovo image](https://lenovopress.lenovo.com/assets/images/LP2527/Vera_Rubin_NVL72_Front_Right_View_v3.jpg)), a useful choice for a model that avoids one company's look. At the rear, about 5,000 copper cables totalling more than two miles join the 72 GPUs ([NVIDIA](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)) [claim], and in a lab photograph the lit copper shows through black fins as two glowing bands ([Tom's Hardware image](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg)). Pipe colour varies by operator. An NVIDIA lab leaves its pipes as bare brushed steel with small red and blue labels ([lab photo](https://cdn.mos.cms.futurecdn.net/LLhgqLg62owdGUkBGPz4cX-1200-80.jpg)), while Google paints hall pipes blue for cold and red for hot ([Google](https://blog.google/outreach-initiatives/sustainability/getting-heat-out-look-at-evaporative/)). Abilene's pipe colours are unknown, so red and blue there should be described as a teaching aid.

### Five other looks show what Abilene is not

Fairwater Wisconsin is the strongest architectural contrast: a two-storey GPU hall in irregular grey stripes with a rust-red framed office, between two raised decks of white fan drums ([WPR drone photo](https://www.wpr.org/wp-content/uploads/2026/06/mt-pleasant-data-center-2026.jpg)). Microsoft counts **172 fans, each 20 feet across** ([Microsoft](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)) [claim]. Heights of 61.5 and 26.5 feet appear in a 2023 report of the site plan ([DCD](https://www.datacenterdynamics.com/en/news/microsoft-gets-approval-for-site-plan-at-1bn-mount-pleasant-data-center/))†. Fairwater Atlanta swaps the giant fans for 672 air-cooled chillers in a pine forest ([Epoch](https://epoch.ai/data/ai-data-centers/directory/microsoft-fairwater-atlanta)) [estimate]. New Carlisle is a field of long plain sheds, about 304 × 66 m ([Epoch](https://epoch.ai/data/ai-data-centers/directory/anthropic-amazon-new-carlisle)) [estimate] and 35–39 feet tall ([MeasuredAI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)) [analyst's figure], with diesel generators down both long sides and no chillers, because outside air does the cooling. Prometheus adds rows of pale fabric tents of about 125,000 square feet each ([TechCrunch](https://techcrunch.com/2026/06/04/meta-steals-a-tactic-from-tesla-and-builds-data-centers-in-tents/)) [documented]. Google's large campuses still use evaporative towers, 64 of them at Pryor North ([Epoch](https://epoch.ai/data/ai-data-centers/directory/google-pryor-north)) [estimate], and those do steam in cold weather.

### A building takes about 16 months, and factories do much of the work

Crusoe dates Abilene's start to June 2024 and its first live phase to 30 September 2025 ([Crusoe](https://www.crusoe.ai/resources/newsroom/crusoe-announces-flagship-abilene-data-center-is-live)) [claim]. All eight buildings therefore took about 30 months, and Epoch puts a single building at about 16 months from clearing to operation ([Epoch](https://epoch.ai/data/data-centers/satellite-explorer/OpenAIStargateAbilene)) [estimate]. Speed comes from repetition. Each building used **672 prefabricated wall panels in only four types and was enclosed in under eight weeks**, while skids, overhead racks and duct racks arrived pre-assembled ([ENR](https://www.enr.com/articles/61133-project-team-pushes-limits-on-abilene-data-center-job)) [documented]. The workforce peaked above 9,000 a day ([Marketplace, 15 Dec 2026](https://www.marketplace.org/story/2026/12/15/data-center-construction-is-raising-housing-costs-in-abilene-texas)) [documented]. Fairwater Wisconsin gives the scale of what a visitor never sees: 46.6 miles of foundation piles, 120 miles of medium-voltage cable and 72.6 miles of pipe ([Microsoft](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)) [claim].

## Electricity arrives at 345,000 volts and leaves as warm air

### Five transformers feed a buried campus network

Abilene's main substation is rated at 1 GW on 12.5 acres, with **five main transformers including an in-service spare**. It was first energised on 19 December 2025 and fully energised on 10 March 2026 ([Mortenson](https://www.mortenson.com/projects/abilene-data-center-development)) [claim by the builder]. The voltage then drops to 34.5 kV for the campus and to low voltage beside each hall ([permit](https://www.tceq.texas.gov/assets/public/permitting/air/reports/applications/37589-tc.pdf)) [documented]. NVIDIA describes the rest of today's standard chain: 415 V AC, battery-backed UPS, overhead busway, then rack power supplies making about 54 V DC ([NVIDIA](https://developer.nvidia.com/blog/building-the-800-vdc-ecosystem-for-efficient-scalable-ai-factories)) [claim]. No source confirms what UPS equipment Abilene has. Distribution at 800 V DC should be shown only as coming next: NVIDIA plans it from 2027 ([NVIDIA](https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/)) [claim], and a report says the matching rack has slipped to 2028, although NVIDIA says its roadmap is intact ([Tom's Hardware](https://www.tomshardware.com/uk/pc-components/gpus/nvidias-kyber-rack-for-rubin-ultra-slips-to-2028))†.

| Equipment for the yards | Size | Basis |
|---|---|---|
| 345 kV double-circuit steel pole | 30–46 m tall, spans 244–305 m | Documented, [Missouri filing](https://efis.psc.mo.gov/Document/Display/791065) |
| Main transformer, 300 MVA class | 12.2 × 6.4 × 8.2 m, 185 tons | Documented, [US DOE](https://www.energy.gov/sites/prod/files/2014/04/f15/LPTStudyUpdate-040914.pdf); a stand-in, since no 345/34.5 kV drawing was found |
| 345 kV breaker | three drums 3.7 m apart, 5.5 m high | Documented, [Siemens Energy](https://assets.siemens-energy.com/dam/52ea3d58-b61b-44b5-92a4-b05801811a0b/Flyer-SPS-362kV-DT-breaker-US-pdf_Original%20file.pdf) |
| Pad transformer, 2,500 kVA | 1.83 × 2.51 × 1.85 m (W × D × H), green | Documented, [Eaton](https://www.kanecountyil.gov/FDER/Zoning%20Petitions%20Documents/Step-up%20transformer%20datasheet.pdf) |
| Diesel generator enclosure, 2–2.5 MW | 13.87 × 2.67 × 4.23 m | Documented, [Caterpillar](https://www.cat.com/en_US/products/new/attachments/electric-power-genset-enclosures/enclosures/125120.html); fits Abilene's drawn pads |
| Gas turbine package, then its exhaust train | about 26.5 m, then 21.6 m long | Measured from the [permit drawing](https://drive.google.com/file/d/1FgfX6hqojlBtqNXJHjzJmnwWAMx4_M0b/view) |
| Battery unit (Megapack 2 XL) | 8.80 × 1.65 × 2.79 m, 3.9 MWh | Documented, [datasheet](https://portal.ct.gov/-/media/csc/3_petitions-medialibrary/petitions_medialibrary/mediapetitionnos1601-1700/pe1607/petitionersubmissions/supplement-attachment-a---megapack_2_xl_datasheet.pdf) |

### Backup is a choice, and each campus chose differently

| Campus | What stands behind the grid | Basis |
|---|---|---|
| Abilene | Ten gas turbines totalling 360.5 MW ([TCEQ](https://records.tceq.texas.gov/cs/idcplg?IdcService=TCEQ_EXTERNAL_SEARCH_GET_FILE&dID=8600163&Rendition=Web)), plus 62 diesels; all built by July 2026 | Documented, [Texas Tribune](https://www.texastribune.org/2026/07/09/texas-data-centers-ai-power-plants-pollution-state-permits/) |
| New Carlisle | 234 diesels of 2,750 kW in one half-campus permit, about 26 per building | Documented, [Indiana permit](https://permits.air.idem.in.gov/47750f.pdf); per-building figure is an estimate |
| Fairwater Atlanta | No on-site generation, UPS or dual feeds for the GPUs; relies on a strong grid | Claim, [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/) |
| Fairwater Wisconsin | 40 emergency diesels for the first facility | Documented in a 2024 state permit, read [through a tracker](https://datacentercensus.com/dc/fairwater-mount-pleasant-wi) |
| Colossus 2 | 41 permanent turbines permitted, about 1.2 GW ([Mississippi Free Press](https://www.mississippifreepress.org/mississippi-regulators-uphold-permit-authorizing-permanent-turbines-at-spacex-southaven-plant/)), of which 26 were installed by 28 October ([Epoch](https://epoch.ai/data/ai-data-centers/directory/colossus-2)); about 1,200 Megapacks shared with Colossus 1 ([MeasuredAI](https://measuredai.substack.com/p/spacexsi-compute-ramp)) | Permit documented; installed turbine and battery counts are estimates, and battery sources conflict |
| Shackelford | No grid at all: 620 gas engines, 2,582 MW approved 19 Nov 2026 | Documented in outline by [ENR](https://www.enr.com/articles/64406-texas-authorizes-10-block-258-gw-power-plant-for-ai-campus); engine count from a [tracker](https://www.buildwcg.com/blog-posts/vantage-frontier-data-center-voltagrid-2-58-gw-power-plant-2026) |

Abilene's own backup needs careful wording. Crusoe says the turbines are only for backup, while the permit allows them to run continuously ([Texas Tribune](https://www.texastribune.org/2026/07/09/texas-data-centers-ai-power-plants-pollution-state-permits/)), so narration should say both. The diesel evidence also conflicts. The August 2024 drawing shows about 24 generator pads beside every wing, which would be roughly 96 per building, yet the aerials show those aprons empty and only six units in the courts ([permit](https://www.tceq.texas.gov/assets/public/permitting/air/reports/applications/37589-tc.pdf), [Epoch imagery](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene)). One project evidence file quotes 18 diesels from an early permit list. The 2025 permit lists 62 and the Texas Tribune reported 62 built, so that is the figure to use. Six per building accounts for 48 of them [estimate]. No battery was found in the permit records for the eight buildings ([tracker](https://gridleads.co/data-centers/texas/stargate-abilene)).

### Training makes a whole campus pulse

Thousands of GPUs compute together and then pause together, so their power rises and falls in step. Authors from Microsoft, OpenAI and NVIDIA report swings that can reach **tens to hundreds of megawatts**, with the troublesome energy between 0.2 and 3 hertz, near the natural frequencies of generators and long lines ([paper](https://arxiv.org/abs/2508.14318)) [documented]. The remedies are filler work, GPU power limits and stored energy, and Microsoft says Fairwater uses all three ([Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)) [claim]. This is the best reason to show batteries: they smooth a heartbeat as much as they cover an outage.

### Liquid carries the heat out, and fans throw it away

Almost every watt becomes heat. In a GB200 rack about 115 kW leaves in liquid and 17 kW in air ([QCT](https://blog.qct.io/wp-content/uploads/2025/04/QCT-Qoolrack-Stand-Alone_Advanced-Liquid-Cooling-for-NVIDIA-GB200-NVL72-Systems.pdf)) [documented]. For Vera Rubin the split is about 96% to 4% ([Lenovo](https://lenovopress.lenovo.com/lp2527.pdf)) [documented]. NVIDIA's phrase "100% liquid cooling" ([NVIDIA](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/)) applies to the trays, not to the rack's power shelves, so the accurate line is "no fans in the compute trays".

The path has two sealed loops. Coolant passes through cold plates on the chips and returns to a coolant distribution unit, or CDU, a cabinet about 1.2 m square and 2.4 m tall for 2.3 MW ([Vertiv](https://www.vertiv.com/49c04e/globalassets/shared/vertiv-coolchip-cdu-2300kw-data-sheet-sl-80005.pdf)) [documented]. There a plate heat exchanger passes the heat to building water, and the two liquids never touch. In large designs NVIDIA puts these units in galleries beside the hall ([NVIDIA](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)) [claim]; where Abilene's stand is unknown. Network and storage racks still need air, supplied at about 27 °C in current reference designs ([Trane](https://www.trane.com/content/dam/Trane/Commercial/global/markets/data-centers/Trane-ReferenceDesign-TCA.pdf)) [documented]. It comes from fan walls such as Carrier's, about 4.6 m wide and 4 m high ([Carrier](https://www.carrier.com/commercial/en/sg/media/FanWallUnits_Catalogue_tcm178-282373.pdf)) [documented].

Outside, Epoch counts **640 chillers at Abilene with 1,125 MW of cooling** ([Epoch](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene)) [estimate]. They are air-cooled units with free cooling, meaning that in cool weather the fans do most of the work and the compressors rest. The maker, given as Airedale, is Epoch's reading and is not confirmed. In the model, show heat shimmer above spinning fans and never a white cloud. Vera Rubin accepts water at up to 45 °C ([Lenovo](https://lenovopress.lenovo.com/lp2527.pdf)) [documented], which lets dry air do more of the cooling. NVIDIA says chillers may then be needed only about 1% of the year in some climates ([NVIDIA](https://blogs.nvidia.com/blog/liquid-cooling-ai-factories/)) [claim], but west Texas is above 32 °C for about 6% of hours ([NOAA data, 1973–1996](https://www.ncei.noaa.gov/pub/data/EngineeringWeatherData_CDROM/engwx/abilene_tx.pdf)), so that line should not be used there.

### Closed loops move the water question to the power plant

Crusoe says each Abilene building took a one-time fill of **1 million gallons, 8 million in all**, and needs about 50,000 gallons a year of top-up ([Crusoe](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center)) [claim]. An earlier Oracle and OpenAI fact sheet said 12,625 ([fact sheet](https://arrington.house.gov/UploadedFiles/FINAL_Oracle_OAI_Data_Center_Fact_Sheet_092225b.pdf)) [claim]. No meter reading was found. By contrast, a fully evaporative campus with 1 GW of IT load would lose about 3 billion gallons a year, in a range of 2.6 to 3.9 billion [estimate]. That scale is real: Google reports that its Council Bluffs, Iowa, site consumed 1.35 billion gallons in 2025 ([Google report](https://sustainability.google/google-2026-environmental-report/)) [claim].

"Uses no water" would still be misleading. Berkeley Lab puts the average water consumed in generating electricity for US data centers at 4.52 litres per kilowatt-hour, a figure that includes evaporation from hydroelectric reservoirs ([LBNL](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf)) [estimate by a government laboratory]. On-site gas turbines and wind use close to none [estimate]. A sealed loop can also have a thirsty worst day: Fairwater Wisconsin's first phase is put at 2.8 million gallons a year, but 234,000 on its peak day ([WPR](https://www.wpr.org/news/microsoft-4-billion-investment-data-center-racine-county-mount-pleasant)) [documented].

### The hum, not the loudness, draws complaints

The best-documented operating complaint about an AI campus is Fairwater Wisconsin. In spring 2026 neighbours heard a tonal hum, and Microsoft blamed cooling fans running at high speed, adjusted them, and declared the problem resolved on 18 June ([Microsoft](https://local.microsoft.com/blog/testing-underway-to-understand-noise-at-our-mount-pleasant-datacenter/)) [claim]. Residents sued in July ([WPR](https://www.wpr.org/news/microsoft-sued-noise-complaints-at-new-mount-pleasant-data-center)), and a settlement was reported in December with its terms not public ([Insurance Journal](https://www.insurancejournal.com/news/national/2026/12/03/894339.htm)) [documented]. For Abilene no sound readings were found.

For the model's sound, 100 typical chillers would give about 73 dBA at 50 m, 56 at 500 m and 42 at a mile with the wind toward the listener [estimate]. By 500 m the hiss above 4 kHz is gone and the low hum remains. Transformers hum at 120 Hz and its multiples ([US design guide](https://www.wbdg.org/FFC/DOD/UFC/ufc_3_450_01_2022.pdf)) [documented]. Indoors, published ranges are 65–75 dBA for liquid-cooled halls and 85–95 for air-cooled ones, but a 2026 review collected these from vendors and press, not from independent meters ([review](https://arxiv.org/pdf/2610.03975)).

## Inside, one giant computer; outside, a thread of glass

### Bandwidth falls about a hundredfold from memory to network port

NVIDIA lowered two headline Vera Rubin bandwidths in autumn 2026, and some of its own pages and one of this project's notes still carry the old ones. The table uses the current product page and October datasheet, plus the hardware guide for the network ports ([product page](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/), [datasheet](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf), [hardware guide](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)) [claims].

| Step | Vera Rubin, current figure | One direction |
|---|---|---|
| Memory to one GPU | 19.2 TB/s (was 22) | 154 Tb/s, shared by reads and writes |
| One GPU to its 71 neighbours (NVLink) | 3.0 TB/s both ways (was 3.6) | 12 Tb/s |
| Whole rack's NVLink | 216 TB/s both ways (was 260) | 864 Tb/s |
| One GPU to other racks | two 800 Gb/s ports | 1.6 Tb/s |
| One long-haul fibre pair, for scale | 51.2 Tb/s ([Meta](https://engineering.fb.com/2025/10/16/data-center-engineering/10x-backbone-how-meta-is-scaling-backbone-connectivity-for-ai/)) | 51.2 Tb/s |

The one-way column is arithmetic [estimate]. **One rack's internal wiring carries as much as about 17 fully loaded long-haul fibre pairs.** Abilene's GB200 racks have 130 TB/s of NVLink ([NVIDIA](https://www.nvidia.com/en-us/data-center/gb200-nvl72/)) [claim].

### Copper stays in the rack, and glass does the rest

Copper joins the GPUs within a rack, where runs are short. Between racks, light takes over. Keith Sullivan of the cable maker AFL puts "just over 1,000 fibers" on each NVIDIA rack and several 6,912-fibre cables between AI buildings ([Fiber Broadband Association](https://fiberinfrastructure.org/2026/04/15/fibers-uniqueness-inside-the-data-center/)) [claim]. Arithmetic reproduces the first figure, since 72 GPUs with 16 strands each need 1,152. A 6,912-strand cable is only about 30 mm thick ([AFL](https://www.aflglobal.com/en/products/fiber-optic-cable/high-density/wrapping-tube-cable/200-um-wrapping-tube-cable-wtc-with-swr)) [documented]. For colour, indoor single-mode fibre is yellow with green angled plugs and outdoor cable is black ([Fiber Optic Association](https://www.thefoa.org/tech/ColCodes.htm)) [documented].

OpenAI, Microsoft and partners published the network design used at Abilene and at Fairwater ([OpenAI](https://openai.com/index/mrc-supercomputer-networking)) [claim]. In its eight-plane version, each GPU's 800 Gb/s link is split across eight parallel networks, so **two layers of switches can join 131,072 GPUs** ([paper](https://cdn.openai.com/pdf/resilient-ai-supercomputer-networking-using-mrc-and-srv6.pdf)) [documented]. Applying the same ratios to 455,000 GPUs gives roughly 21,000 switches, 1.8 million optical transceivers and 900,000 cables [estimate]. No published totals were found, and no source says whether Abilene is one network or several. Four networks run side by side: GPU traffic, front-end traffic, storage, and a separate thin-copper management network that still works when the others fail ([NVIDIA](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf)) [claim].

For cable length, only other sites offer numbers. Microsoft says Fairwater Wisconsin has enough fibre to wrap the planet four times ([Microsoft](https://blogs.microsoft.com/on-the-issues/2025/09/18/made-in-wisconsin-the-worlds-most-powerful-ai-datacenter/)) [claim], and Corning's chief executive says Meta's Louisiana site will need 8 million miles ([CNBC](https://www.cnbc.com/2026/01/27/apple-supplier-corning-wins-6-billion-from-meta-for-ai-optical-fiber.html)) [claim]. Nothing comparable exists for Abilene, so the model should not invent a figure.

### A third route is being built to Abilene, and Dallas is the likely first stop

FiberLight is building 1,400 route miles in west Texas, including a third diverse route into Abilene ([FiberLight](https://www.fiberlight.com/?p=7844)) [claim]. It does not say the route reaches the campus, and no source names the campus's carriers. Amplifier huts stand every 80–100 km along such routes ([Meta](https://engineering.fb.com/2025/01/10/production-engineering/ila-evo-in-line-amplifier-sites-meta/)) [documented]. Measured round trips from Dallas are 37 ms to New York, 40 ms to San Francisco and 106 ms to London ([WonderNetwork, 31 Dec 2026](https://wondernetwork.com/pings/Dallas)) [documented], with about 4 ms more from Abilene [estimate]. Two entry vaults on opposite sides, black cable in orange duct, and a fenced concrete hut on a ranch road would be typical, not documented for Abilene.

### Training is one job marching in step

Oracle says GPT-6 Astra was trained at Abilene ([Oracle call, Sep 2026](https://www.fool.com/earnings/call-transcripts/2026/09/11/oracle-orcl-q1-2027-earnings-call-transcript/)) [claim], and OpenAI says GPT-5.5 was ([OpenAI](https://openai.com/index/building-the-compute-infrastructure-for-the-intelligence-age/)) [claim]. The largest run with a published size and duration is Grok 5: **220,000 GB300 GPUs for 11 days on 100 trillion tokens** ([SpaceXSI, 31 Dec 2026](https://spacexsi.com/news/grok-5)) [claim]. No confirmed single run on 400,000 GPUs was found.

Microsoft's published design makes one training step easy to animate. Each rack holds a complete copy of the model and reads different text. GPUs inside a rack exchange data at every layer, and then all racks average what they learned before anyone may continue ([Microsoft AI report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf)) [documented]. In its follow-up run on 16,000 GPUs, a step took about 7.9 seconds, worked out from the published timings ([Microsoft AI](https://microsoft.ai/pdf/Frontier-Pre-training-at-Microsoft-AI.pdf?v=2)) [estimate]. The slowest machine sets the pace, and machines fail constantly. Meta reports **one failure every 18 minutes at 100,000 GPUs** ([Meta](https://arxiv.org/abs/2602.00277)) [documented]; an older Epoch calculation said every 30 ([Epoch](https://epoch.ai/blog/hardware-failures-wont-limit-ai-scaling)) [estimate]. Runs survive by saving checkpoints and, increasingly, by dropping the broken group while the rest continue. During Grok 5 the median rack drew 86% of its 136 kW rating ([SpaceXSI](https://spacexsi.com/news/grok-5)) [claim]. As an illustration only, a run of 10²⁷ operations on about 400,000 such GPUs would take roughly 52 days and 1,070 gigawatt-hours, within ranges of 32–81 days and 635–1,760 gigawatt-hours [estimate].

### Inference is thousands of small jobs, and the reply is tiny

A ChatGPT message first reaches a Cloudflare site near the user ([OpenAI](https://openai.com/policies/sub-processor-list/)) [claim]. Ordinary processors check it ([OpenAI](https://openai.com/index/speeding-up-agentic-workflows-with-websockets/)) [claim], and it is routed by geography, free capacity and what is already cached ([OpenAI](https://openai.com/index/gpt-5-6-frontier-intelligence-efficiency/)) [claim]. The GPUs read the whole prompt in one heavy pass, then write the answer one token at a time. In large-model serving generally, many people's answers share the same running batch ([vLLM paper](https://arxiv.org/abs/2309.06180)) [documented]. Reinforcement learning blends both modes: the model writes attempts, programs score them, and the weights are updated ([DeepSeek-R1](https://arxiv.org/abs/2501.12948)) [documented].

Text needs almost no bandwidth. A million people reading streamed answers at once need about 64 Gb/s, based on [measured ChatGPT traffic](https://arxiv.org/html/2510.11269v1) [estimate], about a fifth of one of the 36 NVLink connections on a single Rubin GPU. Energy is more interesting than distance. OpenAI's own study puts the median query at **0.33 watt-hours but the mean at 2.9**, because a few heavy agent jobs dominate ([OpenAI](https://openai.com/index/how-much-water-and-electricity-does-ai-use/)) [claim]. Any narration must say which figure it uses.

What Abilene does today is less certain than the notes' suggested narration implies. OpenAI said in September 2025 that early training and inference had begun on the new capacity ([OpenAI](https://openai.com/index/five-new-stargate-sites/)) [claim]. No source gives the present split, and OpenAI does not say which building answers a given message. Say "designed for both", not "your question is answered here".

## An honest model declares where it departs from Abilene

### The project's two draft campuses should not be mixed

The evidence files contain two invented designs that disagree. One follows Abilene: 824 MW, GB200 racks at 174 per hall, 640 chillers, and 768 diesel generators. The other is a Vera Rubin campus: 1,000 MW, 45 °C water, and 448 larger outdoor units. They cannot share equipment, because the Airedale model proposed for the Abilene look supplies water only up to 26 °C ([Airedale](https://www.airedale.com/products/chillers/turbochill-dcs/)) [documented]. The recommendation is to build Abilene as it stands and confine the newest hardware to one clearly labelled next-generation hall.

| Element | Recommended choice | Status to state on screen |
|---|---|---|
| Campus | Eight Abilene-type buildings in their real arrangement, unbranded and under an invented name | Modelled on measured outlines |
| Capacity | 832 MW of IT load, about 455,000 GPUs | Operator's figure |
| GPU racks | About 197 per hall and 790 per building, not 174 or 500 | Estimate |
| Hall layout, aisles, ceiling height | Rows paired round closed hot aisles; coolant units in side galleries | Reconstruction |
| Outdoor cooling | 40 chillers at each short end, 4 on the dock platform | Measured at Building 1 and assumed for the rest |
| Backup | Ten gas turbines, six generators per building in the courts, side aprons left empty | As seen in aerials |
| Battery yard | Only in the next-phase area | Planned next door, not found at the eight buildings |
| Next-generation hall | Vera Rubin racks on a warm-water loop, about 105–125 racks per hall for the same power | Composite, estimate |
| Edge of site | Pasture, scrub, a live construction zone to the south, homes in view | Documented in kind |

If the story needs a diesel beside every hall, the drawn but unbuilt pads offer an honest way to show it: as the option the first drawing allowed for.

### Ten figures to retire before narration

| Still in circulation | Use instead |
|---|---|
| Abilene has two or four of eight buildings live | All eight delivered, says Oracle, 14 Dec 2026 |
| 500 GPU racks in a hall | 500 rack positions, about 197 of them GPU racks [estimate] |
| "50,000 GB200 NVL72s" per building | That means GPUs, not racks; about 57,000 as delivered [estimate] |
| Chillers along the long sides | Chillers across the north and south ends |
| 18 diesels at Abilene | 62 reported built, July 2026 |
| 22 and 3.6 TB/s per Rubin GPU; 260 TB/s per rack | 19.2, 3.0 and 216 |
| "No fans in the rack" | No fans in the compute trays |
| "Zero water" | One fill, small top-ups, plus water at the power plants |
| Hyperion as a running data center | Under construction, nothing computing |
| A 400,000-GPU training run | Largest published is 220,000 |

### The neighbours belong in the story

Rural America is where the building is heading: Pew found that 67% of new data center projects are planned in rural areas, while 87% of those operating are urban ([DTN Progressive Farmer](https://www.dtnpf.com/agriculture/web/ag/news/article/2026/12/01/big-tech-comes-rural-america)) [documented]. Abilene itself is an edge case, since the campus lies inside the city limits ([Texas Standard](https://texasstandard.org/stories/stargate-data-center-abilene-texas-construction-ai-artificial-intelligence/)) [documented]. One neighbour about 500 yards from the turbines can see the stacks from a kitchen window ([Texas Tribune](https://www.texastribune.org/2026/07/09/texas-data-centers-ai-power-plants-pollution-state-permits/)) [documented]. Average rents rose 66% in the year to December 2026 ([Marketplace](https://www.marketplace.org/story/2026/12/15/data-center-construction-is-raising-housing-costs-in-abilene-texas)) [documented]. The city and county exempted 85% of property tax for ten years ([Texas Standard](https://texasstandard.org/stories/stargate-data-center-abilene-texas-construction-ai-artificial-intelligence/)) [documented], while Oracle estimates about $30 million a year still reaches the city ([KUT](https://www.kut.org/energy-environment/2026-08-12/abilene-tx-stargate-ai-data-center-economy-housing-crisis)) [claim]. Permanent jobs are disputed: Oracle expects 1,000 long-term jobs ([KUT](https://www.kut.org/energy-environment/2026-08-12/abilene-tx-stargate-ai-data-center-economy-housing-crisis)) [claim], and Texas Standard reported about 300 ([Texas Standard](https://texasstandard.org/stories/stargate-data-center-abilene-texas-construction-ai-artificial-intelligence/)) [documented]. Housing cost is the best-evidenced harm and tax revenue the best-evidenced gain, so a fair tour should give both.

### What the research could not find

The notes found no source for Abilene's rack rows, aisle widths, ceiling height, coolant unit positions or pipe colours; the height of its exhaust stacks; its fibre carriers or strand counts; any noise or metered water reading; or what its 455,000 GPUs were doing in December. The newest aerials examined date from July 2026, when the yards of Buildings 7 and 8 were unfinished, so their present landscaping is unknown. The most useful next document would be a mechanical or electrical plan of a GB200 hall.

## Conclusion

The instinct in modelling a data center is to start with the glowing hall. The evidence points the other way. A frontier campus is best understood as one machine for turning grid power into arithmetic and then getting rid of the heat, and most of that machine stands outdoors. Its indoor drama is real but happens at the scale of a rack, where four copper cable cartridges can carry more data than a dozen long-haul fibre pairs. A tour that walks from power line to chip and back out to the fans will teach more than one that stays among the racks.

Abilene is also already one generation old. Its GB200 halls were finished just as Vera Rubin began shipping, and Oracle promises the newer racks in January at Shackelford, about 14 miles away [estimate from published coordinates]. Warmer water, 800-volt power and private gas plants will change how the next campuses look, so the rack generation, the cooling yard and the power plant should be separable parts of the model. The reconstruction label is part of the lesson too: these buildings train well-known AI systems, and no floor plan of one of their halls was found in public.
