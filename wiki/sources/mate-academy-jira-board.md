---
type: source
tags: [interview, fundamentals, mate-academy, jira, board, workflow]
url: https://mate.academy/en/study/qa/qa-manual/jira-testrail?learnItemsFilter=Theory&section=theory&theoryId=9692
ingested: 2026-05-09
---

# Mate Academy — Jira Board (theory)

Third theory page of the **TestRail & Jira** lesson. Hands-on continuation of the Jira walkthrough — sprint mechanics, time logging, and workflow configuration.

## Sprint mechanics

> After all task requirements have been discussed and the tasks have been estimated (remember that in Scrum task complexity is estimated using **story points**), we can "drag" our tasks into the **sprint backlog** and start a new sprint (usually done by the manager or Scrum Master).

The flow Mate describes:

1. Estimate tasks (story points).
2. Drag from Product Backlog → Sprint Backlog.
3. Manager / [[scrum|Scrum Master]] starts the sprint.

## Time logging

> While working on a task, the manager may ask team members to log how much time they spend on development and testing. This helps the team estimate the average amount of time required for similar tasks. To log time, open the task, click the three dots, and select **Log work**.

Time logging is *operational* (track actual hours per task) — distinct from estimation (story points / hours predicted up front). Many teams log time even when estimating in story points, because actual-time data improves future estimates.

## The Board

Default Jira board has **four core statuses**. With admin permissions, you can:

- Add new statuses (Mate adds *Testing*).
- Configure transitions via **Manage workflow**.

## Default workflow vs custom workflow

> By default, each status can transition to any other status (you can see that each status currently has an `Any` arrow).

Mate's worked example — restricting transitions to a sensible flow:

```
To Do  →  In Progress  →  In Review  →  Testing  →  Done
```

Steps to customize:

1. Delete the `Any` transitions.
2. Rearrange statuses into the desired sequence.
3. Draw new arrows; name each transition logically.
4. Save with **Update workflow**.

> Of course, this is a very simplified process, but it is already better than the default one because it makes it easier to understand which status a task can move to. Real workflows will be much more complex and nuanced.

## Quotes worth keeping

> By default, each status can transition to any other status... Real workflows will be much more complex and nuanced, and you will configure them together with your team to match the specific needs of your project.

## Open questions / gaps to chase

- **Mate's example workflow** (To Do → In Progress → In Review → Testing → Done) is *bug-shaped* but missing the rejection branches the wiki has on [[concepts/bug-lifecycle]] (Deferred, Rejected-Duplicate, etc.). For QA-focused projects, the workflow needs more states.
- **The "QA participates in workflow design" thread** continues — Mate has stated it twice now (this page and the prior Jira Overview). Aligns with [[concepts/qa-vs-qc]] where process design is QA work.
- **Time logging vs story points** — Mate now positions them as complementary (estimate in points, track in hours). The wiki's earlier note on [[scrum]] flagged this as the senior reality vs Mate's "two equal methods" framing; this page confirms.
- **Real-world workflow examples** — Jira's complexity ramps up with status-based field requirements ("must fill in test results before moving to Done"), conditions, validators, post-functions. Mate's coverage stays simple. Senior context.
