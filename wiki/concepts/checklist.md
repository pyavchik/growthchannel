---
type: concept
tags: [fundamentals, test-design, checklist, artifact, documentation]
sources: 1
updated: 2026-05-09
---

# Checklist

A **set of rules or criteria** against which a product is tested. The lighter-weight cousin of a [[test-case]]. ([[sources/mate-academy-test-checklist]])

## Two granularity levels

| Level | Style | Example |
|---|---|---|
| **High-level** | Reminder / topic | "Don't forget to check login" |
| **Low-level** | Specific verification | "Asterisk on mandatory fields" |

A high-level checklist names the *areas* to check; a low-level checklist names the *items* within each area.

## Checklist vs test case (the senior distinction)

Mate doesn't draw this contrast clearly; it matters in interviews:

| | Test case | Checklist item |
|---|---|---|
| Format | Structured: ID, preconditions, steps, expected, status | Free-form bullet |
| Granularity | Atomic, traceable to a requirement | Coarser; often topic-level |
| Time to write | Minutes per case | Seconds per item |
| Best for | Critical paths, regression, regulated systems | Low-risk areas, exploratory aids, smoke checks |
| Reusability | High (fully specified) | Lower (interpretation varies) |

A senior tester picks deliberately: full test cases for the auth flow, checklist for the marketing footer. Defaulting to full test cases everywhere is *expensive*; defaulting to checklists everywhere is *unrigorous*.

## Where checklists fit in the planning chain

```
Decomposition         →  Test Design / Checklists  →  Test Execution
(what areas to test)     (what to check per area)     (running them)
```

A checklist sits at the same level as a [[test-case|test case]] but with less formality. Some teams use checklists *as a stepping stone* — start with a checklist, formalize the high-value items into test cases as the system stabilizes.

## A web application checklist (Mate's six sections)

Mate's worked example covers six testing-domain sections:

- [[functional-testing]] — mandatory fields, validation, sorting, division by zero, etc.
- [[usability-testing]] — fonts, alignment, keyboard accessibility, broken links.
- [[compatibility-testing]] — cross-browser, HTML version, images/fonts/JS across browsers.
- [[database-testing]] — schema, integrity, stored procedures, DML operations.
- [[security-testing]] — HTTPS, password rules, SQL injection immunity, role permissions.
- [[performance-testing]] — load, stability, scalability, bottleneck identification.

Each section is a list of low-level checks. The whole sheet becomes a one-page checklist for any reasonably standard web app.

## Where checklists live

- **Spreadsheets** — the most common form (Google Sheets, Excel). Mate's lesson links to one.
- **Markdown files in source control** — for engineering teams.
- **Test management tools** — [[entities/testrail|TestRail]], [[entities/zephyr|Zephyr]], [[entities/qase|Qase]] all support checklist-style cases.
- **Wiki pages** — Confluence, Notion, internal wikis.

## Authoring checklists — senior tips

- **One checklist per logical area** — don't mix concerns. Login checklist; checkout checklist; admin-panel checklist.
- **Stable wording** — avoid time-bound language ("should work in Chrome 95" → "should work in current stable Chrome").
- **Pair with [[decomposition]]** — let the structure of the product drive the structure of the checklist.
- **Review / retire periodically** — checklists rot if the product moves. Same hazard as outdated test cases.

## Related

- [[decomposition]] — the *what to test* phase; checklists fill in *what to check* per section.
- [[test-case]] — the more formal cousin.
- [[test-suite]] — checklists can group into suites the same way test cases do.
- [[test-design]] — checklists are an output of test design, alongside test cases.
- The six testing-domain pages above.

## Open threads

- **Checklist-driven testing as a methodology** — Atul Gawande's *The Checklist Manifesto* applied to software. Some teams formalize this; needs a source.
- **When to upgrade a checklist item to a test case** — heuristic decision; senior-relevant; not yet sourced.
