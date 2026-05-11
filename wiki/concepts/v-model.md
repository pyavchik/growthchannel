---
type: concept
tags: [fundamentals, sdlc, methodology, sequential, verification]
sources: 2
updated: 2026-05-09
---

# V-Model

A variant of [[waterfall-model|Waterfall]] that **explicitly pairs each development stage with a corresponding testing stage**. Forms a V-shape: dev tasks flow down the left side; test tasks flow up the right. ([[sources/mate-academy-sdlc-overview-waterfall-v-model]])

```
   Requirements ─────────────────────────► Acceptance Testing
        │                                          ▲
        │                                          │
   Architectural Design ──────────────► System Testing
        │                                          ▲
        │                                          │
   Detailed Design / Interfaces ────► Integration Testing
        │                                          ▲
        │                                          │
   Algorithms / Code ───────────► Unit Testing
        │                              ▲
        └─── Implementation ───────────┘
```

## What the V-Model fixes vs Waterfall

In Waterfall, "verification" is one block at the end. In V-Model, verification is **split into four corresponding test stages**, each anchored to a specific dev artifact:

| Test stage | What it verifies | Source artifact |
|---|---|---|
| **Acceptance** | Product meets user needs | Requirements |
| **System** | Product meets specified behavior | Requirements + Architecture |
| **Integration** | Modules interface correctly | Requirements + Architecture + Interfaces |
| **Unit** | Individual modules work | Requirements + Architecture + Interfaces + Algorithms |

This is the same four-level test hierarchy on [[testing-levels]] — but the V-Model adds the **artifact mapping**. Each test level isn't just "smaller scope than the next" — it has a specific documentary basis to test against.

## Pros (Mate's framing)

- Like waterfall: consistent, disciplined, clear stages.
- Each stage has specific results and a verification process.
- Test planning starts early — testing isn't an afterthought; it's planned during design.

The early test planning is the **signature improvement** over Waterfall: while devs are designing, testers are designing the corresponding test plans.

## Cons (Mate's framing)

- Like Waterfall: not flexible enough.
- Once in the testing stage, hard to go back and change functionality.

> V-Model is not suitable for projects where requirements have a moderate or high risk of change. ([[sources/mate-academy-sdlc-overview-waterfall-v-model]])

## Where V-Model is still preferred

Same as [[waterfall-model]]: regulated, safety-critical, contract-driven contexts where:

- Requirements are stable.
- Each test stage's deliverables are auditable.
- The cost of late defects is high enough to justify the discipline.

Examples: medical devices (IEC 62304), avionics (DO-178C), automotive (ISO 26262), nuclear control systems.

## Verification vs Validation in V-Model

The V-Model is named for the right side of its V — and the right side is **all about [[validation-and-verification|verification + validation]]**, with acceptance testing at the top covering validation.

The crisp distinction (now sourced):

- **Verification** — *building the product right* (does it match the spec?).
- **Validation** — *building the right product* (does it solve the user's problem?).

Unit, integration, and system testing are mostly verification. Acceptance testing is validation. See [[validation-and-verification]] for the senior nuance (the distinction is about *target of comparison*, not just static/dynamic).

## Related

- [[waterfall-model]] — parent model.
- [[sdlc]] — grandparent.
- [[testing-levels]] — the four levels mapped onto SDLC stages here.
- [[unit-testing]], [[integration-testing]], [[system-testing]], [[user-acceptance-testing]] — the four stages in the V-Model.
- [[static-testing]] — relevant on the *left* side of the V (verification of artifacts before they become code).

## Open threads

- **Verification vs Validation** — now sourced. See [[validation-and-verification]].
- **Modified V-Models** — "double-V," "W-model" — extensions that add static testing on the left side. Worth a mention when a source covers them.
