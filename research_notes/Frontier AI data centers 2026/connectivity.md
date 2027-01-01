# How a frontier AI data center is connected, inside and to the outside world (state: end of December 2026)

How to read the tags:

- **[P]** published by the operator, the vendor or a standards/university document
- **[R]** press, trade press, interview or vendor marketing about somebody else's site
- **[E]** third-party estimate or model
- **[D]** derived here; the arithmetic is shown
- **†** the figure was read in a search extract of the page, not on the opened page (the site blocked the fetch, or it was not opened). Check before putting it on screen as a headline number.

Units: 1 TB/s = 8 Tb/s. 1 Pb/s = 1,000 Tb/s = 125 TB/s. NVIDIA quotes NVLink, NVLink-C2C and PCIe as **both directions added together**; it quotes network ports **per direction**. The table gives both, because mixing them doubles the story by accident.

---

## 1. What is the bandwidth ladder from chip to world?

### Takeaway
Bandwidth per GPU falls about 110-fold between its own memory (176 Tb/s) and its network port (1.6 Tb/s each way), and the whole outside fibre of a campus is small next to what the campus moves internally. In aggregate the order flips: the GPU fabric of a finished 455,000-GPU campus (Abilene) adds up to about 364 Pb/s each way, while one fully loaded long-haul fibre pair carries 51 to 77 Tb/s.

### Cited Findings

**Ladder, per device and per rack (Vera Rubin NVL72 generation, 2026)**

| Step | Vendor figure | Per direction, Tb/s | Per direction, GB/s | Tag and source |
|---|---|---|---|---|
| HBM4 memory to one Rubin GPU | 22 TB/s | 176 (read or write, shared) | 22,000 | [P] [NVIDIA Vera Rubin NVL72 page](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72.md), values "preliminary", read 31 Dec 2026. NVIDIA's European page shows 19.2 TB/s† ([EU page](https://www.nvidia.com/en-eu/data-center/vera-rubin-nvl72/)) |
| NVLink 6, one GPU | 3.6 TB/s both ways | 14.4 | 1,800 | [P] same NVIDIA page |
| NVLink 6, one link of the 36 on each GPU | 100 GB/s both ways | 0.4 | 50 | [P] [DGX SuperPOD Spectrum-X reference architecture](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf): "36 NVL6 links ... 100 GBps connectivity to each one of the 36 switch chips" |
| NVLink, whole rack (72 GPUs) | 260 TB/s both ways | 1,037 (1.04 Pb/s) | 129,600 | [P] NVIDIA page. [D] 72 x 3.6 = 259.2 TB/s. The AI Factory reference architecture says 216 TB/s for the same rack ([system hardware](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware)); the two NVIDIA pages conflict |
| NVLink-C2C, CPU to GPUs, per superchip | 1.8 TB/s both ways (65 TB/s per rack) | 7.2 | 900 | [P] NVIDIA page; [NVIDIA developer blog, Jan 2026](https://developer.nvidia.com/blog/?p=111036) |
| PCIe Gen6 x16 | 256 GB/s both ways | 1.02 | 128 | [P] NVIDIA developer blog |
| Scale-out, one GPU (two ConnectX-9 ports of 800 Gb/s) | 1.6 Tb/s | 1.6 | 200 | [P] NVIDIA page and system hardware page |
| Scale-out, one compute tray (4 GPUs) | 6.4 Tb/s | 6.4 | 800 | [P] system hardware page |
| Scale-out, one rack | 28.8 TB/s both ways | 115.2 | 14,400 | [P] NVIDIA page; [D] 72 x 1.6 = 115.2 Tb/s |
| Front-end (north-south), one tray, BlueField-4 | 2 x 400 Gb/s | 0.8 | 100 | [P] system hardware page |
| Front-end, one rack | not published | 14.4 | 1,800 | [D] 18 trays x 0.8 Tb/s |
| Storage floor per GPU | 12.5 Gb/s | 0.0125 | 1.56 | [P] [network logical architecture](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/network-logical-architecture.md) |
| Exit to customer network, floor per GPU | 25 Gb/s | 0.025 | 3.1 | [P] same page |
| Out-of-band management, one rack | 36 + 27 ports of 1 Gb/s | 0.063 | 7.9 | [P] ports on same page (18 trays x 2, 9 NVLink trays x 3); [D] sum |

**Row, hall, building, campus**

- A Fairwater row is rated 1,360 kW and a rack about 140 kW, so about 9.7, call it 10, GPU racks per row. [P] inputs — [Microsoft, 12 Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/). [D] 10 racks x 72 GPUs x 0.8 Tb/s = 576 Tb/s (72 TB/s) each way per row of GB200/GB300; the same row in Vera Rubin would be 1.15 Pb/s.
- Fairwater's Ethernet back end gives "800 Gbps GPU-to-GPU connectivity" in a two-tier network (GB200/GB300 generation). [P] — same Microsoft post.
- Colossus 1 (2024) had four halls of about 25,000 GPUs, one 400GbE NIC per GPU. [R] — [ServeTheHome, 28 Oct 2024](https://www.servethehome.com/inside-100000-nvidia-gpu-xai-colossus-cluster-supermicro-helped-build-for-elon-musk/3/). [D] hall = 25,000 x 0.4 Tb/s = 10 Pb/s (1.25 PB/s) each way.
- Abilene was declared complete on 14 Dec 2026: 455,000 GB200 GPUs, 832 MW of IT load, eight buildings. [R] quoting Oracle's results call — [Baxtel, 16 Dec 2026](https://baxtel.com/news/oracle-delivers-832mw-abilene-stargate-campus-to-openai-ahead-of-schedule). [D] per building 455,000 / 8 = about 56,900 GPUs; x 0.8 Tb/s = **45.5 Pb/s (5.7 PB/s) each way per building**. [D] campus 455,000 x 0.8 = **364 Pb/s (45.5 PB/s) each way**. This assumes 800 Gb/s per GPU, as OpenAI and Microsoft use with ConnectX-8, and a network with no oversubscription.
- Google's Virgo fabric (22 Apr 2026): 134,000 TPU 8t chips, "up to 47 petabits/sec of non-blocking bi-sectional bandwidth in a single fabric". [P] — [Google Cloud](https://cloud.google.com/blog/products/networking/introducing-virgo-megascale-data-center-fabric). [D] 47,000 / 134,000 = 0.35 Tb/s per chip.
- Google's Jupiter (the general-purpose fabric, now the front-end for AI) scales to 13 Pb/s. [P]† — [Google, 25 years of data center networking](https://cloud.google.com/blog/products/networking/speed-scale-reliability-25-years-of-data-center-networking).
- **Measured, not theoretical:** during a real 75,000-GPU pre-training job at OpenAI the back-end network carried about 12 to 12.5 Pb/s in total; during a 50,000-GPU job the chart axis runs to 8 Pb/s. [P], values read off Figures 6 and 8 by eye — [OpenAI, Microsoft and others, "Resilient AI Supercomputer Networking using MRC and SRv6", 2026](https://cdn.openai.com/pdf/resilient-ai-supercomputer-networking-using-mrc-and-srv6.pdf). [D] 12.5 Pb/s / 75,000 = 167 Gb/s per GPU, about 21% of its 800 Gb/s port on a one-minute average.
- Between regions of one cluster: Meta's Prometheus plans "16-48 Pbps per region pair" on its backend aggregation layer, with about 4.5:1 oversubscription into it. [P] — [Meta, 9 Feb 2026](https://engineering.fb.com/2026/02/09/data-center-engineering/building-prometheus-how-backend-aggregation-enables-gigawatt-scale-ai-clusters/).
- Between Fairwater buildings near Atlanta: "that one petabit network". [P], spoken by Scott Guthrie — [Dwarkesh Podcast, Nov 2025](https://www.dwarkesh.com/p/satya-nadella-2).
- All of Azure's wide-area network: 18 Pb/s, tripled since mid-2024, 500,000+ miles of fibre. The same page also still says "more than 4 Pbps". [P] — [Microsoft, 1 Dec 2025](https://azure.microsoft.com/en-us/blog/unlocking-the-future-azure-networking-updates-on-security-reliability-and-high-availability-2/).
- One long-haul or metro fibre pair, full C and L bands: 51.2 Tb/s (64 x 800G) or 76.8 Tb/s (48 x 1.6T). [P] — [Ciena at ITU, July 2026](https://www.itu.int/en/ITU-T/Workshops-and-Seminars/2026/0711/Documents/3%20-%20Helen%20Xenos.pdf).

**Storage and exit, scaled up**

- NVIDIA's "enhanced" storage target is 280 GB/s read and 140 GB/s write per scalable unit of 216 GPUs. [P] — [SuperPOD Spectrum-X reference architecture](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf). [D] 280 x 8 / 216 = 10.4 Gb/s per GPU, close to the 12.5 Gb/s floor above.
- [D] At the 12.5 Gb/s floor, 100,000 GPUs need 1.25 Pb/s (156 TB/s) of storage network; 455,000 need 5.7 Pb/s (711 TB/s).
- [D] At the 25 Gb/s exit floor, 455,000 GPUs need 11.4 Pb/s (1.4 PB/s) leaving the GPU cluster. That traffic mostly goes to storage and general servers nearby, not to the internet.

### Inferences
- A clean spoken ladder for one GPU, each way: memory 176 Tb/s, NVLink 14.4, scale-out 1.6, front-end share 0.2 (0.8 Tb/s per tray / 4), storage floor 0.0125. Each step outward is roughly 8 to 16 times narrower.
- One Vera Rubin rack's NVLink (1.04 Pb/s each way) equals the whole "one petabit" network between Fairwater buildings, and about 20 full fibre pairs (1,037 / 51.2).
- "Bisection" is used loosely. A non-blocking fabric with N ports of speed B has N x B of total injection; strict one-way bisection is half of that. Google's 47 Pb/s works only as the larger convention or with a faster port, so the figures above are labelled "each way, all ports".

### Gaps
- No operator has published a campus bisection figure for Abilene, Colossus or Fairwater. The 364 Pb/s is derived.
- No per-hall bandwidth has been published for Abilene or Fairwater.

---

## 2. What physically carries each step, and what does it look like?

### Takeaway
Copper carries everything inside the rack; light carries almost everything that leaves it. At 200 Gb/s per lane passive copper reaches about one metre and powered copper about five to seven, so the change from copper to glass happens at the top of the rack.

### Cited Findings

**Copper**
- NVLink inside the rack runs through cable cartridges that the trays plug into blind, from behind. [P] — [SuperPOD reference architecture](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf).
- For the previous GB200 rack: 5,184 copper cables, about 2 miles in total. [R]† — [SemiAnalysis, March 2024](https://newsletter.semianalysis.com/p/nvidias-optical-boogeyman-nvl72-infiniband). No equivalent count was found for Vera Rubin.
- Passive copper (DAC) at 200 Gb/s per lane reaches "slightly over 1 m" [P]† ([Marvell 1.6T AEC brief](https://www.marvell.com/content/dam/marvell/en/public-collateral/dsp/marvell-1-6t-aec-product-brief.pdf)), about 1.3 m in TE's product [P]† ([TE](https://www.te.com/content/dam/te-com/documents/consumer-devices/global/ddn-fly-osfp-224g-copper-cable-assemblies.pdf)).
- Active copper (AEC, with a retimer chip in each plug) at 1.6T: 4 to 5 m standard depending on wire gauge, 6 to 7 m with Marvell's extension. [P]† — Marvell brief. A 5 m 1.6T OSFP AEC was on sale in Feb 2026. [R]† — [Lightwave](https://www.lightwaveonline.com/home/product/55355371/infraeo-5-meter-16t-osfp-active-electrical-cable).

**Glass and transceivers**
- Multimode optics reach about 50 m; single-mode DR/FR optics about 500 m to 2 km and cost about 2.5 times as much (2024); coherent campus optics go beyond 2 km at more than 10 times the price (2024). [R] — [SemiAnalysis, June 2024](https://newsletter.semianalysis.com/p/100000-h100-clusters-power-network).
- 800G DR8 OSFP: 17 W maximum, two MPO-12 connectors with angled polish. [P]† — [Cisco data sheet](https://cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/osfp-800g-transceiver-modules-ds.html).
- 1.6T OSFP power, by design: up to 28 W per port for Arista's fully retimed optics† ([Arista FAQ](https://www.arista.com/assets/data/pdf/Datasheets/Arista-1600G_Optics_FAQ.pdf)); 17 W maximum for D-Link's 2xDR4† ([D-Link](https://www.dlink.com/en/products/dmt-016t-osfp-dr42-r)); 11 W typical, 13 W maximum for Jabil's half-retimed version† ([Jabil](https://www.jabil.com/dam/jcr:35daa182-ceec-4ce9-a961-79dbb15025db/Jabil_1.6T%20LRO%20DR8-DR8+%20Optical%20Transceiver%20Datasheet_04.pdf)); under 10 W for Nokia's linear version† ([Nokia](https://www.nokia.com/optical-networks/ice-d-1600g-dr8-lpo/)). All [P].
- Co-packaged optics put the light engine beside the switch chip. NVIDIA gives two different savings: 30 W down to 9 W per 800G interface [P] ([NVIDIA developer blog, Aug 2025](https://developer.nvidia.com/blog/scaling-ai-factories-with-co-packaged-optics-for-better-power-efficiency/)) and about 25 W down to 5 W per port [P]† ([NVIDIA silicon photonics blog](https://developer.nvidia.com/blog/how-industry-collaboration-fosters-nvidia-co-packaged-optics)). Signal loss before the optics falls from about 22 dB to about 4 dB.
- Spectrum-X Ethernet photonics switches were listed for the second half of 2026; the InfiniBand one (Q3450-LD, 144 ports of 800G) is liquid cooled. [P] — [NVIDIA](https://www.nvidia.com/en-us/networking/products/silicon-photonics.md).

**Switches**
- SN6600-LD: 2 rack units, fully liquid cooled, 64 OSFP cages giving 128 ports of 800G, 102.4 Tb/s, fed by a 40-60 V DC busbar. SN6600: 3 units, air cooled, same ports, 4 power supplies and 5 fans at the rear. SN6810-LD: 2 units, liquid cooled, co-packaged optics, 128 small MMC-16 fibre ports, no transceivers. SN6800: 5 units, 4 chips, 512 MMC-16 ports, 409.6 Tb/s. All [P] — [NVIDIA SN6000 hardware manual](https://networking-docs.nvidia.com/sn6000hw/introduction).
- The 2024-25 workhorse is a 64-port 800GbE, 51.2 Tb/s switch (SN5600 class). [R] — [ServeTheHome](https://www.servethehome.com/inside-100000-nvidia-gpu-xai-colossus-cluster-supermicro-helped-build-for-elon-musk/3/).

**Fibres per rack and per building**
- Hopper-era rack 144 strands; Blackwell NVL72 rack 1,152; ordinary cloud rack 24 to 36. [R]†, Keith Sullivan of AFL — [DCD](https://www.datacenterdynamics.com/en/marketwatch/fiber-cant-be-an-afterthought-for-ai-data-centers/).
- "Coming out of a NVIDIA server rack, you have just over 1,000 fibers"; "over 10,000 fibers coming into that middle-of-row network rack"; "80 to 100 rows" per building; 8 to 12 racks per row. [R], Sullivan again — [Fiber Broadband Association, 15 Apr 2026](https://fiberinfrastructure.org/2026/04/15/fibers-uniqueness-inside-the-data-center/). [D] 80 rows x 10,000 = **about 800,000 strands per building**.
- [D] Independent check: an 800G parallel single-mode link uses 8 lanes out and 8 back = 16 strands. 72 GPUs x 16 = **1,152 strands per rack**, exactly the quoted number. A building of 50,000 GPUs x 16 = 800,000 strands, again the same. Vera Rubin doubles the speed per lane, so a 1.6T GPU still needs 16 strands.
- "The totals run into the millions per campus." [R] — [Prysmian, 2026](https://na.prysmian.com/resources/blogs/how-the-ai-infrastructure-boom-is-reshaping-fiber-optic-network-design).

### Inferences
- Visual rule for the 3D world: inside the rack black copper, short thick powered copper cables between neighbouring racks, thin yellow fibre overhead and everywhere beyond.
- A 2026 hall can correctly show two looks: a wall of glowing pluggable transceivers (Blackwell halls, including Abilene) or almost bare switches with rows of tiny fibre connectors and coolant hoses (co-packaged optics, the newest Rubin halls).

### Gaps
- Whether any named frontier campus runs co-packaged optics in production at the end of 2026 was not confirmed.
- No source gives the mix of multimode and single-mode at Abilene or Fairwater.

---

## 3. How many switches and cables does a 100,000- or 400,000-GPU cluster need?

### Takeaway
The best public design is OpenAI's and Microsoft's own: split each 800G port into eight 100G planes and two layers of switches reach 131,072 GPUs. That works out at roughly 4,700 switches, 400,000 transceivers and 200,000 cables per 100,000 GPUs, and roughly four times that at 400,000.

### Cited Findings
- "512 T0s x 256 NICs = 131,072 NICs (8 planes)"; each plane has 512 lower (T0) and 256 upper (T1) switches of 51.2 Tb/s. [P] — [MRC paper, 2026](https://cdn.openai.com/pdf/resilient-ai-supercomputer-networking-using-mrc-and-srv6.pdf).
- A conventional three-layer 800G network with the same switches stops at 65,536 GPUs; the multi-plane one needs "2/3 of the optics and 3/5 the number of switches", and the longest path crosses three switches instead of five or seven. [P] — same paper.
- OpenAI has deployed both four-plane (4 x 200G) and eight-plane (8 x 100G) supercomputers, on GB200 with ConnectX-8 and with NVIDIA Spectrum-4/5 and Broadcom Tomahawk 5 switches. [P] — same paper.
- It runs at Abilene and at Microsoft's Fairwater sites; the networks contain "millions of links". [P] — [OpenAI, 2026](https://openai.com/index/mrc-supercomputer-networking).
- "It's got like five million network connections", and its optics are "almost as much as all of Azure" across all data centers two and a half years earlier. [P], Satya Nadella and Scott Guthrie on Fairwater 2 in Atlanta — [Dwarkesh Podcast, Nov 2025](https://www.dwarkesh.com/p/satya-nadella-2).
- NVIDIA's own Vera Rubin count, two planes, 128-port 800G switches: 216 GPUs = 12 switches; 1,728 = 96; **6,912 GPUs = 384 switches** (256 leaf + 128 spine). Front-end for 6,048 GPUs: 20 spines + 48 compute leaves + 6 storage leaves. [P] — [SuperPOD Spectrum-X reference architecture](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf). [D] 18 GPUs per back-end switch.
- "Rail-aligned": GPU number 1 in every tray goes to switch group 1, number 2 to group 2 and so on, so like talks to like in one hop. [P] — same document.
- Management switches are numerous: 160 small 48-port SN2201 for 27 racks. [P] — [NVIDIA network logical architecture](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/network-logical-architecture.md).

**Derived parts count, back-end network only [D]**

Ratios for a full two-layer multi-plane network with 64-cage switches: 3/64 switch per GPU, 4 transceivers per GPU (1 at the NIC, 3 at switches), 2 cables per GPU (NIC-leaf, leaf-spine), 32 strands per GPU. Three layers: 5/64, 6, 3 and 48. Check: 4/6 = 2/3 of the optics and 3/5 of the switches, as the paper says; 131,072 x 3/64 = 6,144 = (512 + 256) x 8.

| GPUs | Layers | Switches | 800G transceivers | Cables | Fibre strands | Transceiver power at 15 W |
|---|---|---|---|---|---|---|
| 100,000 | 2 | 4,690 | 400,000 | 200,000 | 3.2 million | 6 MW |
| 131,072 | 2 | 6,144 | 524,288 | 262,144 | 4.2 million | 7.9 MW |
| 400,000 | 2 (as 3-4 separate clusters) | 18,750 | 1.6 million | 800,000 | 12.8 million | 24 MW |
| 400,000 | 3 (one fabric) | 31,250 | 2.4 million | 1.2 million | 19.2 million | 36 MW |
| 455,000 (Abilene) | 2 (as several clusters) | 21,300 | 1.8 million | 910,000 | 14.6 million | 27 MW |

Strand totals assume parallel single-mode optics everywhere; longer runs that use wavelength-multiplexed optics need a quarter of the strands or fewer.

### Inferences
- "Five million network connections" in one Fairwater building is consistent with the table: 131,072 GPUs give about 2.1 million 100G links (131,072 x 8 x 2), each with two ends, so about 4.2 million ends.
- Good narration line: a 100,000-GPU hall complex has about two cables and four transceivers for every GPU.

### Gaps
- No operator has published switch or cable totals for Abilene, Colossus or Fairwater. SemiAnalysis's parts list for 100,000 GPUs is behind a paywall.
- It is not public whether Abilene is one fabric or several.

---

## 4. How much cable and fibre is at real sites?

### Takeaway
Only two solid site quotes exist: Fairwater Wisconsin, "enough fiber to circle the Earth 4.5 times" (about 180,000 km), and Meta's Hyperion, 8 million miles according to Corning's chief executive. Nothing comparable has been published for Abilene or Colossus.

### Cited Findings
- **Fairwater, Mount Pleasant, Wisconsin:** "a seamless cluster of hundreds of thousands of NVIDIA GB200s, connected by enough fiber to circle the Earth 4.5 times". [P], Satya Nadella's post of 18 Sept 2025, as quoted† — [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/microsoft-announces-worlds-most-powerful-ai-data-center-315-acre-site-to-house-hundreds-of-thousands-of-nvidia-gpus-and-enough-fiber-to-circle-the-earth-4-5-times), [The Register](https://www.theregister.com/2025/09/18/microsoft_datacenter_wisconsin/). [D] 4.5 x 40,075 km = 180,000 km = 112,000 miles.
- Same site: 120 miles of medium-voltage underground cable, 72.6 miles of piping, 315 acres, three buildings, 1.2 million sq ft. [P] — [Microsoft, 18 Sept 2025](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/).
- **Hyperion, Richland Parish, Louisiana (Meta):** "8 million miles will be needed in Meta's Louisiana data center alone". [R], Wendell Weeks, Corning — [CNBC, 27 Jan 2026](https://www.cnbc.com/2026/01/27/apple-supplier-corning-wins-6-billion-from-meta-for-ai-optical-fiber.html). [D] 12.9 million km, about 321 times round the Earth. Corning's number, not Meta's; almost certainly strand-miles, and unclear whether it means one building or the campus.
- **Colossus 1, Memphis:** "huge amounts of fiber runs. Each fiber run is cut and terminated to the correct length and labeled." Nine 400GbE links per server, 3.6 Tb/s per server. [R] — [ServeTheHome](https://www.servethehome.com/inside-100000-nvidia-gpu-xai-colossus-cluster-supermicro-helped-build-for-elon-musk/3/).
- **Colossus 2:** Elon Musk said the roughly 200,000 chips meant for inference need less than half the fibre of a training build. [R]† — [Baxtel, 2026](https://baxtel.com/posts/spacexai-expands-colossus-2-with-two-southaven-sites-420-000-more-gpus).
- Do not confuse the site figure with Microsoft's **wide-area** figure: 120,000 miles of new or dedicated fibre across the United States for the AI WAN. [P] — [Microsoft Source, 12 Nov 2025](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/).
- AI buildings use 10 to 20 times the fibre of traditional ones. [R], AFL — [Fiber Broadband Association](https://fiberinfrastructure.org/2026/04/15/fibers-uniqueness-inside-the-data-center/).

### Inferences
- Fairwater is two storeys so that racks sit in three dimensions and cables stay short. [P] — [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/). A visitor should see fibre going through the floor, not only along the ceiling.

### Gaps
- No fibre or cable length for Abilene or Colossus was found after several searches. Do not invent one.
- Microsoft did not say whether "4.5 times round the Earth" counts cables or single strands.

---

## 5. Why are there four separate networks?

### Takeaway
GPUs, users, storage and maintenance staff each get their own network, because the GPU network must never wait and the maintenance network must still work when everything else has failed.

### Cited Findings
- **Back-end (east-west, scale-out):** GPU to GPU, remote memory access, several independent planes. "A failure of a single plane can be tolerated." [P] — [NVIDIA SuperPOD](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf). Google calls it "a dedicated accelerator-to-accelerator ... fabric". [P] — [Google Virgo](https://cloud.google.com/blog/products/networking/introducing-virgo-megascale-data-center-fabric).
- **Front-end (north-south):** reaches storage, general servers, users and other sites. Google uses Jupiter here and also "to scale-across multiple sites for very large training runs". [P] — same Google page. At Colossus the CPU gets its own 400GbE link that "uses a different switch fabric entirely". [R] — [ServeTheHome](https://www.servethehome.com/inside-100000-nvidia-gpu-xai-colossus-cluster-supermicro-helped-build-for-elon-musk/3/).
- **Storage:** in NVIDIA's design it shares the front-end Ethernet; up to 100 GB/s per node. [P] — [NVIDIA physical topologies](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/networking-physical-topologies.md). Fairwater's storage building is "five football fields in length". [P] — [Microsoft](https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/).
- **Out-of-band management:** 1 Gb/s copper to every server controller, switch, power shelf and rack power strip, "separated onto their own network, with dedicated, separated uplink for a parallel way of getting into the SuperPOD in case of disaster recovery". [P] — NVIDIA SuperPOD.
- The back end can be less than fully used and still decide the speed of the job: it is synchronous, so the slowest link sets the pace. [P] — [MRC paper](https://cdn.openai.com/pdf/resilient-ai-supercomputer-networking-using-mrc-and-srv6.pdf).
- Measured delay across the back end: 5.09 microseconds between GPUs under the same switch, 6.54 through the upper layer. [P] — same paper.

### Inferences
- [D] Ratio per Vera Rubin rack, each way: NVLink 1,037 Tb/s, back-end 115, front-end 14.4, management 0.063. Management is about 1/16,000 of NVLink.
- Visible difference: management is ordinary thin copper network cable with RJ45 plugs; everything else leaving the rack is fibre.

### Gaps
- Cable colours per network at the real sites are not documented in any source found; see section 12 for the standards.

---

## 6. How are the buildings on a campus joined?

### Takeaway
By underground concrete duct banks carrying several 6,912-strand black cables between buildings. Inside about 2 km, parallel or simple single-mode optics do the job; beyond that, coherent optics squeeze 51 to 77 Tb/s onto each pair.

### Cited Findings
- "Multiple 6912 fiber cables going between buildings on a campus in an AI environment, as compared to 3456 or 6912 fiber-count cables between traditional cloud buildings." [R], AFL — [Fiber Broadband Association, 15 Apr 2026](https://fiberinfrastructure.org/2026/04/15/fibers-uniqueness-inside-the-data-center/). Prysmian says 1,728, 3,456 and 6,912 "are now standard". [R] — [Prysmian](https://na.prysmian.com/resources/blogs/how-the-ai-infrastructure-boom-is-reshaping-fiber-optic-network-design).
- Campus size limit: Oracle's Zettascale10 campuses are packed "within a two-kilometer radius" for GPU-to-GPU latency; up to 800,000 GPUs across several data centers; first deployed in Abilene. [P]† — [Oracle, 14 Oct 2025](https://www.oracle.com/news/announcement/ai-world-oracle-unveils-next-generation-oci-zettascale10-cluster-for-ai-2025-10-14/). [D] light in glass travels about 204,000 km/s, so 2 km costs 9.8 microseconds one way, more than the whole switch network's 6.5.
- Distance classes: campus 10-20 km, metro 100 km, backbone 2,000 km and more, submarine 10,000 km and more. [P] — [Ciena, July 2026](https://www.itu.int/en/ITU-T/Workshops-and-Seminars/2026/0711/Documents/3%20-%20Helen%20Xenos.pdf). Meta uses FR optics to 3 km, LR to 10 km, and amplifier sites beyond 150 km. [P] — [Meta 10X Backbone, 16 Oct 2025](https://engineering.fb.com/2025/10/16/data-center-engineering/10x-backbone-how-meta-is-scaling-backbone-connectivity-for-ai/).
- Coherent pluggables replaced cabinet-sized transponders: 10-15 W extra per plug instead of up to 2 kW per transponder; each pair carries 64 x 800G = 51.2 Tb/s. [P] — same Meta post.
- Meta's Prometheus runs one cluster "across five data center buildings" with 16-48 Pb/s between regions. [P] — [Meta, Feb 2026](https://engineering.fb.com/2026/02/09/data-center-engineering/building-prometheus-how-backend-aggregation-enables-gigawatt-scale-ai-clusters/).
- One 500-acre hyperscale campus in Eagle Mountain, Utah needs "40-plus miles of duct bank" (mostly power, some data); precast sections are 20 ft long and weigh 17,000 lb. [R] — [ENR](https://www.enr.com/articles/61855-mortenson-deposits-a-wealth-of-know-how-in-data-center-duct-bank).
- Pull boxes sit roughly every 500-600 ft. [P]† — [Jensen Precast](https://www.jensenprecast.com/solutions/data-centers/).

### Inferences
- [D] What 16 Pb/s between two buildings means in glass:
  - parallel optics (16 strands per 800G): 20,000 links x 16 = 320,000 strands = 46 cables of 6,912
  - duplex optics at 800G (2 strands): 40,000 strands = 6 cables of 6,912
  - coherent, all colours of light on each pair (51.2 Tb/s): 313 pairs = 625 strands, less than one 864-strand cable
- That is the best single explanation of why short links burn glass and long links burn electronics.

### Gaps
- Strand counts between Abilene's or Fairwater's buildings are not published.

---

## 7. How does fibre reach a remote campus, and what is being built in west Texas?

### Takeaway
AI campuses ask for three or four physically separate routes. Abilene is getting its third from FiberLight; the carriers inside the Abilene campus have not been named publicly.

### Cited Findings

**Routes and entry**
- High-density sites "typically require four diverse network paths"; cables run from 864 to 6,912 strands; customers increasingly ask for whole conduits. [R], Kirkwood chief executive — [Data Center Frontier, 2026](https://www.datacenterfrontier.com/site-selection/podcast/55405238/scott-bergs-ceo-of-kirkwood-ig-fiber-and-the-ai-data-center-buildout).
- DC Blox looks for "three or sometimes four" paths into a site, lays about 10 and sometimes 14 ducts per build, treats 864 strands as the smallest normal cable, and builds 10,000-20,000 sq ft network nodes with "hundreds of thousands of fiber splices". Cable lead time 70 to 80 weeks. [R] — [Data Center Frontier, 2026](https://www.datacenterfrontier.com/edge-computing/podcast/55403337/ai-puts-fiber-on-the-critical-path).
- Usual entry layout in Texas: two or three diverse entry points feeding two meet-me rooms, for example NTT Dallas TX4 (three entries, two carrier meet-me rooms)† ([NTT](https://preview.euprod.services.global.ntt/fr-fr/services-and-products/global-data-centers/global-locations/americas/dallas-tx-4-data-center)) and Stack Dallas (two rooms, 13 carriers)† ([Stack](https://www.stackinfra.com/markets/dallas-ft-worth/)). [P]
- Separate pathways should stay at least 20 m (66 ft) apart all the way in, per ANSI/BICSI 002. [R]†, secondary study guide — [Open Exam Prep](https://open-exam-prep.com/study-guides/bicsi-dcdc/ch10-communications-cabling/sec05-site-communications-rcdd-coordination).

**Abilene and west Texas**
- FiberLight, 23 Feb 2026: $350 million for 1,400 new route miles and 1.2 million fibre miles across west Texas, on top of $150 million before, including "a third diverse route into Abilene"; first parts within six months, all in just under two years. [P] — [FiberLight](https://www.fiberlight.com/?p=7844), [Lightwave, 26 Feb 2026](https://www.lightwaveonline.com/home/news/55360370/fiberlight-deepens-west-texas-fiber-reach-with-new-1400-route-mile-build). [D] 1,200,000 / 1,400 = **857 strands on average, in effect one 864-strand cable**.
- FiberLight also plans a Dallas-El Paso corridor; first phase 150 miles from Pecos toward McNary, due late 2027. [R]† — [Capacity](https://capacityglobal.com/news/fiberlight-plans-300-mile-west-texas-fibre-corridor/).
- Flo Networks reportedly connects Abilene to Austin and Dallas, with onward paths to El Paso and Phoenix. [R]† — [Telco Magazine](https://telcomagazine.com/news/why-fl-networks-expands-fibre-in-arizona-texas).

**National builds**
- Zayo and NVIDIA, Aug 2026: 8,000+ route miles; six new routes including Dallas-Austin; ten overbuilds including Denver-Dallas, Houston-Austin and Dallas-Atlanta. Zayo's total AI programme is 15,000+ route miles; its network about 224,000 route miles after buying Crown Castle's fibre business in May 2026. [R] — [Data Center Frontier, 19 Aug 2026](https://www.datacenterfrontier.com/edge-computing/article/55399072/zayo-nvidia-build-the-long-haul-backbone-for-distributed-ai).
- A finished example: Umatilla-Prineville-Reno, 622 miles, multiple conduits, 13 amplifier sites. [R] same article. [D] 622 / 14 spans = 44 miles (71 km) between sites.
- Lumen: 17 million intercity fibre miles at the end of 2025, aiming at 47 million by the end of 2028. [P]† — [Lumen investor day, 2026](https://ir.lumen.com/news/news-details/2026/Lumen-Marks-New-Phase-of-Transformation-at-2026-Investor-Day/default.aspx). Its new NorthLine route (Seattle-Minneapolis) was due by the end of 2026, sold at 100G and 400G, later 800G and 1.6T. [P] — [Lumen, 12 May 2026](https://ir.lumen.com/news/news-details/2026/Lumen-Expands-its-U-S--Network-with-NorthLine-a-New-Northern-Fiber-Route-Built-for-AI-Data-Movement/default.aspx).

### Inferences
- A believable composite campus: three routes leaving in different directions, each with 864 to 1,728 strands in one of about ten ducts, two entry vaults at least 20 m apart on opposite sides, two meet-me rooms.

### Gaps
- No source names the carriers serving the Stargate campus or its strand count. Lumen, Zayo, AT&T, Windstream/Uniti and Crown Castle could not be tied to it.
- FiberLight does not say that the third route ends at the Stargate campus itself, only in Abilene.

---

## 8. How much can one fibre pair, and a whole campus, carry?

### Takeaway
One pair carries 51.2 Tb/s with 800G optics or 76.8 Tb/s with 1.6T. A single 864-strand cable could therefore carry about 22 Pb/s, more than Azure's entire 2025 backbone, so most of the glass into a campus is dark and the limit is the equipment at the ends.

### Cited Findings
- 64 x 800G = 51.2 Tb/s or 48 x 1.6T = 76.8 Tb/s per pair over C and L bands, in a metro example. [P] — [Ciena, July 2026](https://www.itu.int/en/ITU-T/Workshops-and-Seminars/2026/0711/Documents/3%20-%20Helen%20Xenos.pdf). Meta's backbone uses the same 51.2 Tb/s. [P] — [Meta](https://engineering.fb.com/2025/10/16/data-center-engineering/10x-backbone-how-meta-is-scaling-backbone-connectivity-for-ai/).
- Distance trades against speed for 1.6T wavelengths: 470 km live (Arelion)† ([Ciena](https://www.ciena.com/about/newsroom/press-releases/arelion-achieves-worlds-first-live-1.6-tbs-wave-data-transmission-with-cienas-wavelogic-6-extreme)), about 1,100 km in trial (Telstra)† ([Ciena](https://www.ciena.com/about/newsroom/press-releases/telstra-and-ciena-achieve-record-1.6-tbs-transmission-over-1,100km)). [P]
- A real AI interconnect: "hundreds of fiber pairs". A 20 Pb/s network needed 22 amplifier huts per location with older gear (4 pairs per rack, 16 per hut) and needs one with the new kind (128 pairs per rack). [P] — Ciena, July 2026. [D] 20,000 / 51.2 = 391 pairs.
- Microsoft's AI WAN links Wisconsin and Atlanta, 700 miles apart, on dedicated fibre, part new and part older fibre reused. [P] — [Microsoft Source](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/); distance from [GCN](https://gcn.com/crews-linked-two-data-centers-700/22461/)†. [D] 1,127 km of straight glass = 5.5 ms one way at least.
- Meta: "a single AI Backbone site-pair is twice the size of the global backbone". [P] — Meta 10X Backbone.
- Hollow-core fibre, where light travels in air: Azure's hybrid cables hold 32 hollow-core and 48 ordinary strands, on two metro routes of over 20 km. [P] — [Microsoft, 20 Mar 2025](https://techcommunity.microsoft.com/blog/azurenetworkingblog/the-deployment-of-hollow-core-fiber-hcf-in-azures-network/4395340).

### Inferences
- [D] Ceiling if fully lit at 51.2 Tb/s per pair: 864 strands = 432 pairs = 22 Pb/s; 6,912 strands = 3,456 pairs = 177 Pb/s.
- [D] Pairs needed: 1 Pb/s = 20 pairs; 16 Pb/s = 313; 48 Pb/s = 938.
- **Estimate [E], ours:** a training campus tied into an AI WAN probably lights single to tens of Pb/s toward sister sites; the share needed for users is far smaller (section 10). Say this as an estimate only.

### Gaps
- No operator publishes lit capacity into a campus. Wisconsin-Atlanta capacity is not disclosed.

---

## 9. How does traffic reach users, and how long does it take?

### Takeaway
From Abilene the first stop is almost certainly Dallas, about 280 km east, where networks meet. A round trip from west Texas is roughly 4 ms to Dallas, 40 ms to New York, 40-45 ms to San Francisco and 110 ms to London.

### Cited Findings
- DE-CIX Dallas: peak 2.87 Tb/s (3 Dec 2026), up 64% from 1.75 Tb/s at the end of 2025; 16.8 Tb/s connected; 34 data centers. Dallas-Fort Worth as a whole: nine exchanges, 446 networks, 60+ facilities, 35+ Tb/s of peering. [R] — [IT Brief, 3 Dec 2026](https://itbrief.co.uk/story/de-cix-dallas-marks-10-years-as-traffic-hits-2-87-tbit-s).
- [D] The whole exchange's record, 2.87 Tb/s, is one fifth of one Rubin GPU's NVLink in one direction (14.4 Tb/s). Two GPUs' network ports (3.2 Tb/s) would exceed it.
- 400 South Akard Street is a Dallas building with a main meet-me room; new long routes are being brought into it. [R] — [Dallas Innovates, 3 Nov 2025](https://dallasinnovates.com/dallas-based-gigabit-fiber-picks-nokia-lightriver-for-future-ready-network-buildout-in-texas-arizona).
- OpenAI has two network numbers in PeeringDB (AS232 and AS401518, updated Nov 2026) and lists no exchanges, facilities or traffic for either. [P] — [PeeringDB](https://www.peeringdb.com/api/net?name_search=OpenAI&depth=2). It is hiring for a network spanning "clouds, PoPs, and self-built data center locations". [R]† — [SDxCentral](https://www.sdxcentral.com/news/openais-stargate-hiring-for-principal-network-engineer-to-define-global-routing-and-backbone-architecture/).
- chatgpt.com answers from Cloudflare addresses, so users meet an edge server near them first. Own DNS lookup, 31 Dec 2026: 104.18.32.47 and 172.64.155.209, Cloudflare name servers.
- Measured round trips from Dallas, 31 Dec 2026: Chicago 23.4 ms, Los Angeles 30.9, **New York 36.8**, **San Francisco 40.1**, Seattle 50.3, **London 106.1**, Tokyo 126.8, Frankfurt 130.9. [P] — [WonderNetwork](https://wondernetwork.com/pings/Dallas).
- New York-London about 63.5-63.8 ms round trip. [P]† — [Hats Network](https://hatsnet.io/docs/network/latency/pairs/nyc-lon-rtt).
- Subsea: Meta's Petal, US-France, about 7,000 km, 1 Pb/s, announced 21 Sept 2026, in service 2029, about twice today's best. [R] — [IEEE ComSoc blog](https://techblog.comsoc.org/?p=1077321). Meta's Waterworth: over 50,000 km, 24 fibre pairs. [P]† — [Meta, 14 Feb 2025](https://engineering.fb.com/2025/02/14/connectivity/project-waterworth-ai-subsea-infrastructure/).

### Inferences
- [D] Abilene-Dallas: 280 km straight; a real route 1.3-1.5 times longer is 360-420 km; round trip 2 x 360-420 / 204 = 3.6-4.1 ms. Adding this to the Dallas figures: New York about 41 ms, San Francisco about 44 ms via Dallas (less if it goes west directly), London about 110 ms.
- The wait a user notices is the model thinking, not the wire.

### Gaps
- No published Abilene-Dallas latency. No published share of AI traffic through Dallas.

---

## 10. How little does chat need?

### Takeaway
A million people reading streamed answers at once need about 64 Gb/s. One NVLink 6 link, one of 36 on a single GPU, carries 400 Gb/s each way, about six times as much.

### Cited Findings
- Measured at the network: ChatGPT and Copilot text answers arrive at "relatively modest downstream rates (below 8 KB/s)"; Gemini peaks up to about 40 KB/s; a different test shows a ChatGPT median of about 30 kB/s. [P] — ["From Prompts to Packets", arXiv 2510.11269, Oct 2025](https://arxiv.org/html/2510.11269v1).
- Generative AI was about 0.31% of mobile traffic in one advanced market, up from 0.06% eighteen months earlier. [P]† — [Ericsson, 2026](https://www.ericsson.com/en/reports-and-papers/mobility-report/articles/generative-ai-traffic-in-advanced-market).
- OpenAI's API handles over 15 billion tokens a minute; over 1 billion weekly users (Aug 2026). [R]†, weak secondary source — [SQ Magazine](https://sqmagazine.co.uk/chatgpt-statistics.md).

**Worked comparison [D]** (raw: 50 tokens/s x 4 bytes = 200 bytes/s = 1.6 kb/s; as measured on the wire, 8 kB/s = 64 kb/s)

| Pipe, one direction | Capacity | Streams as measured (64 kb/s) | Streams of bare text (1.6 kb/s) |
|---|---|---|---|
| One million streams need | - | 64 Gb/s | 1.6 Gb/s |
| One NVLink 6 link | 400 Gb/s | 6.25 million | 250 million |
| One 800G optical port | 800 Gb/s | 12.5 million | 500 million |
| One GPU's NVLink (36 links) | 14.4 Tb/s | 225 million | 9 billion |
| One lit fibre pair | 51.2 Tb/s | 800 million | 32 billion |
| One rack's NVLink | 1.04 Pb/s | 16 billion | 648 billion |

- [D] 15 billion tokens a minute = 250 million a second x 4 bytes = 1 GB/s = **8 Gb/s of bare text**: all of OpenAI's API traffic, as plain text, would fit in one port of a cheap 10-gigabit switch.

### Inferences
- Best line for the story: everybody on Earth could be reading a streamed answer at once and the text would use half of one rack's internal wiring (8.2 billion x 64 kb/s = 525 Tb/s against 1,037).
- Images, voice, video, file uploads and agents need far more; the comparison is for text only.

### Gaps
- No operator has published real outgoing traffic.

---

## 11. What happens when something breaks?

### Takeaway
Inside, links fail every minute and nobody notices, because traffic is sprayed over hundreds of paths. Outside, one cut means repair in hours while other routes carry the load; the known disasters are two "separate" routes failing together.

### Cited Findings

**Inside**
- "Multiple link flaps each minute" between switch layers with no measurable effect; rerouting in microseconds, against seconds or tens of seconds before; four upper switches rebooted during one frontier training run. [P] — [OpenAI, 2026](https://openai.com/index/mrc-supercomputer-networking).
- Losing one of eight planes costs one eighth of a GPU's network speed. Losing one leaf-spine link costs 0.4% of a plane. [P] — [MRC paper](https://cdn.openai.com/pdf/resilient-ai-supercomputer-networking-using-mrc-and-srv6.pdf) and OpenAI post.
- A glitch in one switch transceiver dropped four links and cut a 50,000-GPU job's throughput by about 25% for about a minute; it then recovered, and no server was removed. [P] — MRC paper.
- Older networks were fragile: with link failures every five years per link, a 100,000-GPU job would meet its first failure after 26 minutes. [E] — [SemiAnalysis, June 2024](https://newsletter.semianalysis.com/p/100000-h100-clusters-power-network).

**Outside**
- Real incidents (India, 2026): Yotta Mumbai fully cut off by one severed fibre, first estimate 1.5 hours; Chennai, 18 June 2026, main and backup links failed together, 7 hours 1 minute. [P]† — [Extreme IX status](https://status.extreme-ix.org/incidents/370954).
- Two carriers are not automatically two routes: they may share a duct, a bridge or a central office. [R]† — [Open Exam Prep](https://open-exam-prep.com/study-guides/bicsi-dcdc/ch10-communications-cabling/sec05-site-communications-rcdd-coordination).
- A standard fibre contract (Zayo's) lists third-party cuts as force majeure, so the data center carries the outage. [R]† — [Global Data Center Hub](https://www.globaldatacenterhub.com/p/data-center-fiber-force-majeure-insurance).
- Backup for managing equipment: 4G/5G, Starlink or a second fibre into the out-of-band network. [P]†, vendor descriptions, not tied to any named campus — [Digi](https://www.fastcasual.com/companies/showcases/ventus/products/digi-ventus-managed-starlink-connectivity/), [Ground Control](https://groundcontrol.com/guides/a-guide-to-satellite-out-of-band-management/).

### Inferences
- If a campus loses all outside fibre, training inside one building can go on; multi-site training and all user traffic stop. Logical reasoning, no source.
- A small satellite dish and a mobile antenna on the security or network building is plausible set dressing; describe it as "typical", not as fact about Abilene.

### Gaps
- No public report of a fibre cut stopping a training cluster was found. No microwave backup at a named AI campus was found.

---

## 12. What does it look like? (for 3D modelling)

### Takeaway
Black cables and orange plastic underground, yellow fibre indoors, yellow raceways overhead, grey precast concrete huts in a fenced acre along the route.

### Cited Findings

**Underground, outdoors**

| Object | Size | Look | Source |
|---|---|---|---|
| Telecom manhole, inside | 12 x 6 x 7 ft high (3.7 x 1.8 x 2.1 m), or 8 x 6 x 7 ft | precast concrete, one round cover and fixed ladder up to 12 ft long, two covers above that; sump 8 in across | [P] [Los Alamos standard](https://engstandards.lanl.gov/esm/communications/Ch19-G50-R0.pdf) |
| Older carrier entry vault | 6 x 6 x 6 ft, now being enlarged | concrete | [R]† [Fierce Network](https://www.fierce-network.com/cloud/ai-connectivity-requirements-are-reshaping-data-center-design-location) |
| Handhole | 30 x 48 in opening, 36 in deep (0.76 x 1.22 x 0.91 m) | polymer concrete (grey is usual; colour not stated in the source), two-piece lid, two bolts, fibre-optics logo on the lid | [P]† [Millennium](https://www.mymillennium.us/?p=71355), [Jensen](https://www.jensenprecast.com/products/handhole-assembly-30-x-48-tier-22-polymer-concrete/) |
| Spacing | manholes at most 600 ft (183 m) apart; at least 24 in (0.6 m) of cover | slight slope to drain into manholes | [P] Los Alamos standard |
| Duct | 4 in conduit, each with three 1.5 in inner ducts | ends with a pull string, sealed | [P] Los Alamos standard |
| Precast duct bank section | 20 ft long, 17,000 lb | concrete beam with plastic pipes through it | [R] [ENR](https://www.enr.com/articles/61855-mortenson-deposits-a-wealth-of-know-how-in-data-center-duct-bank) |
| Colour for communications | orange: markers, flags, paint, conduit | voluntary US code | [P]† [APWA](https://www.apwa.org/wp-content/uploads/Uniform-Color-Code-1.pdf) |
| Microduct bundle | 4-way 7/4 mm about 0.73 in across | orange sheath, coloured tubes inside (blue, brown, green, grey, orange, red, white) | [P]† [Dura-Line](https://www.duraline.com/-/ods/Resource/457/3042/Original/DL_FP%20HDPE_10.22.pdf) |

**High-count outdoor cable** (black polyethylene sheath) — [P] [AFL wrapping tube cable](https://www.aflglobal.com/en/products/fiber-optic-cable/high-density/wrapping-tube-cable/200-um-wrapping-tube-cable-wtc-with-swr), densest version

| Strands | Diameter | Weight | Tightest bend while pulling |
|---|---|---|---|
| 864 | 15.0 mm | 170 kg/km | 300 mm radius |
| 1,728 | 19.0 mm | 265 kg/km | 380 mm |
| 3,456 | 25.5 mm | 450 kg/km | 510 mm |
| 6,912 | 29.8 mm (35.0 mm in the older version) | 640 kg/km | 596 mm |

- So 6,912 strands fit in a cable about as thick as a broom handle. Corning's 3,456-strand versions are 29 and 34 mm. [P]† — [Corning](https://www.corning.com/content/dam/corning/catalog/coc/documents/brochures/LAN-2820-AEN.pdf). An 864-strand "microfiber" is 10-11 mm. [R] — [Data Center Frontier](https://www.datacenterfrontier.com/edge-computing/podcast/55403337/ai-puts-fiber-on-the-critical-path).
- Hollow-core and other cables are blown through the duct with compressed air; joints sit in chambers a few hundred metres apart. [P] — [Microsoft](https://techcommunity.microsoft.com/blog/azurenetworkingblog/the-deployment-of-hollow-core-fiber-hcf-in-azures-network/4395340).
- Individual strands repeat twelve colours: blue, orange, green, brown, slate, white, red, black, yellow, violet, rose, aqua. [P] — [Fiber Optic Association](https://www.thefoa.org/tech/ColCodes.htm).
- Splice housings: wall cabinet for 6,912 strands, 585 x 1,222 x 227 mm, 48 trays [P]† ([AFL](https://www.AFLglobal.com/au/-/media/Project/AFL-Global/Product-Specification-Sheet/FiberOpticConnectivity/6912F-Mass-Fusion-Splice-Wall-Cabinet-(1).pdf)); underground dome for 1,152 strands about 590 mm long and 230-260 mm across [P]† ([Tripp Lite](https://assets.tripplite.com/submittal-drawing/submittal-drawing-n600d-1152-6.pdf)).

**Indoors**
- Jackets: single-mode yellow; multimode OM3/OM4 aqua; OM5 lime green; old multimode orange. Plugs: single-mode blue, angled single-mode green, OM3/OM4 aqua. Outdoor cable black. [P] — [Fiber Optic Association](https://www.thefoa.org/tech/ColCodes.htm). The parallel single-mode links used here have angled MPO plugs, so **yellow cable with green plugs** is the right default.
- Trunk of 144 strands: 11.8-12.1 mm, yellow jacket. [P]† — [CommScope](https://commscope.com/globalassets/digizuite/119659-p360-760242060-external.pdf). Thin single link cable: 3.0 mm. [P]† — [FS](https://resource.fs.com/mall/doc/202306051416070c94mg.pdf).
- [D] A Blackwell or Rubin rack's 1,152 back-end strands = eight 144-strand trunks of about 12 mm, or 72 cables of 3 mm.
- Overhead raceway (Panduit FiberRunner), smooth plastic trough with lid, comes in **yellow**, orange and black. Large: 644.6 mm wide, 113-114 mm high, in 10 ft (3.05 m) lengths. Medium: 329.4 x 112.8 mm. [P]† — [24x4](https://www.panduit.com/en/products/wire-routing-management-protection/fiber-routing-systems/fiber-routing-channel-covers/fr24x4yl10.html), [12x4](https://www.panduit.com/content/dam/panduit/en/wire-routing-management-protection/documents/fiberrunner-12x4-routing-system-na-frsp21-ww-eng/fiberrunner-12x4-routing-system-na-frsp21-ww-eng.pdf).
- Transceiver plug (OSFP): about 22 mm wide, 107 mm long. [R] — [FiberMall](https://www.fibermall.com/blog/osfp-transceiver-complete-guide.htm).
- Switch fronts: 2-unit switch with 64 cages in rows; 2-unit photonic switch with 128 tiny fibre ports and coolant couplings; 5-unit one with 512. [P] — [NVIDIA](https://networking-docs.nvidia.com/sn6000hw/introduction).
- Patch frames: 4-unit shelf with 576 single plugs or 3,456 strands on multi-fibre plugs [P]† ([Siemon, via Cabling Installation](https://www.cablinginstall.com/data-center/article/16472124/high-density-fiber-system-houses-576-lc-or-3456-mpo-fibers-in-4u)); full-height frame with 3,456 single plugs [P]† ([CommScope NG4access](https://COMMSCOPE.COM/globalassets/digizuite/3038-ng4access-odf-platform-br-314120-en.pdf)) or 15,552 strands on multi-fibre plugs [P]† ([Leviton](https://es.leviton.com/products/network-solutions/fiber-systems/fiber-enclosures/hdx-fiber-distribution-frame)).

**Amplifier huts along the route**
- Every 80-100 km (50-62 miles). [R] — [DCD via BeBeez, 23 Sept 2026](https://bebeez.eu/2026/09/23/are-in-line-amplifiers-ready-for-the-age-of-ai/), [Meta, 10 Jan 2025](https://engineering.fb.com/2025/01/10/production-engineering/ila-evo-in-line-amplifier-sites-meta/).
- Zayo's usual hut: **24 x 36 ft (7.3 x 11 m) precast concrete, about 46 racks**, one of some 1,300. [R]† — [DCD](https://www.datacenterdynamics.com/en/analysis/everything-you-need-to-know-about-in-line-amplifiers/).
- Common smaller hut: about 24 racks, also 12 and 6. Power today 2-4 kW a rack, up to 12 kW for hyperscale; about an acre of land; Verizon plans two shelters and two generators per site. [R] — DCD via BeBeez.
- "Concrete shells ... atop concrete foundations", chain-link fence, diesel generators, lead-acid batteries, equipment at 22 °C. [P] — Meta, 10 Jan 2025.
- Amplifier racks: older gear took 8 rack units for 4 fibre pairs; new gear 1 unit for 4 pairs, up to 160 pairs a rack at 93 W per pair. [R] — DCD via BeBeez.

**Suggested walk, GPU to world** (path [D], each object sourced above)
1. GPU and its memory; 2. copper cartridge behind the rack; 3. network card and OSFP plug; 4. yellow fibre up into the yellow raceway; 5. middle-of-row leaf switch; 6. spine switch row, one aisle per plane; 7. patch frames, green plugs; 8. splice cabinet, where yellow indoor cable becomes black outdoor cable; 9. duct bank to the next building; 10. meet-me room; 11. entry vault, black cable into orange duct; 12. handhole by a ranch road, orange marker post; 13. amplifier hut, one of three or four before Dallas; 14. Dallas carrier building and exchange; 15. edge server near the user, or a beach landing for London.

### Inferences
- [D] At 80-100 km spacing, Abilene-Dallas by a 360-420 km route passes about three or four huts.
- ServeTheHome's Colossus tour shows the cabling running overhead, above the racks. No Abilene or Fairwater photographs were examined for this note.

### Gaps
- Official raceway colours and cable colours at Abilene, Fairwater and Colossus were not documented; check photographs before copying a named site.
- No dimensions found for a 6,912-strand underground splice closure or for a modern AI-campus entry vault; the 12 x 6 x 7 ft manhole is the best documented stand-in.
- Exact outer dimensions of the SN6000 switches were not on the page read.

---

## 13. Which figures are safe to speak aloud, and which are not?

### Takeaway
Use the operators' own numbers as facts, name the speaker for Corning's and AFL's, and say "about" or "our estimate" for anything derived.

### Cited Findings
- **Safe, published:** 22 TB/s memory, 3.6 TB/s NVLink, 1.6 Tb/s network per GPU ([NVIDIA](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72.md)); 131,072 GPUs in two layers ([MRC paper](https://cdn.openai.com/pdf/resilient-ai-supercomputer-networking-using-mrc-and-srv6.pdf)); 51.2 Tb/s per pair ([Meta](https://engineering.fb.com/2025/10/16/data-center-engineering/10x-backbone-how-meta-is-scaling-backbone-connectivity-for-ai/)); 700-mile AI WAN ([Microsoft](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)).
- **Name the speaker:** 8 million miles (Corning's chief executive, [CNBC](https://www.cnbc.com/2026/01/27/apple-supplier-corning-wins-6-billion-from-meta-for-ai-optical-fiber.html)); 1,152 strands per rack and several 6,912-strand cables between buildings (AFL, [FBA](https://fiberinfrastructure.org/2026/04/15/fibers-uniqueness-inside-the-data-center/)); five million connections (Nadella, [Dwarkesh](https://www.dwarkesh.com/p/satya-nadella-2)).
- **Say "about" or "we estimate":** switches, cables and transceivers at 100,000 and 400,000 GPUs; 364 Pb/s campus total; latency from Abilene; lit capacity of a campus.

### Inferences
- The strongest cross-checked number is 1,152 strands per rack: quoted by AFL and reproduced from first principles (72 x 16).

### Gaps
- Conflicts left open: NVLink per rack 260 against 216 TB/s (both NVIDIA); HBM4 22 against 19.2 TB/s (NVIDIA US and EU pages); co-packaged optics saving 30 to 9 W against 25 to 5 W (both NVIDIA); Azure WAN 18 against "more than 4" Pb/s (same Microsoft page).
