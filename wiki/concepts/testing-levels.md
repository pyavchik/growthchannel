---
type: concept
tags: [fundamentals, testing-types, levels]
sources: 2
updated: 2026-05-09
---

# Testing Levels

Stages of software development at which testing is conducted, organized by **scope** — from the smallest testable unit up to the integrated product. ([[sources/mate-academy-levels-of-testing]])

The four progressive levels, smallest to largest:

| # | Level | Scope | Page |
|---|---|---|---|
| 1 | [[unit-testing]] | A single function/class/module | [[unit-testing]] |
| 2 | [[integration-testing]] | Interactions between units | [[integration-testing]] |
| 3 | [[system-testing]] | The fully integrated product | [[system-testing]] |
| 4 | [[user-acceptance-testing]] | The product against real-user expectations (incl. alpha/beta) | [[user-acceptance-testing]] |

## Why the level matters

Each level catches a *different class* of defect:

- **Unit** — logical errors inside a single function.
- **Integration** — interface mismatches between functions.
- **System** — emergent behavior of the whole product (state, performance, deployment, configuration).
- **UAT** — gaps between what was built and what the user actually needs.

A defect that escapes a lower level becomes much more expensive to find at a higher level. This is the **shift-left** argument applied across levels, mirroring the same argument applied to [[static-testing]] vs dynamic.

## The Testing Pyramid

The dominant heuristic for how to *distribute effort* across these levels is the [[testing-pyramid]]: many unit tests at the base, fewer integration, fewer e2e/system. Mate Academy introduces it on the automation-status page ([[sources/mate-academy-automation-status]]). Note: the pyramid uses **Unit / Integration-API / E2E** as layer names, which overlap with but don't map cleanly onto the four-level taxonomy on this page — see the caveat on [[testing-pyramid]].

## Levels are independent of automation

Mate Academy says "unit testing is automated" and "integration testing is automated." That framing is **practically true but conceptually muddled** — automation is a separate axis (axis 7 in [[testing-types]]). Unit tests *can* be manual; integration tests *can* be manual. Most aren't, but the level doesn't dictate the automation status.

## Related

- [[testing-types]] — parent umbrella; this is axis 3.
- [[static-testing]] — also lives "before" unit testing temporally; complements the levels.
- [[software-testing]] — the umbrella activity.
- [[v-model]] — explicitly maps the four levels onto SDLC dev stages (each level draws on specific dev artifacts).
