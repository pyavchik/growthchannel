---
type: concept
tags: [fundamentals, test-design, state-transition, black-box]
sources: 1
updated: 2026-05-09
---

# State Transition Testing

A **[[black-box-testing|black-box]] test design technique** for systems where behavior depends on the *current state* and where state changes via discrete *transitions*. ([[sources/mate-academy-state-transition-diagram]])

The unit of design is a **state transition diagram (STD)** — states as circles, transitions as arrows. Each arrow becomes (at minimum) one test.

## When to use

When the system has:

- **Discrete states** (Draft, Submitted, Approved, Published, Archived, Deleted).
- **Transitions** triggered by user actions, system events, or time.
- **Behavior that depends on state** — the same input does different things in different states.

Common applications:

- **[[bug-lifecycle|Bug lifecycle]]** — the wiki's worked real-world example.
- Order workflow (cart → placed → paid → shipped → delivered → returned).
- OAuth / authentication flows (anonymous → authenticated → MFA-pending → authenticated-with-MFA).
- Payment state machines.
- Login retry / lockout sequences.
- Document workflow (draft / review / published / archived / deleted).

## Mechanics (Mate's framing)

> Both humans and the system can perform [transitions]: for example, an object automatically transmits from an 'Archived' to a 'Deleted' state in 30 days. Basically, in the end, our arrows will be our tests. ([[sources/mate-academy-state-transition-diagram]])

To produce a state transition diagram:

1. Identify the **object** under test (an order, an account, a bug ticket, a document).
2. Enumerate its **states** — the named conditions it can be in.
3. Enumerate the **transitions** — the actions or events that move it between states.
4. Label each transition with its **trigger** (user click, system event, time elapsed) and any **guard conditions** (e.g., "only if account is verified").
5. Note **terminal states** (Closed, Cancelled, Deleted) and **start states**.

## Coverage criteria (senior depth Mate skips)

Mate says "arrows are tests" — that maps to *transition coverage*. There's a hierarchy:

| Criterion | What it covers | Cost |
|---|---|---|
| **State coverage** | Every state visited at least once | Cheapest |
| **Transition coverage** (0-switch) | Every transition taken at least once | What "arrows are tests" means |
| **1-switch coverage** | Every *pair* of consecutive transitions | Higher |
| **N-switch coverage** (Chow) | Every sequence of n+1 transitions | Combinatorial |
| **All-paths coverage** | Every possible path | Usually impractical for cyclic STDs |

In practice, transition coverage is the standard target; 1-switch is added when interaction defects between transitions are likely.

## The forgotten half — invalid transitions

"Arrows are tests" only covers the *valid* transitions. The other half of state-transition testing is **negative**: from each state, try the transitions that *shouldn't* be allowed.

- From `Cart` state, try to mark the order as `Delivered` directly — should be rejected.
- From `Closed` bug state, try to assign it back to In Progress — should be rejected.

These tests catch the most consequential bugs (an order that skips payment; a bug that "fixes itself" without a fix).

Mate doesn't mention invalid-transition testing. Senior add.

## Real example: bug lifecycle as an STD

[[bug-lifecycle]] is a state transition diagram in everything but name:

- **States**: New, Assigned, Open, In Progress, Fixed, Retest, Closed, plus the rejection sub-states (Deferred, Duplicate, Not-a-bug, Third-party, Can't reproduce).
- **Transitions**: tester files (→ New); manager assigns (New → Assigned); developer accepts (Assigned → Open); etc.
- **Loops**: Retest → Open if the fix doesn't work.
- **Auto-transitions**: some teams auto-close bugs in Verified after a grace period.

Reading the bug lifecycle as an STD makes the test design explicit: cover every transition, and probe the invalid ones.

## Formal underpinnings (interview depth)

- **Finite State Machine (FSM)** — formal model: states + transitions + start state + (optional) accepting states.
- **Mealy machine** — output depends on state + input.
- **Moore machine** — output depends on state only.
- Distinction matters in embedded / safety-critical systems where formal verification of state machines is expected.

## Tooling

Mate doesn't name tools. Common ones:

- **UML state diagrams** — formal notation in design docs.
- **Mermaid** — `stateDiagram-v2` syntax; renders in Markdown.
- **PlantUML** — text-to-diagram; supports state diagrams.
- **XState** — JavaScript library for executable state machines; widely used in frontends.

## Related

- [[test-design]] — parent activity.
- [[bug-lifecycle]] — the wiki's worked example of an STD in a real workflow.
- [[decision-table-testing]] — alternative for *non-stateful* combinational logic.
- [[black-box-testing]] — STD testing is black-box.
- [[test-case]] — STD testing produces test cases.

## Open threads

- Per-domain examples (OAuth, payment, order workflows) deserve their own pages once domain-specific sources arrive.
- XState and other executable state-machine tools — entity pages when sourced.
- Formal verification of state machines (model checking) — out of scope for now.
