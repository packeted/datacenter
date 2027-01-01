# Training a frontier model across a whole data center campus (state: 31 December 2026)

**Labels used on every number**
- **[P]** published by the company or lab that did the work
- **[C]** company or executive claim with no technical report behind it
- **[E]** third-party estimate (mostly Epoch AI)
- **[D]** derived here by arithmetic from cited figures; the sum is shown

**How sources were read.** Papers, PDFs, the Epoch CSV, model cards and most web pages were opened and read. Items marked *(via search summary)* were seen only in a search result and should be re-checked before being quoted on screen. X posts by Musk and Huang were read only as quoted by others.

**Ten numbers to build the narration on**
1. Largest run with published size and time: Grok 5, 220,000 GB300 GPUs, 11 days, 100 trillion tokens [P, 31 Dec 2026].
2. Largest estimated compute: GPT-6 Astra, about 9.4e26 FLOP, range 5e26 to 2e27, on 100,000+ GB200s [E, Epoch].
3. One training step: about 7.9 seconds on 16,000 GB200s [D from Microsoft]; about 20 seconds on 98,000 H100s [P, Meta].
4. Text read per step: 134 million tokens [P, Microsoft]; 160 million [P, Mistral].
5. Achieved share of the chip's peak: 21% to 36% of the BF16 peak, which is only about 10% to 18% of the FP8 peak [P / D].
6. Failures at 100,000 GPUs: one every 18 minutes [P, Meta].
7. Rack power while training: 86% of the 136 kW rating, so about 117 kW [P, xAI].
8. Power falls from about 85% to about 15% of GPU maximum when a checkpoint is saved [P, Allen Institute, older H100s, unsmoothed].
9. Worked example, 1e27 FLOP on about 400,000 GB300s: about 52 days and 1,070 GWh (range 32 to 81 days, 635 to 1,760 GWh) [D].
10. Same run on a Vera Rubin campus of the same power: about 37 days and 760 GWh (range 18 to 70 days) [D].

---

## 1. What are the stages of making a frontier model, and how long does each take?

### Takeaway
Pretraining is the one long, synchronized run: 11 to about 120 days in known cases. Most of a lab's research compute goes on experiments, not the final run. Post-training ranges from under 1% of pretraining compute to several times more than it, depending on the lab.

### Cited Findings

**Experiments and scaling laws**
- Final training runs took about 10% of OpenAI's 2024 R&D compute spending (9.6% in the table), 22.6% at MiniMax (Q4 2024 to Q3 2025) and 12.3% at Z.ai (H2 2024 to H1 2025). These are spending shares, not FLOP shares. [E, Mar 2026] — [Epoch AI](https://epoch.ai/gradient-updates/r-and-d-vs-training-compute)
- Microsoft trains a "scaling ladder" of smaller models first, then extrapolates. The plotted ladder runs from about 1e21 FLOP upward, and it "accurately forecast" the final 2.4e25-FLOP model. [P, Oct 2026] — [Microsoft AI, Frontier Pre-training](https://microsoft.ai/pdf/Frontier-Pre-training-at-Microsoft-AI.pdf?v=2)
- Llama 3 used scaling laws to pick 405B parameters for a 3.8e25 FLOP budget. [P, Jul 2024] — [Llama 3 paper](https://arxiv.org/abs/2407.21783)

**Data gathering, filtering, tokenizing**
- Llama 3: about 15T tokens of filtered text, and a 128,000-token vocabulary. Its tokenizer fits 3.94 characters of English into each token, against 3.17 for Llama 2. [P, Jul 2024] — [Llama 3 paper](https://arxiv.org/abs/2407.21783)
- Token counts now: Grok 5 100T [P, Dec 2026] — [SpaceXSI](https://spacexsi.com/news/grok-5); MAI-Base-2 50T [P, Oct 2026] — [Microsoft AI](https://microsoft.ai/pdf/Frontier-Pre-training-at-Microsoft-AI.pdf?v=2); DeepSeek-V4-Pro 33T, Inkling 45T (2026) — [Epoch AI CSV](https://epoch.ai/data/all_ai_models.csv)
- xAI says its code and other specialized data pipelines now finish in about 8 hours, so a data change can be tested at full scale overnight. [C, Dec 2026] — [SpaceXSI](https://spacexsi.com/news/grok-5)

**Pretraining durations**

| Model | Chips | Days | Tokens | Compute (FLOP) | Label and source |
|---|---|---|---|---|---|
| Grok 5 (31 Dec 2026) | 220,000 GB300 | 11 | 100T | 1.4e26 | days, chips, tokens [P] [SpaceXSI](https://spacexsi.com/news/grok-5); FLOP [E] [Epoch CSV](https://epoch.ai/data/all_ai_models.csv) |
| Unreleased 3.6T Grok (started about 24 Dec 2026) | 220,000 GB300 | ~20 planned | ~130T | ~2.5e26 | [C] [Chip Dispatch](https://chipdispatch.com/articles/spacex-trains-3-6t-parameter-looped-model-in-20-days-on-220k-gb300s); FLOP as quoted in [Epoch CSV](https://epoch.ai/data/all_ai_models.csv) |
| MAI-Base-2 (Aug to Sep 2026) | 16,000 GB200 | 38 | 50T | 2.4e25 | [P] [Microsoft AI](https://microsoft.ai/pdf/Frontier-Pre-training-at-Microsoft-AI.pdf?v=2); FLOP [E] Epoch |
| Mistral Large 4 (Oct 2026) | 3,840 GB200 | 45 | ~40T [E] | 1.24e25 | [P] [Mistral report](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/main/assets/technical_report.pdf); FLOP [E] Epoch |
| GPT-6 Astra (3 Sep 2026) | 100,000+ GB200 | not disclosed; Epoch assumes 90 | not disclosed | 9.4e26 (5e26 to 2e27) | [E] [Epoch CSV](https://epoch.ai/data/all_ai_models.csv) |
| GPT-4.5 (Feb 2025) | not disclosed | ~120 | – | 2.5e26 | [E] Epoch CSV |
| Grok 3 (Feb 2025) | 80,000 H100 | ~90 | – | 2.3e26 | [E] Epoch CSV |
| DeepSeek-V3 (Dec 2024) | 2,048 H800 | ~54 (2.664M GPU-hours) [D] | 14.8T | – | [P] [DeepSeek-V3](https://arxiv.org/abs/2412.19437) |
| Llama 3.1 405B (Jul 2024) | 16,384 H100 | ~89 (2,142 h) [E] | 15.6T | 3.8e25 | [P] [Llama 3](https://arxiv.org/abs/2407.21783); hours Epoch CSV |
| GPT-4 (Mar 2023) | 25,000 A100 | ~95 | – | 2.1e25 | [E, speculative] Epoch CSV |

- Epoch measured run length growing about 1.4x a year from 2020. It put the longest economically sensible run at about 9 months. [E, data to early 2025] — [Epoch AI](https://epoch.ai/data-insights/longest-training-run)

**Mid-training (a shorter continuation on chosen data and longer documents)**
- MAI-Base-1: pretraining 30T tokens at 16,384-token length on 8,192 GPUs; mid-training 1, 3.4T tokens at 65,536 on 8,192 GPUs; mid-training 2, 150B tokens at 262,144 on 4,096 GPUs. [P, Jun 2026] — [MAI-Thinking-1 report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf)
- DeepSeek-V3: 119,000 GPU-hours for context extension, against 2,664,000 for pretraining. [P, Dec 2024] — [DeepSeek-V3](https://arxiv.org/abs/2412.19437)

**Post-training (supervised tuning, then reinforcement learning)**
- Very small case: DeepSeek-V3 used 5,000 of 2.788M GPU-hours. [P, Dec 2024] — [DeepSeek-V3](https://arxiv.org/abs/2412.19437)
- Small in FLOP, large in GPUs: Mistral Large 4's RL generated 162.5B tokens, which Epoch puts under 1% of pretraining FLOP. — [Epoch CSV](https://epoch.ai/data/all_ai_models.csv). Yet it used about 4,000 GPUs at once, and its longest single attempt at a task ran about 37 hours. [P, Oct 2026] — [Mistral report](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/main/assets/technical_report.pdf)
- Microsoft's largest RL job used 4,864 GB300s: 4,096 generating answers and 768 learning from them. [P, Jun 2026] — [MAI-Thinking-1 report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf)
- Large case: Cursor said 85% of Composer 2.5's total compute was its own further training on top of an open base model. [C, May 2026] — quoted in [Epoch CSV](https://epoch.ai/data/all_ai_models.csv)
- Large case: xAI said it used its 200,000-GPU cluster to run RL "at pretraining scale" for Grok 4. [C, Jul 2025] — quoted in [Epoch CSV](https://epoch.ai/data/all_ai_models.csv)
- DeepSeek-R1's RL stage was reported as 80 hours on 512 H800s in Nature coverage and 198 hours in earlier material. The two were not reconciled. — [The Register, Sep 2025](https://www.theregister.com/2025/09/19/deepseek_cost_train/) *(via search summary)*

**Evaluation and safety testing**
- OpenAI determined on 7 Aug 2026 that Astra might have critical cyber capability, and paused RL training on its latest models for two weeks. On 18 Aug its largest planned RL run "remains on hold". Monitoring cost about 20% of the inference compute being monitored. [P] — [OpenAI](https://openai.com/index/pacing-model-development-cyber-capabilities/)
- Astra was listed as released on 3 Sep 2026. — [Epoch CSV](https://epoch.ai/data/all_ai_models.csv)

### Inferences
- MAI-Base-1 mid-training was about 11% of total tokens: 3.55T / 33.55T. [D]
- MAI-Base-1 pretraining took about 21 days: 51 hours of overhead at 90% goodput implies about 510 hours. [D]
- Grok 5's post-training was short. Musk said on 24 Dec that the 1.8T model was "now in RL", and Grok 5 (1.8T) was published on 31 Dec. Treating these as the same model is an inference.
- For animation: pretraining is one crowd marching in step. RL is a busy workshop, with most GPUs writing attempts, a few learning, and thousands of ordinary computers checking the work.

### Gaps
- No lab publishes a full split of time and compute by stage for a 2026 flagship.
- Anthropic, Google and OpenAI give no compute, duration or stage split for their late-2026 models. Epoch lists them with blank compute fields.
- No published duration was found for data gathering or safety testing as stand-alone stages.

---

## 2. How is the work divided, and what happens in one training step?

### Takeaway
In the clearest published design, each rack holds one complete copy of the model, with the experts spread over its GPUs. Every rack reads different text, then all racks average what they learned before anyone may start the next step. That step takes about 7 to 20 seconds and repeats hundreds of thousands of times.

### Cited Findings

**Who holds what: three published layouts**
- **Microsoft MAI-Base-1 (8,192 GB200s):** expert parallelism of 64 and tensor parallelism of 1, so all expert traffic stays on NVLink inside one rack. Racks exchange only gradients and weights, over InfiniBand. It uses 64 of each rack's 72 GPUs and keeps the rest as spares. [P, Jun 2026] — [MAI-Thinking-1 report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf)
- **Meta Llama 3 405B (16,384 H100s):** tensor parallel 8 (one server) x pipeline 16 (sixteen servers) x data parallel 128. Batch 16M tokens, 400 TFLOP/s per GPU, 41% MFU. [P, Jul 2024] — [Llama 3](https://arxiv.org/abs/2407.21783)
- **Meta 98,000-GPU test:** 12 replicas of 8,192 H100s across 4 buildings, about 450 TFLOP/s per GPU, about 20 seconds per step. [P, Jan 2026] — [Meta FT-HSDP](https://arxiv.org/abs/2602.00277)
- **xAI Grok 5:** operations are scheduled across each 72-GPU rack, using chip-to-chip, NVLink and Ethernet (RoCE) links. The exact layout is not disclosed. [P, Dec 2026] — [SpaceXSI](https://spacexsi.com/news/grok-5)
- **Google Gemini 2.5:** synchronous data parallelism over multiple 8,960-chip TPUv5p pods in multiple data centers. [P, Jul 2025] — [Gemini 2.5](https://arxiv.org/abs/2507.06261)

**Batch sizes (tokens per step)**
- MAI-Base-1: 134M. — [MAI-Thinking-1 report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf)
- Mistral Large 4: stepped up through 40M, 80M and 160M; the last stage covers half of all tokens. — [Mistral report](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/main/assets/technical_report.pdf)
- Kimi K2: 67M (Jul 2025). — [Kimi K2](https://arxiv.org/abs/2507.20534)
- Llama 3: 4M, then 8M, then 16M, over a 1,200,000-step schedule (Jul 2024). — [Llama 3](https://arxiv.org/abs/2407.21783)

**What travels where**
- NVLink inside a rack: 1.8 TB/s per GPU; scale-out network: 800 Gbps per GPU (Microsoft Fairwater). [P, Nov 2025] — [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- Rack totals: GB300 NVL72 130 TB/s — [NVIDIA](https://www.nvidia.com/en-us/data-center/gb300-nvl72/); Vera Rubin NVL72 216 TB/s, or 3 TB/s per GPU — [NVIDIA](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/)
- Delay grows with distance. Against GPUs in the same rack, delay is 7x in another rack of the same zone, 15x in another zone and 30x in another building. Meta therefore keeps each replica inside one zone or building and lets only gradient averaging cross buildings. [P, Jan 2026] — [Meta FT-HSDP](https://arxiv.org/abs/2602.00277)

**Between buildings and campuses**
- "A training cluster with over 100K GPUs inevitably spans multiple datacenter (DC) buildings." [P] — [Meta FT-HSDP](https://arxiv.org/abs/2602.00277)
- Gemini 1.0 Ultra used model parallelism inside a pod and data parallelism across pods in multiple data centers. [P, Dec 2023] — [Gemini 1](https://arxiv.org/abs/2312.11805)
- OpenAI said GPT-4.5 used multi-cluster training. [C, 2025] — quoted in [Epoch CSV](https://epoch.ai/data/all_ai_models.csv)
- Microsoft's AI WAN: over 120,000 new fiber miles in a year, linking Fairwater sites so that large jobs can span more than one. [C, Nov 2025] — [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- Google DeepMind's Decoupled DiLoCo lets each site take many steps alone and share compressed updates. It needed 0.84 Gbps instead of 198 Gbps across 8 data centers. A 12B model was trained across four US regions on 2 to 5 Gbps links. [P, Apr 2026] — [Google DeepMind](https://deepmind.google/blog/decoupled-diloco/)

### Inferences

**Microsoft's numbers fit together very neatly [D]**
- 8,192 GPUs / 64 per rack = 128 racks, so 128 complete copies of the model.
- 134,217,728 tokens (2^27, reported as "134M") / 8,192 GPUs = 16,384 tokens, exactly one sequence per GPU per step. The report also describes a single-micro-batch configuration.
- 30T tokens / 134M = about 223,500 steps. About 459 productive hours / 223,500 = about 7.4 seconds a step.

**MAI-Base-2 step time [D]**
- The optimizer took 165 ms, stated as 2.1% of a step: 0.165 / 0.021 = about 7.9 seconds.
- 38 days x 89% goodput / 7.9 s = about 372,000 steps. 50T tokens / 372,000 = about 134M tokens a step, matching the MAI-Base-1 batch.

**Llama 3 step time [D]:** 6 x 405e9 x 16.8M tokens / (16,384 x 400 TFLOP/s) = about 6.2 seconds.

**One step, in order, for the animation** (Microsoft-style layout; times are illustrative within a 7.9 s step)
1. **Deal the pages.** Each GPU takes its own 16,384-token slice, roughly a 12,000-word chapter. Later batches are already being fetched.
2. **Forward, layer by layer (102 layers in MAI-Base-2).** Each GPU works on its text. At every layer it sends each token over NVLink to the few GPUs in its rack that hold the right experts, then gets answers back. The rack waits for its most overloaded expert.
3. **Score the guess.** Each GPU compares its predicted next token with the real one.
4. **Backward through the same layers in reverse.** This works out how each weight should change, and is the longest part. Expert traffic crosses NVLink again.
5. **Average across all racks.** GPU number 17 in every rack holds the same piece of the model, so all the "17s" combine their gradients over the scale-out network. Much of this overlaps step 4.
6. **Update.** Each GPU adjusts its share of the weights: 165 ms in MAI-Base-2.
7. **Share new weights, then start again.** Nobody starts until the slowest has finished.

**Who waits for whom:** GPUs in a rack wait for each other at every layer, hundreds of times a step. Racks wait for each other once a step. Buildings also wait once a step in the synchronous design. DiLoCo-style sites wait only once in many steps.

**Pipeline version (Llama 3 style):** sixteen servers in a row each hold a slice of the layers and pass work along like an assembly line. Start-up and drain leave idle gaps, called bubbles.

**Traffic per GPU [D, assumes 16-bit gradients]:** a 1T-parameter model over 64 GPUs is about 15.6B parameters, or 31 GB, per GPU. Each step sends about 31 GB out and 31 GB back. NVLink's one-way rate (0.9 TB/s) is about 9 times an 800 Gbps port (0.1 TB/s), which is why the chatty work stays in the rack.

### Gaps
- Grok 5 and GPT-6 Astra batch size, step time and layout are not public.
- No published run shows one frontier model trained synchronously across distant campuses in 2026. Microsoft has announced the network, but no result from a run spanning both sites was found. Google confirms multiple data centers without giving distances.
- No source gives a second-by-second breakdown of a step. The step order above is standard practice plus Microsoft's description.

---

## 3. Compute, utilisation, checkpoints and failures

### Takeaway
The best-documented 2026 runs achieve 21% to 36% of BF16 peak and 89% to 94% goodput. At 100,000 GPUs something breaks about every 18 minutes, so whole-cluster restarts stop working and the run must carry on without the broken part.

### Cited Findings

**Utilisation (MFU) and goodput**

| Run | MFU (BF16 peak) | Goodput | Source |
|---|---|---|---|
| MAI-Base-2, 16,000 GB200 (2026) | 21% | 89% | [P] [Microsoft AI](https://microsoft.ai/pdf/Frontier-Pre-training-at-Microsoft-AI.pdf?v=2) |
| MAI-Base-1, 8,192 GB200 (2026) | ~20% | 90% | [P] [MAI report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf) |
| Mistral Large 4, 3,840 GB200 (2026) | 36% | 94.1% | [P] [Mistral report](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/main/assets/technical_report.pdf) |
| 3.6T Grok, 220,000 GB300 (planned) | ~26%, time losses included | – | [E from C] [Epoch CSV](https://epoch.ai/data/all_ai_models.csv) |
| Llama 3 405B, 16,384 H100 (2024) | 38% to 43% | over 90% | [P] [Llama 3](https://arxiv.org/abs/2407.21783) |
| Meta, ~32,000 GPUs (2026 paper) | – | 95% to 97% | [P] [Meta](https://arxiv.org/abs/2602.00277) |
| Meta, 98,000 H100 (2026 paper) | 450 TFLOP/s per GPU | 44% synchronous, 80% with replicas, both calculated from one test | [P] [Meta](https://arxiv.org/abs/2602.00277) |
| MegaScale, 12,288 GPUs (2024) | 55.2% (benchmark) | over 90% | [P] [ByteDance](https://arxiv.org/abs/2402.15627) |
| Gemini 1.0 Ultra (2023) | – | 97%, up from 85% | [P] [Gemini 1](https://arxiv.org/abs/2312.11805) |
| Gemini 2.5 (2025) | – | 93.4% of time computing | [P] [Gemini 2.5](https://arxiv.org/abs/2507.06261) |

Goodput definitions differ slightly between labs.

**Peak versus achieved**
- GB200/GB300 dense peak per GPU: BF16 2.5 PFLOP/s, as used by [Microsoft](https://microsoft.ai/pdf/Frontier-Pre-training-at-Microsoft-AI.pdf?v=2).
- NVIDIA lists 720 PFLOPS FP8 and 360 PFLOPS BF16 per GB300 rack, with a note that figures include sparsity unless stated. — [NVIDIA](https://www.nvidia.com/en-us/data-center/gb300-nvl72/)
- Vera Rubin dense peak per GPU: NVFP4 35 PFLOPS, FP8 17.5, BF16 4. — [NVIDIA](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/)
- Measured speed-up: DeepSeek-V3 671B on 1,024 GPUs took 8.03 min on GB300 and 4.14 min on Vera Rubin (MLPerf Training v6.1, Nov 2026). — [NVIDIA](https://blogs.nvidia.com/blog/mlperf-training-endpoints-vera-rubin/); exact minutes *(via search summary)*, page text says "about 4 minutes" and "up to 2x"
- NVIDIA projects one-fourth the GPUs of GB200 for a 10T-parameter model on 100T tokens in one month. This is a projection, not a measurement. — [NVIDIA](https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/) *(via search summary)*

**Checkpoints**
- Llama 3: 1 MB to 4 GB per GPU, to storage sustaining 2 TB/s and peaking at 7 TB/s. [P, 2024] — [Llama 3](https://arxiv.org/abs/2407.21783)
- ByteDance: GPUs copy their state to server memory in several seconds and carry on, while the slow write to storage runs in the background. [P, 2024] — [MegaScale](https://arxiv.org/abs/2402.15627)
- Microsoft: same two-stage method. The next checkpoint starts as soon as the last finishes, never more than one at a time. [P, 2026] — [MAI report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf)
- Google avoided relying on storage checkpoints for Gemini 1 by keeping live copies in memory and recovering from an intact replica. [P, 2023] — [Gemini 1](https://arxiv.org/abs/2312.11805)

**Failure rates**
- Llama 3: 419 unexpected interruptions in 54 days on 16,384 GPUs. About 78% were hardware; GPU faults were 58.7%. People had to step in significantly only three times. [P, 2024] — [Llama 3](https://arxiv.org/abs/2407.21783)
- Meta at 32,000 GPUs: 2.3 interruptions per 1,000 servers per day. GPU memory was the top cause at 22.9%. [P, 2026] — [Meta](https://arxiv.org/abs/2602.00277)
- Meta at 100,000 GPUs: one failure every 18 minutes, with up to 10 minutes to restart everything. [P, 2026] — [Meta](https://arxiv.org/abs/2602.00277)
- ByteDance: over 100 restarts in several weeks on 10,000+ GPUs. Detection and diagnosis took under 10 minutes on average, and the run caught up within 15 minutes. [P, 2024] — [MegaScale](https://arxiv.org/abs/2402.15627)
- Google Gemini 2.5: hardware interruptions multiple times an hour. Each cost tens of seconds instead of 10+ minutes, and the run continued at about 97% speed while the failed slice recovered. [P, 2025] — [Gemini 2.5](https://arxiv.org/abs/2507.06261)
- Silent errors: Gemini 1 expected a wrong-answer fault every week or two (2023). Gemini 2.5 replayed about 0.25% of steps on suspicion, and 6% of those were real hardware faults. — [Gemini 1](https://arxiv.org/abs/2312.11805), [Gemini 2.5](https://arxiv.org/abs/2507.06261)
- One slow GPU can slow thousands of others. — [Llama 3](https://arxiv.org/abs/2407.21783)

**What happens when a GPU fails**
1. Jobs notice through missed heartbeats or a timeout (60 seconds in Meta's test). — [Meta](https://arxiv.org/abs/2602.00277)
2. Old way: everyone stops, a standby replaces the broken server, everyone reloads the last checkpoint. — [MegaScale](https://arxiv.org/abs/2402.15627)
3. New way: only the affected replica of 8,192 GPUs drops out and the other 11 continue. It reloads from its neighbours and rejoins. Total stall about 3 minutes; the authors expect 1.5 after fixes. — [Meta](https://arxiv.org/abs/2602.00277)
4. The repaired machine must pass single-machine, rack and cross-rack tests before returning. — [MAI report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf)
- Spares: Microsoft ran 64 of 72 GPUs per rack and left out racks with fewer than 16 healthy trays. — [MAI report](https://microsoft.ai/wp-content/uploads/2026/06/main_20260602_2.pdf). Google held back a few cubes per TPU pod as hot standbys. — [Gemini 1](https://arxiv.org/abs/2312.11805)
- A failed server cannot be swapped from outside into an NVL72's NVLink group, unlike older 8-GPU servers. — [SemiAnalysis ClusterMAX 3.0](https://newsletter.semianalysis.com/p/clustermax-30-the-industry-standard) *(via search summary)*

### Inferences
- Llama 3: 419 / 54 = 7.8 interruptions a day, one about every 3 hours. [D]
- At 400,000 GPUs, scaling Meta's 18 minutes in proportion gives a failure about every 4.4 minutes. Meta's better 32,000-GPU rate (2.3 per 1,000 eight-GPU servers) gives one every 12.5 minutes. With a 10-minute full restart the run would barely move, so a whole-campus run needs elastic recovery. [D; NVL72 racks may differ]
- Full training state for a 2.8T-parameter model is about 34 TB (weights plus two optimizer values at 4 bytes each). At 2 TB/s that is about 17 seconds. [D, illustrative; optimizers differ]
- FP8 percentages are half of BF16 percentages on GB200/GB300. So 21% to 36% of BF16 equals 10.5% to 18% of FP8. Training uses a mix: Microsoft ran the forward pass in FP8 and weight gradients in BF16. [D]
- **Plain-language version of MFU:** the datasheet number is a car's top speed on an empty track. Real training is a city trip: waiting for data from memory, for the other GPUs, for uneven expert queues and for some higher-precision steps.

### Gaps
- No MFU, goodput or failure count is published for GPT-6 Astra or Grok 5. xAI says only that elasticity lets runs proceed "with minimal supervision".
- No operator has published NVL72 failure rates at 100,000+ GPUs.
- Exact checkpoint intervals for 2026 runs were not found.

---

## 4. How much electricity does training use, and how does the power swing?

### Takeaway
A training rack runs near its limit for weeks: 86% of rating at the median in Grok 5. The special problem is that all GPUs pause together, which can swing a campus by hundreds of megawatts within seconds unless it is smoothed.

### Cited Findings

**Power while training versus idle**
- GB300 NVL72 rack rated at 136 kW. The median rack ran at 86% during Grok 5, and the next model is running at 91%. [P, Dec 2026] — [SpaceXSI](https://spacexsi.com/news/grok-5)
- Vera Rubin NVL72: 227 kW (MaxP), 187 kW (MaxQ), 156 kW (MaxLPS). Attributed to NVIDIA's datasheet and Lenovo's guide by secondary sites. — [usd.ai](https://usd.ai/blog/vera-rubin), [workstation.co.uk](https://www.workstation.co.uk/ur/nvidia-vera-rubin) *(via search summary; original not seen)*
- A rack can swing from about 30% "idle" to 100% and back in milliseconds. Facility swings reach hundreds of megawatts in seconds. [P, Oct 2025] — [NVIDIA](https://developer.nvidia.com/blog/building-the-800-vdc-ecosystem-for-efficient-scalable-ai-factories)
- Measured on H100s: over 600 W while training (over 85% of maximum), just over 100 W (about 15%) while saving a checkpoint. [P, Mar 2025] — [Morrison et al.](https://arxiv.org/abs/2503.05804)
- Llama 3: swings "on the order of tens of megawatts" with 16,384 GPUs. [P, 2024] — [Llama 3](https://arxiv.org/abs/2407.21783)

**Why the grid cares**
- Microsoft, OpenAI and NVIDIA authors: compute phases run near maximum power and communication phases near idle. The swing energy sits mostly between 0.2 and 3 Hz, close to natural frequencies of generators and long lines. [P, Aug 2025] — [Power stabilization paper](https://arxiv.org/abs/2508.14318)

**How it is smoothed**
- GB300 power shelf: capacitors holding 65 joules per GPU, filling about half the power supply. They cut peak grid demand by 30% in a Megatron training test. Power is also capped on the way up and burned off gently on the way down. [P, 2025] — [NVIDIA](https://developer.nvidia.com/blog/how-new-gb300-nvl72-features-provide-steady-power-for-ai/)
- GB200 software floor: holding GPUs at 90% of maximum wasted an extra 10.5% of energy in simulation. [P, 2025] — [Power stabilization paper](https://arxiv.org/abs/2508.14318)
- Microsoft Fairwater uses all three: filler work, GPU power limits and on-site storage. [P, Nov 2025] — [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- Smoothing can get in the way: Meta's smoother added a 45-second stall after a failure. [P, 2026] — [Meta](https://arxiv.org/abs/2602.00277)

**Ramp limits (as of 18 Oct 2026)**
- SPP (central US): 20 MW per minute cap adopted, effective 15 Jan 2026. CAISO (California): 20 MW per minute proposed. ERCOT (Texas): none found adopted. — [Dry Bulb](https://www.drybulb.com/writing/data-center-grid-load-requirements) (secondary)
- A draft ERCOT limit of 10 MW in any 5 seconds is reported by other secondary sources; status unconfirmed.

**Energy totals**

| Run | Energy | How obtained |
|---|---|---|
| Grok 4 (2025) | 310 GWh | [E] [Epoch AI](https://epoch.ai/data-insights/grok-4-training-resources): 246M H100-hours, PUE 1.2, draw at 3/4 of peak |
| Grok 5 (Dec 2026), pretraining | 94 GWh at the racks | [D] 3,056 racks x 136 kW x 86% x 264 h |
| Grok 5, all-in upper view | 157 GWh | [D] Epoch's 596 MW power field x 264 h |
| GPT-6 Astra (2026) | ~500 GWh | [D] Epoch's 233 MW x an assumed 90 days; very uncertain |
| Grok 3 (2025) | ~237 GWh | [D] Epoch's 110 MW x 2,160 h |
| MAI-Base-2 (2026) | ~34 GWh | [D] Epoch's 37.2 MW x 912 h |
| Mistral Large 4 (2026) | ~9.5 GWh | [D] Epoch's 8.8 MW x 1,080 h |
| Llama 3.1 405B (2024) | 21.6 GWh, GPUs only | [D] 30.84M GPU-hours x 700 W, from the [model card](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md) |
| Llama 4 Scout + Maverick (2025) | 5.2 GWh, GPUs only | [D] 7.38M GPU-hours x 700 W, from the [model card](https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md) |
| DeepSeek-V3 (2024) | ~2 GWh, GPUs only | [D] 2.788M GPU-hours x an assumed 700 W |

Epoch's power field comes from its [CSV](https://epoch.ai/data/all_ai_models.csv). Its method was not checked; it looks like full-system power at high load, so these products probably run high.

### Inferences
- If all 5,556 racks of a GB300 campus dropped from 117 kW to about 41 kW (30% idle) together, the unsmoothed swing would be about 420 MW. At 20 MW per minute, climbing back would take about 21 minutes. [D, upper bound]
- Model cards state energy at GPU level only, so they understate the facility total. They should not be compared directly with facility figures.

### Gaps
- No lab has published metered electricity for a 2026 frontier run.
- No measured full-rack GB300 or Vera Rubin power trace across a training step was found.

---

## 5. How much water does a training run use?

### Takeaway
On-site water depends almost entirely on the cooling design: close to zero for a sealed loop with dry coolers, and about 2 liters per kWh of computing for cooling towers. Water used at power plants is usually the larger share, and is the only significant share at a closed-loop site.

### Cited Findings

**On-site rates**
- LBNL's simulated large liquid-cooled sites (read by eye from Figure 4.4): cooling towers about 2.0 L/kWh, range about 1.65 to 2.5; dry coolers with water-spray assist about 0.13; dry coolers about 0. PUE about 1.10 to 1.13. [Dec 2024] — [LBNL](https://eta-publications.lbl.gov/sites/default/files/2024-12/lbnl-2024-united-states-data-center-energy-usage-report_1.pdf)
- US average in 2023: just over 0.36 L/kWh. — [LBNL](https://eta-publications.lbl.gov/sites/default/files/2024-12/lbnl-2024-united-states-data-center-energy-usage-report_1.pdf)
- Meta's fleet: 0.14 L/kWh in 2025. — [Meta 2026 report](https://sustainability.atmeta.com/blog/2026/11/19/meta-launches-2026-sustainability-report/) *(via search summary)*. Google: about 1 L/kWh. — [Li et al.](https://arxiv.org/abs/2304.03271)
- Closed loop at Abilene: first fill about 1 million gallons per building, eight buildings. — [Crusoe](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center). Crusoe's 2025 impact report gives about 910,000 gallons a year for a 200 MW site, including staff use. — [Crusoe report](https://media.ffycdn.net/us/crusoe/PL5TuZz5apXB9pVsd3H1.pdf) *(both via search summary; other Crusoe figures conflict, at 12,625 and 50,000 gallons per building a year)*
- Microsoft Fairwater: first fill equals a year's use by 20 homes, no evaporation, designed to last 6+ years. [P, Nov 2025] — [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)

**Power-plant (indirect) rates**
- LBNL: 4.52 L/kWh average for US data centers in 2023; 4.35 for the US overall. This includes evaporation from hydroelectric reservoirs. — [LBNL](https://eta-publications.lbl.gov/sites/default/files/2024-12/lbnl-2024-united-states-data-center-energy-usage-report_1.pdf)
- Li et al. use 3.14 L/kWh for the US and call it conservative. — [Li et al.](https://arxiv.org/abs/2304.03271)
- Gas power: 158 gallons per MWh, about 0.6 L/kWh. — [Epoch AI](https://epoch.ai/data-insights/grok-4-training-resources)

**Published totals**

| Model | Water | Covers | Source |
|---|---|---|---|
| Mistral Large 2 | 281,000 m³ | Training **plus 18 months of use**, including upstream effects | [P, Jul 2025] [Mistral](https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai) |
| Grok 4 | ~750 million liters | Site at 1.8 L/kWh plus gas power | [E, Sep 2025] [Epoch AI](https://epoch.ai/data-insights/grok-4-training-resources) |
| GPT-3 in US data centers | 5.4 million liters, of which 700,000 on site | Training | [E] [Li et al.](https://arxiv.org/abs/2304.03271) |
| OLMo series (up to 13B active) | 2.77 million liters | Development, training, hardware; on-site assumed zero | [P, Mar 2025] [Morrison et al.](https://arxiv.org/abs/2503.05804) |

### Inferences
- Do not present Mistral's 281,000 m³ as training alone.
- Epoch's Grok 4 figure assumes an industry-average evaporative rate, not measured use at Colossus.
- "Closed loop" describes the pipes to the chips. The site uses little water only if the final heat rejection is also dry, and that can cost extra electricity.

### Gaps
- Llama model cards give no water figures. Mistral has published nothing on water for Large 4 that was found.
- No operator has published metered water for a single frontier training run.

---

## 6. Would an operator really use the whole campus for one run?

### Takeaway
Close to it, but usually one building or hall rather than every GPU. Runs at 100,000 (OpenAI) and 220,000 GPUs (xAI) are now claimed as done. A 400,000-GPU run is not confirmed.

### Cited Findings
- **220,000 done:** Grok 5, 11 days. [P, 31 Dec 2026] — [SpaceXSI](https://spacexsi.com/news/grok-5)
- **100,000+ done:** GPT-6 Astra. OpenAI's Aidan Clark called it the company's largest run to date. — [The Batch](https://www.deeplearning.ai/the-batch/gpt-6-astra-is-a-star). Abilene is given as the site. — [Epoch CSV](https://epoch.ai/data/all_ai_models.csv)
- **400,000 next:** Jensen Huang posted on 6 Sep 2026, "400K GPUs coming online next." He did not say they would all serve one run. Another author estimated about 1.2 GW for that many GB200s. — [Wccftech](https://wccftech.com/openais-1-billion-gpt-6-astra-heralds-the-age-of-agi-according-to-nvidias-jensen-huang-yet-anthropics-fable-5-1-still-beats-it-on-swe-bench-pro-and-coding-benchmarks/)
- **Campuses are split by job.** Musk says Colossus 2 has separate training buildings of 220,000 GB300s each, plus an inference building of about 200,000 with simpler networking and less than half the fiber. [C] — [Digg](https://digg.com/ai/gwzohb8f) *(via search summary)*
- **Software was the limit.** Musk says the old JAX-based software could not scale past about 45,000 GPUs. [C, Dec 2026] — [Chip Dispatch](https://chipdispatch.com/articles/spacex-trains-3-6t-parameter-looped-model-in-20-days-on-220k-gb300s)
- **Synchronous training breaks down.** Meta calculates 44% effective time at 100,000 GPUs without replicas. [P] — [Meta](https://arxiv.org/abs/2602.00277)
- **Google's simulation of useful time** (assumed failure rate of one per chip-year, standard elastic training): 88% at 150,000 chips, 80% at 300,000, 69% at 600,000. Without elasticity: 72%, 57%, 38%. [P, Apr 2026] — [Decoupled DiLoCo](https://arxiv.org/abs/2604.21428)
- **Campus sizes, IT power, Dec 2026:** Colossus 2 1,246 MW; New Carlisle 1,037; Meta Prometheus 833; Stargate Abilene 824; Fairwater Atlanta 636. [E] — [Epoch AI](https://epoch.ai/graphs/largest-ai-data-centers-by-power-capacity)

### Inferences
- The whole-campus run is a fair teaching case at the edge of practice. Suggested caption: "No lab has confirmed a single run on 400,000 GPUs. The largest disclosed is 220,000."
- Reasons to hold back: experiments take most research compute, customers need serving, failures rise with size, and very large batches bring less learning per token.
- A realistic day: one hall pretraining in lockstep, a second running RL and experiments, a third serving users.

### Gaps
- No public statement gives the share of any 1 GW campus devoted to its main run.
- No published measurement of diminishing returns from batch size at 200,000+ GPUs was found.

---

## 7. Worked example: one pretraining run on a 1.2 GW campus

**Everything in this section is an illustration [D], not a description of a real run.**

### Takeaway
On about 400,000 GB300s, 1e27 FLOP takes about 52 days and 1.07 TWh, roughly a year's electricity for 100,000 US homes. 5e27 takes about 8.6 months, at the edge of what is sensible. Vera Rubin at the same campus power cuts both by about 30%.

### Cited Findings (inputs)
- Rack rating and draw: GB300 136 kW, 86% median, 91% on the next run. — [SpaceXSI](https://spacexsi.com/news/grok-5)
- Vera Rubin 187 kW (MaxQ). — [workstation.co.uk](https://www.workstation.co.uk/ur/nvidia-vera-rubin) *(secondary)*
- MFU and goodput ranges: section 3 table.
- Rubin speed-up 1.94x = 8.03 / 4.14 min, one benchmark at 1,024 GPUs. — [NVIDIA](https://blogs.nvidia.com/blog/mlperf-training-endpoints-vera-rubin/)
- Rubin speed-up 1.6x on gpt-oss 20B and Llama 3.1 8B. — same source *(via search summary)*
- US home: 10,791 kWh a year (2022). — [EIA](https://www.eia.gov/tools/faqs/faq.php?id=97&t=3). A 2024 figure of 865 kWh a month (10,380 a year) appeared in search but could not be opened; using it raises the home counts by 4%.
- Water rates: section 5.

### Inferences (the calculation)

**Campus size, same electrical budget for both fleets**

| | GB300 NVL72 | Vera Rubin NVL72 (MaxQ) |
|---|---|---|
| Racks | 5,556 | 4,040 |
| GPUs | 400,032 | 290,880 |
| Rated rack power | 756 MW | 755 MW |
| Plus 10% for network, storage, CPUs = IT power | 831 MW | 831 MW |
| At an assumed peak PUE of 1.4 | 1,164 MW | 1,163 MW |

The 831 MW of IT power is close to Epoch's 824 MW estimate for Abilene. At MaxP (227 kW) the same budget holds about 3,330 racks, or 240,000 Rubin GPUs.

**Assumptions by case** (low = least time and energy)

| | Low | Central | High | Basis |
|---|---|---|---|---|
| Share of GPUs in the run | 95% | 90% | 85% | Assumption; Microsoft used 64 of 72 (89%) |
| GB300 speed while stepping, TFLOP/s | 1,000 | 700 | 525 | 525 = Microsoft, 900 = Mistral, 658 = Musk's plan with losses included |
| ... as % of BF16 peak (2.5 PF) | 40% | 28% | 21% | |
| ... as % of FP8 peak (5 PF) | 20% | 14% | 10.5% | |
| Rubin speed-up | 2.5x | 1.94x | 1.6x | 2.5x is an assumption about maturing software |
| Rubin speed, TFLOP/s | 2,500 | 1,358 | 840 | |
| ... as % of BF16 (4 PF) / FP8 (17.5 PF) / NVFP4 (35 PF) | 63 / 14 / 7 | 34 / 8 / 4 | 21 / 5 / 2 | |
| Goodput | 94% | 88% | 80% | Mistral; Microsoft 89%; Meta 98,000-GPU calculation |
| Rack draw, % of rating | 91% | 86% | 80% | Busier chips draw more; 80% and all Rubin values assumed |
| Network, storage, CPU overhead | 8% | 10% | 15% | Assumption |
| Average PUE | 1.10 | 1.20 | 1.30 | LBNL ~1.1; Epoch 1.2 |
| Resulting facility power | 817 MW | 858 MW | 904 MW | Same for both fleets |

All racks are counted as drawing power, including spares.

**Formulas**
- Delivered speed per installed GPU = share in run x speed x goodput
- Days = FLOP / (GPUs x delivered speed) / 86,400
- Energy = facility power x days x 24
- Evaporative site water = (energy / PUE) x liters per kWh

**Central case shown in full (GB300, 1e27)**
1. 0.90 x 700 x 0.88 = 554 TFLOP/s per installed GPU.
2. 400,032 x 554e12 = 2.22e20 FLOP/s for the campus.
3. 1e27 / 2.22e20 = 4.51 million seconds = 52.2 days.
4. 5,556 x 136 kW x 0.86 x 1.10 x 1.20 = 858 MW.
5. 858 MW x 52.2 x 24 h = 1,074 GWh.
6. 1,074,000,000 kWh / 10,791 = about 99,500 homes for a year.
7. 1,074 / 1.20 = 895 GWh of IT energy x 2.0 L = 1,790 million liters on site with cooling towers.
8. 1,074 GWh x 3.14 L = 3,370 million liters at power plants.

**Results: time and energy (low / central / high)**

| Fleet and run | Racks | Days | Energy, GWh | US homes for a year |
|---|---|---|---|---|
| GB300, 1e27 | 5,556 | 32 / **52** / 81 | 635 / **1,074** / 1,758 | 59,000 / **99,500** / 163,000 |
| GB300, 5e27 | 5,556 | 162 / **261** / 405 | 3,176 / **5,372** / 8,789 | 294,000 / **498,000** / 814,000 |
| Rubin, 1e27 | 4,040 | 18 / **37** / 70 | 349 / **761** / 1,511 | 32,000 / **70,500** / 140,000 |
| Rubin, 5e27 | 4,040 | 89 / **185** / 348 | 1,747 / **3,807** / 7,553 | 162,000 / **353,000** / 700,000 |

**Results: water, million liters (low / central / high)**

| Fleet and run | On site, closed loop, dry | On site, closed loop with spray assist | On site, cooling towers | At power plants |
|---|---|---|---|---|
| GB300, 1e27 | 2 / **3** / 5 | 75 / **116** / 176 | 950 / **1,790** / 3,380 | 380 / **3,370** / 7,950 |
| GB300, 5e27 | 9 / **15** / 23 | 375 / **582** / 879 | 4,760 / **8,950** / 16,900 | 1,900 / **16,900** / 39,700 |
| Rubin, 1e27 | 1 / **2** / 4 | 41 / **82** / 151 | 520 / **1,270** / 2,910 | 210 / **2,390** / 6,830 |
| Rubin, 5e27 | 5 / **10** / 20 | 206 / **412** / 755 | 2,620 / **6,350** / 14,500 | 1,050 / **12,000** / 34,100 |

- Closed loop, dry: Crusoe's 910,000 gallons a year per 200 MW x 6, scaled by days. The one-time fill, about 30 million liters for eight buildings, is extra and lasts years.
- Spray assist: 0.13 L/kWh in all cases. Towers: 1.65 / 2.0 / 2.5 L/kWh of IT energy.
- Power plants: 0.6 (all gas) / 3.14 (Li et al.) / 4.52 (LBNL) L/kWh. With LBNL's rate in the central case, GB300 1e27 becomes 4,860 million liters.
- An Olympic pool is about 2.5 million liters (Epoch's conversion). Central GB300 1e27: about 1 pool on site if dry, about 720 with towers, about 1,350 at power plants.

**What a step might look like in this run [illustrative]**
- 1e27 = 6 x 1 trillion active parameters x 167 trillion tokens.
- At an assumed 537 million tokens a step, that is about 310,000 steps of about 13 seconds.

**Sanity checks**
- Scaling Grok 5 (1.4e26 FLOP, 94 GWh at the racks) to 1e27 gives about 675 GWh at the racks, or about 890 GWh with this example's overheads. The central 1,074 GWh is higher because it counts spare GPUs and lower delivered speed.
- Epoch's Astra estimate assumes 25% of FP8 peak (1,250 TFLOP/s). That is above every published 2026 figure in section 3. At that delivered speed on all 400,000 GPUs, 1e27 would take about 23 days.

**Why five times the compute is not simply five times harder:** at 261 days on GB300s the run nears Epoch's nine-month ceiling, and newer chips would arrive mid-run. A lab would more likely wait for Rubin, add campuses or shrink the run.

### Gaps
- Vera Rubin training has no published large-scale MFU, goodput or rack-power record. Its row is the least certain.
- The Rubin speed-up was measured at unknown rack power. If it needs MaxP, the Rubin campus holds fewer GPUs and takes about 20% longer.
- Post-training, experiments and failed runs are excluded. By Epoch's 2023 to 2025 spending shares they could be several times the final run.
