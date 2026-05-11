---
type: source
tags: [interview, fundamentals, mate-academy, test-design, state-transition]
url: https://mate.academy/en/study/qa/qa-manual/test-design?learnItemsFilter=Theory&section=theory&theoryId=3894
ingested: 2026-05-09
---

# Mate Academy — State Transition Diagram (theory)

Third theory page of the **Test Design Techniques** lesson. Brief — three paragraphs plus an image.

## Definition

> **State transition diagram (STD)** is a test design technique to visualize the process that should be tested. It allows seeing how an object transmits from one state into another.

> The main point of this technique is to properly define the **describing object, its states, and actions** that bring to these states.

## Mechanics

> We graphically display object states (usually in the form of a circle) with action arrows that change the object state from one to another. Both humans and the system can perform those actions: for example, an object automatically transmits from an 'Archived' to a 'Deleted' state in 30 days. Basically, in the end, **our arrows will be our tests**.

Mate's example:

- States as circles.
- Transitions as arrows.
- An action (human or system) drives each transition.
- Auto-transitions allowed (e.g., Archived → Deleted after 30 days).

(The page references an example image which the wiki can't render here.)

## Quotes worth keeping

> An object automatically transmits from an 'Archived' to a 'Deleted' state in 30 days.

> Basically, in the end, our arrows will be our tests.

## Open questions / gaps to chase

- Mate's coverage is **thin**. Standard STD testing has multiple coverage criteria:
  - **State coverage** — every state visited at least once.
  - **Transition coverage** — every transition taken at least once. *(This is what "arrows are tests" implies.)*
  - **N-switch coverage** (Chow's method) — every sequence of n+1 consecutive transitions covered. 0-switch = single transitions; 1-switch = pairs of consecutive transitions.
  - **All-paths coverage** — usually impractical for cyclic state machines.
- **Invalid transition testing.** "Arrows are tests" handles valid transitions. Senior testers also test the *missing* arrows: from state A, can you trigger an action that *shouldn't* be possible there? These find the most consequential bugs.
- **The wiki already has a real-world state machine on file**: [[concepts/bug-lifecycle]] — it's literally a state diagram with named transitions, rejection branches, and the "Retest" loop. Worth cross-linking as a concrete example.
- **Formal foundations.** STD is informal; rigorous variants are **finite state machines (FSM)**, **Mealy machines** (output depends on state + input), **Moore machines** (output depends on state only). Important for embedded / safety-critical interviews.
- **Tooling.** UML state diagrams; Mermaid `stateDiagram` syntax; [PlantUML](https://plantuml.com/state-diagram); [XState](https://stately.ai/) for executable state machines in JS — none ingested yet.
- **Common applications worth listing on the concept page**: order workflow (cart → placed → shipped → delivered), OAuth flows, payment state machines, login retry/lockout, document workflow (draft/review/published/archived).
