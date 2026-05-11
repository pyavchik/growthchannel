# Cheat sheet: Bug Lifecycle

> The state machine a bug moves through. Full treatment: [`../wiki/concepts/bug-lifecycle.md`](../wiki/concepts/bug-lifecycle.md).

## The state diagram

```
                  ┌────────────────────────────────────┐
                  ▼                                    │
  New ──► Assigned ──► Open ──► In Progress ──► Fixed ─┘
                       │
                       │ branches off Open:
                       ├─► Deferred              (real bug, not now)
                       ├─► Rejected – duplicate
                       ├─► Rejected – not a bug
                       ├─► Rejected – third-party
                       └─► Rejected – can't reproduce  (see protocol below)

                                  Fixed ──► Retest
                                            │
                                  ┌─────────┴─────────┐
                                  ▼                   ▼
                              Closed             back to Open
                            (Verified)
```

## The states (Mate's set, plus common omissions)

### Mate's idealized states

- **New** — tester filed the bug.
- **Assigned** — manager routed it to a developer.
- **Open** — developer acknowledged.
- **In Progress** — developer is working on it.
- **Fixed** — developer applied a fix.
- **Retest** — tester re-runs the failing case.
- **Closed / Verified** — fix confirmed.

### Real-world states Mate omits

- **Reopened** — closed bug came back; *different* from re-opening a Rejected one.
- **Need More Info** — awaiting tester clarification.
- **Won't Fix** — decided *never* to address; different from Deferred ("later").
- **Ready for Test** — between Fixed and Retest, the build is deployed.
- **Backlog / Triage** — the inbound queue before assignment.

## The "Can't Reproduce" protocol — senior-tester gold

When a developer rejects with *can't reproduce*:

1. **Replicate from your own report.** If you can, refine the report (more details, video, environment). If you can't reproduce it yourself, the report was wrong.
2. **Reproduce on the developer's machine.** Often surfaces a missed step or environment difference.
3. **Try a third team member's machine.** Differences can isolate cache/cookie/state-specific causes.

Don't accept "can't reproduce" as a closing state — treat it as a **diagnostic state**.

## Per-tracker variation

Each bug tracker uses different state names:

| Tracker | Default workflow |
|---|---|
| Jira | To Do → In Progress → Done (highly customizable, see [`../wiki/entities/jira.md`](../wiki/entities/jira.md)) |
| Azure DevOps | New → Active → Resolved → Closed |
| ClickUp | Per-list configurable |
| GitHub Issues | Open → Closed (labels for everything else) |
| Linear | Backlog → Todo → In Progress → In Review → Done → Cancelled |

In your project, document **the team's actual workflow** in `01-test-plan.md`, not just Mate's idealized one.

## Why the lifecycle matters

- **It's the contract** between testers and developers.
- **Metrics live here** — time-in-state, reopen rate, can't-reproduce rate.
- **A "stuck" state signals a process problem** — Open piling up = triage broken; Retest piling up = QA capacity bottleneck.
