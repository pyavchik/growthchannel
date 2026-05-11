---
type: concept
tags: [fundamentals, requirements, agile, acceptance-criteria]
sources: 1
updated: 2026-05-09
---

# Acceptance Criteria

The **specific, testable conditions** that determine whether a [[user-story|user story]] (or feature) was implemented correctly. ([[sources/mate-academy-requirements]])

> User stories usually contain **acceptance criteria**, which are points that help determine whether the user story was implemented correctly. These criteria **must be precise and unambiguous**.

> If a criterion cannot be tested, it's impossible to confirm that the user story was implemented correctly.

## What good acceptance criteria look like

Three properties:

1. **Precise** — no vague words. *"Fast"* is not precise; *"p95 < 200ms"* is.
2. **Unambiguous** — single interpretation. (Same as the [[requirements-quality-criteria|unambiguity]] criterion for any requirement.)
3. **Testable** — there's a clear pass/fail check.

The testability requirement is the operative one. **An AC that can't be tested is worthless** — it can't gate "done."

## Common formats

Mate doesn't enumerate; the standard formats are:

### Bullet list (simplest)

```
Acceptance criteria:
- User receives a confirmation email within 30 seconds of submitting.
- Email subject is "Order Confirmation #{order_id}".
- Email body includes order summary, total, and tracking link.
```

### Given-When-Then (Gherkin / BDD)

```
GIVEN a user has placed an order
WHEN the order is confirmed
THEN a confirmation email is sent within 30 seconds
AND the email subject is "Order Confirmation #{order_id}"
AND the email body includes order summary, total, and tracking link
```

The Gherkin format pairs naturally with **BDD** (Behavior-Driven Development) and tools like **Cucumber**. Mate doesn't mention either; senior interview material.

### Scenario-based

```
Scenario: Order confirmation email
  When the order is placed
  Then the email is sent within 30 seconds
  And contains the order summary
```

Multiple scenarios per AC are common — happy path + edge cases.

## Common mistakes

- **AC as process steps.** *"Tested by QA"* is not an AC; it's a process note. The AC describes observable behavior.
- **AC too broad.** *"Order placement works correctly"* is not testable — what specifically?
- **Subjective AC.** *"User finds it intuitive"* is not testable; replace with measurable proxies (task completion time, error rate, survey score).
- **Implementation in AC.** *"Use Redis to cache results"* is implementation; the AC should be the observable outcome (response time).
- **Missing edge cases.** Happy-path AC only → tests miss negative paths. Pair AC with negative scenarios.

## Where AC sits in the lifecycle

```
User story written  ──► Acceptance criteria attached  ──► Test cases derived  ──► DoD includes "all AC pass"
   (PO drafts)            (PO + tester)                    (tester)                (team)
```

The AC is the bridge between the user story (informal, conversation-prompting) and the test cases (formal, executable).

## AC vs Definition of Done

Two related concepts that get confused:

| | Acceptance Criteria | Definition of Done |
|---|---|---|
| Scope | One specific story | All stories in the team's process |
| Owner | PO + team for *this* story | Team for *all* stories |
| Examples | "Email arrives within 30s" | "All tests pass; code reviewed; docs updated" |

A story is *done* when its AC pass *and* the team's DoD is met. See [[entry-and-exit-criteria]] for DoD.

## Senior signal

Senior testers **own AC quality** in their teams:

- Pushing back on vague AC during refinement.
- Suggesting edge-case AC the PO didn't think of.
- Translating AC directly into test cases — if you can't, the AC isn't testable.
- Watching for "tested by" or "QA approves" pseudo-AC and replacing them with observable ones.

## Related

- [[user-story]] — what the AC attaches to.
- [[requirements-quality-criteria]] — same testability requirement, applied to AC specifically.
- [[entry-and-exit-criteria]] — DoD/DoR; AC is per-story, DoD is per-team.
- [[test-case]] — what AC translate into.
- [[scrum]] — Scrum teams negotiate AC during refinement.

## Open threads

- **Gherkin / BDD** as a dedicated topic page — when a BDD source is ingested.
- **Cucumber** as a tooling entity — same.
- **Three Amigos meeting** (PO + dev + tester refining stories together) — Agile practice; senior topic.
