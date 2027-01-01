# Amazon, Anthropic, xAI/SpaceX, Google and independent builders: frontier AI campuses as of 31 December 2026

**How to read these notes**
- Status words: **Operating**, **Under construction**, **Announced**, **Paused**. Every figure carries a date.
- **IT power** = servers only. **Facility power** = IT plus cooling and losses (usually 1.2-1.5x). Press figures such as "1.2 GW" or "2.2 GW" are normally facility or grid power. Do not mix them in one ranking.
- **Epoch AI** figures come from its public dataset, downloaded 31 Dec 2026 (page marked "Updated Dec. 31, 2026"; 102 sites). They are estimates from satellite images, cooling equipment and permits. Epoch says about 80% of its IT power figures fall within a factor of 1.4 of the true value. Each site has its own "as of" date.
- **†** = seen only as a search-result summary; the page itself was not opened. Treat as lower confidence.
- **Naming:** xAI was absorbed by SpaceX in 2026, then called SpaceXAI, and SpaceXSI from October 2026 ([DeSoto County News, 2 Dec 2026](https://desotocountynews.com/desoto-county-news/southaven-xai-wall-64-foot)). Epoch calls Nvidia GB200 "B200" and GB300 "B300".

## 1. Amazon / Anthropic Project Rainier (New Carlisle, Indiana) and other AWS AI sites: status, size, chips, cooling, power, workers, timeline

### Takeaway
New Carlisle is the best real-world model for "a frontier AI data center in farm country": 18 near-identical long, low buildings operating at about 1.04 GW of IT power (Epoch, 19 Oct 2026 estimate), about 1 million Trainium2 chips, and 14 more buildings under construction towards about 2.3 GW of facility power around 2028. It is cooled almost entirely with outside air and has no cooling towers, which makes it look very different from Nvidia sites.

### Cited Findings

**New Carlisle: status and power**
- **Operating:** 18 buildings, 1,037 MW IT, 1,244 MW facility, about 818,000 H100-equivalents, estimate dated 19 Oct 2026. Buildings 17-18 going live is an Epoch rule-of-thumb estimate, not a confirmed event — [Epoch timeline CSV](https://epoch.ai/data/data_centers/data_center_timelines.csv), [Epoch site page](https://epoch.ai/data/ai-data-centers/directory/anthropic-amazon-new-carlisle)
- Growth: 7 buildings / 398 MW IT (23 Jun 2025); 11 / 626 MW (23 Dec 2025); 16 / 910 MW (23 Mar 2026); 18 / 1,037 MW (19 Oct 2026) — [Epoch timeline CSV](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- **Under construction:** Buildings 19-32. Projected full site about 17 Mar 2028: 32 buildings, 1,925 MW IT, 2,310 MW facility, from a May 2026 air-permit application; Epoch assumes Trainium3 there — [Epoch timeline CSV](https://epoch.ai/data/data_centers/data_center_timelines.csv). An analyst newsletter says "no earlier than late 2027" — [Measured AI, 16 Jun 2026](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)
- Press figure: 2.2 GW at full build, compared with about 1.5 million homes — [MLive, 24 Feb 2026](https://www.mlive.com/news/2026/02/amazon-built-huge-data-centers-in-indiana-farm-country-can-michigan-learn-from-it.html). Measured AI gives 2.25 GW grid draw and about 1.96 GW IT — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)

**New Carlisle: land and buildings (useful for the model)**
- About 1,200 acres (a caption says "more than 1,000") and more than 30 data centers planned; $11 billion — [MLive, Feb 2026](https://www.mlive.com/news/2026/02/amazon-built-huge-data-centers-in-indiana-farm-country-can-michigan-learn-from-it.html). **Conflict:** Measured AI mapped 882 acres (about 805 acres of building lots, 77 acres of road) — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)
- North campus (phase 1): 9 buildings, each about **216,000 sq ft and 35 ft tall**, about 65 MW IT each. South campus (phase 2): 9 buildings about **39 ft tall**. Expansion ("SBN210"): 14 buildings, **8 single-storey and 6 two-storey**, minimum 767 MW. About 6.5 million sq ft in total — [Measured AI, 16 Jun 2026](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)
- Location: about 80 miles east of Chicago and 15 miles west of South Bend — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus). Town population about 2,000 — [MLive](https://www.mlive.com/news/2026/02/amazon-built-huge-data-centers-in-indiana-farm-country-can-michigan-learn-from-it.html)

**New Carlisle: backup generators (primary source: state air permit, 28 Jan 2025)**
- One half-campus permit covers **234 diesel generators of 2,750 kW each** (stacks S1-S234), plus 9 "house" generators of 750 kW, 2 of 1,500 kW for water treatment, and small units (250-400 kW) for the administration, logistics and security buildings. Each large unit has selective catalytic reduction and a catalysed diesel particulate filter. 257 diesel tanks. NOx capped at 220 tons a year. No cooling towers appear in the emission-unit list — [IDEM permit 141-47750-00642](https://permits.air.idem.in.gov/47750f.pdf)
- 238 more at the other half-campus and 406 proposed for the 14-building expansion: 878 large generators at full build — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)
- 8 Jun 2026: the state found permit violations (two 1,600 kW generators fitted where 1,500 kW were approved; failed exhaust sensors; missing paperwork). No legal action was taken — [WVPE, 16 Jun 2026](https://www.wvpe.org/wvpe-news/2026-06-16/amazon-data-center-violates-air-permits-in-multiple-ways)

**New Carlisle: chips**
- Nearly 500,000 Trainium2 chips at launch (page updated 29 Oct 2025), in UltraServers of 4 servers x 16 chips = 64 chips, joined by blue NeuronLink cables inside and yellow EFA cables between — [Amazon](https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster)
- Epoch estimate: about 1,045,000 Trainium2 chips on site (23 Mar and 19 Oct 2026 entries; the count was not raised for Buildings 17-18) — [Epoch chip CSV](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv)
- Anthropic said on 20 Apr 2026 it uses over 1 million Trainium2 chips (all sites), has secured up to 5 GW from Amazon, and expects nearly 1 GW of Trainium2 and Trainium3 online by end-2026 — [Anthropic](https://www.anthropic.com/news/anthropic-amazon-compute)

**New Carlisle: cooling and water**
- Amazon: no cooling water from October to March; from April to September only a few hours a day on an average day; AWS average 0.15 litres per kWh — [Amazon, Oct 2025](https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster)
- "Forgoes external cooling infrastructure in favor of direct air-based cooling" — [Epoch](https://epoch.ai/data/ai-data-centers/directory/anthropic-amazon-new-carlisle)
- Outside air for all but about 2% of the year; Trainium2 halls are air-cooled with no liquid loop; the new building type adds direct-to-chip liquid cooling — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)
- About 18 million gallons a year for cooling, capped by a county agreement — [MLive, Feb 2026](https://www.mlive.com/news/2026/02/amazon-built-huge-data-centers-in-indiana-farm-country-can-michigan-learn-from-it.html). **Conflict:** Epoch's table shows 21 million gallons *per day* for 19 Oct 2026 — [Epoch timeline CSV](https://epoch.ai/data/data_centers/data_center_timelines.csv). The two cannot describe the same thing. Construction dewatering was permitted at about 31-35 million gallons a day — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)

**New Carlisle: power supply and workers**
- Indiana Michigan Power (AEP), two new 345 kV substations (Larrison Drive, New Prairie), about 1.1 GW of firm delivery due 15 Dec 2026 (not confirmed as completed) — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)
- About 4,000 construction workers a day; 1,000 permanent jobs promised — [MLive, Feb 2026](https://www.mlive.com/news/2026/02/amazon-built-huge-data-centers-in-indiana-farm-country-can-michigan-learn-from-it.html). Measured AI counts 935 permanent jobs and only 6-9 people per building per shift — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)
- Local friction: traffic, crashes, rerouted school buses, machinery noise. Residents: "It was just too much at once, and we weren't ready for it" — [MLive](https://www.mlive.com/news/2026/02/amazon-built-huge-data-centers-in-indiana-farm-country-can-michigan-learn-from-it.html). On 10 Dec 2025 the county council voted 7-2 against rezoning 1,000 acres for another campus — [MLive†](https://www.mlive.com/news/2026/02/when-massive-data-centers-rise-from-farmland-who-benefits-this-town-offers-clues.html)
- Dates: land clearing Feb 2024; opened Oct 2025 — [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv), [CNBC†](https://www.cnbc.com/2025/10/29/amazon-opens-11-billion-ai-data-center-project-rainier-in-indiana.html)

**Other AWS AI sites**

| Site | Status, late 2026 | Now (IT / facility MW) | Plan (IT / facility MW) | Source |
|---|---|---|---|---|
| Canton, Mississippi ("Madison Mega Site") | Operating (5 buildings), more under construction | 284 / 341 (4 Jun 2026) | 683 / 819 (Mar 2028) | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| Ridgeland, Mississippi | Operating (4), more under construction | 228 / 273 (15 May 2026) | 840 / 1,008 (Sep 2028) | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| Berwick / Salem Township, Pennsylvania | Operating (3) | 108 / 139 (1 Aug 2026) | 169 / 212 (Aug 2027) | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| New Albany, Ohio (AI share only) | Operating | 213 / 255 (18 May 2026) | 338 / 405 (Jul 2027) | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| GW Ranch, Pecos County, Texas | Land clearing (24 Jul 2026); off-grid at first | 0 | 35 turbines, up to 7.65 GW nameplate, 5 GW output; 750 MW solar and 1.8 GW batteries planned | [Cleanview, Aug 2026](https://newsletter.cleanview.co/p/scoop-amazon-is-behind-one-of-the) |
| Hamlet, Richmond County, North Carolina | Under construction | n/a | $10 bn, 800 acres, up to 20 buildings | [Blackridge†](https://www.blackridgeresearch.com/blog/latest-list-top-largest-upcoming-new-data-center-projects-aws-amazon-web-services) |

- Mississippi detail: 34 buildings, about 6.3 million sq ft, 2,057 acres, about 7,000 workers daily (Apr 2026), about 857 diesel generators, evaporative cooling less than 9% of the year — [Measured AI](https://measuredai.substack.com/p/amazon-mississippi-data-centers)

### Inferences
- A New Carlisle building is about 57-64 MW IT, roughly half to a third of a new Nvidia building. Amazon reaches a gigawatt with many small buildings.
- 234 generators across 9 buildings = 26 large diesels per building, in two long rows. This is the strongest visual signature, together with the lack of chillers and towers.
- The 21 MGD Epoch water figure is probably plant capacity or dewatering, not cooling use. Do not quote it as cooling water.

### Gaps
- No Amazon statement gives MW, building count or size. These come from permits, Epoch and one newsletter.
- No confirmation that the 345 kV delivery was energised on 15 Dec 2026, or that Trainium3 is installed at New Carlisle.

## 2. Anthropic's own announced sites: status

### Takeaway
Anthropic mostly rents. Very little of its "own" (Fluidstack-built or directly leased) capacity was live at the end of 2026: about 210 MW at Lake Mariner, New York is confirmed delivered, with two Texas sites due about now. Its largest working sites belong to others: Amazon's New Carlisle and SpaceX's Colossus 1.

### Cited Findings
- Programme: $50 billion with Fluidstack, Texas and New York first, announced 12 Nov 2025; 800 permanent and over 2,000 construction jobs — [Fluidstack†](https://fluidstack.io/news/fluidstack-selected-by-anthropic-to-deliver-custom-data-centers-in-the-us)
- "Anthropic Direct" (own data centers run by partners) began signing leases and purchases around 30 Sep 2026 and should be "a growing share". Commitments include up to $120.5 bn with SpaceX — [Fortune, 26 Oct 2026](https://fortune.com/2026/10/26/anthropics-s1-ipo-reveals-the-inner-workings-of-its-fast-evolving-compute-strategy/)

| Site | Partner | Status at end-2026 | Size | Source |
|---|---|---|---|---|
| Lake Mariner, Barker, New York | TeraWulf / Fluidstack | **Operating:** CB-3 42 MW (Jul 2026) and CB-4 168 MW (Dec 2026). **Under construction:** CB-5 168 MW, due by end Q1 2027 | 378 MW contracted | [TeraWulf, 16 Dec 2026](https://investors.terawulf.com/news-events/press-releases/detail/151/terawulf-delivers-168-mw-ai-data-center-at-lake-mariner-increasing-average-annual-run-rate-lease-revenue-to-approximately-500-million) |
| Barber Lake, Colorado City, Texas | Cipher / Fluidstack | Finishing. Epoch *estimates* operating 30 Dec 2026; not confirmed | 168 MW IT, then 207 IT / 300 facility (Apr 2027) | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| Abernathy, Texas | Fluidstack | Finishing. Epoch *projects* operating 31 Dec 2026; last image was May 2026 | 168 MW IT / 240 facility | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| River Bend, St. Francisville, Louisiana | Hut 8 / Fluidstack | Under construction; roof about 90% on 9 Oct 2026 | 245 MW IT / 330 facility, end-2027 | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| Hubbard, Hill County, Texas (Nexus) | Nexus, Google support | Under construction; three of four buildings roofed (3 Nov 2026 image) | 4 single-storey buildings, about 2 million sq ft, about 500 MW; first Oct 2027; off-grid gas, 5.9 GW permit requested; about 4,000 acres | [Measured AI, 16 Nov 2026](https://measuredai.substack.com/p/anthropic-hubbard-texas-data-centers) |
| Corsicana, Texas | Riot Platforms | Announced Nov 2026; first pads expected Jun 2027 | 910 MW, 15 years, about $28 bn | [Riot 8-K†](https://www.sec.gov/Archives/edgar/data/0001167419/000110465926122368/riot-ex99d2.htm), [Data Center Feed†](https://datacenterfeed.com/article/riot-platforms-anthropic-corsicana-910-mw-lease-november-2026) |
| Rockdale, Texas | Riot Platforms | Land graded (Aug 2026) | 191 MW; AMD MI450; Dec 2027-Jun 2028 | [Measured AI, 31 Aug 2026](https://measuredai.substack.com/p/anthropic-data-centers) |
| Hawesville, Kentucky | TeraWulf | Not energised (Aug 2026) | 401 MW; H2 2027-early 2028 | [Measured AI](https://measuredai.substack.com/p/anthropic-data-centers) |
| New Lebanon, Indiana ("Meridian Arc") | Fluidstack joint venture | Planned | 430 MW; from Jul 2027 | [Measured AI](https://measuredai.substack.com/p/anthropic-data-centers) |

- CB-4 build facts, useful for narration: four 42 MW halls, about 330,000 sq ft, under 12 months from first vertical steel, about 2,500 tradespeople at peak, 870 miles of cable, 122 miles of conduit, over 6,100 tons of steel, nearly 25,000 cubic yards of concrete — [TeraWulf, 16 Dec 2026](https://investors.terawulf.com/news-events/press-releases/detail/151/terawulf-delivers-168-mw-ai-data-center-at-lake-mariner-increasing-average-annual-run-rate-lease-revenue-to-approximately-500-million)
- Lake Mariner stands on a former coal plant site on Lake Ontario and uses Evapco dry coolers (96 units now); Epoch records zero cooling water — [Epoch](https://epoch.ai/data/ai-data-centers/directory/anthropic-lake-mariner)

### Inferences
- CB-4 packs 168 MW into 330,000 sq ft, about 50 MW per 100,000 sq ft. That is among the densest buildings with published figures.

### Gaps
- Anthropic has not published MW by site. TPU use at Fluidstack sites is widely reported but marked "likely" by Epoch.
- The full S-1 text on data center leases was not read (only the first fifth of a draft filing).

## 3. xAI / SpaceX Colossus 1 and 2 (Memphis and Southaven): GPUs, MW, turbines, batteries, water, disputes

### Takeaway
Colossus 2 is the largest operating AI site in the US on independent estimates: 1,246 MW IT and about 585,000 Nvidia GPUs as of 28 Oct 2026. On 30 Dec 2026 Elon Musk claimed more than 1.2 million Blackwell GPUs operating, which would imply roughly double that. The claim is unverified and it is not clear that it covers only this site.

### Cited Findings

**Colossus 2: operating capacity**
- 28 Oct 2026 (image to 10 Nov 2026): 3 buildings, **1,246 MW IT, 1,680 MW facility**, about 1.475 million H100-equivalents; 110,000 GB200 (company figure) plus about 474,700 GB300 (Epoch estimate from cooling) — [Epoch timeline](https://epoch.ai/data/data_centers/data_center_timelines.csv), [Epoch chips](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv)
- Growth: 239 MW (19 Oct 2025); 490 (6 Apr 2026); 946 (15 Jun 2026); 1,119 (16 Sep 2026); 1,246 (28 Oct 2026) — [Epoch timeline](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- Epoch's projection: 1,776 MW IT / 2,395 MW facility, 5 buildings, about 5 Mar 2027 — [Epoch](https://epoch.ai/data/ai-data-centers/directory/colossus-2)
- **Company claims.** 25 Sep 2026: 110,000 GB200 + 440,000 GB300 — [explainX](https://www.explainx.ai/blog/spacex-colossus-2-1-2-million-blackwell-gpus-gun-range-spam-claimed-vs-verified-2026). 6 Dec: about double Epoch's figure within about 30 days. 30 Dec: "over 1.2M Blackwells, of which 1M are GB300s, operational". The same report estimates 2.4 GW for that many chips and notes that quarterly results give no count — [TechTimes, 31 Dec 2026](https://www.techtimes.com/articles/333211/20261231/musk-says-spacex-runs-12-million-newer-nvidia-chips-quarterly-results-give-no-count.htm)
- Wikipedia's "about 2.6 GW" for Colossus 2 is derived from Musk's count, not measured — [Wikipedia](https://en.wikipedia.org/wiki/Colossus_(supercomputer))
- SpaceX-reported installed nameplate compute on 30 Sep 2026, Memphis sites together: 1.7 GW — [Measured AI](https://measuredai.substack.com/p/spacexsi-compute-ramp)

**Buildings**

| Name | Size | Chips (analyst) | Status |
|---|---|---|---|
| Macrohard, 5420 Tulane Rd, Memphis | about 1,000,000 sq ft warehouse conversion | 110,000 GB200 + 220,000 GB300 | Operating |
| Macroharder, Southaven (former GXO warehouse) | 810,225 sq ft | 220,000 GB300 | Operating |
| Minihard, 5414 Tulane Rd | 312,365 sq ft, new build | 220,000 GB300 | Operating; seven months from permit (Mar-Oct 2026) |
| Gun Range, 8325 Tulane Rd | 642,660 sq ft in two parallel single-storey metal buildings | about 220,000 GB300 (Musk) | Under construction 28 Oct 2026; Musk target end-Nov; Epoch expects Feb 2027 |
| Spam (former Hormel plant) | probably the 776,000 sq ft cold store bought 28 Sep 2026 (inference) | about 200,000 GB300 (Musk) | Started Oct 2026; Musk target Dec; Epoch expects Mar 2027 |

Sources: [Measured AI](https://measuredai.substack.com/p/spacexsi-compute-ramp), [Epoch](https://epoch.ai/data/ai-data-centers/directory/colossus-2). Musk's chip counts: [explainX](https://www.explainx.ai/blog/spacex-colossus-2-1-2-million-blackwell-gpus-gun-range-spam-claimed-vs-verified-2026)

**Cooling (Colossus 2)**
- Mainly dry: 148 air-cooled chillers counted, plus arrays of large fans in "6 x 24" blocks (144 fans each) beside each building, and one array of 66 larger fans. Many rented trailer chillers (138 at Building 1, 148 at Building 2 on 28 Oct 2026) — [Epoch](https://epoch.ai/data/ai-data-centers/directory/colossus-2)

**Power and turbines**
- Permanent plant, Stanton Road, Southaven: **41 gas turbines, about 1.2 GW**, permitted March 2026; upheld 6-1 after a 9-10 Nov 2026 hearing — [Mississippi Free Press, 16 Nov 2026](https://www.mississippifreepress.org/mississippi-regulators-uphold-permit-authorizing-permanent-turbines-at-spacex-southaven-plant/)
- Mix permitted: 17 at 16.48 MW, 16 at 35 MW, 8 at 50 MW — [MLQ†](https://mlq.ai/news/xais-mississippi-power-site-is-permitted-for-41-gas-turbines-including-eight-50-mw-aeroderivative-units/). On 28 Oct 2026 Epoch counted 26 permanent units installed — [Epoch](https://epoch.ai/data/ai-data-centers/directory/colossus-2)
- **Temporary turbines:** 27 (Jan 2026), 46 (May), 60 (Jun), **69 (Jul)**, about 1,775 MW — [Scientific American](https://www.scientificamerican.com/article/spacexais-colossus-data-center-is-fueling-a-massive-backlash/). Agreed order of 30 Jul 2026: all gone by July 2027 — [Wikipedia, citing DCD and Commercial Appeal](https://en.wikipedia.org/wiki/Colossus_(supercomputer)). In use on 30 Nov 2026: 45; planned 21 that week and 12 by end-December, per the mayor — [DeSoto County News, 2 Dec 2026](https://desotocountynews.com/desoto-county-news/southaven-xai-wall-64-foot)
- **Grid:** connected to TVA at 500 kV on 29 Nov 2026. Musk said almost 1 GW; TVA confirmed the connection but not the figure — [TechTimes](https://www.techtimes.com/articles/333211/20261231/musk-says-spacex-runs-12-million-newer-nvidia-chips-quarterly-results-give-no-count.htm)
- **Batteries:** about 1,200 Tesla Megapacks, 4.7 GWh, across Colossus 1 and 2 — [Measured AI](https://measuredai.substack.com/p/spacexsi-compute-ramp). SemiAnalysis says 5.9 GWh is being installed at Colossus 2 alone — [SemiAnalysis, 3 Nov 2026](https://newsletter.semianalysis.com/p/elon-is-doing-it-again-spacex-will). These conflict. They absorb swings of 10-20 MW several times a second — [Measured AI](https://measuredai.substack.com/p/spacexsi-compute-ramp)

**Colossus 1 (3231 Paul R. Lowry Rd / Riverport Rd, Memphis): operating**
- 340 MW IT / 425 MW facility (15 Jun 2026); 150,000 H100, 50,000 H200, 30,000 GB200; wholly rented to Anthropic since May-June 2026; now cooled by evaporative towers only — [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- 785,000 sq ft former Electrolux factory — [Measured AI](https://measuredai.substack.com/p/spacexsi-compute-ramp). First built in 122 days — [SemiAnalysis](https://newsletter.semianalysis.com/p/elon-is-doing-it-again-spacex-will)
- 15 permitted turbines, 247 MW, permit dated 2 Jul 2025, expiring 2 Jan 2027 with no public renewal found by 28 Dec 2026 — [MemphisData](https://memphisdata.org/)

**Water recycling plant**
- $80 million, 13 million gallons a day, groundbreaking Oct 2025, first due autumn 2026 — [WREG†](https://wreg.com/news/local/xai-memphis/xai-holds-ceremony-for-80m-water-recycling-plant/)
- Work stopped, then **resumed in December 2026**; crews preparing foundations; a local water group expects about two more years — [Action News 5, 22 Dec 2026](https://www.actionnews5.com/2026/12/23/construction-resumes-xai-greywater-recycling-plant-southwest-memphis/)

**Disputes**
- NAACP Clean Air Act suit filed 14 Apr 2026 — [MemphisData](https://memphisdata.org/). On 30 Oct 2026 Judge Debra Brown refused to dismiss it and held the turbines are not "mobile sources"; no finding of violation yet — [Mississippi Today†](https://mississippitoday.org/2026/11/02/federal-judge-southaven-data-center-gas-turbines-must-have-air-permits/)
- A permanent turbine exceeded its NOx limit nearly five-fold for several hours on 4 Nov 2026 — [DeSmog, 14 Dec 2026](https://www.desmog.com/2026/12/14/elon-musk-spacexsi-air-pollution-violations-colossus2-ai-data-center/)
- Noise: class action; a $7 million sound wall did little — [Scientific American](https://www.scientificamerican.com/article/spacexais-colossus-data-center-is-fueling-a-massive-backlash/). A **64-ft wall** is planned for late January 2027 — [DeSoto County News](https://desotocountynews.com/desoto-county-news/southaven-xai-wall-64-foot)
- About 5,000-6,000 gallons of propylene glycol coolant spilled, Nov 2026 — [explainX†](https://explainx.ai/blog/spacexai-southaven-propylene-glycol-spill-5000-gallons-mdeq-november-2026)

**Next: Starbase, Texas (under construction)**
- 444 acres near the Port of Brownsville, two buildings, 575 MW IT / 748 MW facility, 35 gas turbines; steel up on Building 1 on 29 Oct 2026; Epoch expects Mar-Jun 2027 — [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv)

### Inferences
- Safe narration: "about 1.2 gigawatts of computing by late October 2026, and the company says it has since roughly doubled the chips."
- Colossus 2 is suburban and mostly converted warehouses. It is a poor visual model for rural America, but the best example of turbines, batteries and fan arrays packed tightly around buildings.

### Gaps
- No independent count after 10 Nov 2026. No confirmation that Gun Range or Spam is running.
- No reliable workforce figure. SemiAnalysis cites about 3,000 workers at peak — [SemiAnalysis](https://newsletter.semianalysis.com/p/spacex-10gw-in-2027-why-its-real).

## 4. Google's largest AI campuses: status, cooling, scale, TPU generations

### Takeaway
Google has many mid-sized campuses rather than one giant. The biggest operating one is Pryor North, Oklahoma (368 MW IT, 6 Sep 2026). Most Google AI buildings still use evaporative cooling towers, unlike nearly everyone else, but its new dry-country projects are air-cooled or closed-loop. Its gigawatt sites (Fort Wayne, Claude in Texas, Cheyenne) are still being built.

### Cited Findings

**Operating** (Epoch estimates; TPU mixes are modelled, not disclosed)

| Campus | IT / facility MW | As of | Buildings | TPU generations | Cooling units |
|---|---|---|---|---|---|
| Pryor North, Oklahoma | 368 / 442 | 6 Sep 2026 | 2 (one is a 315 MW warehouse conversion) | v5p, v5e listed | 64 evaporative towers |
| New Albany, Ohio | 333 / 400 | 18 May 2026 | 4, fifth nearly done | v5e, v5p, v6e | 70 towers |
| Columbus, Ohio | 303 / 364 | 5 Aug 2026 | 4, fifth due Jul 2027 | v5e, v5p, v6e, v7 | 64 towers |
| Bristow, Virginia | 238 / 286 | 20 May 2026 | 3 | v5e-v7 | 40 towers |
| Council Bluffs East, Iowa | 237 / 284 | 7 Jul 2026 | 3 | v5e-v7 | 42 towers |
| Omaha, Nebraska | 237 / 284 | 30 Jun 2026 | 3; 395 / 474 planned Jul 2028 | v5e-v7 | 42 towers |
| Papillion, Nebraska | 237 / 284 | 4 May 2026 | 3 | v4, v5e, v5p | 42 towers |
| Lincoln, Nebraska | 141 / 170 | 12 May 2026 | 1; 283 / 339 planned Oct 2027 | v6e, v7 | 24 towers |
| Mesa, Arizona | 183 / 237 | 15 Aug 2026 | 2 | v5p, v6e | 130 air-cooled chillers |

Sources: [Epoch timeline](https://epoch.ai/data/data_centers/data_center_timelines.csv), [Epoch chips](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv), cooling from individual pages such as [Pryor](https://epoch.ai/data/ai-data-centers/directory/google-pryor-north) and [Mesa](https://epoch.ai/data/ai-data-centers/directory/google-mesa)

**Under construction or just starting**
- **Fort Wayne, Indiana:** first AI building estimated live 1 Dec 2026 (173 MW IT / 207 facility); five AI buildings, 863 / 1,035 MW by Jun 2028. "One of the first sites to use Google's new, larger data center design with expanded cooling"; 30 towers per building — [Epoch](https://epoch.ai/data/ai-data-centers/directory/google-fort-wayne). The campus covers more than 700 acres — [WFYI†](https://www.wfyi.org/news/articles/googles-data-center-what-the-build-could-mean-for-fort-wayne)
- **Cedar Rapids, Iowa:** first building projected live 31 Dec 2026 (145 / 175 MW); 582 / 698 MW by 2029 — [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- **"Goodnight", Claude, Armstrong County, Texas, built by Crusoe for Google:** six buildings, 1,006 MW IT / 1,294 facility projected Oct 2027; none operating at 20 Sep 2026; batteries and a gas plant being added — [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv). Broke ground June 2025; over 5,500 workers daily; direct line to a 265.5 MW wind farm with a second being built; "closed-loop, non-evaporative liquid cooling" — [Crusoe, 28 Sep 2026](https://www.crusoe.ai/resources/newsroom/crusoe-developing-data-center-campus-in-armstrong-county-texas)
- **Cheyenne, Wyoming (was Crusoe/Tallgrass "Project Jade", now "Project Tembo"):** Google bought the unfinished project from Crusoe, confirmed 6 Nov 2026, and plans to invest $17 billion — [TechCrunch](https://techcrunch.com/2026/11/06/crusoe-sells-troubled-wyoming-data-center-project-to-google/). 2.7 GW planned, scalable to 10 GW; 716 acres of former grazing land 8 miles south of Cheyenne; four large data halls plus office, logistics and network buildings; its own gas plant, fuel cells and grid power; completion 2031; nearest house 0.1 miles away — [Cowboy State Daily, 8 Jul 2026](https://cowboystatedaily.com/2026/07/08/google-revealed-as-owner-of-wyomings-largest-data-center-now-project-tembo/). First power targeted late 2027 — [Converge Digest†](https://convergedigest.com/google-acquires-crusoe-wyoming-ai-data-center/)
- **Announced:** a Google/Tenaska project in southeast Nebraska of 1-3 GW, as soon as 2029, not confirmed by Google — [Flatwater Free Press, Mar 2026](https://flatwaterfreepress.org/google-proposes-nebraska-data-center-requiring-more-power-than-all-of-lincoln/)

**Cooling and water**
- Google says it considers water cooling only where local water is "healthy and resilient", and otherwise uses air cooling or recycled water — [Google†](https://blog.google/company-news/outreach-and-initiatives/sustainability/new-water-stewardship-commitments/). About two-thirds of its data centers use evaporative cooling — [Axios, 3 Jun 2026†](https://www.axios.com/2026/06/03/google-pushes-water-standards-data-center-backlash)
- The Wilbarger County, Texas campus (announced Feb 2026) "will use advanced air-cooling technology, limiting water consumption to only critical campus operations like kitchens" — [311 Institute, updated 26 Sep 2026](https://www.311institute.com/googles-new-texas-data-center-will-cool-itself-without-any-water/)
- Three Nebraska sites used about 732 million gallons in 2025, up from 46.6 million in 2022 — [Summerland Advocate-Messenger†, Jul 2026](https://www.summerlandadvocate.com/story/2026/07/15/news/data-centers-can-guzzle-serious-water-as-some-nebraskans-worry-tech-giants-seek-solutions/9612.html)

**TPU generations**
- Ironwood (v7): pods of 9,216 liquid-cooled chips — [Google†](https://blog.google/products/google-cloud/ironwood-tpu-age-of-inference/)
- Eighth generation, TPU 8t (training) and 8i (inference), announced Apr 2026, with fourth-generation liquid cooling — [Google†](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/eighth-generation-tpu-agentic-era/)

### Inferences
- A Google site looks different from an Nvidia site: rows of 14-30 boxy evaporative towers per building with visible steam plumes in winter. Epoch used that vapour to confirm buildings were running.

### Gaps
- Google publishes no MW or TPU count by campus. Epoch itself tags use by Google DeepMind as "speculative". No source found for TPU v8 at a named site. Pryor's chip list had not been updated for its large new building.

## 5. Independent builders' gigawatt sites: status

### Takeaway
No independent builder owned an operating gigawatt AI campus under its own name at the end of 2026, apart from Crusoe's Abilene site, which it built for Oracle and OpenAI. Several headline projects changed hands, paused or slipped in the last two months of the year.

### Cited Findings

| Project | Builder | Status at end-2026 | Key figures | Source |
|---|---|---|---|---|
| Abilene, Texas (Stargate) | Crusoe for Oracle/OpenAI | **Operating**; Oracle declared all eight buildings complete 14 Dec 2026 | 832 MW server load, 455,000 GB200 GPUs, 1.2 GW campus | [TechTimes, 15 Dec 2026](https://www.techtimes.com/articles/332592/20261215/oracle-says-abilene-data-center-done-server-load-832-mw-under-one-gigawatt.htm) |
| Abilene expansion | Crusoe for Microsoft | Under construction | 900 MW, 2 buildings, on-site power and batteries; first building mid-2027 | [Crusoe†](https://www.crusoe.ai/resources/newsroom/crusoe-announces-new-900-mw-ai-factory-campus-in-abilene-texas-to-support-microsoft-ai-infrastructure); Epoch: 672 IT / 941 facility by Nov 2027 ([CSV](https://epoch.ai/data/data_centers/data_center_timelines.csv)) |
| Cheyenne, Wyoming | Crusoe/Tallgrass, now Google | Sale to Google confirmed 6 Nov 2026 (Crusoe's work paused Jun 2026); described as unfinished, current building progress not found | 2.7 GW plan; 10 GW long-term goal | [TechCrunch](https://techcrunch.com/2026/11/06/crusoe-sells-troubled-wyoming-data-center-project-to-google/) |
| Frontier, Shackelford County, Texas | Vantage for Oracle/OpenAI | Under construction; five shells roofed 4 Sep 2026 | 10 buildings, 1,400 IT / 1,960 facility, first about Aug 2027, last Nov 2028 | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| Monarch, Point Pleasant, West Virginia | Nscale | **Paused** 9 Dec 2026 until financing closes (target Q1 2027) | Anthropic to take 460 MW (reported) | [WV MetroNews](https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/); 1.35 GW phase 1, 2,250 acres ([WV MetroNews†](https://wvmetronews.com/2026/12/10/nscales-construction-pause-has-impact-from-mason-county-to-wall-street/)) |
| Project Matador, Amarillo, Texas | Fermi America | Early site work; zero revenue in Q3 2026 | 222 MW lease with TensorWave (Aug 2026); 600 MW power deal with an unnamed hyperscaler (12 Nov 2026), final lease not signed; 17 GW long-term plan | [ABC7 Amarillo†](https://abc7amarillo.com/news/local/fermi-america-signs-six-point-five-billion-dollar-lease-for-worlds-largest-data-center-after-months-of-turmoil-tensorwave-amarillo-texas-carson-county-water-city-council-greg-abbott-audir), [Fermi Q3†](https://finance.yahoo.com/energy/articles/fermi-announces-agreements-investment-grade-120000077.html) |
| Denton, Texas | Core Scientific for CoreWeave | **Operating** | 262 IT / 367 facility MW, 7 buildings, about 100,000 GB200 (1 Sep 2026) | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| Helios, Afton, Texas | Galaxy for CoreWeave | Operating, phase 1 (Epoch estimate) | 132 / 200 MW (30 Aug 2026); 528 / 800 by 2029 | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |
| Ellendale, North Dakota | Applied Digital for CoreWeave | Operating, part | 400 IT / 520 facility planned mid-2027; building 1 is 100 MW | [Epoch](https://epoch.ai/data/data_centers/data_center_timelines.csv) |

- CoreWeave, whole company: over 1.7 GW active and over 4.6 GW contracted on 30 Sep 2026; over 1.85 GW active expected at year-end — [CoreWeave, 10 Nov 2026†](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx)
- Frontier design: 1,200 acres, 3.7 million sq ft, racks of 250 kW and above — [Vantage release†](https://www.businesswire.com/news/home/20250819333311/en); single-storey, closed-loop chillers — [Vantage page†](https://vantage-dc.com/data-center-locations/north-america/shackelford-county-tx) (the page returned an error when opened)
- **Policy:** Texas paused data center permits on 21 Sep 2026 — [Houston Public Media†](https://www.houstonpublicmedia.org/articles/news/energy-environment/2026/09/21/562389/gov-abbott-orders-tceq-to-pause-environmental-permits-for-ai-crytocurrency-data-centers-until-audit-is-complete/) — and resumed reviews by 17 Nov 2026 — [Texas Tribune†](https://www.texastribune.org/2026/11/17/tceq-environmental-data-center-permits-resume/). New York paused new large data centers in July 2026 — [Scientific American](https://www.scientificamerican.com/article/spacexais-colossus-data-center-is-fueling-a-massive-backlash/)

### Inferences
- Older material that calls Cheyenne a Crusoe project, or Monarch an active build, is out of date.

### Gaps
- Epoch's Ellendale row is inconsistent (88 MW shown for two buildings; notes say about 218 MW). Do not use it without checking.
- CoreWeave does not break out MW by campus.

## 6. Ranked table: largest AI data centers in the US by MW and by accelerator count, late 2026

### Takeaway
By independent estimates only two US sites exceed 1 GW of IT power: Colossus 2 (1,246 MW) and New Carlisle (1,037 MW). By physical chip count New Carlisle leads with about 1.04 million Trainium2, but each is far weaker than an Nvidia GPU; by computing power Colossus 2 leads and Abilene is second.

### Cited Findings

**Table A. Operating sites, ranked by IT power.** All from [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv) and [chip counts](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv) unless noted.

| # | Site | IT MW | Facility MW | As of | Accelerators | H100-equiv. |
|---|---|---|---|---|---|---|
| 1 | Colossus 2, Memphis/Southaven (SpaceX/xAI) | 1,246 | 1,680 | 28 Oct 2026 | about 585,000 GB200/GB300 (est.). Company claim 30 Dec: over 1.2 million Blackwells, sites not specified | 1,475,000 |
| 2 | New Carlisle, Indiana (Amazon/Anthropic) | 1,037 | 1,244 | 19 Oct 2026 | about 1,045,000 Trainium2 (est.) | 818,000 |
| 3 | Prometheus, New Albany, Ohio (Meta) | 833 | 1,083 | 30 Nov 2026 | about 381,000 GB200/GB300 (est.) | 962,000 |
| 4 | Abilene, Texas (Oracle/OpenAI, built by Crusoe) | 824; Oracle says 832 | 1,154 | 1 Nov 2026; Oracle 14 Dec 2026 | Oracle: 455,000 GB200; Epoch: about 403,000 | 1,019,000 |
| 5 | Fairwater Atlanta, Georgia (Microsoft) | 636 | 859 | 14 Jun 2026 | about 304,000 GB200 (est.) | 769,000 |
| 6* | QTS Cedar Rapids, Iowa (Meta, reported) | 448 | 627 | 31 Dec 2026, *projected* | about 202,000 GB300 (est.) | 510,000 |
| 7 | Fairwater Wisconsin (Microsoft) | 369 | 442 | 16 Apr 2026 | about 176,000 GB200 (est.) | 446,000 |
| 8 | Pryor North, Oklahoma (Google) | 368 | 442 | 6 Sep 2026 | TPU count not updated | 637,000 |
| 9 | Colossus 1, Memphis (SpaceX, used by Anthropic) | 340 | 425 | 15 Jun 2026 | 230,000 H100/H200/GB200 (company) | 276,000 |
| 10 | New Albany, Ohio (Google) | 333 | 400 | 18 May 2026 | about 576,000 TPUs, mostly small older types (est.) | 324,000 |
| 11 | Columbus, Ohio (Google) | 303 | 364 | 5 Aug 2026 | about 466,000 TPUs (est.) | 332,000 |
| 12 | Canton, Mississippi (Amazon) | 284 | 341 | 4 Jun 2026 | about 327,000 Trainium2 (est.) | 214,000 |
| 13 | Denton, Texas (CoreWeave) | 262 | 367 | 1 Sep 2026 | about 100,000 GB200 (est.) | 253,000 |

Fairwater Wisconsin: Microsoft cut its plan from nine to seven larger buildings in October 2026 ([Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)).
\* Not confirmed operating: on 23 Oct 2026 Epoch still counted none of its buildings as live.
Oracle's Abilene figures: [TechTimes, 15 Dec 2026](https://www.techtimes.com/articles/332592/20261215/oracle-says-abilene-data-center-done-server-load-832-mw-under-one-gigawatt.htm). Musk's claim: [TechTimes, 31 Dec 2026](https://www.techtimes.com/articles/333211/20261231/musk-says-spacex-runs-12-million-newer-nvidia-chips-quarterly-results-give-no-count.htm).

**Table B. By number of accelerators (physical chips).** Same Epoch files and dates.

| # | Site | Chips | Basis |
|---|---|---|---|
| 1 | New Carlisle | about 1,045,000 Trainium2 | Epoch estimate |
| 2 | Colossus 2 | about 585,000 GPUs (28 Oct); up to about 1.17 million if Musk's 30 Dec total less 30,000 at Colossus 1 is all here | Estimate / unverified claim |
| 3 | Google New Albany | about 576,000 TPUs | Epoch model |
| 4 | Google Columbus | about 466,000 TPUs | Epoch model |
| 5 | Abilene | 455,000 GPUs | Oracle statement |
| 6 | Google Papillion | about 447,000 TPUs | Epoch model |
| 7 | Prometheus | about 381,000 GPUs | Epoch estimate |
| 8 | Fairwater Atlanta | about 304,000 GPUs | Epoch estimate |

Google Bristow (about 397,000) and Omaha (about 382,000) would sit between 6 and 7 on the same model. Chip counts across types are not comparable; use H100-equivalents or MW for "largest".

**Table C. Largest under construction or expanding, ranked by planned facility power.** Dates are Epoch projections — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)

| # | Site | Planned IT / facility MW | Live now (IT MW) | Full build estimate |
|---|---|---|---|---|
| 1 | Fairwater Wisconsin (Microsoft) | 2,347 / 2,816 | 369 | Mar 2030 |
| 2 | Hyperion, Richland Parish, Louisiana (Meta) | 2,064 / 2,786 | 0 | Dec 2029 |
| 3 | Stargate New Mexico (Oracle/OpenAI) | 1,750 / 2,450 | 0 | Dec 2028 |
| 4 | Colossus 2 | 1,776 / 2,395 | 1,246 | Mar 2027 |
| 5 | New Carlisle | 1,925 / 2,310 | 1,037 | Mar 2028 |
| 6 | Stargate Shackelford (Vantage) | 1,400 / 1,960 | 0 | Nov 2028 |
| 7 | Prometheus | 1,421 / 1,848 | 833 | Sep 2027 |
| 8 | QTS Cedar Rapids | 1,133 / 1,587 | see Table A | Nov 2027 |
| 9 | Stargate Michigan | 988 / 1,383 | 0 | Dec 2028 |
| 10 | Stargate Wisconsin | 902 / 1,300 | 0 | Dec 2028 |
| 11 | Goodnight, Claude, Texas (Google/Crusoe) | 1,006 / 1,294 | 0 | Oct 2027 |
| 12 | Stargate Milam, Texas | 857 / 1,200 | 0 | Dec 2028 |
| 13 | Fort Wayne (Google) | 863 / 1,035 | 173 | Jun 2028 |
| 14 | Ridgeland, Mississippi (Amazon) | 840 / 1,008 | 228 | Sep 2028 |

- Not in Epoch's list, company or press plans only: Google Cheyenne 2.7 GW, Nscale Monarch 1.35 GW (paused), Riot/Anthropic Corsicana 910 MW, Amazon GW Ranch up to 5 GW of generation (sources in sections 1, 2, 4 and 5). Meta describes Hyperion as growing to 5 GW — [Meta†](https://www.meta.com/actions/building-louisiana/)

### Inferences
- The gap between ranks 1 and 2 (about 20%) is well inside Epoch's stated error, so "the two largest" is safer than "the largest" unless the SpaceX claim is confirmed.
- Of the top sites, New Carlisle and Abilene are the ones in genuinely rural or small-town settings.

### Gaps
- No site has a public meter reading. Oracle's 832 MW is the only operator-stated IT load here for a complete campus.
- Prometheus is a patchwork across a business park, partly leased, so calling it one "site" is a judgement.

## 7. What the newest designs share, and what defines a "latest generation" site

### Takeaway
A late-2026 frontier site is a row of 4-10 near-identical, mostly single-storey halls of about 100-250 MW IT each, liquid-cooled at the chip, rejecting heat through dry equipment with almost no water use, with its own substation, often its own gas plant, and a large battery yard. Amazon (outside air) and Google (evaporative towers) are the main exceptions.

### Cited Findings

**Building block size** (MW per building calculated from [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv))

| Site | IT MW per building | Floor area per building |
|---|---|---|
| New Carlisle (2025-26) | 57-64 | 216,000 sq ft ([Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)) |
| Abilene (2025-26) | 103 | about 500,000 sq ft (4 million / 8, [DCD†](https://www.datacenterdynamics.com/en/news/oracle-completes-openais-abilene-stargate-campus-in-texas-ahead-of-schedule/)) |
| Shackelford (2027-28) | 140 | about 370,000 sq ft (3.7 million / 10) |
| Google Cedar Rapids / Fort Wayne (2026) | 145 / 173 | not found |
| Fairwater Atlanta (2025-26) | about 160 | two-storey |
| Lake Mariner CB-4 (Dec 2026) | 168, in four 42 MW halls | 330,000 sq ft ([TeraWulf](https://investors.terawulf.com/news-events/press-releases/detail/151/terawulf-delivers-168-mw-ai-data-center-at-lake-mariner-increasing-average-annual-run-rate-lease-revenue-to-approximately-500-million)) |
| Goodnight, later buildings (2027) | 200 | not found |
| River Bend (2027) | 245, in four halls | not found |
| Starbase (2027) | 288 | not found |
| Crusoe Abilene for Microsoft (2027) | 336 | not found |
| Fairwater Wisconsin (2026) | 369 | two-storey |

**Storeys**
- Single-storey is the norm: Hubbard, Gun Range, Shackelford, 8 of Amazon's 14 new New Carlisle buildings (sources above).
- Microsoft is the main two-storey builder, to shorten cables between racks; 140 kW per rack and 1,360 kW per row — [Microsoft, 12 Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/). Amazon is adding 6 two-storey buildings at New Carlisle — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)

**Cooling**
- Closed loop with dry rejection: Fairwater "reuses the liquid continuously after the initial fill with no evaporation" — [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/); Goodnight "closed-loop, non-evaporative" — [Crusoe](https://www.crusoe.ai/resources/newsroom/crusoe-developing-data-center-campus-in-armstrong-county-texas)
- Equipment counts for modelling: Abilene 640 Airedale free-cooling chillers (80 per building) — [Epoch](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene); Fairwater Atlanta 672 air-cooled chillers — [Epoch](https://epoch.ai/data/ai-data-centers/directory/microsoft-fairwater-atlanta); Denton 167 — [Epoch](https://epoch.ai/data/ai-data-centers/directory/coreweave-denton-tx); Hyperion projected 432 chillers and 224 dry coolers — [Epoch](https://epoch.ai/data/ai-data-centers/directory/meta-hyperion)
- Next step: Nvidia Vera Rubin racks accept 45°C water, which reduces chiller use — [Nvidia, 24 Aug 2026](https://developer.nvidia.com/blog/maximizing-ai-factory-performance-per-watt-with-nvidia-dsx-maxlps/)

**Rack power**
- GB200 about 125 kW and GB300 about 136 kW provisioned — [Nvidia, Aug 2026](https://developer.nvidia.com/blog/maximizing-ai-factory-performance-per-watt-with-nvidia-dsx-maxlps/). Vera Rubin about 187-227 kW — [AM Compute†](https://www.amcompute.com/insights/vera-rubin-power-and-cooling). Amazon Trainium2 about 27 kW — [Measured AI](https://measuredai.substack.com/p/aws-new-carlisle-data-center-campus)
- 800-volt DC supply for racks up to 1 MW is planned from 2027 — [Nvidia†](https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/)

**On-site power and batteries**
- More than 100 on-site gas plants announced for US data centers, over 115 GW, but only 4.9 GW operating and 15.8 GW under construction (Oct 2026) — [MIT Technology Review, 24 Nov 2026](https://www.technologyreview.com/2026/11/24/1149622/data-centers-natural-gas/)
- Batteries smooth the rapid load swings of training: Fairwater, Colossus, Goodnight (sources above). Fairwater Atlanta relies on strong grid power and skips on-site generation and UPS for its GPUs — [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)

**Speed**
- Under 12 months from first steel for CB-4 (TeraWulf, above); about 7 months for Minihard ([Measured AI](https://measuredai.substack.com/p/spacexsi-compute-ramp)); a typical site takes 31 months from first works to 100 MW IT — [FourWeekMBA on Epoch data†](https://fourweekmba.com/how-long-does-it-take-to-build-an-ai-data-center/)

### Inferences
- **Suggested composite for the 3D model (a design choice, not a real site):** flat farmland, about 1,000 acres; 8 single-storey white halls of about 150 MW IT each (about 1.2 GW IT, 1.6 GW facility); 350,000-500,000 sq ft each; long rows of air-cooled chillers or dry coolers down both sides; rows of diesel or gas backup units; a 345 kV or 500 kV substation; a battery yard; a gas turbine plant; a construction zone with the next phase.
- Three visual families to choose between: Nvidia dry-cooled (chillers and fans everywhere), Amazon (plain sheds and diesels), Google (steaming towers). The first is the trend and fits "latest generation" best.
- Generation markers: 2024-25 = about 60-100 MW buildings and GB200 or Trainium2; 2026 = 100-170 MW buildings and GB300 or TPU v7; 2027 = 140-340 MW buildings, Vera Rubin, warmer water, 800-volt DC.

### Gaps
- Building lengths, widths and heights are rarely published. New Carlisle (35-39 ft) is the only height found here. Site plans in Texas permits (Abilene, Goodnight, Hubbard) should give real dimensions and were not opened.
- Rubin-based sites: none confirmed operating in the US in these sources.
