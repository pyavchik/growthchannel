---
type: concept
tags: [fundamentals, definitions, process]
sources: 1
updated: 2026-05-09
---

# Software Testing Goals

The reasons we do [[software-testing|testing]] in the first place. ([[sources/mate-academy-software-testing-goals]])

## The six goals (Mate Academy framing)

### 1. Early discovery of unmet risks

Surface risks — to schedule, to scope, to security, to user experience — *as early as possible*. The cost of fixing a defect grows with how long it stays in the system (see [[bug-fix-cost]] for the order-of-magnitude curve from Boehm); the same is true for any unmet risk. Testing's job is to compress that interval.

### 2. Shorten the feedback loop

Between a developer's change and a clear signal of whether it broke something. Fast feedback enables fast iteration; slow feedback rewards big-batch, low-confidence releases.

### 3. Minimize support costs

Every defect that ships becomes a support ticket, an outage, or an angry customer. Testing pre-pays the cost of finding the defect once, in exchange for not paying it many times in production.

### 4. Improve product quality

Both directly (fewer bugs reach users) and indirectly (a culture of testing raises the bar on what "done" means).

### 5. Make dependencies explicit

Writing a test forces you to name the things the code depends on — services, data, environment, ordering. Hidden coupling becomes visible coupling. This goal is often missing from other lists; it points at testing's role as a **systems-clarifier**, not just a defect-detector.

### 6. Make life easier for the team

Confidence to refactor, to deploy, to ship on a Friday. Effectively: **psychological safety for change**. Underrated but arguably the goal that compounds the most over time.

## Related

- [[software-testing]] — the activity these goals motivate.
- [[software-quality]] — the outcome goals 3, 4 contribute to.
- [[stakeholder]] — who benefits from goals 1–6.

## Open threads

- **Defect prevention** as a goal — partially walked back: the [[testing-types]] lesson defines [[static-testing]] explicitly as a defect-*prevention* activity. So Mate Academy *does* recognize prevention; it just didn't list it on the goals page. Note the inconsistency, but the wiki is now coherent on this.
- ISTQB's full list (evaluate work products, find defects, provide information, build confidence, prevent defects, comply with requirements, satisfy stakeholders) overlaps but doesn't map 1:1 — a comparison topic page would be useful once an ISTQB source is ingested.
