---
type: source
tags: [interview, fundamentals, mate-academy, stlc, testing-principles, istqb]
url: https://mate.academy/en/study/qa/qa-manual/stlc?learnItemsFilter=Theory&section=theory&theoryId=3918
ingested: 2026-05-09
---

# Mate Academy — Testing Principles (theory)

Third theory page of the **STLC** lesson. Lists seven principles — these are the canonical **ISTQB Foundation Level Syllabus seven testing principles**, though Mate doesn't cite ISTQB.

## The seven principles (Mate's wording)

### 1. Testing shows the presence of defects, not their absence

> It's important to note that not finding defects does not make your software bug-free. Because no software is without its defects, testers iterate on their tests to find as many defects as possible.

### 2. Exhaustive testing is impossible

> Testing all possible combinations of inputs and preconditions is not typically possible. Rather, teams and managers should prioritize testing based on product and business risk analysis.

### 3. Early testing saves time and money

> Testers can test it before the software is deployed. Bugs discovered earlier in a product's lifecycle are significantly cheaper and easier to address than if they were a customer-discovered bugs.

### 4. Defects cluster together

> Most software issues follow the Pareto Principle—80% of the issues stem from the same 20% of its modules. While there may be outliers to this, it's a helpful rule for focusing testing.

### 5. Beware the Pesticide Paradox

> This borrows from the idea in agriculture that using the same pesticide repeatedly will lead to a decline in its efficacy. In the software world, the usual test cases will eventually stop finding new defects. Review and revise tests regularly.

### 6. Testing is context-dependent

> A rinse-and-repeat testing model won't work for all scenarios. For instance, a high-traffic e-commerce website must have different test cases than an inventory app used by warehouse staff.

### 7. Absence of errors is a fallacy

> Software without known issues doesn't equal error-free software. Finding and fixing some defects won't guarantee the software's overall success.

## Quotes worth keeping

> Testing shows the presence of defects, not their absence.

> Exhaustive testing is impossible.

> Defects cluster together — 80% of the issues stem from the same 20% of its modules.

> Beware the Pesticide Paradox.

## Open questions / gaps to chase

- ⚠️ **Mate doesn't cite ISTQB.** These are the **ISTQB Foundation Level Syllabus seven principles** verbatim (well, paraphrased). Senior interviews appreciate the citation.
- **Dijkstra origin for principle #1.** Edsger Dijkstra (1969–1972, "Notes on Structured Programming"): *"Program testing can be used to show the presence of bugs, but never to show their absence."* Mate paraphrases without attribution.
- **Pareto Principle for #4.** Mate names it but doesn't give the origin (Vilfredo Pareto, 1897, observing 80% of Italian land owned by 20% of population). Worth citing.
- **The wiki has natural cross-links to every principle**:
  - #1 → testing's role as evidence-gathering, not certificate-granting; connects to [[software-testing-goals]] (testing produces *information*, not guarantees).
  - #2 → exactly why [[test-design]] techniques (equivalence, boundary, pairwise) exist — to sample efficiently.
  - #3 → directly the [[bug-fix-cost]] argument (Boehm's curve).
  - #4 → connects to [[risk-based-testing]] (focus on the high-risk 20%).
  - #5 → connects to [[regression-testing]] (the canonical suite that goes stale) and the regression-suite curation open thread.
  - #6 → directly [[test-strategy]] (one strategy per context).
  - #7 → connects to [[software-quality]] (implicit requirements) and [[validation-and-verification]] (passing verification ≠ passing validation).
- **ISTQB now lists 7 principles in the latest CTFL syllabus** — earlier versions listed the same 7, the 2018 version expanded the wording. Mate's wording is the modern version.
- **A historical 8th principle exists in some sources**: *"Quality is everyone's responsibility"* — sometimes appears in textbooks but isn't in the official ISTQB list.
