# Cheat sheet: 7 ISTQB Testing Principles

> Source: ISTQB Foundation Level Syllabus. The canonical interview answer to *"what are the principles of software testing?"* Full treatment: [`../wiki/concepts/testing-principles.md`](../wiki/concepts/testing-principles.md).

## The seven

| # | Principle | What it means in practice |
|---|---|---|
| 1 | **Testing shows the presence of defects, not their absence** | You can prove bugs *exist* by finding them; you can't prove they *don't*. Testing produces evidence, not certainty. (Dijkstra, 1969.) |
| 2 | **Exhaustive testing is impossible** | Sample input space intelligently. Use [equivalence classes](../wiki/concepts/equivalence-class-testing.md), [boundary value](../wiki/concepts/boundary-value-analysis.md), [pairwise](../wiki/concepts/pairwise-testing.md), and [risk-based](../wiki/concepts/risk-based-testing.md). |
| 3 | **Early testing saves time and money** | Defects in requirements: ~1×. In production: 100–1000×. (Boehm.) Shift-left. See [bug-fix-cost](../wiki/concepts/bug-fix-cost.md). |
| 4 | **Defects cluster together** | Pareto: ~80% of bugs come from ~20% of modules. Test history is predictive. |
| 5 | **Beware the Pesticide Paradox** | Same tests stop finding new bugs. Curate suites; mix scripted with [exploratory](../wiki/concepts/exploratory-testing.md). |
| 6 | **Testing is context-dependent** | One [strategy](../wiki/concepts/test-strategy.md) per context. Banking ≠ games ≠ medical. |
| 7 | **Absence of errors is a fallacy** | Software with no known bugs ≠ correct software. A perfectly-implemented spec can be the wrong product (validation vs verification). |

## The interview gotcha

Q: *"Can you guarantee the product is bug-free?"*

A: **"Principle #1 says no.** Testing produces evidence about defects we found; it can't prove their absence. I can give you statistics — pass rate, coverage, defect detection rate — but a guarantee isn't testing's output."

## Senior signal

A junior cites the seven. A senior connects each to a *practical consequence* in their day-to-day work:

- "#5 is why we periodically retire stale regression cases, not just append."
- "#3 is why I review requirements *before* writing test cases."
- "#4 is why the auth area gets 30% of my testing budget — that's where 80% of past bugs lived."

## Citation in interviews

The seven are from the **ISTQB Foundation Level Syllabus**. Principle #1 traces to **Edsger Dijkstra** (*Notes on Structured Programming*, 1969). Principle #4 invokes **Vilfredo Pareto** (1897). Naming the sources signals depth.
