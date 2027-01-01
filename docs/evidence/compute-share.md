# How much of a company's computing is this?

The question: at the end of 2026, what share of OpenAI's AI computing would a campus like ours be, and how is that measured? Used in `layout/measure` and on the About page. Looked up 31 December 2026.

## Two ways to measure

| Measure | What it says | What it leaves out |
|---|---|---|
| Watts | The electricity the computers can use. The only figure OpenAI itself gives | How much work each watt does. Newer chips do more |
| H100 equivalents | How many of Nvidia's 2022 chips would do the same work. [Epoch AI](https://epoch.ai/data/ai-chip-users-documentation/methodology) divides a chip's peak speed in 8-bit sums by the H100's | Memory, networking, and how busy the chips are kept. Real use is well under the peak |

Watts can be counted for the computers alone, or for the whole site with cooling and losses, which is more. Everything here is for the computers alone. Comparing one kind with the other is the commonest mistake.

## Our campus

- 1,000 MW for the computers (4,096 AI racks and everything beside them).
- 294,912 Rubin chips. One does 17.5 petaflops in 8-bit sums against the H100's 1.98, so it counts as 8.84. Together: **2.6 million H100 equivalents**.

## OpenAI

| When | Power | Source | Basis |
|---|---|---|---|
| 2023, 2024, 2025 | 0.2, 0.6 and about 1.9 GW | [OpenAI, January 2026](https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/) | The company's figure |
| End of 2026 | 5.7 GW | [Fractual, 21 December 2026](https://fractual.co) | Outside estimate |
| End of 2026 | at least 5 GW | SemiAnalysis, relayed by others | Outside estimate, second hand |
| End of 2026 | about 4.8 GW | Spear, relayed by others | Outside estimate, second hand |
| End of 2026 | "near 3" GW | [NextBigFuture](https://nextbigfuture.substack.com/p/weekly-tracking-ai-gigawatts-revenue) | Outside estimate, the lowest found |

OpenAI has given no figure for the end of 2026.

In H100 equivalents, [Epoch AI](https://epoch.ai/data/ai-chip-users) has OpenAI at 1.74 million at the end of 2025 (1.25 to 2.19). We found no estimate for the end of 2026. Ours is 5.5 to 6.4 million: the added power, filled mostly with Blackwell racks like those at Abilene.

## The answer

| | Our campus | OpenAI, end of 2026 | Share |
|---|---|---|---|
| By power | 1 GW | 4.8 to 5.7 GW | **18 to 21%, about a fifth**. A third, if the lowest estimate is right |
| By work done | 2.6 million | 5.5 to 6.4 million | **40 to 47%** |

The second is higher because our campus has only the newest chips, and OpenAI's fleet is mostly older ones. It is the weaker of the two: it stands on our own estimate.

## A check against a real place

[Epoch AI](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene) had Abilene, the place ours is drawn from, at 824 MW and 1,019,000 H100 equivalents on 1 November 2026. That is about a sixth of OpenAI by either measure. Our campus does 2.1 times as much with each watt, which is the step from Nvidia's GB200 racks to Vera Rubin.
