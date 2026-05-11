---
type: source
tags: [interview, fundamentals, mate-academy, sdlc, agile, kanban]
url: https://mate.academy/en/study/qa/qa-manual/sdlc?learnItemsFilter=Theory&section=theory&theoryId=3906
ingested: 2026-05-09
---

# Mate Academy — Kanban (theory)

Fourth theory page of the **SDLC** lesson. Brief — four steps, no metrics, no comparison.

## Definition

> Kanban is a **board**, which is a **visual representation** of the work that needs to be done, the work that is in progress, and the work that has been completed. The key idea behind Kanban is to **limit the work in progress (WIP)** to improve flow and reduce waste.

## Mate's four steps

1. **Visualize the work** — Kanban board with `To Do`, `In Progress`, `Done` columns.
2. **Limit work in progress** — set a cap on items in flight at once; prevents overload.
3. **Pull work** — when a member has capacity, they pull an item from `To Do` to `In Progress`.
4. **Continuous improvement** — evaluate, adjust the board, change WIP limits, optimize flow.

## Quotes worth keeping

> The key idea behind Kanban is to limit the work in progress (WIP) to improve flow and reduce waste.

## Open questions / gaps to chase

- ⚠️ **Mate doesn't mention Kanban's origin.** Kanban (Japanese: "signal card") comes from the **Toyota Production System** (Taiichi Ohno, 1940s). Adapted to software by **David Anderson** in *Kanban: Successful Evolutionary Change for Your Technology Business* (2010). Senior interviews care about the heritage.
- **Mate names ~3 core practices; Anderson's Kanban Method has 6**:
  1. Visualize the workflow ✓
  2. Limit WIP ✓
  3. Manage flow
  4. Make policies explicit
  5. Implement feedback loops
  6. Improve collaboratively, evolve experimentally
- **Key Kanban metrics Mate omits**:
  - **Lead time** — request → delivery (the customer-facing metric).
  - **Cycle time** — work started → delivery (the team-facing metric).
  - **Throughput** — items completed per unit time.
  - **WIP** — items currently in flight.
  - **Little's Law**: `Lead time = WIP / Throughput`. Reducing WIP shortens lead time. The fundamental theorem of Kanban.
- **Cumulative Flow Diagram (CFD)** — the visualization showing how items flow through columns over time. The standard Kanban analytics chart. Not mentioned.
- **Pull system** — the conceptual heart, distinct from push. Mate's "pull work" step touches this but doesn't label it.
- **No prescribed roles** — Kanban explicitly *doesn't* mandate roles (unlike [[concepts/scrum|Scrum]]'s PO/SM/Developers). This is a deliberate design choice; Mate doesn't note it.
- **Kanban vs Scrum** — frequent interview question Mate doesn't address:
  - Scrum = time-boxed iterations; Kanban = continuous flow.
  - Scrum = fixed scope per sprint; Kanban = scope changes anytime.
  - Scrum = three roles; Kanban = no prescribed roles.
  - Scrum = sprint review/retro events; Kanban = on-demand reviews + cadence-based service review.
  - Scrum-of-Scrums for scaling; Kanban scales by adding columns or boards.
- **Scrumban** — hybrid framework (Scrum's structure + Kanban's continuous flow). Common in real teams.
- **Kanban for support/ops/maintenance** — Kanban's interrupt-friendliness makes it the natural choice for support, devops, and maintenance teams; Scrum suits feature delivery better. Real senior context.
- **QA in Kanban** — typically a `In Test` column with its own WIP limit. The WIP limit prevents the classic QA bottleneck where many features pile up waiting to be tested.
