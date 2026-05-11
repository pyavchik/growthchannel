---
type: concept
tags: [fundamentals, sdlc, agile, kanban, methodology, lean]
sources: 1
updated: 2026-05-09
---

# Kanban

A **continuous-flow** [[agile|Agile]] framework — work moves through a visualized board pipeline, with **WIP (work-in-progress) limits** ensuring nothing piles up. ([[sources/mate-academy-kanban]])

> The key idea behind Kanban is to limit the work in progress (WIP) to improve flow and reduce waste.

## Origin (Mate doesn't mention)

The word *Kanban* (看板) is Japanese for "signal card." The technique comes from the **Toyota Production System** (Taiichi Ohno, 1940s) — manufacturing workers used physical cards to signal upstream stages when downstream needed more parts. **Pull, not push.**

Adapted to software by **David Anderson** in *Kanban: Successful Evolutionary Change for Your Technology Business* (2010). Senior interviews care about this heritage.

## How a Kanban board looks

```
┌──────────┬───────────────┬──────┐
│  To Do   │  In Progress  │ Done │
│          │   (WIP: 3)    │      │
├──────────┼───────────────┼──────┤
│  ▣ A     │  ▣ X          │ ▣ U  │
│  ▣ B     │  ▣ Y          │ ▣ V  │
│  ▣ C     │  ▣ Z          │ ▣ W  │
│  ▣ D     │               │      │
└──────────┴───────────────┴──────┘
```

When a member finishes Z (moves to Done), they *pull* the next item from To Do.

Real boards have more columns (`Backlog → Ready → In Progress → In Review → In Test → Done`), each with its own WIP limit.

## The six core practices (Anderson's Kanban Method)

Mate names ~3; Anderson's framework has six:

1. **Visualize the workflow** — the board.
2. **Limit work in progress (WIP)** — explicit caps per column.
3. **Manage flow** — make work move smoothly; surface and remove blockers.
4. **Make policies explicit** — when an item moves, by what rule (Definition of Done per column).
5. **Implement feedback loops** — replenishment, delivery, service-review cadences.
6. **Improve collaboratively, evolve experimentally** — Kaizen.

## Key metrics (the math Mate omits)

| Metric | What it measures | Audience |
|---|---|---|
| **Lead time** | Customer request → delivery | Customer-facing |
| **Cycle time** | Work started → delivery | Team-facing |
| **Throughput** | Items completed per unit time | Capacity planning |
| **WIP** | Items currently in flight | Health gauge |

**Little's Law** is the fundamental theorem of Kanban:

```
Lead time = WIP / Throughput
```

Practical implication: **reducing WIP shortens lead time more reliably than working faster.** This is counter-intuitive and drives the "limit WIP" practice.

## Cumulative Flow Diagram (CFD)

The standard Kanban analytics chart — stacked area chart showing how many items are in each column over time. Useful signals:

- **Widening band** in a column → bottleneck.
- **Steep "Done" line** → high throughput.
- **Flat "In Progress" but growing "To Do"** → demand outpacing capacity.

## Pull system (the conceptual heart)

Mate's "pull work" step touches this but doesn't label it. **Pull vs push** is the structural difference:

- **Push** (Scrum, Waterfall): work is *assigned* in batches (sprint commitment, project plan).
- **Pull** (Kanban, Lean): work is *taken* when capacity exists.

Pull naturally caps WIP and adapts to interruptions.

## Kanban vs Scrum (frequent senior interview question)

| | [[scrum]] | Kanban |
|---|---|---|
| Iteration | Time-boxed sprints | Continuous flow |
| Scope | Fixed per sprint | Changes anytime |
| Roles | PO / SM / Developers | None prescribed |
| Cadence | Sprint planning, review, retro | On-demand reviews + service-review cadence |
| Best for | Feature delivery | Support, ops, maintenance, interrupt-driven work |
| Estimation | Story points, velocity | Lead time, cycle time, throughput |
| Change response | Wait for next sprint | Immediate |

Neither is "better" — they're different shapes for different work. Many teams hybrid them.

## Scrumban — the hybrid

Common in practice: Scrum's structure (sprint cadence, team roles) + Kanban's flow (WIP limits, pull). Most "we do Scrum" teams in 2026 actually do Scrumban without naming it.

## QA in Kanban

- **`In Test` column** with its own WIP limit. The WIP limit prevents the classic bottleneck where many features pile up waiting for QA.
- **Definition of Done per column** — what must be true to move from `In Progress` to `In Test`, and from `In Test` to `Done`.
- **Cycle time per column** is itself a metric — a long `In Test` cycle time signals a QA bottleneck.

## When to pick Kanban over Scrum

- **Interrupt-driven work** — support, ops, devops, customer success.
- **Maintenance / bug-fix queues** — sprint commitments don't fit unpredictable inbound work.
- **Mature product teams** — when feature delivery becomes a steady stream, sprint ceremony overhead exceeds the value.
- **Cross-functional service teams** — when "feature done" doesn't map onto sprint boundaries.

## Related

- [[agile]] — parent.
- [[sdlc]] — Kanban is one model.
- [[scrum]] — alternative Agile framework.
- [[change-related-testing]] — smoke/sanity/regression cadence in Kanban runs continuously, not per-sprint.
- [[bug-lifecycle]] — bug states map naturally onto Kanban columns.
- [[execution-and-pass-rates]] — pass rate measured per period (week/month) rather than per sprint.

## Open threads

- **David Anderson's Kanban book** as a primary source.
- **Lean software development** (Mary & Tom Poppendieck) — the broader school Kanban inhabits.
- **Cumulative Flow Diagram** — entity / topic page when sourced.
- **Theory of Constraints** (Goldratt) — the upstream theory behind WIP limits and bottleneck management.
- **Kanban metrics deep dive** — needs a tooling source.
