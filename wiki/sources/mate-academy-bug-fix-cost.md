---
type: source
tags: [interview, fundamentals, mate-academy, sdlc, bug-fix-cost, shift-left]
url: https://mate.academy/en/study/qa/qa-manual/sdlc?learnItemsFilter=Theory&section=theory&theoryId=3908
ingested: 2026-05-09
---

# Mate Academy — Bug Fix Cost (theory)

Sixth theory page of the **SDLC** lesson. Conceptual treatment of why finding bugs late costs more.

## Mate's framing

> Bug fix cost refers to the cost incurred by a software development team to identify and resolve bugs or defects in a software product. The cost of fixing bugs can vary depending on the severity and complexity of the issue, as well as the stage at which the bug is identified and fixed.

**Cost factors**:

- Time and effort to identify the bug.
- Time and effort to fix.
- Additional testing to ensure the fix didn't introduce new issues.
- Cost of re-releasing.

**The temporal claim**:

> The cost of fixing a bug can also depend on when the bug is identified in the software development lifecycle. For example, a bug identified in the early stages of development may be less costly to fix than a bug that is discovered in the later stages of development or after the software has been released to production.

> It is more cost-effective to identify and fix bugs early in the software development process.

The page references an image (presumably the cost-by-stage curve), not described in text.

## Quotes worth keeping

> It is more cost-effective to identify and fix bugs early in the software development process, before they become more complex and expensive to resolve.

## Open questions / gaps to chase

- ⚠️ **Mate gives the concept but no numbers.** The famous research backing this claim is **Barry Boehm's** (*Software Engineering Economics*, 1981) — the same Boehm whose V&V formulation Mate just borrowed without citation. Boehm's data showed roughly an **order-of-magnitude (10×) cost increase per stage**:
  - Requirements: 1×
  - Design: 5×
  - Coding: 10×
  - Testing: 20×
  - Production / post-release: 100–1000×
- **IBM Systems Sciences Institute** replicated: defects found in design cost about 6.5× more in production.
- **NIST 2002 study** estimated ~$60B/year cost of software defects in the US economy.
- **The "Shift-Left" movement** is the practical response to this curve — push testing earlier in the SDLC. Mate uses the principle but not the term.
- Mate's pro-testing argument **circular** without numbers: "fix bugs early, that's why we test." The numbers are what makes the argument compelling at the boardroom level.
- **Why does cost grow exponentially?** Mate doesn't explain. Real causes:
  - More stakeholders involved at each stage (devs, then PM, then customer).
  - Rework cascades — fixing a requirements bug after coding requires re-doing design, code, and test artifacts.
  - Production bugs add: incident response, customer communication, support load, brand damage, regulatory exposure.
- **Modern critiques of Boehm's curve**:
  - Some research (Capers Jones) gives different multipliers — same shape, different magnitudes.
  - In Agile / DevOps with strong CI and feature flags, the production cost curve flattens — bugs fixed in hours via hotfix may cost only ~5× a development-time fix, not 100×.
  - The curve is steeper for *security* and *data* defects than for cosmetic ones.
- **Bug fix cost as a metric** is itself a thing — measure cost-per-defect-found at each stage to validate your shift-left investments.
