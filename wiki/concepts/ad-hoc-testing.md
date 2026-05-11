---
type: concept
tags: [fundamentals, testing-types, preparation]
sources: 1
updated: 2026-05-09
---

# Ad-Hoc Testing

**Industry-standard definition**: unstructured, undocumented, opportunistic testing — typically when a tester (who often *already knows* the product) explores it freely, without a plan, charter, or test cases.

> ⚠️ Mate Academy gives a **different definition**: testing where planning, performing, and research stages co-occur, and the tester *doesn't know the product*. That description is closer to the standard meaning of [[exploratory-testing]]. Mate has the labels swapped. See the contradiction note in [[preparation-status-testing]] and the source ([[sources/mate-academy-preparation-status]]).

## What it actually is

Ad-hoc testing is the *least structured* approach: no charter, no notes, no plan. A tester pokes at the product to see what falls out. It can be useful but rarely substitutes for either [[scripted-testing|scripted]] or [[exploratory-testing|exploratory]] testing.

Often called:

- **Buddy testing** — a developer and tester pair informally to play with a feature.
- **Coffee-break testing** — five minutes of poking before/after a real session.

## When (and when not)

Useful when:

- A senior tester wants a quick gut-check on a new feature.
- During pair programming or design review.
- When formal sessions are over and there's spare time.

Not useful when:

- You need traceability (compliance, audit).
- The tester doesn't know the product — that's exploratory's territory, with a charter.
- The defect rate is the metric — scripted/exploratory beat ad-hoc on this measure.

## Why senior testers underuse it

It looks unprofessional in process audits, it doesn't generate artifacts, and the results don't compound. A senior tester usually upgrades ad-hoc work to a charter the moment it becomes valuable — at which point it becomes [[exploratory-testing]].

## Related

- [[preparation-status-testing]] — parent axis.
- [[exploratory-testing]] — adjacent concept; Mate Academy swaps the labels.
- [[scripted-testing]] — the most structured form of testing.
