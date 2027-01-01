# Evidence: one request's journey, and training versus inference

Researched 31 December 2026. Everything here is paraphrased from the linked pages.

## How to read this

| Tag | Meaning |
|---|---|
| `[primary]` | Said or published by the organisation concerned, or measured directly |
| `[press]` | News, trade press, or a vendor describing someone else |
| `[estimate]` | Worked out by a third party, or by us from cited numbers |
| `[general knowledge of LLM serving, source X]` | How large models are commonly served. **Not** a statement about OpenAI |
| `[assumption]` | Our own placeholder, used only in the worked example |
| *(snippet)* | Seen only in a search result; the page was not opened or refused to load. Check before quoting |

**Main rule for narration:** OpenAI has described the outline of its serving system, but not the size of its models, how many GPUs hold one copy, or which building answers a given message. Any scene showing those is an illustration.

---

## 1. The journey of a request

### 1A. What OpenAI has said or what can be observed

**Front door**

- ChatGPT and the OpenAI API sit behind Cloudflare. On 31 Dec 2026 both `chatgpt.com` and `api.openai.com` answered with Cloudflare server headers, from addresses registered to Cloudflare. `[primary]` (own check of public response headers)
- From one home connection, a new visit took about 12 ms to connect, about 33 ms to finish the encryption handshake, and 53–71 ms to the first byte back. Three tries only. `[primary]` (own check; this is the web front door, not a model answer)
- OpenAI lists Cloudflare as its content delivery provider, working at the site nearest the user. Its list of cloud providers is Microsoft, CoreWeave, Oracle, Google Cloud, AWS and Cerebras (updated 15 Dec 2026). `[primary]` https://openai.com/policies/sub-processor-list/
- For voice, Cloudflare steers the first request to a nearby OpenAI cluster, and traffic then rides OpenAI's own backbone. `[primary]` https://openai.com/index/delivering-low-latency-voice-ai-at-scale/
- For GPT-Live, sending people to distant capacity added noticeable delay, and moving inference closer helped. CPU servers that handle the streams must grow alongside the GPUs. `[primary]` https://openai.com/index/continuous-voice-interaction-with-gpt-live/

**Checks and account data**

- CPU services validate and process a request before any GPU is used. Safety classifiers run as part of the path. `[primary]` https://openai.com/index/speeding-up-agentic-workflows-with-websockets/
- Usage limits are decided in real time, rate limits first and then credits. `[primary]` https://openai.com/index/beyond-rate-limits/
- OpenAI's storage layer handles over 70 million requests a second and over 500 petabytes, across about 40 Azure regions. Typical global read time fell from about 120 ms to about 10 ms. `[primary]` https://openai.com/index/scaling-storage-one-billion-users-part-one/ and https://openai.com/index/scaling-storage-one-billion-users-part-two/

**Choosing a model and a place to run it**

- GPT-5 (August 2025) introduced a live router choosing between a fast and a thinking model. `[primary]` https://openai.com/index/introducing-gpt-5/
- Routing happens in three layers. Worldwide: by geography, free capacity and chip type. In a cluster: across copies of the model, by load, conversation length and what is already cached. In a copy: work is split across chips and cores. `[primary]` https://openai.com/index/gpt-5-6-frontier-intelligence-efficiency/
- GPT-5.5 was designed for, trained with and served on NVIDIA GB200 and GB300 NVL72 racks. **This is OpenAI confirming that it serves a model from 72-GPU racks.** `[primary]` https://openai.com/index/introducing-gpt-5-5/

**On the GPUs**

- Text becomes tokens, the model samples new tokens one after another, and they stream back as server-sent events. `[primary]` https://openai.com/index/unrolling-the-codex-agent-loop/ A WebSocket mode also exists. `[primary]` https://developers.openai.com/api/docs/guides/streaming-responses
- The prompt is read in one compute-heavy pass that builds the KV cache (the model's working notes on the conversation). Each new token then reads and extends it. OpenAI also uses speculative decoding: a small model drafts tokens and the large one checks them. `[primary]` https://openai.com/index/gpt-5-6-frontier-intelligence-efficiency/
- Prompt caching stores that working state, not the text. It needs at least 1,024 matching tokens, lives on particular machines, and requests are routed back to them. `[primary]` https://developers.openai.com/api/docs/guides/prompt-caching

**Tools and agents**

- The model only *proposes* a command. OpenAI's API passes it to a container, and the output goes back into the model's context for another pass. `[primary]` https://openai.com/index/equip-responses-api-computer-environment/
- Hosted containers run Debian 12, can be given memory limits such as 1 or 4 GB, and expire after 20 idle minutes. `[primary]` https://developers.openai.com/api/docs/guides/tools-shell and https://developers.openai.com/api/docs/guides/tools-code-interpreter
- One agent turn can involve around 30 model requests. `[primary]` https://openai.com/index/gpt-5-6-frontier-intelligence-efficiency/
- Hidden reasoning can run from a few hundred to tens of thousands of tokens. The raw reasoning is not shown. `[primary]` https://developers.openai.com/api/docs/guides/reasoning
- The AWS deal includes the ability to grow to tens of millions of CPUs for agent work. `[primary]` https://openai.com/index/aws-and-openai-partnership/

### 1B. What is generally known about serving large models

- **Shared batches.** Requests join and leave a running batch at every token. Managing the cache in small pages gave 2–4 times the throughput; older systems used only 20–38% of cache memory for real data. `[general knowledge of LLM serving, source vLLM]` https://arxiv.org/abs/2309.06180
- **Two different jobs.** Reading the prompt (prefill) is limited by computation and runs GPUs near full power. Writing the answer (decode) is limited by memory speed and uses less power. Most of the time goes on writing. `[general knowledge of LLM serving, source Splitwise]` https://arxiv.org/abs/2311.18677
- **Splitting the two jobs onto different GPUs.** One study served 7.4 times more requests, or met 12.6 times tighter targets. Moving the cache between them mostly took under 30 ms. `[general knowledge of LLM serving, source DistServe]` https://arxiv.org/abs/2401.09670 OpenAI has not said whether it does this.
- **Cache in ordinary memory and SSDs.** Kimi's Mooncake pools spare CPU memory and SSDs for the cache, handling 75% more requests under real load. `[general knowledge of LLM serving, source Mooncake]` https://arxiv.org/abs/2407.00079
- **Speculative decoding.** 2–3 times faster with the same output. `[general knowledge of LLM serving, source Leviathan et al.]` https://arxiv.org/abs/2211.17192
- **Mixture of experts.** DeepSeek-V3 has 256 experts per layer and uses 8 for each token, so only part of the model works on each token. Experts are spread across many GPUs, which swap data twice per expert layer. `[general knowledge of LLM serving, source DeepSeek]` https://arxiv.org/abs/2505.09343
- **Why a 72-GPU rack helps.** Spreading experts over 64 GPUs leaves four per GPU. All 72 GPUs exchange data at 1.8 TB/s each, 130 TB/s in total. `[press]` (vendor) https://developer.nvidia.com/blog/how-nvidia-gb200-nvl72-and-nvidia-dynamo-boost-inference-performance-for-moe-models/
- **The path inside the rack.** No GPU is wired directly to another. Each connects to switch chips in the same rack, so every trip is GPU → one switch → GPU, and all 72 are equally close. `[press]` https://nebius.com/blog/posts/leveraging-nvidia-gb200-nvl72-gpu-interconnect No published time for one hop was found.

**How many GPUs, and how many people share them?** OpenAI has not said. The best public comparison is DeepSeek:

- 32 GPUs per prefill unit and 144 per decode unit; each user sees 20–22 tokens a second; each 8-GPU server writes about 14,800 tokens a second. `[primary]` (for DeepSeek) https://github.com/deepseek-ai/open-infra-index/blob/main/202502OpenSourceWeek/day_6_one_more_thing_deepseekV3R1_inference_system_overview.md
- That works out at about 700 simultaneous answers per server, or about 90 per GPU while decoding. `[estimate]` (14,800 ÷ 21)
- A fair line: *"One copy of a large model may fill anything from a few GPUs to a couple of racks, writing hundreds or thousands of answers at once."* `[estimate]` Faster answers mean fewer people sharing.

### 1C. Distances and times

| Stage | Typical time | Basis |
|---|---|---|
| Home broadband, round trip to a nearby test server | 7–34 ms depending on provider (US medians) | `[primary]` https://www.fcc.gov/reports-research/reports/measuring-broadband-america/measuring-fixed-broadband-thirteenth-report |
| US mobile, best carrier, round trip | 43–45 ms | `[press]` *(snippet; not found in the page text when opened)* https://techblog.comsoc.org/2026/07/23/highlights-from-ooklas-u-s-speedtest-connectivity-report-mobile-fixed-networks/ |
| Cloudflare edge | 348 cities; 95% of connected people within 50 ms | `[primary]` (company claim) https://www.cloudflare.com/network/ |
| New encrypted connection (TLS 1.3) | One extra round trip | `[primary]` https://blog.cloudflare.com/rfc-8446-aka-tls-1-3/ |
| Light in fibre | About 4.9 ms per 1,000 km one way, 9.8 ms return | `[estimate]` from about 204,000 km/s https://arxiv.org/pdf/1811.10737 |
| US east coast ↔ Texas | 35–36 ms round trip | `[primary]` https://learn.microsoft.com/en-us/azure/networking/azure-network-latency |
| London ↔ Texas | 112–113 ms round trip | same |
| Western Europe ↔ Texas | 117–118 ms | same |
| Tokyo ↔ Texas | 129 ms | same |
| Central India ↔ Texas | 232–234 ms | same |
| Sydney ↔ Texas | 162 ms | same |
| London ↔ Netherlands | 11 ms | same |

Real cable routes are longer than straight lines, so use the measured Azure figures for animation, not map distance.

**Point worth narrating:** the distance is rarely the wait. London to Texas and back is about a tenth of a second.

---

## 2. Scale, models, energy and water

### Scale

- **1.2 billion weekly users.** `[primary]` (7 Oct 2026) https://openai.com/index/gpt-6-for-everyone/
- Up from 900 million in February 2026. `[primary]` https://openai.com/index/scaling-ai-for-everyone/
- More than 100 million paying subscribers, reported 2 December 2026. `[press]` https://americanbazaaronline.com/2026/12/03/chatgpt-hits-100m-paid-subscribers-as-openai-rolls-out-dots-493704/
- **Messages: over 2.5 billion a day, about 29,000 a second.** `[primary]` (paper with OpenAI authors) https://cdn.openai.com/pdf/a253471f-8260-40c6-a2cc-aa93fe9f142e/economic-research-chatgpt-usage-paper.pdf **This is July 2025**, when there were about 700 million weekly users. No newer official figure was found. Say "in mid-2025".

### Models (late December 2026)

- Free and Go default to GPT-6 Luna. Paid plans show GPT-6.2 Sol and GPT-6.3 Astra. `[primary]` https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt and https://help.openai.com/en/articles/9624314-model-release-notes

### GPT-6.3 Astra, the model in the worked example

| Item | Published fact |
|---|---|
| Name | "GPT-6.3 Astra", API id `gpt-6.3-astra` `[primary]` https://developers.openai.com/api/docs/models/gpt-6.3-astra |
| Release | 11 December 2026 `[primary]` https://help.openai.com/en/articles/9624314-model-release-notes |
| For | The flagship for the hardest work: complex coding, visual design, research `[primary]` https://openai.com/index/introducing-gpt-6-3-astra/ |
| Context window | 1,050,000 tokens; up to 922,000 in `[primary]` model page |
| Output limit | 128,000 tokens `[primary]` model page |
| Input | Text, images and audio, plus video through a tool; text out `[primary]` model page |
| Knowledge cutoff | 18 May 2026 `[primary]` model page |
| Reasoning levels | Low, medium, high, extra high, max; persistent is separate `[primary]` model page |
| Speed tiers | Standard and Fast. **No Ultrafast** `[primary]` model page |
| Speed | API 25% faster than GPT-6.2 Astra in both tiers. **OpenAI gives no tokens-per-second figure** `[primary]` launch post |
| Measured speed | 49 tokens/s at max effort `[press]` (independent test) https://artificialanalysis.ai/models/gpt-6-3-astra ; 34–68 by provider `[press]` https://openrouter.ai/openai/gpt-6.3-astra |
| Wait before the answer starts | 2.5 s low, 3.5 s medium, 18 s high, 51 s extra high, 195 s max, 258 s persistent `[press]` same independent test |
| Price per million tokens | $8 in, $0.40 cached, $10 cache write, $40 out; higher above 272,000 input tokens; Fast costs double, Batch half `[primary]` model page |
| Persistent mode | Works alone for hours, sometimes over a day; up to 24 hours in the API (beta); uses substantially more tokens; switched on with the ∞ button in Codex `[primary]` https://learn.chatgpt.com/docs/whats-new/gpt-63-astra and https://developers.openai.com/api/docs/guides/persistent-reasoning |
| Where in ChatGPT | In Work or Codex for eligible paid plans `[primary]` model picker page above |

**A real precedent for the dog world.** An OpenAI developer post describes building *Afterlight*, a photorealistic browser game, with this model. It used Three.js, and Playwright to inspect the running game. The first playable link came 28 minutes after the first prompt, in persistent mode. Later fixes came from screenshots the author sent back. Some work ran on the author's own Mac, including a 41-minute lighting calculation on its CPU. `[primary]` https://developers.openai.com/blog/building-afterlight-with-astra

### Energy and water

**OpenAI published a measured study on 9 December 2026.** It supersedes the older single numbers. `[primary]` https://openai.com/index/how-much-water-and-electricity-does-ai-use/ and https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf

| Per query, July 2026 | Median | 90th percentile | Mean |
|---|---|---|---|
| Electricity | 0.33 Wh | 2.7 Wh | 2.9 Wh |
| Water at the data centre | 0.002 mL | 1.0 mL | 0.97 mL |
| Water at power stations (US) | 0.91 mL | 11 mL | 11 mL |
| CO2e (US) | 0.15 g | 1.5 g | 1.5 g |

- The mean is about nine times the median because a few heavy users and agent jobs dominate.
- OpenAI compares 0.33 Wh to about 15 seconds of television.
- It covers ChatGPT and Codex on Google Cloud, Azure and CoreWeave sites, over 27% of the inference fleet. Cooling, CPUs, network and idle capacity are included. Training, API traffic and making the hardware are not.
- OpenAI wrote it. The outside reviewer saw the method, not the underlying data.
- Energy per query fell 27% and on-site water 49% from March to July 2026.
- Spread over queries, pretraining a recent flagship came to 2.43 Wh per query by 7 October 2026, and falls with use.

**Older figures**

- Sam Altman, June 2025: "average" 0.34 Wh and about 1/15 of a teaspoon of water, with no method given. `[press]` *(snippet; page refused to load)* https://www.datacenterdynamics.com/en/news/sam-altman-chatgpt-queries-consume-034-watt-hours-of-electricity-and-0000085-gallons-of-water/
- Google, August 2025: median Gemini text prompt 0.24 Wh and 0.26 mL. `[primary]` https://arxiv.org/abs/2508.15734
- Epoch AI: about 0.3 Wh for GPT-4o. `[estimate]` https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use
- Oviedo et al.: 0.31 Wh for an ordinary query; 3.91 Wh for a long one (median 5,000 output tokens). `[estimate]` https://arxiv.org/abs/2509.20241

---

## 3. Where OpenAI runs

| Site or provider | Training | Inference | Source |
|---|---|---|---|
| Stargate Abilene, Texas (Oracle; GB200) | **Yes**, GPT-5.5 trained there | Not stated | `[primary]` https://openai.com/index/building-the-compute-infrastructure-for-the-intelligence-age/ |
| Microsoft Fairwater | **Yes** | Not stated | `[primary]` https://openai.com/index/mrc-supercomputer-networking/ |
| Azure, Google Cloud, CoreWeave | Not split | **Yes**, in the energy study | `[primary]` energy study above |
| AWS ($38bn, GB200/GB300) | **Yes**, intended | **Yes**, intended | `[primary]` https://openai.com/index/aws-and-openai-partnership/ |
| AWS Trainium, about 2 GW | – | Agent and enterprise services | `[primary]` https://openai.com/index/amazon-partnership/ |
| Cerebras, 750 MW | – | **Yes**, low-delay | `[primary]` https://openai.com/index/cerebras-partnership/ |
| NVIDIA Vera Rubin | **2 GW planned** | **3 GW planned** | `[primary]` (Feb 2026) https://openai.com/index/scaling-ai-for-everyone/ |
| AMD, 6 GW; first 1 GW from late 2026 | Not split | Not split | `[primary]` https://openai.com/index/openai-amd-strategic-partnership/ |
| Jalapeño, OpenAI's own chip with Broadcom | – | **Yes**, built for it | `[primary]` https://openai.com/index/openai-broadcom-jalapeno-inference-chip/ |

- Microsoft remains OpenAI's primary cloud. `[primary]` https://openai.com/index/next-phase-of-microsoft-partnership/
- GPT-6 Astra was reportedly trained on about 100,000 GPUs. `[press]` https://www.pcgamer.com/software/ai/jensen-huang-says-100-000-nvidia-gpus-were-used-to-train-openais-latest-model-gpt-6-astra-and-theres-already-plans-to-bring-quadruple-that-amount-of-hardware-online/
- Abilene is estimated at 824 MW of computing power (about 1,125 MW for the whole site), equal to about 1 million H100 GPUs. `[estimate]` https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene
- Jalapeño is rated at 700 W. `[primary]` https://openai.com/index/jalapeno-first-results/ In October 2026 it was reported as being deployed internally with AMD host CPUs. `[press]` https://www.tomshardware.com/pc-components/cpus/openais-jalapeno-asics-are-deployed-alongside-amd-epyc-turin-cpus-as-hosts-hardware-vp-says-nvidias-vera-standalone-is-a-little-bit-behind-on-that-maturity-level No confirmation was found that it answers public ChatGPT traffic.
- OpenAI had 1.9 GW in total at the end of 2025. `[primary]` https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence No live total for the end of 2026 was found.
- Organisations can require ChatGPT's GPU work to stay in the US, Europe (EEA and Switzerland) or the UAE, so OpenAI can run models in all three. `[primary]` https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt
- Do not show Stargate Norway or Stargate UK as live OpenAI sites. In April 2026 Microsoft took the Norwegian capacity and the UK plan was reported on hold. `[press]` https://www.itpro.com/infrastructure/has-another-openai-stargate-project-hit-the-rocks

---

## 4. Training versus inference

### 4A. What a training run looks like

1. Each GPU group reads its own shard of the data.
2. Forward pass: predict the next token. Backward pass: work out how each weight should change.
3. All groups combine their results over the network (all-reduce), so every copy stays identical.
4. Update the weights and repeat. Now and then, save a checkpoint.

This is the standard synchronous pattern, described with its power effects by Microsoft, OpenAI and NVIDIA authors. `[primary]` https://arxiv.org/abs/2508.14318

- **Everyone waits for the slowest.** A step involves millions of transfers, and one late transfer can stall the whole job. `[primary]` https://openai.com/index/mrc-supercomputer-networking/
- **Power swings.** Power is near maximum while computing and near idle while communicating. Swings come from about once a second to every tens of seconds, and can reach tens to hundreds of megawatts. Fixes include filler work, a minimum GPU power level and batteries in the racks. `[primary]` https://arxiv.org/abs/2508.14318
- **Failures, measured.** Llama 3 on up to 16,000 GPUs for 54 days: 466 interruptions, 419 unexpected, about 78% from hardware. The run still did useful work over 90% of the time. `[primary]` https://arxiv.org/abs/2407.21783
- That is about 8 a day, one every three hours. `[estimate]`
- **At 100,000 GPUs: about one every 30 minutes, or nearly 50 a day.** `[estimate]` https://epoch.ai/blog/hardware-failures-wont-limit-ai-scaling Automatic recovery hides most of them.
- ByteDance restarted or repaired a multi-week run on over 10,000 GPUs more than 100 times; over 90% of faults were handled automatically. `[primary]` https://arxiv.org/abs/2402.15627
- **Checkpoints.** Llama 3 used 240 PB of storage at 2 TB/s, 7 TB/s at peak. `[primary]` https://arxiv.org/abs/2407.21783
- **OpenAI's answer to network faults.** Each GPU's link is split into several independent networks and data is sprayed over hundreds of paths. Faults are bypassed in microseconds. Two layers of switches can join about 131,000 GPUs. OpenAI reports production training jobs of 50,000 and 75,000 GPUs. `[primary]` https://cdn.openai.com/pdf/resilient-ai-supercomputer-networking-using-mrc-and-srv6.pdf

### 4B. How inference differs

| | Training | Inference |
|---|---|---|
| Shape | One huge job in step | Many separate copies of the model |
| If a machine fails | The job pauses and resumes from a checkpoint | That copy drops out; others carry on |
| Goal | Finish the run | Answer quickly, for as many people as possible |
| Demand | Flat out for weeks | Follows people's day |
| Main limit | Computation and network | Memory speed while writing; computation while reading |
| Best location | Cheap, plentiful power in one place | Nearer to people, in several regions |
| Network | Extreme between racks | Extreme within a rack, modest between |
| Storage | Training data and checkpoints | Model weights and conversation caches |
| Backup power | Can sometimes be trimmed | Usually matters more |

The table is a summary. `[general knowledge of LLM serving, sources Splitwise, DistServe, Llama 3, above]`

- **Demand through the day.** In a week of Azure traffic, chat peaked at 1.7 times its average and 3.3 times its quietest level. Coding peaked at 2.8 times its average and about 35 times its quietest. `[primary]` (for Azure) https://arxiv.org/abs/2408.00741
- **Less backup for training-style sites.** Microsoft's Atlanta Fairwater leaves out on-site generators, UPS and dual power feeds for its GPU fleet. It runs about 140 kW per rack and is designed to switch between kinds of work. `[primary]` https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/

### 4C. Hardware tuned for one or the other

- OpenAI itself says training, high-volume inference and always-on agents have different hardware needs. `[primary]` https://openai.com/index/the-full-stack-behind-abundant-intelligence/
- **Do not feature Rubin CPX as a current product.** NVIDIA announced this prompt-reading chip, then said in March 2026 it had been pulled in favour of Groq-based chips for writing. `[press]` https://www.tomshardware.com/tech-industry/gc-2026-press-q-and-a-transcript
- **Groq 3 LPX** is that replacement: 256 chips per rack using very fast on-chip memory. `[primary]` https://www.nvidia.com/en-us/data-center/lpx/ GPUs read the prompt and handle attention; LPX does part of the writing. `[press]` https://www.theregister.com/2026/03/19/nvidia_lpx_deep_dive/ No evidence was found that OpenAI uses it.
- **Dynamo** is NVIDIA's software for moving GPUs between reading and writing as demand changes, and for sending requests to GPUs that already hold the right cache. `[press]` (vendor) https://developer.nvidia.com/blog/how-nvidia-gb200-nvl72-and-nvidia-dynamo-boost-inference-performance-for-moe-models/
- On Cerebras, GPT-5.3-Codex-Spark ran at about 1,000 tokens a second. `[primary]` https://openai.com/index/speeding-up-agentic-workflows-with-websockets/

### 4D. One cluster doing both

- **Best public example: DeepSeek.** It used 278 servers at peak and about 227 on average over a day. At night, freed servers went to research and training. `[primary]` (DeepSeek link in 1B)
- OpenAI moved computing power from research to its product for the March 2025 image launch. Greg Brockman called such decisions very painful. `[press]` https://gizmodo.com/openai-is-going-into-the-new-year-with-some-real-loser-energy-2000701439
- **Filling quiet hours.** OpenAI's Batch service is half price for answers within 24 hours. `[primary]` https://developers.openai.com/api/docs/guides/batch Flex is cheaper but slower and sometimes unavailable. `[primary]` https://developers.openai.com/api/docs/guides/flex-processing
- OpenAI has not published a daily schedule for moving GPUs between the two.

### 4E. Reinforcement learning: a blend

The model writes many attempts (inference), something scores them (often CPU programs, such as running the code), and the weights are updated (training). DeepSeek-R1 describes this loop, with models swapped in and out of GPU memory between phases. `[primary]` https://arxiv.org/abs/2501.12948 OpenAI's split between pretraining and reinforcement learning is not public.

---

## 5. Worked example: building a 3D dog world

> **Illustrative. Not a record of a real job.** A person asks GPT-6.3 Astra to extend a small browser game with dogs to walk and play with. OpenAI has not published the internals behind any of these stages.

### Assumptions

| # | Assumption | Basis |
|---|---|---|
| 1 | Medium reasoning, Standard speed, 49 tokens/s throughout | Measured at max effort; range 34–68. ChatGPT may differ |
| 2 | 10 tokens per line of code | `[assumption]` Rules of thumb are 7–10 https://prompt.16x.engineer/blog/code-to-tokens-conversion |
| 3 | 200-token request + 600 lines of existing code + 2 pictures ≈ 9,700 tokens | Pictures 1,229 (1024×1024) and 2,280 (1600×1200), using OpenAI's rule as published for GPT-6 Astra https://developers.openai.com/api/docs/guides/images-vision |
| 4 | 12,000 tokens of standing instructions, already cached | `[assumption]` |
| 5 | 1,500 lines of new code | Middle of the requested 1,000–2,000 |
| 6 | 13,800 hidden reasoning tokens | `[assumption]` within OpenAI's stated range. Independent tests at medium effort start answering after only 3.5 s, so a real job could think much less |
| 7 | 8 model calls, 3 test runs of 30 s, 2 rounds of fixes | `[assumption]` OpenAI says a turn can reach about 30 calls |
| 8 | Each test returns logs and two 1280×720 screenshots, about 3,000 tokens | 1,104 per screenshot, same rule |
| 9 | 1.5 s per call for queueing, prompt reading and overhead | `[assumption]` |
| 10 | Person in the eastern US, GPUs in Texas, test containers in the same region | `[assumption]` OpenAI has not said where this model runs |
| 11 | The tests run on OpenAI's CPU servers | In the desktop app they can run on the person's own computer instead |

### Stage by stage

| Stage | Where | New tokens in | Hidden reasoning | Written | Time |
|---|---|---|---|---|---|
| 0. Send request and pictures | Device → edge → Texas | – | – | – | about 0.05–0.5 s, depending on upload speed |
| 1. Read brief, plan, open files | GPUs, then CPU | 9,700 | 3,000 | 300 | about 71 s |
| 2. Write the game, 1,500 lines | GPUs | 1,000 | 5,000 | 15,000 | **about 6 min 50 s** |
| 3. Run page, take screenshots | GPUs, then **CPU sandbox** | 300 | 200 | 300 | about 42 s (30 s on CPU) |
| 4. Look at pictures, first fixes | GPUs | 3,000 | 2,500 | 2,500 | about 1 min 45 s |
| 5. Run again | CPU sandbox | 300 | 200 | 300 | about 42 s |
| 6. Second fixes | GPUs | 3,000 | 2,000 | 1,500 | about 1 min 14 s |
| 7. Run again | CPU sandbox | 300 | 200 | 300 | about 42 s |
| 8. Final check and reply | GPUs → person | 3,000 | 700 | 400 | about 24 s |
| **Total** | | **20,600** | **13,800** | **20,600** | **about 13½ minutes** |

- **34,400 tokens generated.** Writing them takes about 11 min 40 s, the sandbox about 1 min 35 s, and overhead about 12 s.
- **Range: about 9 to 21 minutes**, for 1,000–2,000 lines at 34–68 tokens/s.
- OpenAI's *Afterlight* took 28 minutes to its first playable version, so this is a plausible order of size for a smaller game.
- At low demand or in Fast mode it could be quicker; OpenAI does not publish Fast's speed for this model.

### What the machines do

- **Re-reading.** Each call starts from the whole conversation so far. About 365,000 tokens are re-read from cache, against 20,600 fresh ones. `[estimate]`
- **Context used:** about 67,000 tokens at the end, around 6% of the window. `[estimate]`
- **Cache size:** about 4.7 GB at DeepSeek-V3's 70 KB per token. `[estimate]` GPT-6.3 Astra's figure is unknown.
- **Trips through the rack.** In a DeepSeek-style model with 58 expert layers and two exchanges each, one token needs 116 rack-wide exchanges. Each goes GPU → one switch → GPU. The job needs **about 4 million**, or about 2.2 million with speculative decoding at 1.8 times. `[estimate]` https://arxiv.org/abs/2505.09343
- **Distance barely matters.** One east coast–Texas round trip is 35 ms, far below a thousandth of the wait.

### Energy and water for the whole job

**About 30 Wh, plausibly 15 to 90 Wh.** `[estimate]` Nobody has published this model's energy use.

| Method | Result |
|---|---|
| Oviedo et al.: 3.91 Wh per 5,000 output tokens | 27 Wh (15–49 over their middle range) |
| Couch's factors from Epoch's GPT-4o work, mid-range (200 in / 20 cached / 990 out, Wh per million) | 45 Wh |
| Couch's highest factors (390 / 39 / 1,950) | 89 Wh |
| Theoretical floor: DeepSeek at full throughput on GB200, 13,386 tokens/s per GPU | 1.3 Wh, not realistic for a fast flagship |

Sources: https://arxiv.org/abs/2509.20241 , https://www.simonpcouch.com/blog/2026-01-20-cc-impact/ , https://lmsys.org/blog/2025-09-25-gb200-part-2/ (floor uses 132 kW per 72-GPU rack). The cached-token rate of one tenth of fresh input is Couch's pricing-based assumption.

At 30 Wh, using the ratios in OpenAI's mean query:

- Water at the data centre: about 10 mL, two teaspoons. Near zero at a closed-loop site.
- Water at power stations: about 115 mL, or about 60 mL leaving out hydroelectric evaporation.
- CO2e: about 15 g.
- OpenAI's television comparison scales to about 23 minutes.

**Caveats:** the method is ours. OpenAI's ratios are averages over all its models. Its paper does not say whether tool sandboxes are counted. Training is excluded. A persistent-mode job could use many times more.

### One-line comparison

An ordinary question (500 tokens in, 800 out) on GPT-6 Sol takes about 7 seconds at a measured 142 tokens/s and about 0.33 Wh if typical; the dog world writes about 43 times as many tokens, takes over 100 times as long and uses roughly 90 times the energy. `[estimate]` speed: https://artificialanalysis.ai/models/gpt-6-sol

---

## 6. Contradictions and unknowns

**Contradictions**

- **Energy per query.** Altman's 2025 "average" of 0.34 Wh matches OpenAI's 2026 *median*. OpenAI's 2026 *average* is 2.9 Wh. Always say which.
- **Agent energy.** One heavy user of a rival coding tool estimated about 150 Wh per prompt and 600 Wh per session, far above our figure. The author's jobs re-read much longer histories. `[estimate]` https://www.theclimatebrink.com/p/the-real-energy-use-of-agentic-ai
- **Abilene's chips.** OpenAI and Oracle say GB200; Epoch's summary line says B200 and B300. Use OpenAI's.
- **Rubin CPX.** An August 2026 NVIDIA page title still mentions it, though the text does not. https://blogs.nvidia.com/blog/vera-rubin-lpx-spectrum-x-nvlink-fusion/

**Not public, or not found**

- The size or design of any GPT-6 model, GPUs per copy, or users per copy.
- Which building answers a given message, and whether Abilene answers any.
- Whether OpenAI separates prefill and decode onto different GPUs.
- Messages per day since July 2025.
- OpenAI's tokens-per-second or energy figures for GPT-6.3 Astra.
- How much computing goes to training, reinforcement learning and inference today.
- The time for one trip through the rack's switches.

---

## 7. Lines that are safe to narrate

- "Your message first reaches a Cloudflare site near you, then travels to one of several data centres. OpenAI doesn't say which."
- "Light in glass fibre covers a thousand kilometres in about five thousandths of a second. The distance is rarely the wait."
- "First the machine reads everything at once. Then it writes, one small piece at a time."
- "The same GPUs are writing many other people's answers at the same moment."
- "The model can't run the game itself. It asks an ordinary computer to run it, then looks at the screenshots."
- "Training is one enormous job in step. Inference is thousands of small ones."
- "With a hundred thousand GPUs, expect something to fail about every half hour."
- "A typical question uses about a third of a watt-hour. A long building job could use around a hundred times that." (Second sentence is our estimate.)
