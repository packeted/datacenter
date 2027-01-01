# NVIDIA rack-scale hardware: evidence for the 3D model and narration

Research date: 2026-12-31. Main subject: **NVIDIA Vera Rubin NVL72** (and DGX Vera Rubin NVL72, NVIDIA's own branded build of it).

**Tags.** [primary] = NVIDIA, or the maker of the product described (Lenovo, Dell, Vertiv, CoreWeave, SEC filing). [press] = journalists or analysts. [estimate] = my own arithmetic or reading off a picture; the working is given. Every link is the page the fact came from.

**How to use the numbers.** NVIDIA lowered two headline bandwidths in autumn 2026. Many of its own blogs, guides and press pages still show the old ones. Use the "current" column in section 2.4.

---

## 0. The facts to get right first

| Question | Answer |
|---|---|
| Latest system shipping | Vera Rubin NVL72: 72 Rubin GPUs + 36 Vera CPUs in one rack [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| Trays | 18 compute trays (1U) + 9 NVLink 6 switch trays (1U) [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) |
| Order, bottom to top | blanks, 2 power shelves, 8 compute, 9 switch, 10 compute, 2 power shelves, 2 management switches, blank [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design) |
| Rack size | 600 W x 2,294 H x 1,068 D mm; 1,200 mm deep with the extension frame [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Loaded weight | about 4,000 lb, roughly 1,800 kg [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) |
| Power | 227 kW (MaxP), 187 kW (MaxQ), 156 kW (MaxLPS) [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| Inside-rack voltage | about 50-54 V DC on one liquid-cooled 5,000 A bus bar, **not** 800 V [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) |
| Cooling | 100% liquid-cooled trays, no fans in them, 45 °C supply [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) |
| Colour | NVIDIA's own trays: champagne gold. Lenovo and Gigabyte: silver [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-configuration-VRNVL72.png) [[primary]](https://lenovopress.lenovo.com/assets/images/LP2527/Vera_Rubin_NVL72_Front_Right_View_v3.jpg) [[press]](https://www.servethehome.com/gigabyte-nvidia-vera-rubin-and-more-at-nvidia-gtc-2026/) |

---

## 1. Status, naming, customers, what comes next

### 1.1 Shipping status (end of December 2026)
- NVIDIA reported Vera Rubin NVL72 as shipped in its third quarter of fiscal 2027 (ended 25 October 2026) and called it its fastest product ramp. [[primary]](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000088/q3fy27pr.htm)
- Running at CoreWeave, Google Cloud, Microsoft Azure, Oracle Cloud and Nebius; NVIDIA said SpaceXSI was "coming online soon". Oracle and Google Cloud had made instances generally available. [[primary]](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000088/q3fy27pr.htm)
- CoreWeave announced on 30 September 2026 that it had a cluster doing production work for its customer Cognition. It uses Dell-built racks. [[primary]](https://www.coreweave.com/news/coreweave-delivers-nvidia-vera-rubin-nvl72-performance-at-production-scale-starting-with-cognition)
- Production shipments began in August 2026, per NVIDIA's 26 August earnings call as reported. Some outlets say July; I would use August. [[press]](https://gpuwerk.com/blog/nvidia-vera-rubin-for-buyers/)
- Journalists saw racks running OpenAI workloads in NVIDIA's own Engineering SuperLab. [[press]](https://www.tomshardware.com/tech-industry/artificial-intelligence/behind-the-scenes-at-nvidias-engineering-superlab-vera-rubin-nvl72-running-openai-workloads-800vdc-demonstrated-and-more)
- NVIDIA also introduced DSX POD, a reference design that puts a complete Vera Rubin AI factory inside modular containers. [[primary]](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000088/q3fy27pr.htm)
- Planned: a Japanese national AI factory with 27,500 Rubin GPUs and 13,750 Vera CPUs. [[primary]](https://nvidianews.nvidia.com/news/japan-government-industrial-leaders-and-nvidia-launch-the-worlds-first-national-ai-infrastructure)

### 1.2 Name history
- At GTC 2025 the rack was "Vera Rubin **NVL144**", counting compute dies (72 packages x 2 dies). It went back to **NVL72** around CES, January 2026. Same hardware. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- So older articles about "Vera Rubin NVL144" mean today's NVL72. Do not confuse it with **Kyber NVL144**, a future rack with 144 GPU packages. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)

### 1.3 What is announced next
- **Rubin Ultra** (2027): NVL576 now means **eight** MGX (Oberon-type) racks of 72 GPUs joined in one NVLink domain, with copper inside racks and direct optical links between them. In 2025 "NVL576" meant one 600 kW Kyber rack. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- **Kyber**: a new rack with trays standing vertically like books, plugged into a PCB midplane instead of cable cartridges, 144 GPUs, 800 V DC. Kyber NVL1152 (eight Kyber racks) is placed in the Feynman era. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- SemiAnalysis reported in July 2026 that Kyber had slipped to 2028 because the midplane board is hard to make. NVIDIA told reporters only that its roadmap was intact. [[press]](https://www.tomshardware.com/pc-components/gpus/nvidias-kyber-rack-for-rubin-ultra-slips-to-2028) [[press]](https://www.datacenterdynamics.com/en/news/nvidia-pushes-kyber-release-to-2028-following-manufacturing-concerns-report/)
- On the 17 November 2026 call NVIDIA kept Rubin Ultra for 2027 and Feynman for 2028, as reported in transcripts. I could read this only through search summaries. [[press]](https://www.benzinga.com/content/63374236/nvidia-q3-2027-earnings-call-transcript)
- A change of Rubin Ultra from four compute dies to two is reported, not confirmed. [[press]](https://www.igorslab.de/en/nvidia-rubin-ultra-four-die-scrapped-reversal/)
- **Safe narration:** "The next step is Rubin Ultra, planned for 2027; a radically different rack called Kyber follows later."

### 1.4 People
- Do not name NVIDIA's current chief executive without a fresh check. An 8-K says Jensen Huang resigned on 11 November 2026 and CFO Colette Kress became interim CEO [[primary]](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvda-20261111.htm). A third-party analysis says Huang was reinstated on 22 November [[press]](https://sec-api.io/insights/nvidia-nvda-jensen-huang-reinstated-as-ceo-the-23-nov-8-k-q3-earnings-and-stock-moves-sec-filing-analysis); I did not confirm that in the filing itself. The 17 November results release quotes Kress as interim CEO and mentions a search for a new chief executive. [[primary]](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000088/q3fy27pr.htm)

---

## 2. The Vera Rubin NVL72 rack

### 2.1 Vertical layout: NVIDIA's own rack elevation (use this)
From the rack-elevation figure in NVIDIA's reference architecture. RU 1 is at the bottom. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)

| RU [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design) | Contents | RU count |
|---|---|---|
| 48 | blank | 1 |
| 46-47 | two SN2201 management switches | 2 |
| 45 | blank | 1 |
| 42-44 | power shelf (3U) | 3 |
| 39-41 | power shelf (3U) | 3 |
| 38 | rack stiffener | 1 |
| 28-37 | **10 compute trays** | 10 |
| 19-27 | **9 NVLink switch trays** | 9 |
| 11-18 | **8 compute trays** | 8 |
| 10 | rack stiffener and leak drip pan | 1 |
| 7-9 | power shelf (3U) | 3 |
| 4-6 | power shelf (3U) | 3 |
| 1-3 | blanks; RU 1 also holds the rack drip pan | 3 |

- The 27 trays fill RU 11-37 with no gaps: 27 x 44.45 = **1,200 mm** of continuous tray faces. [estimate]
- 48 x 44.45 = 2,134 mm of rack units in a 2,294 mm rack, so about 160 mm is left for base and top frame. [estimate from [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)]
- The DGX user guide and the system-hardware page show the same order. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware)

### 2.2 Mechanical dimensions (mm)

| Item | W | H | D | Weight | Source |
|---|---|---|---|---|---|
| Rack, 48U EIA 19-inch | 600 | 2,294 | 1,068 (1,200 with extension) | 185 kg empty | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Rack, another builder | 600 | 2,300 | 1,200 | - | [[primary]](https://www.amax.com/product/liquidmax-nvidia-vera-rubin-nvl72/) |
| Compute tray | 438 | 43.6 | 766 (799 with water connectors) | 29 kg (doubtful) | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| NVLink switch tray | 447 (also given as 438) | 43.3 (43.6) | 770 (766) | 17 kg (doubtful) | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Power shelf, 3U | 448 | 131.4 | 894.8 | - | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| SN2201 management switch | 438 | 43.6 | 781 (see section 11) | 11.39 kg | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Front flange to flange | 483 | - | - | - | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Between rails | 448 | - | - | - | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |

- Pitch is the standard **44.45 mm** rack unit, not the 48 mm OpenU of Open Rack: the trays are 43.6 mm high and the rack is described as 48U EIA. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- "Oberon" is the nickname for this rack shape, used since GB200; NVIDIA calls this version third-generation MGX. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)

### 2.3 Power
- Four power shelves, 110 kW each, each with six 18.3 kW power supplies. They are the only part of the main rack stack with fans, apart from the management switches. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- Each shelf takes two 100 A AC feeds at 415-480 V, so **eight thick power cables per rack**, with 5-pin IEC 60309 plugs. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- Three of the four shelves are enough to run the rack. [[primary]](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf) [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- Output is 54 V DC nominal at the shelf; trays accept 47.5-51.5 V, nominal 50 V. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- One vertical bus bar, centre rear, rated 5,000 A, and itself liquid-cooled. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- Built-in energy storage of 400 J per GPU smooths the load. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- NVIDIA's facility guide plans for **up to 330 kW** per cabinet [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview); Lenovo shows about 220 kW average and about 315 kW peak on the bus bar [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72). Use 190-230 kW for "what it draws" and 330 kW for "what the building must allow for".
- **800 V DC is not inside this rack.** It exists as an optional separate side rack that feeds shelves converting 800 V to 50 V; NVIDIA demonstrated one to journalists. It becomes standard with Kyber. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) [[press]](https://www.tomshardware.com/tech-industry/artificial-intelligence/behind-the-scenes-at-nvidias-engineering-superlab-vera-rubin-nvl72-running-openai-workloads-800vdc-demonstrated-and-more)

### 2.4 Performance: old and current figures

| Per rack | Announced January 2026 | **Current (October 2026)** | Source of current |
|---|---|---|---|
| NVFP4 inference | 3,600 PF | **3,600 PF** | [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| NVFP4 training | 2,520 PF | **2,520 PF** | [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| HBM4 capacity | 20.7 TB | **20.7 TB** | [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| HBM4 bandwidth | 1,580 TB/s | **1,400 TB/s** | [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| NVLink 6 bandwidth | 260 TB/s | **216 TB/s** | [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| Scale-out bandwidth | 28.8 TB/s | **32.4 TB/s** | [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| CPU memory (LPDDR5X) | 54 TB | **up to 54 TB** | [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| CPU cores | 3,168 | **3,168** | [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |

| Per GPU | January 2026 | **Current** | Source of current |
|---|---|---|---|
| HBM4 bandwidth | 22 TB/s | **19.2 TB/s** | [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) [[press]](https://www.servethehome.com/nvidia-updates-rubin-gpu-specs-as-first-production-hardware-arrives/) |
| NVLink 6 | 3.6 TB/s | **3.0 TB/s** | [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) [[press]](https://www.servethehome.com/nvidia-updates-rubin-gpu-specs-as-first-production-hardware-arrives/) |
| Scale-out | 1.6 Tb/s each way | **0.45 TB/s both ways together** | [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) |

- The January figures are in NVIDIA's launch blog. [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/)
- The cut was explained as early targets giving way to volume-production specifications. [[press]](https://www.neoteo.com/en/nvidia-explains-vera-rubins-revised-specs-and-performance-claims)
- Check: 19.2 TB/s over 8 stacks is 2.4 TB/s per stack, or 9.375 Gb/s on each of 2,048 pins. [estimate]
- NVIDIA counts about 1.3 million components and nearly 1,300 chips per rack. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)

### 2.5 The NVLink copper spine
- **Four vertical cable cartridges** at the rear carry all GPU-to-GPU traffic; there are no active electronics in them. [[primary]](https://docs.nvidia.com/dccpu/vera-mn-perf-tuning-guide/overview.html) [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- About **5,000 copper cables**, more than **2 miles (3.2 km)** in total. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- That averages roughly 0.65 m per cable. [estimate: 3,219 m / 5,000]
- Each of 72 GPUs has 36 links, one to every one of the 36 switch chips, so any GPU reaches any other in one hop through one switch. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware)
- Signalling is 224 Gb/s each way, sent in both directions at once on the same wire pair (448 Gb/s per pair). That is how the bandwidth doubled with the same number of cables as the previous rack. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)

### 2.6 Liquid manifolds
- Two vertical stainless-steel manifolds (304L/316L), supply and return, one at each side of the rear. Racks can be fed from the top or the bottom. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)
- **Seen from the front, cold is on the left and hot on the right. Seen from the rear, hot is on the left and cold on the right.** A lab photo of the rear shows a red label on the left coupling and a blue "COLD" label on the right. [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg) Agrees with the tray layout in [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution).
- Large FD83 dry-break couplings join the manifold to the building hoses. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- One small quick connector per tray per manifold, at 1U pitch. NVIDIA says size UQD08 [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/); Lenovo's table says UQDB04 [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72). I would trust NVIDIA.
- There is a drip tray in the rack and leak detection in both trays and rack. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)

### 2.7 Management switches
- Two SN2201: 48 RJ45 ports at 1 Gb/s and four 100G QSFP28. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- 63 thin management cables per rack: 36 from compute trays, 27 from switch trays. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/network-logical-architecture)

---

## 3. Compute tray

### 3.1 Contents (per 1U tray)
- 4 Rubin GPUs and 2 Vera CPUs on two superchip boards, 200 PF NVFP4 inference. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/)
- 8 ConnectX-9 network chips, serving four double OSFP cages (eight 800G ports). [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)
- 1 BlueField-4 processor with two 400G QSFP112 ports. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)
- 4 front E1.S data drives (7.68 TB) and one internal boot drive. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)
- Up to 1.5 TB LPDDR5X per Vera CPU, in replaceable SOCAMM modules: 8 per CPU, 16 per tray. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) Lenovo sells it with 768 GB per CPU. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)

### 3.2 Construction
- No internal cables, no loose hoses, no fans. A circuit-board midplane crosses the tray and modules plug into it from front and rear. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) [[press]](https://www.servethehome.com/nvidia-vera-rubin-nvl72-rack-at-hot-chips-2026/)
- NVIDIA says assembly takes about 5 minutes against about 2 hours before. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- Modules, front to rear [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution):
  - front left and front right: two network modules each, stacked, each with two ConnectX-9 chips, a double OSFP cage and a drive bay;
  - front centre: BlueField-4, with the power delivery board above it;
  - beside it: system management module;
  - middle: midplane and internal liquid manifold;
  - rear left and rear right: the two superchip boards (code name Strata).
- One photo caveat: a demonstration tray still shows two thick ribbed hoses, one down each side, from the rear connectors to the internal manifold, and short ribbed loops on top of each superchip cold plate. Model these. [[press]](https://cdn.mos.cms.futurecdn.net/gYM8iWVbYcQd85T2x7qv7h.jpg)

### 3.3 Cooling and power in the tray
- One cold plate covers each whole superchip board: two GPUs, one CPU, memory and regulators. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- GPU cold plate channels are 100 micrometres apart (150 before), with a gold-plated contact face. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- Water enters at the rear-left corner and leaves at the rear-right corner, seen from the front. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- Each superchip board gets about 4,800 W at 50 V. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- At rack level Lenovo gives about 96% of heat to liquid and 4% to air. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)

---

## 4. The chips

### 4.1 Rubin GPU
- 336 billion transistors; two reticle-sized compute dies joined to act as one GPU; 224 SMs, 896 tensor cores. [[primary]](https://developer.nvidia.com/blog/inside-nvidia-rubin-gpu-architecture-powering-the-era-of-agentic-ai/)
- TSMC 3 nm class. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) [[press]](https://chipsandchange.tech/rubin-is-shipping-what-changed-at-the-silicon/)
- Two small I/O dies at the ends: one for the CPU link (NVLink-C2C), a larger one for NVLink 6 and PCIe. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-08.jpg)
- 288 GB HBM4 in eight 36 GB stacks. [[primary]](https://developer.nvidia.com/blog/inside-nvidia-rubin-gpu-architecture-powering-the-era-of-agentic-ai/) [[press]](https://www.servethehome.com/nvidia-updates-rubin-gpu-specs-as-first-production-hardware-arrives/)
- 50 PF NVFP4 inference, 35 PF training. [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/)
- Up to 2,300 W; an efficiency profile runs at 1,800 W. Both are software settings. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- Chips sit side by side on a CoWoS-L interposer of about four reticles. [[press]](https://chipsandchange.tech/rubin-is-shipping-what-changed-at-the-silicon/)
- Package size in mm is **not published**. Tom's Hardware judged the heat spreader to be about the size of Blackwell's. [[press]](https://tomshardware.com/pc-components/gpus/nvidias-vera-rubin-platform-in-depth-inside-nvidias-most-complex-ai-and-hpc-platform-to-date)
- A reticle field is at most 26 x 33 mm, 858 mm². Two dies side by side plus I/O dies and four HBM stacks along each long edge suggest a silicon area near 75 x 55 mm and a package near 90 x 75 mm. [estimate; scale it to the board picture instead if you have one]

**Die layout for the model**, left to right, from NVIDIA's Hot Chips 2026 slide [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-08.jpg): NVLink-C2C strip (about 8% of the width), compute die 1 (39%), compute die 2 (39%), NVLink 6 strip with PCIe in its top corner (14%). Each compute die shows four graphics clusters in a 2 x 2 block with cache between, and memory controllers along the top and bottom edges. So the eight HBM stacks sit **four above and four below**. Percentages are [estimate] read off the slide.

### 4.2 HBM4 stack
- A base die with DRAM dies stacked on it, joined by vertical copper wires through the silicon (TSVs) and tiny solder bumps. It sits beside the GPU on the interposer, not on top of it. [[press]](https://www.servethehome.com/sk-hynix-hbm-packaging-at-hot-chips-2026/)
- SK hynix HBM4: 2,048 data connections, over 20,000 TSVs, 16,148 base micro-bumps, **775 micrometres** total height. [[press]](https://www.servethehome.com/sk-hynix-hbm-packaging-at-hot-chips-2026/)
- Footprint about **12.8 x 11 mm** on one SK hynix slide and 12.4 x 11 mm on another. I would use 12.8 x 11, the more detailed slide. [[press]](https://www.servethehome.com/sk-hynix-hbm-packaging-at-hot-chips-2026/)
- Rubin's 36 GB stacks are 12 DRAM dies of 24 Gbit. [[primary]](https://developer.nvidia.com/blog/inside-nvidia-rubin-gpu-architecture-powering-the-era-of-agentic-ai/) [[press]](https://heise.de/-10419701)
- SK hynix fills the gaps with moulded underfill (MR-MUF) and works with TSMC on the base die. [[press]](https://www.trendforce.com/news/2025/09/12/news-sk-hynix-finalizes-worlds-first-hbm4-mass-production-ready-eyes-nvidia-approval/)
- 775 µm over 13 layers is about 60 µm a layer including the gap, so each DRAM die is about as thin as a human hair, or thinner. [estimate]

### 4.3 Vera CPU
- 88 Arm-compatible "Olympus" cores, 176 threads, 227 billion transistors, 1.2 TB/s memory bandwidth, 1.8 TB/s link to the GPUs. [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/)
- Several dies in one package: one large 3 nm compute die plus memory and I/O dies. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)

### 4.4 Networking chips
- ConnectX-9: 800 Gb/s; two per GPU. [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/) [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)
- BlueField-4: a 64-core Grace CPU with ConnectX-9, 128 GB memory, 800 Gb/s. [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/) The POD blog describes the storage-rack version as Vera CPU plus ConnectX-9. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)

---

## 5. NVLink 6 switch tray
- 9 trays x 4 switch chips = 36 chips. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware) [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)
- NVIDIA's launch figure is 28.8 TB/s per tray [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/); the revised rack figure implies about **24 TB/s** (216 / 9) [estimate].
- 14.4 teraflops (FP8) of in-network computing per tray. [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/)
- Trays can be swapped while the rack runs, and the rack keeps working when a switch goes offline. [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/)
- Fully liquid-cooled. Unlike the compute tray it **does** have a few internal cables, to its management module. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) [[press]](https://www.servethehome.com/gigabyte-nvidia-vera-rubin-and-more-at-nvidia-gtc-2026/)
- Front: no data ports. All NVLink goes out of the back. Only management ports on the left. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/network-port-types-VRNVL72.png)

---

## 6. Scale-out network and companion racks

### 6.1 Switches

| Switch | Ports | Optics | Cooling | H x W x D mm | Weight | Power | Source |
|---|---|---|---|---|---|---|---|
| SN6600-LD | 64 OSFP cages = 128 x 800G | pluggable | liquid, 5.7 L/min | 88 x 438 x 900 | 33 kg | 2.8-3.3 kW | [[primary]](https://networking-docs.nvidia.com/sn6000hw/specifications) [[primary]](https://networking-docs.nvidia.com/sn6000hw/liquid-cooling-specifications) |
| SN6600 (air) | 64 OSFP cages = 128 x 800G | pluggable | 5 rear fans | 133.35 x 438 x 767 | 52 kg | 3.2-3.9 kW | [[primary]](https://networking-docs.nvidia.com/sn6000hw/specifications) |
| SN6810-LD | 128 x 800G, MMC-16 fibre | co-packaged | liquid, 3.5 L/min | 87 x 438 x 900 | 32.5 kg | 2.0 kW typical | [[primary]](https://networking-docs.nvidia.com/sn6000hw/specifications) [[primary]](https://networking-docs.nvidia.com/sn6000hw/liquid-cooling-specifications) |
| SN6800-LD | 512 x 800G, MMC-16 fibre | co-packaged | liquid, 13.5 L/min | 220 x 438 x 900 | 95 kg | 8.3 kW typical | [[primary]](https://networking-docs.nvidia.com/sn6000hw/specifications) [[primary]](https://networking-docs.nvidia.com/sn6000hw/liquid-cooling-specifications) |
| Quantum-X800 Q3400-RA | 144 x 800G in 72 OSFP cages | pluggable | air | 177.8 x 438 x 850 | 60 kg | 2.9 kW typical, 7.0 kW maximum | [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf) |
| Quantum-X800 Q3450-LD | 144 x 800G on 72 double MPO sockets | co-packaged | liquid | 175 x 438 x 840 | 57.2 kg (doubtful) | 4.3 kW maximum | [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf) |

- Spectrum-6 moves 102.4 Tb/s per chip. SN6800 has four chips, 409.6 Tb/s. [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/) [[primary]](https://cdn.blueally.com/netsolutionworks/datasheets/powerswitch-sn6800-ld-spec-sheet.pdf)
- Co-packaged optics put the parts that turn electrical signals into light, and back, right beside the switch chip. The laser light comes from replaceable external modules, so there are no pluggable transceivers. NVIDIA claims five times the power efficiency. [[primary]](https://cdn.blueally.com/netsolutionworks/datasheets/powerswitch-sn6800-ld-spec-sheet.pdf) [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/)
- The Q3450-LD has 18 plug-in laser modules with 8 lasers each, 144 lasers in all. [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf)
- SemiAnalysis expects the pluggable version to be the more common one. [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution)

### 6.2 How the network is arranged
- Each GPU's traffic is split over separate parallel networks ("planes"). NVIDIA's DGX SuperPOD designs use two. [[primary]](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf) [[primary]](https://docs.nvidia.com/dgx-superpod-reference-architecture-with-dgx-vera-rubin-nvl72.pdf)

| Design | Building unit | 1st size | Larger sizes | Source |
|---|---|---|---|---|
| Spectrum-X Ethernet | 3 racks, 216 GPUs | 8 leaf + 4 spine | 1,728 GPUs: 64 + 32; 6,912 GPUs: 256 + 128 | [[primary]](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf) |
| Quantum-X800 InfiniBand | 8 racks, 576 GPUs | 16 leaf per unit | 1,152: 32 + 18; 4,608: 128 + 72; 10,368: 288 + 144 | [[primary]](https://docs.nvidia.com/dgx-superpod-reference-architecture-with-dgx-vera-rubin-nvl72.pdf) |

- For 9 units (27 racks, 1,944 GPUs) NVIDIA counts 3,888 rack-to-leaf cables and 3,888 leaf-to-spine cables. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/network-logical-architecture)
- Per rack that is **144 x 800G** links for GPU traffic, plus 36 x 400G for storage and general traffic. [estimate from 18 trays x 8 and 18 x 2, [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)]
- At 8 fibres per 800G link, GPU traffic alone needs about **1,150 fibres per rack**. [estimate]

### 6.3 The Vera Rubin POD
- 40 racks, 1,152 Rubin GPUs (so 16 NVL72 racks), 60 exaflops, nearly 20,000 dies, 1.2 quadrillion transistors. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- Five rack types. NVIDIA does not publish how the other 24 racks are divided. [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)

| Rack | What it is | Visual facts |
|---|---|---|
| Vera Rubin NVL72 | GPUs | see section 9 |
| Groq 3 LPX | 256 low-latency inference chips, 128 GB on-chip memory | 16 liquid-cooled **2U** trays with 16 chips each, no internal cables [[primary]](https://developer.nvidia.com/blog/inside-nvidia-groq-3-lpx-the-low-latency-inference-accelerator-for-the-nvidia-vera-rubin-platform/) |
| Vera CPU rack | up to 256 CPUs, 22,528 cores | liquid-cooled 48U MGX; up to 4 nodes per 1U tray [[primary]](https://www.nvidia.com/en-us/data-center/products/vera-rack/) [[primary]](https://developer.nvidia.com/blog/?p=114004); 64 BlueField-4 [[press]](https://www.theregister.com/2026/03/16/nvidia_vera_cpu_rack/). Probably 32 trays of 8 CPUs [estimate] |
| BlueField-4 STX / CMX | flash storage for AI "memory" | NVIDIA sample rack: 16 x 2U nodes, one 3U 110 kW power shelf, one management switch [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design) |
| Spectrum-6 SPX | network switches | up to 8 switches per rack, mostly blank panels [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design) |

- An air-cooled CPU alternative, "MGX Vera C2", has 18 x 2U chassis and needs a 70 kW cooling sidecar beside each rack. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)
- **Rubin CPX** (a 2025 plan for a context-processing GPU): SemiAnalysis says the version built into the NVL72 rack was dropped [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution), and CPX is not among the five racks NVIDIA showed in March 2026 [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/). Do not model it.

### 6.4 Floor layouts from NVIDIA (very useful for the 3D world)
NVIDIA's sample for **3 racks** [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design), about 8.2 m long x 5 m across both rows:
- Two rows, back to back, with an enclosed hot aisle (about 1.0 MW) between them. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)
- Liquid row, left to right: CDU | CMX | NVL72 | NVL72 | NVL72 | switch | switch | CDU. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)
- Opposite row: support | N/S switch | N/S switch | then three pairs of (narrow cooling sidecar + CPU rack). [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)
- A blue supply pipe and a red return pipe run along the **rear** of the liquid row, just inside the hot aisle, with one branch of each to every rack. A CDU at each end feeds both. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)

NVIDIA's sample for **6 racks** [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design), about 13.8 m x 5 m, 1.8 MW hot aisle:
- Liquid row: CDU | CMX | six NVL72 | narrow cable manager | three switch racks | CDU. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)
- Opposite row: support | six (sidecar + CPU rack) pairs | cable manager | three N/S switch racks. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)

Power labels in those figures: NVL72 187 kW, CPU rack 70 kW, CMX 35 kW, switch racks about 24 kW, CDU 1,350 kW. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)

**Hall and campus scale** [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview):
- The facility unit is one compute hot aisle plus one support hot aisle. NVIDIA's Vera Rubin arrangement has 14 NVL72 positions per unit, with at most 8 racks per row. [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)
- 18 units per hall, or 24 in the power-optimised design. [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)
- Example 250 MW-class site: 157 acres, 972,500 sq ft building, 4 halls in an H shape, 1,536 GPU racks, 110,592 GPUs, network core in the middle, dry coolers at the east and west ends, fibre runs up to 500 m. [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)
- 240 MW / 1,536 racks is 156 kW a rack, exactly the MaxLPS figure. [estimate]
- CDUs are in **mechanical galleries beside the hall** in this large design, and at the **ends of the row** in the small samples. Both are right; choose by scale. [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview)

The DGX SuperPOD drawing shows two rows, with a front row of 14 racks: 4 with nearly full-height gold trays, 8 NVL72, 2 mostly black. [[primary]](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf)

---

## 7. Cooling interface

| Item | Value | Source |
|---|---|---|
| Supply temperature | 45 °C design | [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) |
| Allowed range | 17-45 °C supply, return below 65 °C | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Coolant | PG25 (25% propylene glycol in water) or treated deionised water | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Filter | 50 µm | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Working pressure | below 72 psi (about 5 bar) | [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| Flow, design rule | at least **1.5 L/min per kW** | [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview) |
| Flow per rack at 227 kW | about 340 L/min | [estimate: 227 x 1.5] |
| Flow per rack at 330 kW | about 495 L/min | [estimate: 330 x 1.5] |
| Temperature rise | about 10 °C, so about 55 °C return | [estimate from that flow and PG25's heat capacity] |
| Facility water | 41 °C in, giving 45 °C to the rack | [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) |
| Outdoor heat rejection | dry coolers, no water evaporated in NVIDIA's design | [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview) |

**CDUs (coolant distribution units), for modelling** [[primary]](https://www.vertiv.com/4a247f/globalassets/shared/vertiv-coolchip-cdu-br-en-gl-sl-80233-web.pdf):

| Vertiv CoolChip CDU [[primary]](https://www.vertiv.com/4a247f/globalassets/shared/vertiv-coolchip-cdu-br-en-gl-sl-80233-web.pdf) | H x W x D mm | Capacity at 4 °C approach | Flow |
|---|---|---|---|
| 600 | 2,000 x 600 x 1,200 | 600 kW | 900 L/min |
| 1350 | 2,069 x 900 x 1,243 | 1,368 kW | 1,200 L/min |
| 2300 | 2,400 x 1,200 x 1,200 | 2,300 kW | 3,400 L/min |

- NVIDIA's text speaks of 640 kW-class units for the 3-rack sample and 1,350 kW-class for the 6-rack sample; both figures are labelled 1350 kW. [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)
- The 1350 size matches NVIDIA's "1,350 kW-class", so it is a sound model. NVIDIA does not name Vertiv there. [estimate]

---

## 8. Comparison with the previous generation

| Per rack | GB200 NVL72 | GB300 NVL72 | Vera Rubin NVL72 (current) |
|---|---|---|---|
| GPUs + CPUs | 72 Blackwell + 36 Grace [[primary]](https://www.nvidia.com/en-us/data-center/gb200-nvl72/) | 72 Blackwell Ultra + 36 Grace [[primary]](https://www.nvidia.com/en-us/data-center/gb300-nvl72/) | 72 Rubin + 36 Vera [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| FP4 inference | 1,440 PF [[primary]](https://www.nvidia.com/en-us/data-center/gb200-nvl72/) | 1,440 PF [[primary]](https://www.nvidia.com/en-us/data-center/gb300-nvl72/) | 3,600 PF [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| FP4 dense/training | 720 PF [[primary]](https://www.nvidia.com/en-us/data-center/gb200-nvl72/) | 1,080 PF [[primary]](https://www.nvidia.com/en-us/data-center/gb300-nvl72/) | 2,520 PF [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| GPU memory | 13.4 TB HBM3E [[primary]](https://www.nvidia.com/en-us/data-center/gb200-nvl72/) | 20 TB HBM3E [[primary]](https://www.nvidia.com/en-us/data-center/gb300-nvl72/) | 20.7 TB HBM4 [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| Memory bandwidth | 576 TB/s [[primary]](https://www.nvidia.com/en-us/data-center/gb200-nvl72/) | up to 576 TB/s [[primary]](https://www.nvidia.com/en-us/data-center/gb300-nvl72/) | 1,400 TB/s [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| NVLink | 130 TB/s [[primary]](https://www.nvidia.com/en-us/data-center/gb200-nvl72/) | 130 TB/s [[primary]](https://www.nvidia.com/en-us/data-center/gb300-nvl72/) | 216 TB/s [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| CPU cores | 2,592 [[primary]](https://www.nvidia.com/en-us/data-center/gb200-nvl72/) | 2,592 [[primary]](https://www.nvidia.com/en-us/data-center/gb300-nvl72/) | 3,168 [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| Network per GPU | 400 Gb/s [[primary]](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html) | 800 Gb/s [[primary]](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html) | 2 x 800 Gb/s [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) |
| Rack power | about 120 kW [[primary]](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html) | 135 kW, 155 kW peak [[primary]](https://lenovopress.lenovo.com/lp2357-lenovo-nvidia-gb300-nvl72-rack-scale-ai) | 187-227 kW [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| Power shelves | eight 1U, 33 kW [[primary]](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html) | six or eight 1U, 33 kW [[primary]](https://lenovopress.lenovo.com/lp2357-lenovo-nvidia-gb300-nvl72-rack-scale-ai) | four 3U, 110 kW [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) |
| Cooling | tray about 85% liquid, with fans [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) | rack 90% liquid, 10% air [[primary]](https://lenovopress.lenovo.com/lp2357-lenovo-nvidia-gb300-nvl72-rack-scale-ai) | trays 100% liquid, no fans [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) |
| GPU transistors | 208 billion [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/) | not checked | 336 billion [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/) |
| GPU power | 1,000-1,400 W across Blackwell [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) | (same range) | up to 2,300 W [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) |

- All three use 18 compute trays, 9 switch trays and four cable cartridges. [[primary]](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html) [[primary]](https://lenovopress.lenovo.com/lp2357-lenovo-nvidia-gb300-nvl72-rack-scale-ai) [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)
- **Visual contrast:** NVIDIA's own slide puts a GB200 tray beside a Vera Rubin tray. The old one is a tangle of black hoses, red power cables and copper cold plates; the new one is almost plain black plates. A strong "before and after" exhibit. [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-18.jpg)

---

## 9. What it looks like

Colours and proportions below are my readings of published pictures, so [estimate] unless a printed figure is given. The link is the picture.

### 9.1 Rack, front, NVIDIA/DGX version [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-configuration-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg)
- Tall satin-black frame and side walls. The trays sit well back, so deep black side channels carry the cables. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-configuration-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg)
- All 27 trays share **one tall champagne-gold bezel with rounded corners**. A small black NVIDIA logo is in its top-left corner. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-configuration-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg)
- In the running rack each tray's lower lip stands out as a thin bright gold line, so the front looks like a stack of 27 shelves. The switch block in the middle is visibly plainer: blank gold apart from ports at the far left. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-configuration-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg)
- The two management switches have their own smaller rounded gold bezel near the top. [[press]](https://cdn.mos.cms.futurecdn.net/uzjrd7VkWqC7BYGrCE8GDo-1200-80.jpg)
- Above and below the gold: black power shelves with fan grilles, then plain black blanking panels with faint seams. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-configuration-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg)
- Foot: a black sloped steel plinth bolted to the floor, with slotted holes. [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg)
- A white label with the rack position (for example "E11") is stuck to the top of the frame. [[press]](https://cdn.mos.cms.futurecdn.net/uzjrd7VkWqC7BYGrCE8GDo-1200-80.jpg)

### 9.2 Rack, front, other makers
- **Lenovo:** black rack, silver aluminium tray faces, blue drive latches, grey power shelves, no gold bezel. [[primary]](https://lenovopress.lenovo.com/assets/images/LP2527/Vera_Rubin_NVL72_Front_Right_View_v3.jpg)
- **Gigabyte:** black rack, silver compute trays, **black** switch trays, black power shelves, with the management switch in a pale bezel. [[press]](https://www.servethehome.com/gigabyte-nvidia-vera-rubin-and-more-at-nvidia-gtc-2026/)
- For a mixed hall, gold means NVIDIA's own design; silver is common elsewhere. [estimate]

### 9.3 Front cabling [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/uzjrd7VkWqC7BYGrCE8GDo-1200-80.jpg)
- Thin black cables leave each compute tray and curve sideways into the right-hand channel, where they are bundled with black hook-and-loop straps. [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/uzjrd7VkWqC7BYGrCE8GDo-1200-80.jpg)
- At the switch trays, many short thin cables with white labels cluster at the far left. [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/uzjrd7VkWqC7BYGrCE8GDo-1200-80.jpg)
- Management switches: black cables with clear yellow-tinted plugs, small green and amber lights; yellow fibres and green cables leaving at the right and upward. [[press]](https://cdn.mos.cms.futurecdn.net/KtNFDPhEwA77Bs9dJascbn-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/uzjrd7VkWqC7BYGrCE8GDo-1200-80.jpg)
- Overhead: open wire-mesh trays with yellow fibre and orange or green cables. [[press]](https://cdn.mos.cms.futurecdn.net/CpCTZFWLUCYjSFzbonFbqF.jpg)
- Single-mode fibre is conventionally yellow, which matches the photos. [estimate]

### 9.4 Compute tray face [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-compute-tray-front-VRNVL72.png) [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/network-port-types-VRNVL72.png)
Face is 438 mm wide and 43.6 mm high [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72). Positions are mm from the left edge of the face, scaled from the picture (1,370 px = 438 mm) [estimate].

| From [estimate] | To [estimate] | Item [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-compute-tray-front-VRNVL72.png) |
|---|---|---|
| 0 | 137 | left bay, slightly recessed panel |
| 36 | 84 | two rows of double OSFP cages, one above the other, tiny green lights at the sides |
| 93 | 128 | two E1.S drive latches, one above the other, gold |
| 137 | 305 | centre bay |
| 150 | 168 | silver pull tab at the top edge |
| 152 | 167 | RJ45 at the bottom |
| 182 | 202 | first QSFP cage |
| 209 | 229 | second QSFP cage |
| 245 | 258 | two small round black holes |
| 276 | 296 | three round buttons above |
| 283 | 299 | two stacked USB-C, then an RJ45, below |
| 305 | 438 | right bay: OSFP cages at 340-387, drive latches at 395-431 |

- The right bay repeats the left in the **same order** (network, then drives); it is not a mirror image. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- A rounded gold cylinder stands at each end, outside the 438 mm. Two curved gold levers run along the bottom edge and meet in the middle, forming a lip. Seen from above, each lever has a long oval opening. [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-18.jpg)
- Gold tone: mid about #8F8068, highlights about #C9BC9C; satin, not shiny. In warm room light the photographs look lighter and more sand-coloured. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)

### 9.5 Switch tray face [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/network-port-types-VRNVL72.png)
- Same gold, cylinders and levers. Left 28% holds the controls: three round buttons, a warning light and four small lights numbered 1-4 above; five RJ45 ports below; one USB port near the divider. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/network-port-types-VRNVL72.png)
- Right 72% is a completely plain recessed gold panel with a silver pull tab at the far right. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/network-port-types-VRNVL72.png)
- The NVIDIA logo is pressed faintly into the left lever. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/network-port-types-VRNVL72.png)

### 9.6 Compute tray from above [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-compute-tray-top-VRNVL72.png) [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-18.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/gYM8iWVbYcQd85T2x7qv7h.jpg)
- Silver sheet-metal base and sides, thin gold front. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-compute-tray-top-VRNVL72.png) [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-18.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/gYM8iWVbYcQd85T2x7qv7h.jpg)
- Inside, nearly everything is **matte black**: three black cold-plated modules at the front, a broad black bar across the middle (internal manifold and midplane), two large black superchip cold plates at the rear. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-compute-tray-top-VRNVL72.png) [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-18.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/gYM8iWVbYcQd85T2x7qv7h.jpg)
- Each rear cold plate has a raised square cover about half its width, then four short black **ribbed hoses** looping over the area behind it. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-compute-tray-top-VRNVL72.png) [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-18.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/gYM8iWVbYcQd85T2x7qv7h.jpg)
- Silver quick connectors join the modules to the middle bar. A long black cover runs down the centre line to the bus bar clip. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-compute-tray-top-VRNVL72.png) [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-18.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/gYM8iWVbYcQd85T2x7qv7h.jpg)
- Two thick silver water connectors project about 33 mm from the rear corners. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- Between them: four black NVLink connector blocks with guide pins, and the centre power clip. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- With its lid on, the tray is a plain brushed silver slab. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-compute-tray-top-VRNVL72.png) [[primary]](https://www.servethehome.com/wp-content/uploads/2026/08/hot-chips-2026-nvidia-rubin-gpu-slide-18.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/gYM8iWVbYcQd85T2x7qv7h.jpg)
- Exposed chips, for a cutaway: black board, gold-framed GPU packages with rainbow-sheened silicon; the four GPUs sit in a line across the rear. [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf)

### 9.7 Switch tray from above [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-nvlink-switch-tray-VRNVL72.png) [[press]](https://www.servethehome.com/gigabyte-nvidia-vera-rubin-and-more-at-nvidia-gtc-2026/)
- Light grey or bluish silver sheet metal. Far more copper shows than in the compute tray: four copper cold plates in staggered pairs at the rear, with bright bare copper pipes bent in U shapes. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-nvlink-switch-tray-VRNVL72.png) [[press]](https://www.servethehome.com/gigabyte-nvidia-vera-rubin-and-more-at-nvidia-gtc-2026/)
- Quick connectors carry a **red ring (hot)** and a **blue ring (cold)**. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-nvlink-switch-tray-VRNVL72.png) [[press]](https://www.servethehome.com/gigabyte-nvidia-vera-rubin-and-more-at-nvidia-gtc-2026/)
- A mustard-yellow mat with fine printed lines lies under the cold plates. I read it as the leak-detection sheet. [estimate]
- A few blue, grey and black braided cables run forward to the management board. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-nvlink-switch-tray-VRNVL72.png) [[press]](https://www.servethehome.com/gigabyte-nvidia-vera-rubin-and-more-at-nvidia-gtc-2026/)

### 9.8 Power shelf [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-power-shelf-VRNVL72.png)
- Black, 3U. Three rows of two power supplies, each with a square mesh grille, round fans behind and a black handle. A small management module at the left has RJ45 ports and a tiny orange-red button. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-power-shelf-VRNVL72.png)

### 9.9 Photonics switch face, Q3450-LD [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf)
From the front-view figure on page 11 of the manual.
- Same champagne gold, end cylinders and curved bottom levers as the trays, but 4U tall (175 mm). [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf)
- Top: 18 square metal laser-module cages, two rows of nine in three groups. [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf)
- Middle: 72 small black double fibre sockets, 18 columns by 4 rows. [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf)
- Top right: a few management ports. Right edge: a tall grid of tiny status lights. Bottom: a thin vent slot. [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf)
- The air-cooled Q3401-RD has eight large round fans at the back, in two rows, with a bus bar connector between them. [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf)

### 9.10 Rack, rear [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-rear-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/tdLZcL7TJthW3S7pfEKzcn-1200-80.jpg)
- **Closed:** the full width is covered by about 40-50 thin black horizontal fins with gaps between them. In NVIDIA's version they swell outwards in a soft wave. In the lab, **lit copper shows through the fins as two glowing vertical bands**: the cable cartridges. This is the best single image of the machine. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-rear-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/tdLZcL7TJthW3S7pfEKzcn-1200-80.jpg)
- **Open:** silver cross-bars like ladder rungs, and behind them four tall columns of fine reddish-brown copper wires, two each side of the centre, packed as tightly as hair. The bus bar runs down the middle. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-rear-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/tdLZcL7TJthW3S7pfEKzcn-1200-80.jpg)
- Exploded view: each cartridge is a tall narrow black perforated box with grey sides and gold contacts on the tray side. Two black square-section manifolds stand outside them, each with a column of silver quick connectors. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-rear-VRNVL72.png) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/tdLZcL7TJthW3S7pfEKzcn-1200-80.jpg)
- Journalists described the spine as almost medieval, with sharp connecting pins. [[press]](https://www.tomshardware.com/tech-industry/artificial-intelligence/behind-the-scenes-at-nvidias-engineering-superlab-vera-rubin-nvl72-running-openai-workloads-800vdc-demonstrated-and-more)
- Power cables: thick black with yellow and green ones among them, ending in large angular dark-grey plugs labelled "Not for current interrupting. Do not hot plug". [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg)

### 9.11 Pipes and hoses [[press]](https://cdn.mos.cms.futurecdn.net/LLhgqLg62owdGUkBGPz4cX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/L8rDVrRwKgCSMfpugKTxpX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg)
- **Pipes are bare brushed stainless steel, not painted red and blue.** Small labels mark them: blue for COLD, red for HOT; green bands with white arrows read "GLYCOL WATER". [[press]](https://cdn.mos.cms.futurecdn.net/LLhgqLg62owdGUkBGPz4cX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/L8rDVrRwKgCSMfpugKTxpX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg)
- Overhead: large main pipes, perhaps 150-200 mm across, with pairs of smaller drops, perhaps 50 mm, to each rack. [estimate]
- Joints use bolted silver clamps. Ball valves have blue or red lever handles; orange actuators sit on the valves. [[press]](https://cdn.mos.cms.futurecdn.net/LLhgqLg62owdGUkBGPz4cX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/L8rDVrRwKgCSMfpugKTxpX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg)
- Flexible hoses are mostly **black and ribbed**, or smooth **dark red** on some drops. [[press]](https://cdn.mos.cms.futurecdn.net/LLhgqLg62owdGUkBGPz4cX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/L8rDVrRwKgCSMfpugKTxpX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg)
- Twisted orange cord wraps many joints. I read it as leak-sensing cable. [estimate]
- Bottom couplings on a top-fed rack are closed with big round black caps. [[press]](https://cdn.mos.cms.futurecdn.net/LLhgqLg62owdGUkBGPz4cX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/L8rDVrRwKgCSMfpugKTxpX-1200-80.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg)
- Lenovo's drawing shows black hoses with green bands and dark-red couplings. [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)
- For visitors, red and blue pipes are a fair teaching colour (NVIDIA uses them in its diagrams [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design)), but say it is for clarity.

### 9.12 The room [[press]](https://cdn.mos.cms.futurecdn.net/CpCTZFWLUCYjSFzbonFbqF.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg)
- Pale speckled vinyl floor; no raised floor visible. White suspended ceiling with light panels. [[press]](https://cdn.mos.cms.futurecdn.net/CpCTZFWLUCYjSFzbonFbqF.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg)
- Hot aisle closed in with ribbed translucent plastic sheets in metal frames. [[press]](https://cdn.mos.cms.futurecdn.net/CpCTZFWLUCYjSFzbonFbqF.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg)
- Grey electrical panels, with dozens of thick grey cables sweeping up in tidy curves to trays overhead. [[press]](https://cdn.mos.cms.futurecdn.net/CpCTZFWLUCYjSFzbonFbqF.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg)
- White network racks with black finger-type cable managers beside the black compute racks. [[press]](https://cdn.mos.cms.futurecdn.net/CpCTZFWLUCYjSFzbonFbqF.jpg) [[press]](https://cdn.mos.cms.futurecdn.net/6cgAnLRbyqBerj5SsqcpCo-1200-80.jpg)
- It is a laboratory, and NVIDIA said it is less tidy than a real data center. [[press]](https://www.tomshardware.com/tech-industry/artificial-intelligence/behind-the-scenes-at-nvidias-engineering-superlab-vera-rubin-nvl72-running-openai-workloads-800vdc-demonstrated-and-more)
- **Sound:** the writer guessed 80-90 dB, and visitors wore ear and eye protection, although the trays have no fans. [[press]](https://www.tomshardware.com/tech-industry/artificial-intelligence/behind-the-scenes-at-nvidias-engineering-superlab-vera-rubin-nvl72-running-openai-workloads-800vdc-demonstrated-and-more)

---

## 10. Lines that are safe to narrate
- "Seventy-two GPUs that behave like one." [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/)
- "Five thousand copper cables, more than two miles, hidden in the back of one rack." [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- "The water going in is 45 degrees: hotter than a bath." [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) The bath comparison is mine. [estimate]
- "A rack weighs about as much as a pickup truck." [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- "A tray that took two hours to put together now takes about five minutes." (NVIDIA's claim) [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/)
- "Nothing in a compute tray spins. There are no fans." [[press]](https://www.servethehome.com/nvidia-vera-rubin-nvl72-rack-at-hot-chips-2026/)

---

## 11. Contradictions, and which source I would trust

| Topic | Versions | Trust |
|---|---|---|
| HBM and NVLink bandwidth | Blogs, guides and the `.md` copy of the product page: 22 and 3.6 TB/s per GPU. Live page and October datasheet: 19.2 and 3.0 | Live page and datasheet [[primary]](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf) |
| Switch chips per tray | InfiniBand SuperPOD text: 2 chips, 18 links per GPU [[primary]](https://docs.nvidia.com/dgx-superpod-reference-architecture-with-dgx-vera-rubin-nvl72.pdf). Elsewhere: 4 and 36 | 4 and 36 [[primary]](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware) [[press]](https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution) |
| Fans in the compute tray | Lenovo's table lists eight fans [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72). NVIDIA: none | None [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) [[press]](https://www.servethehome.com/nvidia-vera-rubin-nvl72-rack-at-hot-chips-2026/); Lenovo's row looks left over from GB300 |
| Tray weights, 29 and 17 kg | Lenovo gives **identical** size and weight for GB300 and Vera Rubin trays [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) [[primary]](https://lenovopress.lenovo.com/lp2357-lenovo-nvidia-gb300-nvl72-rack-scale-ai). 18 x 29 + 9 x 17 + 185 kg is only about 860 kg, far below 1,800 | Do not quote the tray weights. Use the rack total [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) |
| Management switch depth | Lenovo's mm and inch figures disagree [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) | Hidden from view; use about 720-780 |
| Rack height | 2,294 [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72); 2,300 [[primary]](https://www.amax.com/product/liquidmax-nvidia-vera-rubin-nvl72/); 2,236 [[press]](https://rack-density.com/devices/rack-system/nvidia/vera-rubin-nvl72/) | 2,294 |
| Rack weight | about 1,800 kg [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/); 1,360 kg [[press]](https://rack-density.com/devices/rack-system/nvidia/vera-rubin-nvl72/) | 1,800 |
| Rack power | 227 or 187 kW [[primary]](https://dam-cdn.nvd.orangelogic.com/AssetLink/v5rf2icnf86o26e464tf6djn23r8ibhe.pdf); 220 average, 315 peak [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72); 330 for planning [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview) | All valid, for different questions |
| LPX trays | 16 trays x 16 chips [[primary]](https://developer.nvidia.com/blog/inside-nvidia-groq-3-lpx-the-low-latency-inference-accelerator-for-the-nvidia-vera-rubin-platform/); 32 x 8 in the POD blog [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) | The dedicated LPX blog |
| Quick connector size | UQD08 [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/); UQDB04 [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) | UQD08 |
| Coolant direction | Tom's: in at the top, out at the bottom [[press]](https://www.tomshardware.com/tech-industry/artificial-intelligence/behind-the-scenes-at-nvidias-engineering-superlab-vera-rubin-nvl72-running-openai-workloads-800vdc-demonstrated-and-more). Its own photo shows both bottom ends capped [[press]](https://cdn.mos.cms.futurecdn.net/5LcMsMkyiBFBCtVqs2SCqX-1200-80.jpg) | Both connections at the same end, top **or** bottom [[primary]](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72) |
| "Scalable unit" | 3 racks [[primary]](https://docs.nvidia.com/dgx-superpod-spectrum-x-reference-architecture-with-dgx-vera-rubin-nvl72.pdf); 8 racks [[primary]](https://docs.nvidia.com/dgx-superpod-reference-architecture-with-dgx-vera-rubin-nvl72.pdf); 14 positions in the facility guide, whose 250 MW example works out at 16 [[primary]](https://docs.nvidia.com/dsx/facilities-infra/reference-design-overview) | Depends on the design; avoid the term in narration |
| Fibre connector on photonics switches | MMC-12 [[primary]](https://cdn.blueally.com/netsolutionworks/datasheets/powerswitch-sn6800-ld-spec-sheet.pdf); MMC-16 [[primary]](https://networking-docs.nvidia.com/sn6000hw/specifications) | NVIDIA's manual, MMC-16 |
| Q3450-LD weight | 57.2 kg, the same as the Q3401-RD in that manual [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf) | Do not quote |
| Q3450-LD sockets | 144 MPO in the specification table, 72 double sockets in the port text and figure [[primary]](https://docs.nvidia.com/nvidia-q32xx-and-q34xx-xdr-800gb-s-infiniband-switch-systems-user-manual.pdf) | 72 double sockets |
| HBM4 footprint | 12.8 x 11 or 12.4 x 11 mm [[press]](https://www.servethehome.com/sk-hynix-hbm-packaging-at-hot-chips-2026/) | 12.8 x 11 |
| BlueField-4 CPU | Grace, 64 cores [[primary]](https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/); Vera [[primary]](https://developer.nvidia.com/blog/nvidia-vera-rubin-pod-seven-chips-five-rack-scale-systems-one-ai-supercomputer/) | Grace for the compute tray; storage version unclear |

## 12. Not found
- Size in mm of the Rubin or Vera package, or of the superchip board.
- NVIDIA's own flow rate for one NVL72 rack (only the 1.5 L/min per kW rule).
- Size of a cable cartridge, the bus bar section, or the manifold tube. Scale them from the rear picture. [[primary]](https://docs.nvidia.com/dgx/dgxvr-user-guide/_images/hardware-rack-rear-VRNVL72.png)
- Official colour names or codes for the gold finish.
- How the 40 POD racks divide by type.
- Read only through search summaries, not in full: the November earnings call [[press]](https://www.benzinga.com/content/63374236/nvidia-q3-2027-earnings-call-transcript), the Kyber delay reports [[press]](https://www.tomshardware.com/pc-components/gpus/nvidias-kyber-rack-for-rubin-ultra-slips-to-2028) [[press]](https://www.datacenterdynamics.com/en/news/nvidia-pushes-kyber-release-to-2028-following-manufacturing-concerns-report/), Igor's Lab on Rubin Ultra [[press]](https://www.igorslab.de/en/nvidia-rubin-ultra-four-die-scrapped-reversal/), Tom's on heat-spreader size [[press]](https://tomshardware.com/pc-components/gpus/nvidias-vera-rubin-platform-in-depth-inside-nvidias-most-complex-ai-and-hpc-platform-to-date), The Register on the CPU rack [[press]](https://www.theregister.com/2026/03/16/nvidia_vera_cpu_rack/), and two HBM4 reports [[press]](https://heise.de/-10419701) [[press]](https://www.trendforce.com/news/2025/09/12/news-sk-hynix-finalizes-worlds-first-hbm4-mass-production-ready-eyes-nvidia-approval/).
