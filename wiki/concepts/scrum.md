---
type: concept
tags: [fundamentals, sdlc, agile, scrum, methodology]
sources: 1
updated: 2026-05-09
---

# Scrum

A **framework that operationalizes [[agile|Agile]] principles** through fixed-length sprints, defined roles, and recurring events. ([[sources/mate-academy-scrum]])

The most-deployed Agile framework in industry. The canonical reference is the **Scrum Guide** (Schwaber & Sutherland), latest version 2020 — Mate doesn't cite it; senior interviews expect you to.

> Scrum is a framework for managing and completing complex projects. Iterative and incremental approach.

## Sprints

> Time-boxed periods of development that typically last **1–4 weeks**. ([[sources/mate-academy-scrum]])

Two-week sprints are the modern default. Within a sprint:

- **Scope is fixed** — you don't add new work mid-sprint (without renegotiating).
- **The team commits** to a *Sprint Goal* (a narrative, not just a list of tickets).
- **The Increment ships** at the end — at minimum it must be *potentially shippable*.

## The three roles (Mate uses outdated naming — see senior note)

- **Product Owner (PO)** — represents the customer. Owns the **Product Backlog**: prioritization, refinement, conveying requirements. Single decision-maker on what gets built and in what order.
- **Scrum Master (SM)** — process steward, not a manager. Facilitates events, removes blockers, coaches the team on Scrum.
- **Developers** *(Mate calls this "Development Team")* — everyone who builds the product, including testers, designers, devops. The 2020 Scrum Guide replaced "Development Team" with simply "Developers."

QA's role: **inside the Developers group, not separate.** Some teams have a dedicated QA person who's still a Developer in Scrum's role taxonomy.

## Five events (Mate names four; one is missing)

| Event | Time-box | Purpose |
|---|---|---|
| **Sprint** | 1–4 weeks | The container for all other events |
| **Sprint Planning** | ≤ 8h for a 1-month sprint | Decide *what* and *how* for this sprint |
| **Daily Scrum** | 15 min | Sync; *not* status-to-manager — peer coordination |
| **Sprint Review** | ≤ 4h | Demo the Increment; gather feedback; adjust the Backlog |
| **Sprint Retrospective** | ≤ 3h | Improve the *process*, not the product |

Mate calls Daily Scrum the "Daily Stand-up" — colloquial; the formal name is **Daily Scrum**.

A common informal sixth: **Backlog Refinement / Grooming** — ongoing PBIs polishing; not technically a Scrum event in the 2020 Guide but ubiquitous in practice.

## Three artifacts and three commitments (2020 Scrum Guide)

| Artifact | What it is | Commitment |
|---|---|---|
| **Product Backlog** | Ordered list of everything that could be built | **Product Goal** |
| **Sprint Backlog** | The subset committed to this sprint, plus the plan | **Sprint Goal** |
| **Increment** | The working software produced this sprint | **Definition of Done (DoD)** |

The **Definition of Done** is the QA-facing commitment: the team's agreed criteria for "this increment is done." Test coverage, code review, deployment readiness, documentation — DoD is where they live. Senior QA work in Scrum is largely about negotiating and enforcing the DoD.

## Estimation

Mate names two methods:

- **Story points** — relative effort/complexity, not absolute time.
- **Man-hour** — absolute hours.

The senior reality is more nuanced:

- **Backlog items** are estimated in **story points** (or T-shirt sizes). Hours don't work because they imply absolute time, which depends on the person.
- **Sprint sub-tasks** sometimes get hour estimates inside the sprint, but that's separate.
- **Planning poker** is the technique for *assigning* story points (cards revealed simultaneously to avoid anchoring).
- **#NoEstimates** is a real movement — count of stories as the proxy.

(Mate's framing of story points and man-hours as equal alternatives is muddled.)

## Velocity

Story points completed per sprint. Used by the PO to **forecast** when the backlog will be done. Mate doesn't introduce this; it's central in practice.

A team that completes 30 points/sprint and has a 150-point backlog → ~5 sprints to clear it. (Velocity is a forecasting tool, *not* a productivity metric — using it to compare teams or judge individuals corrupts the signal.)

## QA in Scrum — the senior view

- **No separate QA phase.** Testing happens *inside* the sprint, alongside development.
- **DoD includes test coverage**, automated regression passing, no critical bugs open. QA negotiates these.
- **Per-sprint smoke + regression** — see [[change-related-testing]]. Sanity testing happens after each story; smoke runs against the build.
- **Bug triage during the sprint** — bugs found within the sprint are usually fixed in the same sprint; bugs found post-release become Product Backlog items.

## Pros / cons (general framing)

| Pros | Cons |
|---|---|
| Predictable cadence | Ceremony overhead can be high |
| Fast feedback | Doesn't suit unpredictable, interrupt-driven work |
| Clear roles | Scrum Master role is often misunderstood / underused |
| DoD enforces quality | "Sprint commitment" can pressure shortcuts |

For interrupt-driven work (support, ops, hotfixes), [[kanban|Kanban]] is usually a better fit.

## Related

- [[agile]] — parent.
- [[sdlc]] — Scrum is one model.
- [[kanban]] *(coming)* — alternative Agile framework, continuous-flow rather than sprint-based.
- [[change-related-testing]] — smoke/sanity/regression cadence in Scrum is per-sprint.
- [[bug-lifecycle]] — bug states map onto sprint workflow.
- [[execution-and-pass-rates]] — pass rate measured per sprint.

## Open threads

- **The Scrum Guide** as a primary source (Schwaber & Sutherland, 2020) — needs ingestion.
- **Definition of Done / Definition of Ready** — concept pages still pending.
- **User story / acceptance criteria / story points / velocity** — concept pages still pending.
- **Planning poker, T-shirt sizing, #NoEstimates** — estimation deep dive.
- **Scrum-of-Scrums** for multi-team coordination.
- **SAFe, LeSS, Nexus, Spotify model** — scaled Agile frameworks built on top of Scrum.
