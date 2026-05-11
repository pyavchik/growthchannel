---
type: concept
tags: [fundamentals, requirements, uml, use-case]
sources: 1
updated: 2026-05-09
---

# Use Case

A **list of steps needed to achieve a goal**, defining interactions between an actor and a system. ([[sources/mate-academy-requirements]])

> The actor can be a human or an external system.

The structured-methods alternative to [[user-story]]. Comes from UML.

## What goes in a use case

The classic structure (Mate covers parts; the full structure is general knowledge):

- **Use case name** (e.g., "Place Order").
- **Primary actor** (e.g., "Customer").
- **Goal** (one-sentence purpose).
- **Preconditions** (what must be true before).
- **Main flow** (numbered steps of normal interaction).
- **Alternative flows** (what happens if step X fails or branches).
- **Postconditions** (what is true after).
- **Extensions** (rare or exceptional paths).

Mate's process:

1. Identify roles (e.g., bank employee, client, system).
2. Determine required actions.
3. Start the use case — system reacts to every action.
4. Result: comprehensive graph showing all role-system interactions.

## UML use case diagrams

A visual notation showing actors (stick figures) connected to use cases (ovals) inside a system boundary (rectangle):

```
   ┌─────── System ──────────┐
   │                          │
   │   ( Place Order )        │
 Customer ─── Pay ─── ( Pay ) │
   │           │              │
   │           └─── ( Refund )│
   │                          │
   └──────────────────────────┘
```

Useful for visualizing the *scope* of a system at a glance — what actors interact, what capabilities exist.

## Use case vs user story

Same purpose, very different shape. See the comparison on [[user-story]].

Quick rule of thumb:

- **User story** when iterating on a product with a small team.
- **Use case** when documenting complex workflows, integrating with external systems, or working in a regulated context where comprehensive specs are required.

Many real systems use both: high-level use cases for the system, user stories for individual sprints' work.

## When use cases shine

- **Multi-step workflows** with branching (banking, healthcare, government).
- **Multiple actors** interacting with the system (B2B integrations, marketplaces).
- **Regulated industries** where comprehensive documentation is required.
- **Complex preconditions and postconditions** that user stories' light format can't capture.

## When use cases hurt

- **Fast-moving product teams** — too heavy; the spec is outdated by the time it's done.
- **Unclear requirements** — a use case implies you know the flow; if you don't, prototyping or user research first.
- **Trivial features** — overhead exceeds value.

## Use cases for testers

A well-written use case is **a goldmine for [[test-design|test design]]**:

- Each step in the main flow → a positive test case.
- Each alternative flow → a negative or boundary test case.
- Each precondition → a setup or [[entry-and-exit-criteria|entry criterion]].
- Each postcondition → an expected result to verify.

Senior testers translate use cases directly into [[test-case|test cases]] without re-deriving the requirements.

## Related

- [[requirements]] — parent concept.
- [[user-story]] — alternative format.
- [[acceptance-criteria]] — used inside user stories; in use cases, replaced by postconditions and alternative flows.
- [[state-transition-testing]] — use cases with state-dependent flows naturally produce STDs.

## Open threads

- **Cockburn's Use Case template** (Alistair Cockburn, *Writing Effective Use Cases*) — the canonical reference. Not yet ingested.
- **Use Case 2.0** (Ivar Jacobson) — modernized, lighter version.
- **UML diagrams** — use case diagrams are one of 14 UML diagram types. Worth its own entity/topic page.
