---
type: source
tags: [interview, fundamentals, mate-academy, bug-report, lifecycle, workflow]
url: https://mate.academy/en/study/qa/qa-manual/qa-bug-reports-in-details?learnItemsFilter=Theory&section=theory&theoryId=3883
ingested: 2026-05-09
---

# Mate Academy — Bug Lifecycle (theory)

Third theory page of the **Bug Reports in details** lesson. Resolves an open thread on [[concepts/bug-report]]: the bug status workflow.

> The terminology used to describe the bug status may vary depending on the bug-tracking system or organizational norms.

## The states

### New

Tester discovers a bug and prepares to report it through a tracking system. Mate names: **Jira, Azure, ClickUp**.

Before filing, the tester:

- Confirms the bug is not a **duplicate**.
- Confirms it's *actually a bug* and not intended behavior.
- Always attempts to reproduce in **Incognito mode** *and* under normal conditions.

### Assigned

A manager designates a responsible individual to address the bug — sometimes a tester does this if they know the right developer.

### Open

The developer acknowledges the bug. From this state, the bug can branch into:

- **Deferred** — recognized as a bug, but resolution is not currently a priority.
- **Rejected – duplicate** — already reported.
- **Rejected – not a bug** — intended behavior.
- **Rejected – third-party bug** — caused by an external factor (e.g., Google registration broken).
- **Rejected – can't reproduce** — developer cannot replicate.

### Can't-reproduce troubleshooting (Mate's protocol)

> If this occurs:
>
> - We attempt to replicate the bug using your report. If successful, refine the report with additional details or a new video.
> - We attempt to reproduce the bug with the developer on their machine to rule out oversight or error in reproduction steps.
> - If reproduction fails on the developer's machine, we try on another team member's machine. This can help identify issues related to cache or cookies, or specific conditions necessary for the bug's occurrence.

### In Progress

Developer begins addressing the bug.

### Fixed

Developer has resolved the bug.

### Retest

Tester re-evaluates. If resolved → closed; if not → returns to **Open**. (See [[concepts/retesting]] — the act, here represented as a state in the workflow.)

### Verified / Closed

Bug is conclusively fixed; case closed.

## Tools named (first time in the wiki)

- **Jira** (Atlassian)
- **Azure** (Microsoft Azure DevOps)
- **ClickUp**

## Quotes worth keeping

> The terminology used to describe the bug status may vary depending on the bug-tracking system or organizational norms.

> Always attempt to reproduce the bug in Incognito mode and under normal conditions.

## Open questions / gaps to chase

- Mate's lifecycle is missing several real-world states:
  - **Reopened** — closed bug came back; common in real systems and *materially* different from re-opening a Rejected bug.
  - **Need More Info** — awaiting clarification from the reporter before triage.
  - **Won't Fix** — decided not to address; distinct from Deferred (Deferred = "later," Won't Fix = "never").
  - **Ready for Test** as a distinct state between *Fixed* and *Retest* (the build is deployed and available for testing).
- The lifecycle as drawn is **idealized**. Real workflows in Jira, GitHub Issues, Linear use different state names and richer transition rules. Worth a comparison topic page once tooling sources are ingested.
- **Triage** as a step is implicit in *Open* and *Assigned* but never named explicitly. Many teams have a separate "Triage" or "Backlog" state. See bug-report's open thread on triage workflow.
- The *can't-reproduce protocol* is Mate's most senior-level material — this is exactly the troubleshooting flow a senior tester runs through. Worth highlighting on the concept page.
