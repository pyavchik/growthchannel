---
type: entity
tags: [tool, bug-tracker, microsoft, project-management, ci-cd]
sources: 1
updated: 2026-05-09
---

# Azure DevOps

Microsoft's **all-in-one DevOps suite** — issue tracking, source control (Repos), CI/CD (Pipelines), test management (Test Plans), and artifact storage. ([[sources/mate-academy-bug-lifecycle]])

Often referred to in QA contexts simply as "Azure" — Mate uses that shorthand.

## Position in the ecosystem

- **Strong in Microsoft-centric shops** — .NET, Windows, Visual Studio teams.
- **Integrated suite** — one tool covers what Jira + Bitbucket + Bamboo / Jenkins + Confluence might do separately.
- **Test Plans** is its bug-and-test management product — distinct from Boards (issue tracking).

## Default bug-state field

Bug workflow uses a State field with: **New → Active → Resolved → Closed** (with sub-states for triage variants).

## What testers use it for

- Filing and tracking [[concepts/bug-report|bug reports]].
- Linking bugs to test cases via Test Plans.
- Running automated test results back into the work-item view.
- Pipelines integration: failed CI builds can auto-create bugs.

## Related

- [[concepts/bug-report]], [[concepts/bug-lifecycle]] — the activities Azure DevOps supports.
- [[jira]], [[clickup]] — alternatives.

## Open threads

- Azure DevOps Test Plans is its own substantial product — worth deeper coverage when a tooling source ingests it.
- Comparison with the modern GitHub-native ecosystem (GitHub Issues + Actions + Projects) — both are Microsoft properties; many teams consolidate to GitHub. Worth a topic page.
