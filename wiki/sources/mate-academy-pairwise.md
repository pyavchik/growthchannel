---
type: source
tags: [interview, fundamentals, mate-academy, test-design, pairwise, combinatorial]
url: https://mate.academy/en/study/qa/qa-manual/test-design?learnItemsFilter=Theory&section=theory&theoryId=3895
ingested: 2026-05-09
---

# Mate Academy — Pairwise (theory)

Fourth theory page of the **Test Design Techniques** lesson. **Brief** — three short paragraphs and no worked example.

## Definition

> Pairwise technique is a practical test case creation technique based on the observation that most defects are caused by the interaction of **at least two factors**.

> Testing sets, created with pairs, cover all combinations with a **minimum** of two parameters; therefore, they are very effective in detecting defects.

## The coverage claim

> The goal of the pairwise technique: by creating and executing **1 to 20 percent** of the tests, you can find **70 to 85 percent** of the total defects.

(This claim is real and based on Kuhn & Wallace's NIST research — see open thread.)

## The tooling note

> Creating the testing pairs by hand is time-consuming, less effective, and inefficient, so we use tools that can be found in the **Useful Links**.

(Useful Links page not yet ingested — Mate likely points to PICT, ACTS, Hexawise, or AllPairs.)

## Quotes worth keeping

> Most defects are caused by the interaction of at least two factors.

> By creating and executing 1 to 20 percent of the tests, you can find 70 to 85 percent of the total defects.

## Open questions / gaps to chase

- **No worked example.** Mate names the technique without showing how a 4-input × 3-value pairwise table reduces from 81 cases to ~10. The wiki should fill in.
- **The 70-85% claim has research backing.** Kuhn & Wallace (NIST, 2002–2008) studied real defect databases (Mozilla, Apache, NASA medical devices) and found that:
  - **2-way (pairwise)** coverage finds ~67–93% of defects depending on system.
  - **3-way** finds ~89–98%.
  - **4–6-way** approaches 100% in studied systems.
  - This is the empirical foundation of pairwise testing; senior interviews like the citation.
- **No tool named.** Mate defers to Useful Links. Standard tools (worth pre-mentioning):
  - **PICT** (Microsoft, free, command-line, widely used).
  - **ACTS** (NIST, free, GUI, supports up to 6-way).
  - **Hexawise** (commercial, web UI).
  - **AllPairs** (open source).
- **Constraints between values** — real-world pairwise often has constraint rules (if Browser=Safari, then OS=macOS or iOS). Mate doesn't address; tools handle this differently.
- **Pairwise vs orthogonal arrays.** Orthogonal arrays guarantee that every pair appears the *same number of times*; pairwise just guarantees every pair appears *at least once*. Orthogonal is stricter; pairwise is usually preferred for testing because it produces fewer cases.
- **N-wise generalization.** 3-wise (every triple), 4-wise, etc. — same idea, more thorough, more cases. Real systems pick the level based on risk and time.
- **Connection to broader Design of Experiments (DOE).** Pairwise has heritage in statistical experimental design (Taguchi methods, fractional factorial designs). Worth knowing for senior context.
