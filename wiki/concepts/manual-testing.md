---
type: concept
tags: [fundamentals, testing-types, automation]
sources: 1
updated: 2026-05-09
---

# Manual Testing

Tests **performed by a human, without automation tools**. ([[sources/mate-academy-automation-status]])

## When manual is the right choice

- **Unstable / changing areas.** Automating a test that changes every sprint costs more than it saves.
- **One-off testing.** A test that runs once doesn't justify the automation cost.
- **Exploratory / ad-hoc work.** [[exploratory-testing]] is by definition manual; [[ad-hoc-testing]] too.
- **Subjective judgment.** "Does this UI feel right?" "Is this error message clear?" — humans-only.
- **Initial test pass on a new feature.** Before automating, a tester usually exercises the feature manually to learn it and verify the spec.

## What manual testing isn't

- *Inferior to automated.* Manual finds things automation can't (UX issues, visual glitches, cross-feature interactions a script wouldn't try). The two are complementary.
- *Always slower.* For one-off tasks, writing automation is slower than just executing the test.
- *Going away.* Despite predictions for ~30 years, manual testing remains essential — especially for [[exploratory-testing]] and [[user-acceptance-testing]].

## Senior signal

A senior tester picks consciously: this test stays manual *because*, that test gets automated *because*. The reasoning is more important than the choice. Defaulting either way ("automate everything," "manual is more thorough") is a junior mistake.

## Related

- [[automated-testing]] — the complement.
- [[automation-status-testing]] — parent axis.
- [[exploratory-testing]] — almost always manual.
- [[user-acceptance-testing]] — typically manual.
