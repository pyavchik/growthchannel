---
type: source
tags: [interview, fundamentals, mate-academy, sdlc, agile, methodology]
url: https://mate.academy/en/study/qa/qa-manual/sdlc?learnItemsFilter=Theory&section=theory&theoryId=3904
ingested: 2026-05-09
---

# Mate Academy — Agile (theory)

Second theory page of the **SDLC** lesson. Introduces Agile as a framework for iterative development.

## Definition

> Agile refers to **principles and methodologies** that aim to deliver value to customers through a **flexible and iterative** approach to software development.

## The 8-step "general overview" Mate gives

1. **Planning** — define scope, identify features/requirements, create a prioritized backlog.
2. **Daily stand-up** — short daily meeting to discuss progress, roadblocks, plan ahead.
3. **Development** — work on the product increment, using Scrum or Kanban (covered later).
4. **Testing** — continuous, throughout the development process.
5. **Feedback** — continuous, from customers or team members; refines the backlog.
6. **Review** — end of each sprint; demonstrate the increment, gather feedback.
7. **Retrospective** — end of each sprint; review process, identify improvements.
8. **Repeat** — iterate.

## Pros (Mate)

- Change-friendly throughout development.
- Frequent releases + continuous feedback → higher customer satisfaction.
- Collaboration and communication emphasis.
- Transparency and accountability.

## Cons (Mate)

- Unpredictable timelines/costs due to flexibility.
- More complex than traditional approaches.
- High involvement / commitment requirement; hard to manage multiple projects at once.

## Quotes worth keeping

> Agile refers to principles and methodologies that aim to deliver value to customers through a flexible and iterative approach to software development.

> Agile development is an iterative process.

## Open questions / gaps to chase

- ⚠️ **Mate doesn't mention the Agile Manifesto.** This is a **major gap**. The Manifesto (2001) is the *foundational document* of Agile — four values, twelve principles. Senior interview material; ISTQB and any Agile certification reference it. Wiki must include.
- The **four Agile values** Mate omits:
  1. Individuals and interactions over processes and tools.
  2. Working software over comprehensive documentation.
  3. Customer collaboration over contract negotiation.
  4. Responding to change over following a plan.
- **Twelve principles** also omitted (deliver early/continuously, welcome change, frequent delivery, business+devs together, motivated individuals, face-to-face conversation, working software as primary measure, sustainable pace, technical excellence, simplicity, self-organizing teams, regular reflection).
- **Mate calls Scrum and Kanban "types of Agile"** — they're more accurately **frameworks** that *implement* Agile principles. Sub-distinction matters in interviews.
- **Other Agile frameworks Mate skips**:
  - **XP** (Extreme Programming) — pair programming, TDD, continuous integration.
  - **FDD** (Feature-Driven Development).
  - **Crystal**, **DSDM** (older Agile frameworks).
  - **SAFe**, **LeSS**, **Nexus**, **Spotify model** — *scaled* Agile for large orgs.
- **Lean software development** — adjacent movement, often paired with Agile (Mary & Tom Poppendieck).
- **DevOps** as a continuation of Agile — bridges dev and ops; Agile stops at deployment, DevOps continues.
- **Mate's 8-step list mixes events with phases.** In Scrum the meetings (stand-up, review, retro) are properly called "ceremonies" or "events"; planning/development/testing are phases. The blurring is a Mate-level simplification.
- **Continuous testing** as a discipline (testing always-on through the sprint) deserves its own concept page; Mate touches it but doesn't formalize.
- **Definition of Done (DoD)** and **Definition of Ready (DoR)** — central to Agile QA practice; Mate doesn't mention.
