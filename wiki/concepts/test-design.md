---
type: concept
tags: [fundamentals, test-design, planning]
sources: 5
updated: 2026-05-09
---

# Test Design

The testing **stage where [[test-case|test cases]] are designed and created** following defined quality criteria and testing objectives. ([[sources/mate-academy-equivalence-classes-boundary-values]])

Sits between **decomposition** (carving the product into testable units) and **execution** (running the cases). Test design is where you decide *which inputs to test for each unit*.

```
Decomposition  →  Test Design  →  Test Execution
(what to test)    (which inputs    (what we observe)
                   for each)
```

## Test design techniques (Mate's lesson)

The dominant techniques cataloged by Mate's *Test Design Techniques* lesson:

| Technique | What it does | Page |
|---|---|---|
| [[equivalence-class-testing]] | Group inputs into classes; pick one representative per class | [[equivalence-class-testing]] |
| [[boundary-value-analysis]] | Pick values *on*, *below*, *above* each boundary | [[boundary-value-analysis]] |
| [[decision-table-testing]] | Combinations of conditions → expected outcomes | [[decision-table-testing]] |
| [[state-transition-testing]] | Tests for valid/invalid state changes | [[state-transition-testing]] |
| [[pairwise-testing]] | Cover all *pairs* of input values without exhaustion | [[pairwise-testing]] |
| [[risk-based-testing]] / [[requirements-traceability-matrix]] / [[permission-testing]] | Prioritize by risk; track requirement→test coverage; verify role-based access | three pages, grouped on one Mate page |

All six rows now point at concept pages.

> Note: the last row's three concepts aren't really a single "technique" — they're three different test-design considerations Mate grouped together. Risk-based is a *strategy*; RTM is a *tracking artifact*; Permission testing is a *security domain*. Each gets its own page.

## Why test design exists

The thesis is **coverage with fewer cases**:

> Test design techniques allow higher quality test cases to be created, reducing the number of tests while covering the entire functions as much as possible. ([[sources/mate-academy-equivalence-classes-boundary-values]])

Without technique, a tester writes "one case per input I can think of" — overlapping, gappy, expensive. With technique, they write "one case per *class of input that behaves the same*" — non-overlapping, coverage-aware, cheap.

This is one of the few areas in QA where senior practitioners measurably out-perform junior ones in the same time budget.

## Black-box, mostly

The techniques on this page (equivalence, boundary, decision table, pairwise) are **black-box** — they reason about inputs and outputs, not the implementation. White-box variants exist (statement coverage, branch coverage) but Mate doesn't cover them.

## Related

- [[decomposition]] — the prior planning stage; produces the units that test design then exhaustively explores.
- [[test-case]] — the artifact test design produces.
- [[edge-case]] — boundary value analysis is the systematic way to surface them.
- [[positive-testing]], [[negative-testing]] — equivalence classes naturally split into these.

## Open threads

- **White-box test design** (statement / branch / path coverage; MC/DC) — not covered by Mate; senior interviews ask.
- **Combinatorial testing tools** (PICT, ACTS) — automate pairwise; not yet ingested.
- **Test design vs requirements analysis** — test design surfaces spec ambiguities (see Mate's age-range example). The relationship between requirements quality and test design quality is senior-level material.
