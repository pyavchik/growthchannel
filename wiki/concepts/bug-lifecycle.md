---
type: concept
tags: [fundamentals, bug-report, workflow, lifecycle]
sources: 1
updated: 2026-05-09
---

# Bug Lifecycle

The **state machine** a [[bug-report|bug report]] moves through from discovery to closure. ([[sources/mate-academy-bug-lifecycle]])

> The terminology may vary depending on the bug-tracking system or organizational norms.

## The state diagram (Mate's framing)

```
                  ┌──────────────────────────────────┐
                  ▼                                  │
  New ──► Assigned ──► Open ──► In Progress ──► Fixed │
                       │                              │
                       │ branches:                    │
                       ├─► Deferred                   │
                       ├─► Rejected – duplicate       │
                       ├─► Rejected – not a bug       │
                       ├─► Rejected – third party     │
                       └─► Rejected – can't reproduce │
                                                      │
                                  Retest ◄────────────┘
                                  │
                          ┌───────┴────────┐
                          ▼                ▼
                       Closed         (back to Open)
                      (Verified)
```

## States (in the order they normally occur)

### New

Tester has discovered a bug and is preparing to file it. Pre-filing checks:

- **Not a duplicate** — search the tracker first.
- **Actually a bug** — confirm it's not intended behavior.
- **Reproducible in Incognito mode AND under normal conditions** — eliminates extension/state interference. ([[sources/mate-academy-bug-lifecycle]])

### Assigned

A manager (or tester who knows the area) routes the bug to a responsible developer.

### Open

Developer acknowledges. From here, the bug can stay on the main path (→ In Progress) or branch into one of five "off-path" outcomes:

| Branch | Meaning |
|---|---|
| **Deferred** | Real bug, not a priority right now (will be addressed later) |
| **Rejected – duplicate** | Already reported elsewhere |
| **Rejected – not a bug** | Intended behavior |
| **Rejected – third-party** | Caused by an external service (e.g., Google sign-in down) |
| **Rejected – can't reproduce** | Developer can't replicate. *(See protocol below.)* |

### In Progress

Developer is actively working on a fix.

### Fixed

Developer has applied the fix. The build with the fix needs to be available before the next state.

### Retest

Tester re-runs the original failing test against the fix. See [[retesting]] — the activity, here represented as a workflow state.

- **If the bug is gone** → Closed.
- **If the bug is still there** → back to Open (or directly reassigned).

### Closed (Verified)

Bug is conclusively fixed; case closed.

## The "Can't Reproduce" protocol — Mate's senior-level material

When a developer rejects with *can't reproduce*, Mate gives a three-step protocol that is essentially **how a senior tester saves a "ghost" bug** ([[sources/mate-academy-bug-lifecycle]]):

1. **Replicate from your own report.** Did the steps work for you? If yes, refine the report — add details, a video, the specific build/environment.
2. **Reproduce on the developer's machine.** Often surfaces a missed step or a misunderstanding of the reproduction.
3. **Try a third team member's machine.** Differences can isolate cache/cookie/state-specific causes.

This protocol is exactly the senior signal: instead of accepting "can't reproduce" as a closing state, treat it as a **diagnostic state**.

## Common states Mate omits

The lifecycle as drawn is the idealized happy path. Real-world workflows often add:

- **Reopened** — a closed bug came back (different from re-opening a rejected one).
- **Need More Info** — awaiting clarification from the reporter; pause before triage.
- **Won't Fix** — decided *never* to address. Different from **Deferred** (Deferred = "later," Won't Fix = "no").
- **Ready for Test / Ready for QA** — explicit state between Fixed and Retest.
- **Backlog / Triage** — incoming queue before assignment.

## Per-tool variation

Each tracker has its own default states. Names differ; transitions differ.

- **[[entities/jira]]** — extensive, configurable workflow editor. Default: To Do → In Progress → Done, with custom transitions per project.
- **[[entities/azure-devops]]** — works with bug-state field: New → Active → Resolved → Closed.
- **[[entities/clickup]]** — flexible per-list states; teams typically configure their own.
- **GitHub Issues** — minimal: Open / Closed (with labels for everything else).
- **Linear** — opinionated default: Backlog → Todo → In Progress → In Review → Done → Cancelled.

In an interview, knowing your team's specific workflow matters more than knowing one canonical version.

## Why the lifecycle matters

- **It's the contract between testers and developers.** A consistent lifecycle is how the team agrees on who owns the bug at any given moment.
- **Metrics live here.** Time-in-Open, time-in-Progress, reopen rate, "can't reproduce" rate — all derive from lifecycle states.
- **A "stuck" state signals a process problem.** Bugs piling up in Open means triage is broken. Bugs piling up in Retest means QA capacity is the bottleneck.

## Related

- [[bug-report]] — the artifact that flows through this lifecycle.
- [[retesting]] — the *Retest* state corresponds to this concept.
- [[severity-and-priority]] — set when the bug is filed; affect how fast it moves through the lifecycle.
- [[bug-categories]] — classification orthogonal to lifecycle state.
- [[state-transition-testing]] — the bug lifecycle is itself a state transition diagram; this page is its worked example.
- [[entities/jira]], [[entities/azure-devops]], [[entities/clickup]] — common bug-tracking tools.

## Open threads

- The omitted states (Reopened, Need More Info, Won't Fix, Ready for Test, Triage) deserve coverage when a richer source is ingested.
- **Lifecycle metrics** (time-in-state, reopen rate, can't-reproduce rate) — senior-level operational layer; needs its own page.
- **Workflow comparison across trackers** — Jira vs Azure vs Linear vs GitHub Issues — would make a good topic page.
