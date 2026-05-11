---
type: concept
tags: [fundamentals, stlc, test-strategy, documentation, planning]
sources: 1
updated: 2026-05-09
---

# Test Strategy

A **high-level, strategic document** that outlines the overall approach, goals, and objectives of testing — across multiple projects. ([[sources/mate-academy-stlc]])

> The test strategy is a more **strategic** document that sets the direction for the testing process across multiple projects.

The cross-project counterpart to [[test-plan]].

## What goes in a test strategy

Mate's enumeration:

- Types of testing.
- Testing environment.
- Resources needed.
- Reporting requirements.

Plus the standard senior additions:

- **Quality goals** — what level of quality the org targets and why.
- **Risk approach** — how testing addresses risk (see [[risk-based-testing]]).
- **Automation strategy** — what gets automated, what doesn't, and the criteria.
- **Test levels** — how unit / integration / system / UAT are divided across teams.
- **Tooling baseline** — the standard QA stack.
- **Roles and responsibilities** at the org level (not per-project).
- **Reporting cadence** — to whom, how often, what metrics.

## Test strategy vs test plan

The two are paired but distinct:

| | Test Strategy | [[test-plan]] |
|---|---|---|
| Scope | Cross-project, organizational | Single project / release |
| Granularity | Strategic | Tactical |
| Audience | Org / leadership | Team running this cycle |
| Update cadence | Per organizational change | Per project / release |
| Owner | QA director / org-wide | QA lead per project |

The test strategy is **stable**; the test plan **changes**.

## ⚠️ Variance in industry usage

Senior nuance Mate doesn't capture:

- Some sources treat **test strategy as a *section* of the test plan**, not a separate document. Common in smaller orgs.
- Some sources treat them as separate but **per-project** (rather than cross-project as Mate frames). The "cross-project" framing comes from larger / older organizations with stable QA functions.
- ISTQB defines **test strategy** at the *organizational* level — closer to Mate's framing.

In an interview: name your convention. "We had one test strategy doc per division, with a test plan per release inside it" tells the interviewer you've worked with the distinction in practice.

## Common test strategy types (general knowledge)

Different orgs settle on different *strategy patterns*:

- **Analytical** — risk-based and requirements-based. (Most common.)
- **Model-based** — formal models drive test design (state machines, decision tables).
- **Methodical** — checklists and standard test cases.
- **Process-compliant / standard-compliant** — driven by Agile, ISTQB, IEEE 829, regulatory.
- **Reactive** — exploratory, in response to the system as built.
- **Consultative** — testing driven by external recommendations (security pen-testers, accessibility consultants).

Most real strategies blend several.

## Where it sits in STLC

The Test Strategy is an **input** to the STLC, not a stage output. It sets the direction the [[stlc|STLC]] executes within.

A new project's test plan typically *cites* the org test strategy and instantiates it for the project context.

## Related

- [[stlc]] — strategy sets direction for the process.
- [[test-plan]] — the per-project tactical counterpart.
- [[risk-based-testing]] — the strategy pattern most orgs default to.
- [[automation-status-testing]] — automation strategy is part of test strategy.
- [[testing-types]] — strategy decides which axes matter most.

## Open threads

- **ISTQB strategy types** (Analytical / Model-based / Methodical / Process-compliant / Reactive / Consultative) — primary source not yet ingested.
- **Org-level QA function design** — how strategy varies by org size and industry. Senior topic.
- **Strategy-to-plan tracing** — formal linkage between strategy goals and per-project plan items. Regulated industries care.
