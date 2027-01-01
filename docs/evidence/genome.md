# Evidence: one person, one genome, one question

Researched 1 January 2027, for the tour chapter "A question about a genome". The person, the file and the answer are **invented**. Each fact they rest on is real and sourced here. Nothing in the chapter is medical advice, and the chapter says so.

| Mark | Meaning |
|---|---|
| **Documented** | Official or primary source |
| **Reported** | Press, analysts, academics |
| **Worked out by us** | Our arithmetic, with the sum shown |

## 1. What is in a genome file

| Fact | Basis | Source |
|---|---|---|
| A typical genome differs from the standard one at 4.1 to 5.0 million places | Documented | 1000 Genomes Project, Nature 2015, [doi:10.1038/nature15393](https://doi.org/10.1038/nature15393) |
| Only 40,000 to 200,000 of those (1 to 4%) are rarer than 1 person's copy in 200 (0.5%). So "more than nineteen in every twenty" are shared with millions of people | Documented | Same paper |
| A typical genome carries 24 to 30 changes that the ClinVar database links to a disease. So "about thirty" | Documented | Same paper |
| A list of 5 million lines is far too long to read at once: at about 45 tokens a line, more than 200 million tokens, against a window of 1,050,000 | Worked out by us | The window: see `request-and-training.md` |

The bands drawn on the chromosomes are the real ones (UCSC Genome Browser, human genome hg38, `cytoBand`), and the lights for the named genes stand in their true places.

## 2. Why five readings out of thirty is suspicious

- A lab reads each spot about thirty times. If a person really carries one changed copy, about half the readings should show it.
- gnomAD, the largest public collection of human genomes, does not trust a single-copy change seen in fewer than a fifth of the readings (allele balance below 0.2). Five of thirty is 0.17. Documented: [gnomAD v3.1](https://gnomad.broadinstitute.org/news/2020-10-gnomad-v3-1-new-content-methods-annotations-and-data-availability).
- The gene in the example is MYH7, which builds part of the heart muscle (chromosome 14, at 23.4 million).

## 3. The three things worth raising

| In the chapter | The real fact | Source |
|---|---|---|
| A heart drug that wouldn't work well | Clopidogrel (Plavix) needs the CYP2C19 gene to work. With two changed copies it works poorly, and its label carries a boxed warning. 2 to 15% of people, depending on ancestry | Documented: [FDA](https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fda-drug-safety-communication-reduced-effectiveness-plavix-clopidogrel-patients-who-are-poor) |
| A somewhat higher chance of blood clots | One copy of factor V Leiden (gene F5), carried by 3 to 8% of people of European ancestry. About one carrier in ten ever has a clot | Documented: [MedlinePlus](https://medlineplus.gov/genetics/condition/factor-v-leiden-thrombophilia) |
| Harmless to them, could matter to their children | One copy of a change in the PAH gene, the cause of PKU when a child gets two. The one drawn is p.Arg408Trp, rated pathogenic by ClinVar's expert panel | Documented: [ClinVar](https://ncbi.nlm.nih.gov/clinvar/RCV000000607). About 0.1% of copies worldwide: [GeneBe, from gnomAD](https://genebe.net/variant/hg38/rs5030858) |

The first two are common, so the first pass throws them out with everything else that is common. That is why the model goes through **a second list**, of common differences that doctors do care about.

## 4. The timeline, worked out by us

GPT-6.3 Astra at 49 tokens a second (Artificial Analysis, 31 December 2026), and 1.5 seconds of overhead for each call. *(Assumption: the lab's file already says how common each difference is and what is known about it, as annotated files do.)*

| Step | In | Thinking | Written | Clock |
|---|---|---|---|---|
| 1. Read the question and the top of the file; make a plan | 6,500 | 2,300 | 300 | 0:55 |
| 2. Write the program | 500 | 1,000 | 3,900 | 2:36 |
| The program runs for two minutes on an ordinary computer | | | | 4:36 |
| 3. Look at the thirty; ask for the raw readings | 3,500 | 3,800 | 400 | 6:03, then 6:18 |
| 4. Weigh the readings; go through the second list | 2,000 | 1,900 | 600 | 7:11, then 7:31 |
| 5. Settle on three | 1,500 | 1,700 | 200 | 8:11 |
| 6. Write the answer | | 800 | 1,600 | 9:02 |
| **Total** | **14,000** | **11,500** | **7,000** | **18,500 tokens written** |

- **Electricity:** about 20 Wh, plausibly 10 to 50, by the method in `request-and-training.md`. An ordinary question is 0.33 Wh (the company's figure), so about 60 times as much. A 10-watt bulb for two hours.
- **Water:** about 7 mL on average, a teaspoon and a half at most; next to none on a closed loop.
- **Price:** about 80 cents to a dollar at OpenAI's list price: see `economics.md`, section 7.

## 5. Do people really do this?

Yes. Will Hubbard described it on 7 October 2026, and a LessWrong post is titled "Vibe analyzing my genome". Reported. Both warn of false alarms, which is why the chapter spends a whole stop on one.
