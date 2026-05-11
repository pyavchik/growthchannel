---
type: source
tags: [interview, fundamentals, mate-academy, sdlc, waterfall, v-model]
url: https://mate.academy/en/study/qa/qa-manual/sdlc?learnItemsFilter=Theory&section=theory&theoryId=3903
ingested: 2026-05-09
---

# Mate Academy — Software Development Life Cycle (theory)

First theory page of the **SDLC** lesson. Introduces SDLC, then covers two sequential models (Waterfall and V-Model). Sidebar items: this page, Agile, Scrum, Kanban, Validation & Verification, Bug Fix Cost, Summary, Tech Check Questions, Useful links.

## SDLC overall

> **Software development life cycle (SDLC)** is a process that describes the stages involved in developing software from conception to deployment and maintenance. There are different models of SDLC, including Waterfall, Agile, and others.

(Mate teases the model list: Waterfall and V-Model on this page; Agile + Scrum + Kanban on subsequent pages.)

## Waterfall

> A project management methodology that implies a **consistent transition from one stage to another without skipping and returning to previous stages**. The work process is divided into stages that follow a strict sequence. Change to the next stage is possible only after the end of the previous one.

**Five stages**:

1. Collection of requirements
2. Architectural design
3. Implementation
4. Verification
5. Maintenance

(This is where the **"RA"** abbreviation from earlier lessons — "Requirements Analysis" — actually fits. The first stage.)

**Pros** Mate gives:

- Convenient reporting/tracking (everything documented).
- Stability of assigned tasks — work consistently to plan.
- Clarity of process.
- Possibility of estimating terms and cost up front.

**Cons** Mate gives (and notes some can be pros depending on the project):

- Difficulty maintaining a ton of documentation.
- Lack of flexibility — high price for error (errors only surface at verification stage).

> Nowadays, waterfall in its classic form is usually not used.

## V-Model

> A variation of the cascade model, in which development tasks flow from top to bottom on the left side of the **V** letter, and testing tasks flow up the right side of the V. Within the V, horizontal lines show how the results of each phase of development affect testing systems at each of the testing phases.

The horizontal mappings — left dev side ↔ right test side — explicitly tie test levels to dev artifacts:

- **Acceptance testing** ← requirements
- **System testing** ← requirements + architecture
- **Integration testing** ← requirements + architecture + interfaces
- **Unit testing** ← requirements + architecture + interfaces + algorithms

(This is the wiki's existing [[concepts/testing-levels]] taxonomy mapped onto SDLC stages — confirms the four-level hierarchy is the same.)

**Pros**:

- Like waterfall: consistent, disciplined, clear stages.
- Each stage has specific results and a verification process.

**Cons**:

- Like waterfall: not flexible enough.
- Once in the testing stage, hard to go back and change functionality.

> V-Model is not suitable for projects where requirements have a moderate or high risk of change.

## Quotes worth keeping

> Nowadays, waterfall in its classic form is usually not used.

> V-Model is not suitable for projects where requirements have a moderate or high risk of change.

## Open questions / gaps to chase

- **The RA abbreviation** the wiki forecast on [[concepts/test-case]] is now sourced. RA = Requirements Analysis = "Collection of requirements" stage.
- **"Verification" and "validation" terms** — used here without formal definition. Mate has a dedicated **Validation & Verification** lesson page coming (sidebar item 5). Defer formalizing the V-vs-V distinction until that page is ingested.
- **Other SDLC models Mate doesn't list here**:
  - **Iterative model** — repeated cycles of small batches.
  - **Spiral model** — risk-driven; combines iteration with phased planning (Boehm).
  - **RAD** (Rapid Application Development).
  - **DevOps lifecycle** (CI/CD-driven).
  - These show up in interviews; Mate's Agile/Scrum/Kanban coverage will cover the modern dominant ones, but the historical ones are still asked about.
- **V-Model's testing levels** are the same four as [[concepts/testing-levels]] — Unit / Integration / System / Acceptance. The V-Model adds the artifact-mapping (each test level draws on specific dev artifacts) which the levels page doesn't have. Worth cross-linking.
- **Agile / Lean / DevOps as a movement** rather than discrete models — Mate covers the named methodologies but not the underlying philosophy shift.
- **The "waterfall is usually not used" claim is true for new projects but overstates the case overall** — many large enterprises and regulated industries (finance, defense, medical) still run waterfall variants because of compliance requirements.
