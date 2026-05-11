---
type: concept
tags: [fundamentals, requirements, agile, user-story]
sources: 2
updated: 2026-05-09
---

# User Story

An **informal, general explanation of a software feature written from the end user's perspective**. The most common format for product-backlog items in [[agile|Agile]] / [[scrum|Scrum]]. ([[sources/mate-academy-requirements]])

## The format

```
As [who], I want [what] so that [why]
```

Mate's example:

> *"As a manager, I want to be able to understand my colleagues' progress, so I can better report our success and failures."*

The three slots:

- **Who** — the user role / persona ("a manager," "an unauthenticated visitor").
- **What** — the feature / capability they need.
- **Why** — the value or motivation.

The *why* is the most-skipped slot. It's also the most useful — it's how product/dev push back on the *what* with cheaper alternatives that achieve the same *why*.

## INVEST criteria (the senior addition Mate doesn't mention)

A good user story is **INVEST**-shaped:

- **I**ndependent — can be developed without depending on another story.
- **N**egotiable — open for discussion, not a contract.
- **V**aluable — delivers value to the user.
- **E**stimable — the team can size it.
- **S**mall — fits in a sprint; if not, split it.
- **T**estable — has clear acceptance criteria.

INVEST is *the* canonical interview answer for "what makes a good user story?" Mate uses general requirement criteria (atomic/consistent/unambiguous/complete/testable from [[requirements-quality-criteria]]) but doesn't name INVEST. Senior add.

## The 3 C's (Ron Jeffries)

Another classic framing for what a user story actually is:

- **Card** — the written story (the "As / I want / So that" line).
- **Conversation** — the discussion the card prompts (between PO, devs, testers).
- **Confirmation** — the acceptance criteria that confirm "done."

The card is the *invitation to a conversation*, not a complete spec. This framing matters because it explains why user stories are intentionally incomplete on paper.

## Acceptance criteria

> User stories usually contain **acceptance criteria**, which are points that help determine whether the user story was implemented correctly. These criteria **must be precise and unambiguous**. ([[sources/mate-academy-requirements]])

See [[acceptance-criteria]].

> If a criterion cannot be tested, it's impossible to confirm that the user story was implemented correctly. ([[sources/mate-academy-requirements]])

This is the testability principle of [[requirements-quality-criteria]] applied at the story level.

## User stories vs use cases

Same purpose (capture user requirements) but different shape:

| | [[user-story]] | [[use-case]] |
|---|---|---|
| Format | *As [who], I want [what], so that [why]* | Step-by-step actor-system interaction |
| Origin | Agile / XP (Beck) | UML / structured methods |
| Detail | Light, conversation-prompting | Heavy, comprehensive |
| Best for | Iterative product dev | Complex flows, regulated domains |

Most modern Agile teams use user stories. Use cases survive in regulated industries and complex workflow systems.

## Common mistakes (senior signal)

- **Skipping the "why."** Without it, every story becomes "we do what was asked"; with it, the team can suggest cheaper alternatives.
- **Acceptance criteria written as "tested by QA."** Not testable — the AC should describe an observable behavior, not a process step.
- **Stories that aren't stories** — pure technical tasks ("upgrade Postgres") forced into the As/I/So format. If it's not user-facing, it's not a user story; track it as a tech task.
- **Stories too big.** "As a user, I want the entire account system" isn't a story; it's an epic. Split.

## Related

- [[requirements]] — parent concept.
- [[acceptance-criteria]] — paired artifact.
- [[use-case]] — alternative format.
- [[agile]] — user stories are an Agile artifact.
- [[scrum]] — user stories live in the Product Backlog.
- [[entry-and-exit-criteria]] — DoR/DoD frame the story's lifecycle.

## Open threads

- **INVEST** primary source (Bill Wake, ~2003) — needs ingestion.
- **3 C's** primary source (Ron Jeffries) — needs ingestion.
- **Story splitting techniques** — SPIDR, vertical/horizontal, by-workflow-step, by-data-type — senior topic.
- **Story points** as the estimation unit for stories — already on [[scrum]] but deserves its own page.
- **Epic / Theme / Initiative** — the hierarchy *above* stories. **Epic** is now sourced via [[entities/jira]] (Mate's *Jira Overview* lesson defines Epic as a multi-sprint container for Stories/Tasks/Bugs). **Theme** (above Epic) and **Initiative** (above Theme) still pending; they're scaled-Agile concepts (SAFe/LeSS).
