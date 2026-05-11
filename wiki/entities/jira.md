---
type: entity
tags: [tool, bug-tracker, atlassian, project-management]
sources: 3
updated: 2026-05-09
---

# Jira

The dominant **issue-tracking and project-management tool** in enterprise software development, made by Atlassian. ([[sources/mate-academy-bug-lifecycle]])

## Position in the ecosystem

- **Most widely deployed** bug tracker in mid/large companies.
- Highly **configurable workflows** — each project can define its own states, transitions, and rules.
- Reputation: **powerful but heavy**. Expressive, but new teams often spend non-trivial effort on workflow configuration.
- Integrates with the rest of the Atlassian stack: Confluence (docs), Bitbucket (git), Opsgenie (incident).

## Default workflow

The out-of-the-box workflow is minimal: **To Do → In Progress → Done**, with team-defined transitions added on top. Bug-specific workflows typically add: Open → In Progress → Resolved → Verified → Closed, plus rejection branches.

### Workflow customization (the QA-relevant part)

Out of the box, **every status can transition to any other** ([[sources/mate-academy-jira-board]]). For QA-meaningful workflows, this is too loose. With admin permissions:

- Add new statuses (e.g., *In Review*, *Testing*).
- Restrict transitions via **Manage workflow** — replace the `Any` arrows with explicit ones.
- Configure conditions, validators, post-functions per transition (more advanced).

Mate's worked example for a tester-friendly flow:

```
To Do  →  In Progress  →  In Review  →  Testing  →  Done
```

For full bug-lifecycle workflows, see [[concepts/bug-lifecycle]] (the wiki page covers the New / Assigned / Open / In Progress / Fixed / Retest / Closed states with rejection branches).

**Workflow design is a QA responsibility** — Mate states this twice across the lesson. Aligns with [[concepts/qa-vs-qc]] where QA work explicitly includes process design.

## Sprint mechanics

Standard Jira-backed [[concepts/scrum|Scrum]] flow ([[sources/mate-academy-jira-board]]):

1. Refine and estimate items in the **Product Backlog** (story points).
2. Drag items into the **Sprint Backlog**.
3. Manager / Scrum Master starts the sprint.
4. Team works items through the configured workflow.
5. **Log time** as work is done (via Issue → ⋯ → Log work) — actual hours feed future estimates.

Time logging is *operational* (actual hours per task) — distinct from estimation (story points or hours predicted up front). Many teams do both.

## Issue types

Jira's hierarchy of work items ([[sources/mate-academy-jira-overview]]):

| Type | Scope | When to use |
|---|---|---|
| **Epic** | Multi-sprint initiative; container for Stories/Tasks/Bugs | "Build the auth system" |
| **Story** | Sprint-sized; user-facing functionality | [[concepts/user-story\|User stories]] |
| **Task** | Sprint-sized; technical work | "Migrate Postgres to v15" |
| **Bug** | Defect; see [[concepts/bug-report]] | Filed bug |
| **Sub-task** | Smaller piece of any of the above | "Write migration script" inside a Task |

The **Epic → Story/Task/Bug → Sub-task** hierarchy is the canonical Jira shape. Some orgs add **Theme** above Epic (multi-Epic strategic theme) and **Initiative** above Theme (org-level).

## Issue linking

Beyond the parent-child hierarchy, issues link to each other via:

- `relates to` — generic relationship.
- `is blocked by` — this issue can't proceed until the other completes.
- `blocks` — the inverse.
- Plus parent/child via **Create child work item**.

The block / blocked-by semantics are the senior-relevant ones — surfacing real dependencies in Jira lets the team unblock work proactively.

## Issue fields (the standard set)

The default Jira issue includes ([[sources/mate-academy-jira-overview]]):

- **Title, Description, Status** — basic metadata.
- **Activity / History** — change log + comments. (Senior tip: comments often hold critical context that goes missing in handoffs.)
- **Assignee, Reporter, Priority** — ownership and importance.
- **Parent** — the Epic.
- **Sprint** — which sprint it lives in.
- **Story point estimate** — sizing.
- **Due date / Start date** — schedule.
- **Linked work items** — relationships.
- **Subtasks** — children.
- **Add apps** — Jira marketplace plugins (e.g., to integrate [[testrail|TestRail]] results).

Fields are **customizable per project**. Real teams add: severity (paired with priority — see [[concepts/severity-and-priority]]), reproducibility rate, environment, affected version, fixed version.

## What testers use it for

- Filing [[concepts/bug-report|bug reports]].
- Tracking [[concepts/bug-lifecycle|lifecycle states]].
- Linking bugs to test cases, sprints, releases.
- Querying with **JQL** (Jira Query Language) — powerful, but its own learning curve.
- **Setting up efficient processes** — Mate notes this is part of the QA role.

## Related

- [[concepts/bug-report]] — Jira's primary use case in QA.
- [[concepts/bug-lifecycle]] — Jira's customizable workflows implement the lifecycle.
- [[azure-devops]], [[clickup]] — alternatives.

## Open threads

- JQL deserves its own reference page once a tooling-deep source is ingested.
- Jira vs alternatives comparison — frequent interview question; topic page when sourced.
