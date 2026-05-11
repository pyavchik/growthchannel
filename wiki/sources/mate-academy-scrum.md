---
type: source
tags: [interview, fundamentals, mate-academy, sdlc, agile, scrum]
url: https://mate.academy/en/study/qa/qa-manual/sdlc?learnItemsFilter=Theory&section=theory&theoryId=3905
ingested: 2026-05-09
---

# Mate Academy — Scrum (theory)

Third theory page of the **SDLC** lesson.

## Definition

> Scrum is a **framework** for managing and completing complex projects. Iterative and incremental approach to software development that emphasizes teamwork, collaboration, and frequent delivery of working software.

Inline definition Mate gives:

> **Framework** is a structured set of guidelines, tools, and practices that provides a common structure for developing, deploying, and managing software applications or solutions.

## Sprints

> Scrum is organized into **sprints**, which are time-boxed periods of development that typically last **1-4 weeks**. During each sprint, the team works on a set of tasks from the backlog, with the goal of delivering a working product increment by the end of the sprint.

## Backlog (inline definition)

> **Backlog** is a prioritized list of features, requirements, and tasks that need to be completed in order to deliver a product.

## Three roles Mate names

- **Product Owner (PO)** — customer or person from the customer. Monitors execution, conveys/formulates requirements, fills the backlog with new tasks.
- **Scrum Master (SM)** — ensures the team follows the Scrum framework. Facilitates meetings (sprint planning, daily stand-ups, reviews, retrospectives) and removes obstacles.
- **Development Team** — responsible for building and delivering the product. Plans and executes sprints, aims to deliver a potentially shippable increment.

## Two estimation methods

- **Story points** — based on complexity, uncertainty, and effort required, not absolute time.
- **Man-hour** — absolute measure of effort based on hours required.

## Quotes worth keeping

> Scrum is a framework for managing and completing complex projects.

> Sprints are time-boxed periods of development that typically last 1-4 weeks.

> Story points are based on the complexity, uncertainty, and effort required to complete the task, rather than on absolute time.

## Open questions / gaps to chase

- ⚠️ **Mate doesn't reference the Scrum Guide** — Schwaber & Sutherland's canonical document, latest version **2020**. Senior interviews always cite it. Major gap.
- **Outdated role terminology.** The 2020 Scrum Guide eliminated "Development Team" — the role is now just **"Developers."** Mate uses pre-2020 terminology.
- **Mate names 4 events; Scrum has 5**:
  - Sprint Planning ✓
  - Daily Scrum (Mate: "Daily Stand-up" — colloquial; "Daily Scrum" is the formal name)
  - Sprint Review ✓
  - Sprint Retrospective ✓
  - **Sprint itself** is the fifth event (the container for all the others) — Mate missing.
  - Plus **Backlog Refinement / Grooming** — not technically a Scrum event but ubiquitous in practice.
- **Three Scrum artifacts** Mate doesn't name:
  - **Product Backlog** ✓ (sort of — Mate calls it just "backlog")
  - **Sprint Backlog** — subset of the Product Backlog committed to in this sprint.
  - **Increment** — the working software produced by the sprint.
- **Three commitments** added in 2020 Scrum Guide, attached to each artifact:
  - **Product Goal** (commitment of the Product Backlog).
  - **Sprint Goal** (commitment of the Sprint Backlog).
  - **Definition of Done** (commitment of the Increment) — central to QA in Scrum.
- **Estimation methods Mate misses**:
  - **Planning poker** — the most common way *to assign* story points (cards revealed simultaneously to avoid anchoring).
  - **T-shirt sizing** (XS/S/M/L/XL) — coarser than story points.
  - **Ideal days** — alternative to story points, less common today.
  - **#NoEstimates** movement — dispenses with estimates entirely; uses count-of-stories as a proxy.
- **Velocity** — story points completed per sprint; the metric that lets the PO forecast delivery dates. Mate doesn't introduce.
- **Definition of Done (DoD) / Definition of Ready (DoR)** — central to QA in Scrum; flagged on [[concepts/agile]] as forecast.
- **The senior view on story points vs hours**: hours are sometimes used at the sub-task level inside a sprint, but never for the *backlog* — backlog estimation is in story points or T-shirts. Mate's framing as "two equal methods" is muddled.
- **QA's place in Scrum** — embedded in Developers (not a separate role); some teams have a dedicated QA person *as a Developer*; the PO/SM split is real but QA reports through the Developer role. Worth a senior add.
