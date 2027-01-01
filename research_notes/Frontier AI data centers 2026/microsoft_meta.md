# Microsoft Fairwater and Meta Prometheus, Hyperion and other campuses (state at 31 December 2026)

Conventions used in these notes:
- **[OP]** operating, **[UC]** under construction, **[AN]** announced, proposed or approved only.
- "Epoch" means Epoch AI's Frontier Data Centers files, downloaded 31 Dec 2026. Its MW and GPU counts are *estimates* from satellite images and permits, not company figures.
- "IT MW" is power reaching the computers. "Facility MW" adds cooling and losses.
- "(my measurement)" means I scaled it off a dated satellite image or site plan. Treat these as about ±10%.
- "(summary only)" means I saw the fact in a search summary or tracker page and did not open the original article.
- Trackers such as datacentercensus.com and the MeasuredAI newsletter are secondary sources. I used them where the primary was blocked, and say so.

## 1. What is operating, under construction and only announced?

### Takeaway
At the end of 2026 Microsoft has one Fairwater facility running in Wisconsin and two pairs of buildings running near Atlanta. Meta's Prometheus is partly running, while Hyperion, El Paso and Lebanon have no operating computing capacity.

### Cited Findings

| Site | Status, Dec 2026 | Capacity now (Epoch estimate) | Plan |
|---|---|---|---|
| Fairwater Wisconsin, Mount Pleasant | [OP] 1 facility since Apr 2026; [UC] second, due 2028; [AN/early UC] 7 more in Area 2, 6 in Area 4 | 369 IT MW / 442 facility MW | Epoch: 2,347 IT / 2,816 facility MW by Mar 2030 |
| Fairwater Atlanta, Fayetteville GA | [OP] 2 pairs (4 buildings): Oct 2025 and about Jun 2026 | 636 IT / 859 facility MW | Shares a QTS campus of 13 entitled buildings |
| Meta Prometheus, New Albany OH | [OP in part], still growing | 833 IT / 1,083 facility MW at 30 Nov 2026 | Epoch: 1,421 IT / 1,848 facility MW by Sep 2027 |
| Meta Hyperion, Holly Ridge LA | [UC] | 0 | Meta: 5 GW |
| Meta El Paso TX | [UC] | 0 | 1 GW, first capacity 2028 |
| Meta Lebanon IN | [UC] | 0 | 1 GW, first phase late 2027 or early 2028 |

- Epoch figures in the table — [Epoch timelines CSV](https://epoch.ai/data/data_centers/data_center_timelines.csv), [Epoch sites CSV](https://epoch.ai/data/data_centers/data_centers.csv)
- Epoch ranks Prometheus (833 IT MW) and Fairwater Atlanta (636 IT MW) among the largest AI sites. For comparison it gives Colossus 2 at 1,246, Anthropic-Amazon New Carlisle at 1,037 and Stargate Abilene at 824 — [Epoch data centers page](https://epoch.ai/data/data-centers)

### Inferences
- "Gigawatt" claims by either company are mostly plans. No single Fairwater or Meta *building* is a gigawatt. The largest single facility here (Fairwater Wisconsin 1) is about 0.37 GW of IT load.

### Gaps
- Neither company publishes measured load. All "current MW" figures are outside estimates.

## 2. Microsoft Fairwater Wisconsin (Mount Pleasant): status, size and layout

### Takeaway
This is the best-documented site, and the best basis for the 3D model. A near-square two-storey GPU hall sits between two huge fields of 20-foot fans, with a utility plant and walled substation to the west and a very long low storage building to the east. It started up in April 2026 and was declared fully operational on 23 June 2026.

### Cited Findings

**Status and dates**
- [OP] Equipment came online in April 2026. Microsoft announced completion and full operation on 23 June 2026, after nearly 10,000 construction workers over two years — [Microsoft Source, 23 Jun 2026](https://news.microsoft.com/source/2026/06/23/microsoft-completes-construction-on-first-datacenter-facility-in-mount-pleasant-wisconsin/)
- It finished about 6.5 weeks ahead of Microsoft's internal schedule. Peak workforce was over 3,000 — [Racine County Eye, 24 Jun 2026](https://racinecountyeye.com/2026/06/24/microsoft-fairwater-datacenter/)
- About 550 full-time employees and vendors at opening, rising to about 800 when the second facility opens in 2028. Most are operations technicians, plus security, janitorial and food service — [Racine County Eye, 24 Jun 2026](https://racinecountyeye.com/2026/06/24/microsoft-fairwater-datacenter/)
- Earthworks began 8 Sep 2023. Walsh Construction was lead contractor, and steel piling began Nov 2023 — [Racine County EDC](https://rcedc.org/microsoft-in-racine-county/)
- [UC] Second facility (buildings MKE16 and MKE17, next door to the west), due 2028. By 23 Oct 2026 its roof was complete and about 162 of 172 fans were installed — [Microsoft Source](https://news.microsoft.com/source/2026/06/23/microsoft-completes-construction-on-first-datacenter-facility-in-mount-pleasant-wisconsin/); [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- Epoch thinks the wait to 2028 is probably about power supply, since new gas plants at Oak Creek and Paris only arrive in 2027–28 — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)

**Construction quantities for the first facility (Microsoft, 18 Sep 2025)**
- 315 acres; three buildings; 1.2 million sq ft under roof
- 46.6 miles of deep foundation piles
- 26.5 million pounds of structural steel
- 120 miles of medium-voltage underground cable
- 72.6 miles of mechanical piping
- Storage systems five football fields long
- 172 cooling fans, each 20 feet across; described as the second largest water-cooled chiller plant on the planet
- All of the above — [Official Microsoft Blog, 18 Sep 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)
- Enough fibre to wrap around the planet four times — [Microsoft On the Issues, 18 Sep 2025](https://blogs.microsoft.com/on-the-issues/2025/09/18/made-in-wisconsin-the-worlds-most-powerful-ai-datacenter/)
- Investment: $3.3 billion for the first facility plus $4 billion for the second, over $7 billion — [Microsoft On the Issues, 18 Sep 2025](https://blogs.microsoft.com/on-the-issues/2025/09/18/made-in-wisconsin-the-worlds-most-powerful-ai-datacenter/)

**Buildings and their codes**
- The facility is two data centre buildings (MKE03, MKE04), an administration building (ADMIN) and a Central Utility Plant (CUP), together described as 337.6 MW (Dec 2023 bid listing) — [Racine County EDC](https://rcedc.org/microsoft-in-racine-county/)
- MKE03 is the GPU hall: two storeys, about 750,000 sq ft, 294.4 MW. MKE04 is the processor and storage building: about 300,000 sq ft, 43.2 MW. The CUP holds the chillers — [MeasuredAI (secondary)](https://measuredai.substack.com/p/microsoft-fairwater-wisconsin-data-centers)
- Heights in the approved 2023 site plan: 61.5 ft and 26.5 ft. The plan also had a 30-ft wall at the south-eastern end to screen cooling equipment and cut noise — [DCD, 2023 (summary only)](https://www.datacenterdynamics.com/en/news/microsoft-gets-approval-for-site-plan-at-1bn-mount-pleasant-data-center/)
- Epoch measured the main rectangle of the GPU hall at 263,263 sq ft per floor and counted 172 fans, matching Microsoft's number — [Epoch Wisconsin calculation sheet](https://docs.google.com/spreadsheets/d/1g7gxs7MsB-p7p8MfhUElqZZqnePmImpbfqCX1d-S5NU/edit?usp=sharing)

**Site plan, as drawn on Microsoft's own June 2026 open-house boards (Area 3B)**
- From west to east: a large rectangular substation; the CUP; MKE03; a car park; then MKE04 running north–south along the east side — [Microsoft boards PDF, June 2026, p.15](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)
- Two large cooling yards lie north and south of MKE03 and the CUP. Storm ponds sit to the north, north-west, east and south. The gatehouse and entrance are at the north-east, off 90th Street — [same PDF, p.15](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)
- The second facility (Area 3A) is a mirror image: MKE17 (long, narrow) on the west, MKE16 with its CUP attached in the middle, substation on the east, cooling yards north and south. The plan also shows round tanks at two corners of the CUP — [same PDF, p.14](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)
- Rough sizes (my measurement from the March 2024 satellite image and the site plan): MKE04 about 500 m × 60 m; MKE03 about 170–190 m × 145–150 m; CUP about 80 m × 145 m; substation about 200 m × 420 m — [Esri World Imagery, 11 Mar 2024](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer); [boards PDF](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)

**Power and GPUs**
- Epoch estimate: 369 IT MW, 442 facility MW, about 176,000 GB200 GPUs — [Epoch chip quantities CSV](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv)
- MeasuredAI says more than 150,000 GB200 GPUs, and a 450 MW first-phase load in state regulator records — [MeasuredAI (secondary)](https://measuredai.substack.com/p/microsoft-fairwater-wisconsin-data-centers)
- Microsoft says only "hundreds of thousands" of NVIDIA GPUs — [Official Microsoft Blog, 18 Sep 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)
- Unlike Atlanta, Wisconsin has diesel backup: 40 emergency generators and two fire pumps for the first facility, per a 2024 state permit — [WPR, 15 Nov 2024, via Datacentercensus](https://datacentercensus.com/dc/fairwater-mount-pleasant-wi)
- Generators are tested for much less than 24 hours a year each and have catalytic exhaust treatment that cuts nitrogen oxides by more than 90% — [boards PDF, p.23](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)
- We Energies is the supplier. WEC Energy expects 2.6 GW of new demand from Microsoft — [Racine County Eye, 24 Jun 2026](https://racinecountyeye.com/2026/06/24/microsoft-fairwater-datacenter/). A December 2026 investor update raised this to 3.2 GW through 2031 — [cited in Epoch's sheet](https://docs.google.com/spreadsheets/d/1g7gxs7MsB-p7p8MfhUElqZZqnePmImpbfqCX1d-S5NU/edit?usp=sharing)

**Water**
- More than 90% of capacity uses a sealed loop filled once in construction, with no evaporation loss. The remaining 10% (ordinary servers) uses outside air and switches to water only on the hottest days — [Official Microsoft Blog, 18 Sep 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)
- The outside-air part needs water above 85°F, less than 5% of the year — [boards PDF, p.25](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)
- About 2.8 million gallons a year for phase one and 8.4 million at full build — [MeasuredAI (secondary)](https://measuredai.substack.com/p/microsoft-fairwater-wisconsin-data-centers); the 2.8 million figure also appears in the Milwaukee Journal Sentinel's headline, 17 Sep 2025 (page blocked to me) — [Journal Sentinel](https://www.jsonline.com/story/money/business/2025/09/17/microsoft-project-to-use-2-8-million-gallons-of-lake-michigan-water/86199455007/)

**Expansion**
- [AN] Jan 2026: village approved up to 15 more data centres, nearly 9 million sq ft, and three substations — [w.media, 27 Jan 2026, via Datacentercensus](https://datacentercensus.com/dc/fairwater-mount-pleasant-wi)
- [early UC] Oct 2026: the Durand Avenue part (Area 2) was cut from nine buildings to seven larger ones, with floor area rising from about 5.2 to over 5.8 million sq ft, plus two substations — [WPR, 15 Oct 2026](https://www.wpr.org/news/microsoft-fewer-data-centers-sprawling-mount-pleasant-campus). The board approved it on 26 Oct 2026 — [Datacentercensus, citing village minutes](https://datacentercensus.com/dc/fairwater-mount-pleasant-wi)
- These are single-storey, unlike Fairwater 1 — [Daily Reporter, 12 Oct 2026 (summary only)](https://dailyreporter.com/2026/10/12/microsoft-revises-mount-pleasant-data-center-plans/)
- First four Area 2 buildings planned for late 2028, the rest through 2028–30 — [boards PDF, p.18](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)
- [AN] 9 Dec 2026: Microsoft plans to convert a 450,000 sq ft warehouse on 70 acres in Sturtevant, with a sound wall — [WPR, 9 Dec 2026](https://www.wpr.org/news/microsoft-plans-retrofit-sturtevant-warehouse-data-center)
- [AN] 14 Dec 2026: Microsoft proposes cutting the expansion's 3 MW diesel generators from 146 to 50, after a court ruling brought in stricter ozone rules — [WPR, 14 Dec 2026](https://www.wpr.org/news/microsoft-diesel-generators-mount-pleasant-data-centers)
- Microsoft owns 1,575 acres in Mount Pleasant — [Racine County EDC](https://rcedc.org/microsoft-in-racine-county/). MeasuredAI says more than 2,000 acres in all — [MeasuredAI](https://measuredai.substack.com/p/microsoft-fairwater-wisconsin-data-centers)
- Nadella said Wisconsin alone will scale to two gigawatts — [Satya Nadella on X, Oct 2025](https://x.com/satyanadella/status/1983670343098315127)

### Inferences
- The "water-cooled chiller plant" and "no evaporation" claims fit together if the chillers sit indoors in the CUP and give up their heat to a sealed loop that the 172 outdoor fans cool, like giant car radiators. Microsoft does not spell this out.
- 172 fans over two yards is 86 per yard. The June 2026 photograph shows each yard as two long parallel decks, each about two fans wide, which gives rows of about 21 or 22.
- The 61.5 ft height must be the two-storey GPU hall and 26.5 ft the single-storey storage building. The source does not assign them.

### Gaps
- No published height for the CUP, fan decks or generator stacks.
- MW figures conflict (337.6 MW bid listing; 369 or 442 MW Epoch; 450 MW regulator). They probably measure different things, so quote one with its label.
- Wages and the share of jobs going to local people are undisclosed (Racine County Eye).

## 3. Microsoft Fairwater Atlanta (Fayetteville, Georgia): status, size and layout

### Takeaway
Two Fairwater pairs are running on a wooded campus owned by the developer QTS. It is the larger operating Fairwater today, uses ground-mounted air-cooled chillers instead of giant fans, and by Microsoft's account has no on-site generators or battery-backup rooms for its GPUs.

### Cited Findings
- [OP] Began operating October 2025, as the second Fairwater — [Microsoft Source feature, 12 Nov 2025](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)
- Epoch: first pair operating by 14 Oct 2025 (321 IT MW); all four buildings by 14 Jun 2026 (636 IT MW, 859 facility MW, about 304,000 GB200 GPUs, an estimate) — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv), [Epoch chips](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv)
- Address: 1435 Highway 54 West, Fayetteville. Epoch lists Microsoft as owner ("confident") and OpenAI and Microsoft as users ("likely") — [Epoch sites CSV](https://epoch.ai/data/data_centers/data_centers.csv). MeasuredAI disagrees on ownership (next line)
- QTS (owned by Blackstone) owns the land and buildings, and Microsoft leases. Campus is 928 acres: 615 main plus 313 east — [MeasuredAI (secondary)](https://measuredai.substack.com/p/microsoft-fairwater-atlanta-data-center)
- Each pair is a two-storey GPU building of 671,200 sq ft plus a processor/storage building of 385,000 or 440,000 sq ft. The four total about 2.17 million sq ft — [MeasuredAI](https://measuredai.substack.com/p/microsoft-fairwater-atlanta-data-center)
- The whole QTS campus is entitled to 13 buildings and 6.18 million sq ft. Five more on the main campus are [UC], and four on the east campus are [AN] — [MeasuredAI](https://measuredai.substack.com/p/microsoft-fairwater-atlanta-data-center). It is not confirmed that Microsoft will take them — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- About 8,000 workers a day at peak — [MeasuredAI](https://measuredai.substack.com/p/microsoft-fairwater-atlanta-data-center)
- Chillers, counted by Epoch from satellite: 222 large air-cooled chillers with 20 fans each at each GPU building, plus 120 and 108 smaller 8-fan chillers at the two storage buildings — [Epoch Atlanta sheet](https://docs.google.com/spreadsheets/d/1XeruHu2ES3UsSrsAU3HSMkk5zwzFOQzxQE9pQ_fuEUw/edit?usp=sharing)
- Cooling loop: first fill equals what 20 homes use in a year, and is designed to last six years or more — [Official Microsoft Blog, 12 Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- Power: Microsoft chose the site for resilient grid power, so its GPU fleet does without on-site generation, UPS systems and dual-corded distribution, aiming for 99.99% availability at the cost of 99.9% — [Official Microsoft Blog, 12 Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- Big training jobs make power demand swing. Microsoft answers with filler workloads, power limits enforced by the GPUs, and on-site energy storage — [same Microsoft post](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)

**Layout seen from above (my reading of a 25 Oct 2025 image, 7 cm resolution)**
- GPU hall about 137 m × 225 m, with a bright white roof, a lower office block at the south end and a car park in front. That footprint over two floors is about 663,000 sq ft, which matches the 671,200 sq ft figure — [Esri World Imagery / Nearmap, 25 Oct 2025](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)
- Chiller yards on both long sides. Each has about seven to ten parallel ranks of tan chillers on pale gravel, each rank about 85–90 m long, with white tanks and equipment cabins at the inner end and strips of grass between — same image
- Overhead pipe bridges cross the perimeter road to the hall at two points per side. Dozens of dark electrical units stand tight against both long walls, with red runs leading to the building — same image
- Substation to the east. The storage building lies across the south, about 350 m long, with ranks of chillers on its roof and more on its north side. Dense woodland surrounds everything, and storm ponds sit at the corners — same image

### Inferences
- The building is quoted by all outside sources as the QTS Fayetteville campus. Microsoft's own posts say only "Atlanta".
- "No generators" applies to the GPU fleet. The storage buildings and life-safety systems may still have some. The image shows large container-like units at the north end of the hall that I cannot identify.

### Gaps
- No published height for the Atlanta buildings.
- Numbering conflicts: Epoch calls the southern pair Buildings 1–2, while MeasuredAI says the first pair live was DC-9/DC-10. Say "southern pair" and "northern pair".

## 4. The Fairwater design: two storeys, racks, cooling, network and newer sites

### Takeaway
Fairwater stacks GPUs on two floors because light and electricity take time to travel, so shorter cables make one big computer faster. Each liquid-cooled rack holds 72 GPUs and draws about 140 kW.

### Cited Findings
- Why two storeys: racks are placed in three dimensions to shorten cables, improving latency, bandwidth, reliability and cost — [Official Microsoft Blog, 12 Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- It made cable and coolant routing and the weight of the upper floor harder — [Microsoft Source feature](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)
- About 140 kW per rack and 1,360 kW per row; up to 72 Blackwell GPUs per rack; 1.8 TB/s between GPUs in a rack; over 14 TB pooled memory; 800 Gbps links between racks — [Official Microsoft Blog, 12 Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- 865,000 tokens a second per rack — [Official Microsoft Blog, 18 Sep 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/). Note: Racine County Eye reports this as the whole site's figure, and adds that it has no independent check — [Racine County Eye](https://racinecountyeye.com/2026/06/24/microsoft-fairwater-datacenter/)
- Epoch's reading of the Wisconsin blueprints: 128 rows of racks on each of two floors, not counting a central core — [Epoch Wisconsin sheet](https://docs.google.com/spreadsheets/d/1g7gxs7MsB-p7p8MfhUElqZZqnePmImpbfqCX1d-S5NU/edit?usp=sharing)
- Inside Atlanta, as Microsoft's captions describe it: rows of racks joined overhead by many cables, and dense white and green cables inside the racks — [Microsoft Source feature](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)
- AI WAN: 120,000 miles of dedicated fibre, up more than 25% in a year, linking Wisconsin, Atlanta and other sites so one training job can span them — [Microsoft Source feature](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)
- Microsoft calls the Wisconsin cluster ten times faster than the fastest supercomputer of its day (2025) — [Official Microsoft Blog, 18 Sep 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/). It is not on the TOP500 list, so the claim is unverified — [Racine County Eye](https://racinecountyeye.com/2026/06/24/microsoft-fairwater-datacenter/)

**Newer Microsoft sites**
- I found no third US campus that Microsoft has publicly named Fairwater. Its 2025 post also named similar AI sites at Narvik, Norway, and Loughton, UK — [Official Microsoft Blog, 18 Sep 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/)
- [UC, possibly OP] Narvik (built by Nscale): Epoch *assumes* two buildings (92 IT MW, 124 facility MW) were running by 31 Dec 2026, but has no confirmation — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- [UC] Abilene, Texas: two Crusoe-built buildings for Microsoft beside Stargate, 470 facility MW each, due Sep and Nov 2027 — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- [AN] Kenosha, Wisconsin: about 240 acres, roughly 8 miles from Mount Pleasant — [WPR, 15 Oct 2026](https://www.wpr.org/news/microsoft-fewer-data-centers-sprawling-mount-pleasant-campus)

### Inferences
- 1,360 kW per row at 140 kW per rack is about **10 racks per row**.
- 256 rows × about 10 racks × 72 GPUs is about 184,000 GPUs, and 256 × 1.36 MW is about 348 MW. Both sit close to Epoch's independent estimates (176,000 GPUs and 369 IT MW). So "128 rows per floor, about 10 GPU racks per row" is a sound basis for the interior model, and should be described as an estimate.

### Gaps
- Microsoft has not published racks per row, rows per hall or halls per floor.
- Exact GPU counts per site are not disclosed.

## 5. Meta Hyperion (Holly Ridge, Richland Parish, Louisiana)

### Takeaway
Hyperion is the biggest plan of all at 5 GW, but nothing was computing there at the end of 2026. The first buildings are roofed and having cooling fitted, and regulators approved seven more gas plants for it on 16 December 2026.

### Cited Findings

**Status and size**
- [UC] Groundbreaking Dec 2024. On 13 Jul 2026 Meta raised the plan to 5 GW and over $50 billion — [Meta Data Centers, 13 Jul 2026](https://datacenters.atmeta.com/2026/07/deepening-our-investment-in-richland-parish-louisiana/)
- Earlier figures, now out of date: $10 billion and 2 GW (Dec 2024); $27 billion (Oct 2025) — [KRVS](https://www.krvs.org/louisiana-news/2026-07-14/meta-is-investing-40b-more-to-expand-richland-parish-data-center-project), [Wikipedia](https://en.wikipedia.org/wiki/Hyperion_Data_Center)
- About 2 GW by 2030 and the full 5 GW around 2032 — [Wikipedia, citing Meta's July 2026 update](https://en.wikipedia.org/wiki/Hyperion_Data_Center). Meta said in Sep 2025 that it would start coming online in 2028 — [Engineering at Meta, 29 Sep 2025](https://engineering.fb.com/2025/09/29/data-infrastructure/metas-infrastructure-evolution-and-the-advent-of-ai/)
- Land: 3,650 acres (2,250 plus 1,400 bought at the end of 2025) — [Datacentercensus, citing DCD and Fortune](https://datacentercensus.com/dc/meta-hyperion-richland-parish-la). WWNO says 3,200 acres at completion — [WWNO, 15 Dec 2026](https://www.wwno.org/local-regional-news/2026-12-15/they-are-flying-metas-louisiana-data-center-turns-rural-roads-into-a-danger-zone)
- Floor area: nearly 10 million sq ft for the expanded plan, up from about 4 million — [Datacentercensus, citing Louisiana Economic Development](https://datacentercensus.com/dc/meta-hyperion-richland-parish-la)
- Building count: nine in the original 2 GW layout — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv); 11 per [IEEE Spectrum](https://spectrum.ieee.org/5gw-data-center). No count is published for the 5 GW plan
- Epoch's breakdown of the original campus, partly from S&P ratings papers: Building 1 is a 120 MW networking building; Buildings 2–5 are about 396 IT MW each; Buildings 6–9 about 90 IT MW each; 2,064 IT MW in total — [Epoch Hyperion sheet](https://docs.google.com/spreadsheets/d/1gd_FIawlBoKuPhkPnNGh56yeuWUSa5wQnn2US9FO_Bw/edit?usp=sharing)
- Progress at 19 Sep 2026: Buildings 1–3 complete with cooling nearly installed; 5, 6 and 7 roofed or nearly so; 4 and 8 under way; 9 outlined — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- GPUs: none installed per Epoch. It projects about 697,000 Rubin GPUs at 2 GW by the end of 2029 (estimate) — [Epoch chips](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv)

**Cooling and water**
- A sealed loop carries a glycol mix through the halls, and dry cooling removes the heat for most of the year — [Meta Richland Parish page](https://datacenters.atmeta.com/richland-parish-data-center/)
- Counted or estimated from satellite: about 430 air-cooled chillers with 16 fans each, and about 220 dry coolers, each covering around 50 m² of ground — [Epoch Hyperion sheet](https://docs.google.com/spreadsheets/d/1gd_FIawlBoKuPhkPnNGh56yeuWUSa5wQnn2US9FO_Bw/edit?usp=sharing)
- Backup: 31 emergency diesel generators, plus 44 gas-fired water boilers added to the permit in June 2026 — [Datacentercensus, citing Louisiana Illuminator](https://datacentercensus.com/dc/meta-hyperion-richland-parish-la)

**Power**
- First three Entergy gas plants approved Aug 2025: 2.26 GW, two beside the site and one in south-east Louisiana — [IEEE Spectrum](https://spectrum.ieee.org/5gw-data-center). The two on site total 1,508 MW and are due by the end of 2028 — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- [AN] 16 Dec 2026: regulators voted 4–1 for seven more gas plants of about 5.3 GW, three batteries and over 250 miles of lines, at $16 billion. Meta is bound to 20 years of minimum payments and contributes over $4 billion — [Utility Dive, Dec 2026](https://www.utilitydive.com/news/louisiana-psc-approves-52-gw-entergy-gas-plants-for-meta-data-center-campu/886172/)
- When complete it would draw about 4,500 MW, roughly four times New Orleans' summer peak — [WWNO, 16 Dec 2026](https://www.wwno.org/economy/2026-12-16/louisiana-psc-approves-7-new-gas-plants-to-power-metas-hyperion-data-center-in-4-1-vote)

**People**
- Over 7,500 workers at peak and about 1,000 permanent roles. Contractors are Turner, DPR and Mortenson. $1.6 billion in contracts has gone to Louisiana firms — [Meta, 13 Jul 2026](https://datacenters.atmeta.com/2026/07/deepening-our-investment-in-richland-parish-louisiana/)
- At least 5,000 temporary workers in a parish of about 20,000 people — [IEEE Spectrum](https://spectrum.ieee.org/5gw-data-center)

### Inferences
- Any Hyperion scene set "today" should show construction. The finished campus exists only in Meta's renderings.

### Gaps
- Meta has not published a water-use figure for the 5 GW campus. Numbers in circulation (about 1.5 million gallons a day; up to 1 billion a year) come from trackers I could not trace to a primary source.

## 6. Meta Prometheus (New Albany, Ohio), including the tents and on-site gas

### Takeaway
Prometheus is not one building. It is a cluster spread over Meta's old campus, new halls, rented halls and rows of large fabric "rapid deployment structures", several fed by their own gas plants. Much of it was running by December 2026.

### Cited Findings

**What it is**
- Meta says it is now hundreds of thousands of GPUs across connected buildings, aiming for about 1 million. Phase 1 is complete and trained its Muse models. Two years earlier the site was a conventional data centre serving web traffic — [Engineering at Meta, 19 Oct 2026](https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/)
- 740 acres in New Albany's business park — [Spectrum News, 7 Oct 2026](https://spectrumnews1.com/oh/toledo/news/2026/10/07/ohio-board-hears-concerns-over-proposed-new-albany-data-center-power-plant)
- Epoch at 30 Nov 2026: 19 buildings operating, 833 IT MW, 1,083 facility MW, about 84,000 GB200 and 297,000 GB300 GPUs (estimates). The count includes halls leased from QTS and EdgeConneX — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv), [Epoch chips](https://epoch.ai/data/data_centers/data_centers_chip_quantities.csv)
- Racks: 120 kW for a two-rack GB200 pair; 135 kW for a GB300 rack; over 170 kW for the coming Vera Rubin rack — [Engineering at Meta, 19 Oct 2026](https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/)
- The tents and older buildings use air-assisted liquid cooling; purpose-built halls use facility liquid cooling. A building network joins up to 20,736 GPUs, and buildings are linked over distances from 2 km to over 100 km — [same post](https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/)
- Starting or pausing a big job can shift tens of megawatts in seconds, smoothed by rack batteries, capacitors and site batteries — [same post](https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/)

**The tents**
- About 125,000 sq ft each, meant to halve construction time — [TechCrunch, 4 Jun 2026](https://techcrunch.com/2026/06/04/meta-steals-a-tactic-from-tesla-and-builds-data-centers-in-tents/). Aluminium frame under tensioned fabric, not meant to last decades — [SemiAnalysis](https://newsletter.semianalysis.com/p/the-wild-wild-west-of-lego-datacenters)
- **Count conflicts.** Press reports say five or six. Epoch's late-2026 imagery shows three groups of six (Buildings 7–12, 16–21, 22–27) plus one by the old campus: 19 in all — [TechCrunch](https://techcrunch.com/2026/06/04/meta-steals-a-tactic-from-tesla-and-builds-data-centers-in-tents/); [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- Operating by 30 Nov 2026 per Epoch: the older tent, all six southern ones, and about two of the north-west six. The north-east six look finished but are not running — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- About 26 IT MW (33 facility MW) each, and about 14 months from land clearing to operation — [Epoch Prometheus sheet](https://docs.google.com/spreadsheets/d/1duAUQu7110DDGuXvKnQI9SwY-dVNlwoit5TQJNJI_bE/edit?usp=sharing)
- Size on the ground: about 295 m × 40–45 m each (my measurement) — [Esri World Imagery / Nearmap, 24 Mar 2026](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)

**On-site gas**
- [OP] Socrates South, 200 MW, in service late July 2026 — [Epoch timelines, citing Williams' SEC filing](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- [Partly OP] Socrates North, 200 MW: four turbines (about 73 MW) running in thermal drone footage of 1 Dec 2026 — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)
- Each plant is a field of many small machines: 9 Solar Titan 130, 3 Titan 250 and 3 Siemens SGT-400 turbines plus 15 Caterpillar engines (2025 plan) — [Epoch Prometheus sheet](https://docs.google.com/spreadsheets/d/1duAUQu7110DDGuXvKnQI9SwY-dVNlwoit5TQJNJI_bE/edit?usp=sharing)
- [UC/AN] Socrates the Younger, 250 MW plus 116 MW of batteries, authorised 26 Jun 2026 — [Datacentercensus, citing Knox Pages](https://datacentercensus.com/dc/meta-prometheus-new-albany-oh). [AN] Neo, 500 MW — [Save Ohio Parks (opponent), 23 Sep 2026 (summary only)](https://saveohioparks.org/2026/09/23/act-now-tell-ohio-no-on-two-polluting-gas-plants/)
- [AN] Next door, "Project Mink": 620,000 sq ft on 199.8 acres, county preliminary approval 23 Nov 2026. Not confirmed as part of Prometheus — [Epoch Prometheus sheet](https://docs.google.com/spreadsheets/d/1duAUQu7110DDGuXvKnQI9SwY-dVNlwoit5TQJNJI_bE/edit?usp=sharing)

### Inferences
- Three sets of six tents, each matched to about 200 MW of supply, is a neat repeating unit for a scene: six tents, a row of cooling and power skids beside each, and a gas plant next to them.

### Gaps
- Job numbers, water use and investment are not published for Prometheus (Datacentercensus, checked Dec 2026).
- SemiAnalysis reported in 2025 that the tents had no backup generators (summary only, via DCD). Small diesels were seen at Socrates North in Aug 2026, so do not state "no backup" flatly.

## 7. Meta El Paso, Lebanon and later sites

### Takeaway
Both are 1 GW campuses of about 4 million sq ft, under construction and not operating. El Paso will start on 813 small gas engines, approved on 3 December 2026.

### Cited Findings

**El Paso, Texas [UC]**
- 1,039 acres in desert at the city's north-east edge; ten 90 MW data halls plus a 60 MW network building (960 IT MW); about 4 million sq ft; six substations — [MeasuredAI (secondary)](https://measuredai.substack.com/p/meta-blackrock-el-paso-data-centers)
- Groundbreaking Oct 2025; over 2,300 workers by July 2026, claimed peak above 4,000; contract requires only 50 permanent jobs — [MeasuredAI](https://measuredai.substack.com/p/meta-blackrock-el-paso-data-centers)
- 1 GW, first capacity in 2028, in a venture with BlackRock — [Meta newsroom, July 2026](https://about.fb.com/news/2026/07/meta-announces-new-venture-with-blackrock-to-develop-data-center-in-el-paso/)
- Regulators approved the $500 million, 366 MW McCloud plant on 3 Dec 2026. It is 813 small gas generators next to the site, due to supply power by June 2027, and off-grid for up to five years. Other customers may not be charged for it — [El Paso Matters, 3 Dec 2026](https://elpasomatters.org/2026/12/03/texas-puc-approves-el-paso-electrics-mccloud-plant-for-meta-data-center/)
- Water: El Paso Water expects about 400,000 gallons a day on average and up to 1.5 million in hot weather, with none below 86°F — [El Paso Matters, 2 Dec 2025 (summary only)](https://elpasomatters.org/2025/12/02/el-paso-texas-meta-data-center-water-usage/). MeasuredAI cites a July 2026 figure of 480,000 a day — [MeasuredAI](https://measuredai.substack.com/p/meta-blackrock-el-paso-data-centers)

**Lebanon, Indiana [UC]**
- Groundbreaking 11 Feb 2026; 1,500 acres; about 4 million sq ft; over $10 billion; 4,000 workers at peak; 300 permanent jobs; first phase late 2027 or early 2028 — [Datacentercensus, citing Meta, the city and Indiana Capital Chronicle](https://datacentercensus.com/dc/meta-lebanon-in)
- 13 buildings, 10 of them data centres (Feb 2026). An Aug 2025 city plan showed 15, with 12 data centres — [Datacentercensus](https://datacentercensus.com/dc/meta-lebanon-in)
- Temporary gas power: 134 MW to the end of 2027. The permit allows 65 generators, and about 32 are expected — [Datacentercensus, citing IndyStar, 16 Jul 2026](https://datacentercensus.com/dc/meta-lebanon-in)
- Water: 320,000 gallons a day allocated now, with about 3 million a day projected by 2031. Cooling is sealed-loop with dry coolers — [Datacentercensus, citing News and Tribune](https://datacentercensus.com/dc/meta-lebanon-in)

**Later Meta sites**
- [AN] Sturgeon County, Alberta: 1 GW, announced 6 July 2026, Meta's first in Canada — [DCD (summary only)](https://www.datacenterdynamics.com/en/news/meta-plans-917bn-gigawatt-scale-data-center-in-alberta-canada/)
- [UC] Bowling Green, Ohio: four buildings. Epoch expects the first in early 2027 and 570 facility MW by 2028, with a 350 MW on-site gas plant — [Epoch timelines](https://epoch.ai/data/data_centers/data_center_timelines.csv)

### Inferences
- On these plans, permanent jobs are few for the floor area: about 300 for 4 million sq ft at Lebanon.

### Gaps
- I did not find December 2026 construction photographs for El Paso or Lebanon, or GPU counts for either.

## 8. What do the sites look like?

### Takeaway
From the air, all of them are white-roofed boxes that look small beside their own cooling and electrical yards, set among ponds and fields. Fairwater Wisconsin is the one with architectural detail: striped grey panels, a red-framed glass office and forests of white fan drums.

### Cited Findings
All descriptions here are my own reading of the linked images.

**Fairwater Wisconsin, drone photo, June 2026, looking west** — [WPR photo](https://www.wpr.org/wp-content/uploads/2026/06/mt-pleasant-data-center-2026.jpg)
- *GPU hall:* plain flat-roofed box, bright white roof with a few thin seams and very little plant on it. Walls are tall vertical panels in an irregular stripe of pale grey, mid grey and charcoal. The long side has no windows, but has narrow recessed bays where bundles of dark vertical ducts rise from the ground to the upper floor.
- *Office and entrance:* lower two-storey block on the near corner, with a deep rust-red frame around a wide band of dark glass upstairs and a red accent down the edge. A small canopy and a turning circle stand in front.
- *Electrical yard:* three or four ranks of box-shaped grey-green units (probably transformers) on pale concrete along the hall's long side, dozens in view.
- *Generators:* long grey machines on pads, each with a tall, square, pale grey exhaust tower. They stand in clusters beside the hall and in a line along the storage building.
- *Fan yards:* two fields, one each side of the hall. Each is a raised deck on galvanised steel legs with diagonal bracing, carrying long double rows of white, slightly flared fan drums. Stair towers stand at the ends, and a person could walk underneath.
- *Pipes and tanks:* a big silver pipe rack crosses overhead from the utility plant to the fan decks. White cylindrical tanks and small white cabins stand nearby.
- *Utility plant:* same striped panels, and looks as tall as or taller than the GPU hall.
- *Substation:* beyond the plant, behind a tan concrete wall, with open ranks of grey steel frames.
- *Edges:* a grey concrete panel wall along the south side; black mesh fence; a car park of well over 100 cars with young trees; white event tents. Brown ploughed fields, a dual carriageway and a railway lie beyond. The second facility rises behind with cranes, in the same striped cladding.

**Expansion renderings (Area 2, June 2026)** — [boards PDF, pp.11–13](https://local.microsoft.com/wp-content/uploads/2026/06/Boards-Mount-Pleasant-6.2.pdf)
- Long, low, pale boxes behind a fence and a planted strip, set back 570 to 786 ft from Durand Avenue, with tall steel power poles in the foreground.

**Fairwater Atlanta** — see section 3. White roofs, tan chillers in ranks, pale gravel, thick pine and hardwood forest, red-orange Georgia clay where ground is open — [Esri World Imagery, 25 Oct 2025](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)

**Prometheus tents** — [Meta aerial photo, Sept 2025](https://engineering.fb.com/wp-content/uploads/2025/09/Meta-Promethesus-tent-construction.png)
- Five very long, pale grey-white fabric halls side by side. Roofs rise to a sharp ridge and sweep down in a concave curve almost to the ground. A line of small vents runs along each ridge. Gable ends are flat pale panels, and dark openings run along the foot of the long sides, where cooling units attach. Brown mud and gravel between, green farmland behind.
- By March 2026 each tent had a strip of equipment pads along its east side, with the gas plant's white units in rows to the north and houses on large lots across the road to the south — [Esri World Imagery, 24 Mar 2026](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)
- A wider view shows an open gravel substation in the foreground, autumn woodland and the tents beyond — [Meta photo](https://engineering.fb.com/wp-content/uploads/2026/02/Meta-Prometheus-6.jpg)
- The older Meta halls are white-roofed H-shapes — [Epoch Prometheus sheet](https://docs.google.com/spreadsheets/d/1duAUQu7110DDGuXvKnQI9SwY-dVNlwoit5TQJNJI_bE/edit?usp=sharing)

**Hyperion**
- *Rendering (finished):* one long central hall with two halls on each side, turned at a slight angle inside a loop of bayou; separate yards of chillers and substations at the four corners; a row of four smaller halls beyond, each with its own equipment yard; about a dozen ponds; grass and trees — [Meta overhead rendering](https://engineering.fb.com/wp-content/uploads/2025/09/Meta-Hyperion-construction-overhead.jpg), [Meta oblique rendering](https://datacenters.atmeta.com/wp-content/uploads/2024/12/Richland-Parish-Data-Cener.jpg)
- *Real, 17 Nov 2025:* a tan scar of bare earth several kilometres long, green storm ponds, grey steel frames, the first white roof section, large worker car parks, and flat crop fields on all sides — [Esri World Imagery, 17 Nov 2025](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer)
- At night, construction light fills neighbours' bedrooms and drowns out the stars — [WBHM/Gulf States Newsroom, 23 Nov 2026](https://www.wbhm.org/2026-11-23/early-data-show-the-air-around-metas-louisiana-data-center-is-above-epa-limits)

### Inferences
- For a rural-America tour, Fairwater Wisconsin is the best single reference: real photographs, a published site plan, published quantities, flat farmland, and one facility that is complete and running.
- The storage building (long, low, white ribbed metal roof) is a useful contrast to the GPU hall.

### Gaps
- Interior photographs could not be opened directly; interior details come from captions and blog text.
- The public satellite layer for Wisconsin dates from March 2024, before the building was finished. The June 2026 drone photo is the current reference.

## 9. Community reaction and disputes

### Takeaway
The complaints differ by site: fan hum in Wisconsin, water and blasting in Georgia, traffic and gas plants in Louisiana, gas plants in Ohio, and power costs in Texas. In each place there are also supporters who point to taxes, jobs and infrastructure.

### Cited Findings

**Mount Pleasant and Sturtevant, Wisconsin**
- *Noise:* residents north of the site reported a tonal hum as it started up. Microsoft blamed fans running at high speed, said it had not expected the tone to carry so far, adjusted the fans, and on 18 June 2026 said the problem was fully resolved — [Microsoft Local blog](https://local.microsoft.com/blog/testing-underway-to-understand-noise-at-our-mount-pleasant-datacenter/)
- Three Sturtevant residents filed a class action in July 2026, saying much of the hum is too low for normal sound meters to register. The village said it had had no formal complaints since mid-April — [WPR, July 2026](https://www.wpr.org/news/microsoft-sued-noise-complaints-at-new-mount-pleasant-data-center)
- Microsoft reached a settlement, reported 3 Dec 2026. Terms were not public or final — [Insurance Journal/Bloomberg, 3 Dec 2026](https://www.insurancejournal.com/news/national/2026/12/03/894339.htm)
- *Setting:* neighbours also cite dust, night lighting and the loss of farmland views. Microsoft runs street sweepers about 10 hours a day and tyre washes — [WPR, July 2026](https://www.wpr.org/news/microsoft-sued-noise-complaints-at-new-mount-pleasant-data-center)
- *Bills:* customers saw a cumulative 12.38% rise across 2025–26. On 24 Apr 2026 the state approved rates making data centres pay for all infrastructure built for them — [Racine County Eye](https://racinecountyeye.com/2026/06/24/microsoft-fairwater-datacenter/)
- *Benefits:* $3.8 million in property tax paid in 2025, and the district built for Foxconn could close 7 to 14 years early — [Racine County Eye](https://racinecountyeye.com/2026/06/24/microsoft-fairwater-datacenter/). The land was prepared for Foxconn's factory, which never reached its promised scale — [same](https://racinecountyeye.com/2026/06/24/microsoft-fairwater-datacenter/)

**Fayetteville, Georgia**
- *Water:* the county found unmetered connections serving the QTS campus and billed $147,474. National reports spoke of 30 million gallons during a drought. QTS said the use was for temporary construction — [E&E News (summary only)](https://www.eenews.net/articles/georgia-residents-seethe-over-30m-gallons-of-missing-water/). A later account says the 2025 letter covered over 13 million gallons, and that once running the site uses under 50,000 gallons a month — [MeasuredAI](https://measuredai.substack.com/p/microsoft-fairwater-atlanta-data-center)
- *Living nearby:* a neighbour describes blasting that shook the house, constant hum, traffic and a lost night sky. QTS says it monitors sound, redirected lights and sends blast alerts — [The Citizen, 4 Jun 2026](https://thecitizen.com/2026/06/04/the-view-from-flat-creek-trail-shaking-walls-lost-stars-and-life-beside-the-qts-data-center/)
- The city banned new data centres in all zones in March 2026, citing unexpected power-line routes, but expects about $200 million a year in property tax from the campus — [The Citizen](https://thecitizen.com/2026/06/04/the-view-from-flat-creek-trail-shaking-walls-lost-stars-and-life-beside-the-qts-data-center/). MeasuredAI gives a much lower county projection, over $40 million a year — [MeasuredAI](https://measuredai.substack.com/p/microsoft-fairwater-atlanta-data-center)

**Holly Ridge, Louisiana (Hyperion)**
- *Roads:* 8 crash reports in 2024, 115 in 2025, and 265 in January–October 2026. At least 129 drivers were stopped without a valid licence. Meta says it enforces strict rules and is putting over $270 million into local roads — [WWNO, 15 Dec 2026](https://www.wwno.org/local-regional-news/2026-12-15/they-are-flying-metas-louisiana-data-center-turns-rural-roads-into-a-danger-zone)
- *Air:* a newsroom sensor beside the site averaged 11.8 micrograms of fine particles, against an annual limit of 9. A scientist cautioned that the data are early and limited — [WBHM, 23 Nov 2026](https://www.wbhm.org/2026-11-23/early-data-show-the-air-around-metas-louisiana-data-center-is-above-epa-limits)
- *Power:* most speakers opposed the seven gas plants at a nine-hour December hearing, while regional contractors spoke for them — [WWNO, 16 Dec 2026](https://www.wwno.org/economy/2026-12-16/louisiana-psc-approves-7-new-gas-plants-to-power-metas-hyperion-data-center-in-4-1-vote). The dissenting commissioner warned of $3.85 billion in exposure after 20 years. Entergy expects residential customers to gain about $100 a year — [Utility Dive](https://www.utilitydive.com/news/louisiana-psc-approves-52-gw-entergy-gas-plants-for-meta-data-center-campu/886172/)
- *Benefits:* teacher bonuses up 400% on higher tax income, over $1 billion in local infrastructure, and scholarships — [Meta, 13 Jul 2026](https://datacenters.atmeta.com/2026/07/deepening-our-investment-in-richland-parish-louisiana/)
- *Secrecy:* officials signed non-disclosure agreements. Meta said in December 2026 that it will stop asking for them — [WWNO, 15 Dec 2026](https://www.wwno.org/local-regional-news/2026-12-15/they-are-flying-metas-louisiana-data-center-turns-rural-roads-into-a-danger-zone)

**New Albany, Ohio (Prometheus)**
- At an October 2026 hearing on the 500 MW Neo gas plant, 20 people spoke against and five industry and union representatives for — [local coverage (summary only)](https://news-usa.today/albany-residents-wary-turbine-pollution-gas-powered-data-centers/)
- An opponent raised pollution and urged Meta to use renewables. Meta did not respond to the reporter — [Spectrum News, 7 Oct 2026](https://spectrumnews1.com/oh/toledo/news/2026/10/07/ohio-board-hears-concerns-over-proposed-new-albany-data-center-power-plant)

**El Paso, Texas**
- More than 1,100 filings opposed the gas plant. Judges found in September 2026 that the utility had not shown it was the cheapest option. Regulators approved it but barred passing the cost to other customers — [El Paso Matters, 3 Dec 2026](https://elpasomatters.org/2026/12/03/texas-puc-approves-el-paso-electrics-mccloud-plant-for-meta-data-center/)

**Lebanon, Indiana**
- Neighbours complain of construction light and noise disrupting sleep — [WTHR (summary only)](https://www.wthr.com/article/news/local/lebanon-residents-disrupted-by-light-noise-from-meta-data-center-project/531-d9fa2c42-dbb0-4324-bb18-62a444bad31e). Others worry about water. Meta says it will pay full water and energy costs and restore all the water it uses — [Datacentercensus](https://datacentercensus.com/dc/meta-lebanon-in)

### Inferences
- Nearly all the complaints about dust, traffic and light concern *construction*. The one well-documented *operating* complaint is fan noise in Wisconsin, which is a fair thing for the tour to let visitors hear.
- At the two sealed-loop Fairwaters, cooling water is small once running. The water disputes there concern construction use (Georgia) or future totals.

### Gaps
- No decibel readings were published by either side in Wisconsin.
- I found no independent tests of the Louisiana residents' water-quality complaints.
