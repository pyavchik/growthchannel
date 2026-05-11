---
type: concept
tags: [fundamentals, stlc, testing-principles, istqb, philosophy]
sources: 1
updated: 2026-05-09
---

# Testing Principles — The Canonical Seven

The **ISTQB Foundation Level Syllabus** defines seven foundational principles every tester should know. They're the canonical interview answer to *"what are the principles of software testing?"* ([[sources/mate-academy-testing-principles]])

(Mate doesn't cite ISTQB; the wiki does. They're the same seven.)

## The seven

### 1. Testing shows the presence of defects, not their absence

> Testing can be used to show the presence of bugs, but never to show their absence. *— Edsger Dijkstra (1969)*

You can prove a system *has* a defect by finding one. You cannot prove a system has *no* defects by failing to find them. Testing produces evidence, not certainty.

The senior implication: **testing's output is information for decision-makers, not a quality certificate**. Connects to [[software-testing]] (testing-as-investigation framing) and [[stakeholder]] (testers feed information to stakeholders, who decide).

### 2. Exhaustive testing is impossible

For all but trivial systems, testing every input × every precondition × every state is computationally impossible. With 5 boolean inputs you have 32 cases; with 5 inputs of 4 values each you have 1024; with 10 fields of 10 values each you have 10 billion.

The response to this principle is **risk-based prioritization** plus **test design techniques**. The wiki has both:

- [[risk-based-testing]] — allocate effort by risk.
- [[equivalence-class-testing]] + [[boundary-value-analysis]] — sample input space efficiently.
- [[pairwise-testing]] — handle multi-input combinatorial explosion.
- [[decision-table-testing]] — sample condition space efficiently.

This principle is the *justification* for the entire test design discipline.

### 3. Early testing saves time and money

The Boehm curve in principle form. Defects found in requirements/design cost ~1× to fix; defects found in production cost 100–1000×.

Connects directly to [[bug-fix-cost]] (the numerical curve), [[static-testing]] (the cheapest form of testing), and the "shift-left" movement.

### 4. Defects cluster together

Pareto Principle (Vilfredo Pareto, 1897): ~80% of defects come from ~20% of modules.

Practical implications:

- **Bug history is predictive.** Modules that had bugs last release will have bugs next release.
- **Code with high cyclomatic complexity, recent change, junior contributors** clusters defects.
- **Inverse: testing time should cluster too** — spend disproportionate effort on the 20% that produces 80% of defects.

Connects to [[risk-based-testing]] (cluster history feeds the risk model) and [[bug-categories]] (some category-area combinations cluster).

### 5. Beware the Pesticide Paradox

Borrowed from agriculture: pests develop resistance to a pesticide used repeatedly. **The same test cases run repeatedly stop finding new defects.**

Practical implications:

- **Regression suites go stale.** A 200-case suite that found bugs in 2024 may find none in 2026 — not because the product is now bug-free, but because those tests no longer probe novel paths.
- **Test maintenance is real work.** Reviewing, revising, and retiring tests is QA work, not an "extra."
- **Exploratory testing complements scripted testing** because it always probes new things.

Connects to [[regression-testing]] (suite curation), [[exploratory-testing]] (the antidote), and the regression-suite-curation open thread.

### 6. Testing is context-dependent

> A rinse-and-repeat testing model won't work for all scenarios.

A banking system, a kids' game, an e-commerce site, and a flight control system have different defect profiles, different risk profiles, different acceptable failure modes. A test approach that works for one will be wrong for another.

Practical implications:

- **One [[test-strategy]] per context** — don't import a strategy from a prior context wholesale.
- **The questions a tester asks vary by domain** — a healthcare tester asks about HIPAA, a fintech tester asks about regulatory reporting, a games tester asks about input lag.

Connects to [[test-strategy]] (context-specific) and [[risk-based-testing]] (risks vary by context).

### 7. Absence of errors is a fallacy

> Software without known issues doesn't equal error-free software. Finding and fixing some defects won't guarantee the software's overall success.

The most subtle of the seven. Two distinct meanings combined:

- **Absence of *known* errors ≠ absence of errors.** You haven't found the unfound ones yet.
- **Even error-free software can fail to solve the user's problem.** A perfectly-implemented spec can be a useless product.

Connects to [[validation-and-verification]] (verification can pass while validation fails) and [[software-quality]] (implicit requirements remain even when explicit ones are met).

## Why these matter for senior interviews

This is the single most-asked "philosophy" question in QA interviews. The senior answer:

1. Lists the seven correctly.
2. **Cites ISTQB as the source.**
3. **Cites Dijkstra for principle #1, Pareto for principle #4.**
4. Connects each principle to a *practical* consequence (e.g., "principle #5 is why we curate the regression suite, not just append to it").

A junior answer lists the seven. A senior answer connects them to the day-to-day work.

## Common interview gotcha

Q: "Can you guarantee the product is bug-free?"

Bad answer: "Yes, after thorough testing."

Senior answer: "**Principle #1 says no**. Testing produces evidence about defects we found; it can't prove their absence. I can give you statistics — pass rate, coverage, defect detection rate — but a guarantee isn't testing's output."

## Related

- [[software-testing]] — the activity these principles guide.
- [[software-testing-goals]] — what testing is *for*; principles are how it's done.
- [[bug-fix-cost]] — principle #3's economic anchor.
- [[risk-based-testing]] — principle #2 + #4's response.
- [[regression-testing]] — principle #5's domain.
- [[test-strategy]] — principle #6's artifact.
- [[validation-and-verification]] — principle #7's nuance.
- [[test-design]] — every principle except #5 has a corresponding test-design response.

## Open threads

- **ISTQB Foundation Level Syllabus** as a primary source — needs ingestion.
- **Dijkstra's "Notes on Structured Programming"** as the primary source for principle #1.
- **A historical 8th principle**: *"Quality is everyone's responsibility"* — appears in some textbooks but isn't in the official ISTQB list.
