---
type: concept
tags: [fundamentals, testing-types, preparation, context-driven]
sources: 1
updated: 2026-05-09
---

# Exploratory Testing

**Industry-standard definition** (Cem Kaner): *simultaneous learning, test design, and test execution.* The tester learns the product, designs tests, and runs them in the same session — each activity informing the others.

> ⚠️ Mate Academy gives a **different definition**: three stages performed one after another (planning → performing → research). That sequenced version is closer to the standard meaning of *scripted testing with mid-flight refinement*. Mate's definition swaps the labels of *exploratory* and *ad-hoc*. See the contradiction in [[preparation-status-testing]] and the source ([[sources/mate-academy-preparation-status]]).

## What it actually is

Exploratory testing isn't unstructured guessing. It's a **disciplined improvisation**: the tester forms hypotheses, tries them, observes results, adjusts the next test based on what was learned. Compare to a science experiment, not a fishing trip.

Practically:

- Time-boxed sessions (often 60–90 minutes) on a specific *charter* (a goal: "explore checkout for state issues").
- Notes are kept in real time — what was tested, what was learned, what surprised the tester.
- The output is partly defects and partly *new test ideas* that get added to the scripted suite.

## When to use it

- Early in a feature's life — before requirements have stabilized enough to script.
- When the spec is thin and the tester needs to learn the product simultaneously.
- After a major refactor — to find emergent behavior that scripted regression won't catch.
- When you suspect there's an issue but can't articulate where — exploratory is for *finding* the issue you can't yet name.

## Limits

- Hard to make traceable for compliance contexts.
- Defect-finding rate depends heavily on tester skill and product knowledge.
- Doesn't replace scripted regression — these are complementary, not alternatives.

## Related

- [[preparation-status-testing]] — parent axis.
- [[ad-hoc-testing]] — adjacent concept; Mate Academy uses the labels backwards.
- [[scripted-testing]] — the structured complement.
- [[edge-case]] — exploratory is one of the most reliable ways to surface edge cases that scripts miss.

## Open threads

- Need a Cem Kaner / James Bach primary source to firm up the canonical definition. Wiki claim above is general-knowledge, not source-backed.
- Session-Based Test Management (SBTM) is the formalization of exploratory testing into time-boxed sessions with charters and debriefs. Worth its own page when a source covers it.
