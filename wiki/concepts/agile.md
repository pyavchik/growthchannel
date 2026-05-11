---
type: concept
tags: [fundamentals, sdlc, agile, methodology]
sources: 1
updated: 2026-05-09
---

# Agile

A family of **iterative, value-driven software development methodologies** built on a shared set of principles. ([[sources/mate-academy-agile]])

> Agile refers to principles and methodologies that aim to deliver value to customers through a flexible and iterative approach.

The opposite of [[waterfall-model|Waterfall]]. Where Waterfall does each stage once, Agile cycles through *all* stages every iteration on a small slice of work.

## The Agile Manifesto (the missing foundation)

Mate Academy doesn't mention this. Senior interviews always cite it. The Manifesto (2001) is the founding document.

**Four values** — left side over right side, *while still valuing the right*:

1. **Individuals and interactions** over processes and tools.
2. **Working software** over comprehensive documentation.
3. **Customer collaboration** over contract negotiation.
4. **Responding to change** over following a plan.

**Twelve principles** (paraphrased): satisfy customers via early/continuous delivery; welcome changing requirements (even late); deliver working software frequently (weeks not months); business and devs work together daily; build projects around motivated individuals; face-to-face conversation is best; working software is the primary measure of progress; sustainable pace; continuous attention to technical excellence; simplicity (the art of maximizing work *not done*); self-organizing teams; regular reflection.

(General-knowledge framing; lacks a primary source. Should be replaced when an Agile Manifesto source is ingested.)

## How Agile actually works (Mate's 8 steps)

Each sprint cycles through:

1. **Planning** — define what's in this sprint; pull from prioritized backlog.
2. **Daily stand-up** — brief sync; progress, blockers, plan.
3. **Development** — build the increment.
4. **Testing** — continuous, alongside development. *Not a separate phase.*
5. **Feedback** — from customers and team; flows back into the backlog.
6. **Review** — demo the increment; gather feedback.
7. **Retrospective** — improve the *process*, not just the product.
8. **Repeat** — next sprint.

## Frameworks that implement Agile

Mate calls Scrum and Kanban "types of Agile." More precisely, they're **frameworks** that operationalize Agile principles. Different shapes of the same idea:

- **[[scrum]]** — sprint-based, role-based (PO/SM/Developers), with formal ceremonies.
- **[[kanban]]** — continuous flow, WIP-limited, no fixed iterations; pull-based; from Toyota.
- **XP (Extreme Programming)** — engineering-heavy: pair programming, TDD, CI, refactoring.
- **FDD, DSDM, Crystal** — older Agile frameworks; rarely seen in 2026.
- **SAFe, LeSS, Nexus, Spotify model** — *scaled* Agile for large multi-team orgs.

## Agile vs Waterfall — the QA shift

Agile reshapes the QA role fundamentally:

| | [[waterfall-model\|Waterfall]] | Agile |
|---|---|---|
| QA role | Gatekeeper at the end | Embedded throughout |
| Test cycle | Single late phase | Per-sprint, continuous |
| Requirements | Frozen | Negotiated per sprint |
| Documentation | Heavy, upfront | Lighter, just-enough |
| Sign-off | Phase-gate | Sprint review |
| Defect cost | High (late discovery) | Lower (caught per sprint) |

The senior framing: in Agile, QA isn't a stage — it's a *continuous capability* the team builds.

## Pros (Mate)

- Change-friendly throughout development.
- Frequent releases + continuous feedback → higher customer satisfaction.
- Collaboration and communication.
- Transparency and accountability.

## Cons (Mate)

- Unpredictable timelines/costs.
- More complex than traditional approaches.
- High commitment requirement; hard with multiple parallel projects.

## Concepts the wiki will need (Agile QA depth)

These come up constantly in Agile but Mate hasn't named them yet. Open threads:

- **Definition of Done (DoD)** — the team's agreed criteria for "this story is done." QA is central.
- **Definition of Ready (DoR)** — criteria for a story to enter a sprint.
- **User story** — Agile's unit of requirements (As a … I want … so that …).
- **Story points / velocity** — relative-effort estimation.
- **Acceptance criteria** — per-story, often used as the basis for testing.
- **Continuous integration / continuous testing** — the engineering practices that make Agile QA work.

## Related

- [[sdlc]] — Agile is one model.
- [[waterfall-model]], [[v-model]] — sequential alternatives.
- [[software-testing-goals]] — Agile naturally addresses goal #2 ("shorten feedback loop").
- [[change-related-testing]] — smoke/sanity/regression cadence is per-sprint in Agile.
- [[execution-and-pass-rates]] — pass rate measured per sprint, not just per release.

## Open threads

- **Agile Manifesto** — primary source ingest needed.
- **Definition of Done / Ready** — partially sourced. See [[entry-and-exit-criteria]] for the parent concept (DoR ≈ entry, DoD ≈ exit). Dedicated DoD/DoR pages still pending.
- **User story / acceptance criteria** — now sourced. See [[user-story]] and [[acceptance-criteria]]. **Story points** still pending its own page.
- **Continuous testing** — distinct concept; deserves its own page.
- **DevOps** as Agile's natural extension — concept page when sourced.
- **Scaled Agile** (SAFe, LeSS, Nexus) — entity / topic pages when sourced.
