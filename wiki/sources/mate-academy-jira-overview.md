---
type: source
tags: [interview, fundamentals, mate-academy, jira, hands-on]
url: https://mate.academy/en/study/qa/qa-manual/jira-testrail?learnItemsFilter=Theory&section=theory&theoryId=9690
ingested: 2026-05-09
---

# Mate Academy — Jira Overview (theory)

Second theory page of the **TestRail & Jira** lesson. Hands-on walkthrough of Jira's UI and core concepts. The example project is "Conduit."

## Project and backlog

> The project backlog is opened by default. There is a **Sprint backlog** (tasks for the current sprint) and a **Product backlog** (a general list of all tasks). Tasks can be stored in various formats depending on the project settings.

## Issue types Jira supports

Mate names four:

- **Epic** — *"a large initiative or a significant amount of work that is too big to be completed within one sprint and can be broken down into smaller tasks (Stories, Tasks, Bugs). Epics serve as high-level containers for grouping related tasks that share a common goal and provide a hierarchical structure in the project (from larger to smaller items)."*
- **Story** — *"describes product functionality from the end user's perspective — their need and the expected benefit. ... Used in Agile methodologies like Scrum to break down large pieces of work (Epics) into smaller, sprint-sized tasks. ... Can be a traditional User Story written from the user's or customer's perspective, or simply a task with a description and requirements in free form."*
- **Task** — *"a universal issue type that represents any concrete technical piece of work that needs to be completed."*
- **Bug** — issue type for [[bug-report|bug reports]]; Mate uses interchangeably with the others.

Hierarchy: **Epic → Story / Task / Bug → Sub-task.**

## Issue linking

Each issue can link to others via three relationship types:

- `relates to` — generic relationship.
- `is blocked by` — this issue can't proceed until the other completes. Common dev dependency.
- `blocks` — the inverse: this issue holds up another.

Plus:

- **Create child work item** — make a sub-task linked as a smaller piece.
- **Link work item** — connect to an existing issue.

## Issue fields (Mate's full enumeration)

| Field | What it captures |
|---|---|
| **Breadcrumbs** | Path to the issue (Epic → project) |
| **Title** | Short summary |
| **Status** | Default *To Do*; moves through statuses as the issue progresses |
| **+ button** | Link / create sub-task |
| **Add apps** | Attach Jira marketplace plugins (e.g., to integrate TestRail results) |
| **Description** | Detailed task description |
| **Subtasks** | Children of this issue |
| **Linked work items** | Issues related to this one |
| **Activity** | Change history + comments |
| **History tab** | Just the lifecycle changes |
| **Assignee** | Person responsible |
| **Priority** | Issue priority |
| **Parent** | The Epic this issue belongs to |
| **Due date** | Target completion |
| **Start date** | When work should begin |
| **Sprint** | Which sprint contains it |
| **Story point estimate** | Story points (or hours) |
| **Reporter** | Who created the issue |

## Quotes worth keeping

> An Epic is a large initiative or a significant amount of work that is too big to be completed within one sprint and can be broken down into smaller tasks.

> A Story describes product functionality from the end user's perspective — their need and the expected benefit.

> Always pay attention to comments — they may contain very useful information.

> There is no universal Jira project format that works for everyone, and your role as a QA specialist will also include helping set up efficient processes in Jira.

## Open questions / gaps to chase

- **Resolves the Epic forecast** on [[user-story]] (which had Epic/Theme/Initiative as an open thread).
- The wiki's [[scrum]] page had a one-line note about backlog; Mate now distinguishes **Sprint backlog vs Product backlog** more clearly.
- **Hierarchy above Epic** — Mate stops at Epic. Some orgs use **Theme** (above Epic) and **Initiative** (above Theme). Senior context for scaled Agile (SAFe/LeSS).
- **Default workflow** — Mate mentions *To Do* but doesn't enumerate the rest. Standard Jira: To Do → In Progress → Done. Configurable per project.
- **Task vs Story confusion** in Jira — Mate's framing: Story = user-facing, Task = technical. Real teams blur this routinely.
- **Sub-task vs linked issue** — same hierarchy, different semantics. Sub-task = "must be done as part of"; linked = "related to."
- The **comments-pay-attention** quote is interesting senior-level wisdom — Jira histories accumulate critical context that often disappears in handoffs.
- **"Setting up efficient processes in Jira" is part of the QA role** — Mate's closing line. Aligns with the wiki's [[qa-vs-qc]] framing where QA work includes process design.
