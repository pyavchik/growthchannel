---
type: concept
tags: [fundamentals, sdlc, process, methodology]
sources: 6
updated: 2026-05-09
---

# Software Development Life Cycle (SDLC)

The **process that describes the stages of developing software** — from conception through deployment and into maintenance. ([[sources/mate-academy-sdlc-overview-waterfall-v-model]])

There is no single SDLC. Different *models* arrange the same fundamental stages (requirements → design → implementation → verification → maintenance) into different shapes — sequential, iterative, incremental, continuous.

## The dominant models (Mate's lesson)

The SDLC lesson covers five models in sequence:

| Model | Shape | Page |
|---|---|---|
| [[waterfall-model]] | Strictly sequential | [[waterfall-model]] |
| [[v-model]] | Sequential with paired test stages | [[v-model]] |
| [[agile]] | Iterative, value-driven | [[agile]] |
| [[scrum]] | Agile framework with sprints | [[scrum]] |
| [[kanban]] | Continuous flow, WIP-limited | [[kanban]] |

(Three pages still to ingest from this lesson.)

## The five fundamental stages

Most SDLC models share these stages, though they differ in *how often* they're traversed and *in what order*:

1. **Requirements analysis (RA)** — what should the software do?
2. **Architectural design** — how should it be structured?
3. **Implementation** — write the code.
4. **Verification / testing** — does it match the spec? Does it solve the user's actual problem?
5. **Maintenance** — keep it running, fix issues, evolve.

What distinguishes models is **how rigidly the stages flow**:

- **Sequential** (Waterfall, V-Model) — one stage at a time, no going back.
- **Iterative / incremental** (Agile, Scrum) — short cycles repeating all stages on small batches.
- **Continuous** (Kanban, DevOps) — stages happen in parallel for different units of work.

## Why senior testers care about SDLC

The SDLC model dictates:

- **When testing happens** — at the end (Waterfall), per-iteration (Agile), continuously (DevOps).
- **What testing looks like** — exhaustive sign-off (Waterfall) vs short feedback loops (Agile) vs always-on (DevOps).
- **How requirements change** — frozen (Waterfall) vs negotiated per sprint (Scrum) vs flowed in (Kanban).
- **What QA's role is** — gatekeeper (Waterfall), embedded (Agile), enabler (DevOps).

Senior testers can name the model they're operating under and adapt accordingly. Junior testers often apply Agile habits to a Waterfall context (and vice versa) without realizing it.

## Models Mate doesn't cover

Worth knowing for interviews even though they're absent here:

- **Iterative model** — repeats the full lifecycle on small batches; precedes Agile.
- **Spiral model** (Boehm) — risk-driven combination of iteration and phased planning.
- **RAD** (Rapid Application Development) — minimize planning, maximize prototyping.
- **DevOps lifecycle** — CI/CD-driven, removes the dev/ops handoff.
- **Lean software development** — Toyota Production System applied to software.

## Related

- [[stlc]] — the testing-side parallel lifecycle that runs alongside SDLC.
- [[testing-levels]] — Unit/Integration/System/UAT levels show up across SDLC models, but how they're triggered differs.
- [[software-testing]] — the activity SDLC models situate in time.
- [[test-engineer]] — the role's shape changes with the model.
- [[stakeholder]] — who has decision rights at each stage varies by model.

## Open threads

- **Validation & Verification** (V&V) — now sourced. See [[validation-and-verification]].
- **DevOps lifecycle and CI/CD** — major modern SDLC; Mate doesn't cover.
- **Hybrid models** (Water-Scrum-Fall, ScrumBan) — common in real organizations; not covered.
- **Bug Fix Cost** — now sourced. See [[bug-fix-cost]] (Mate gives the concept; wiki adds Boehm's numerical curve).
