---
type: source
tags: [mate-academy, bug-report, reading-list]
url: https://mate.academy/en/study/qa/qa-manual/bug-reports?learnItemsFilter=Theory&section=theory&theoryId=264
ingested: 2026-05-09
---

# Mate Academy — Bug Reports: Useful Links

Penultimate theory page of the **What is a Bug Report** lesson. Reading list with three sections: bug report templates, self-check checklists, articles.

## Status: pointers, not corroboration

No original content. Logged so the lesson is fully cataloged. *No source counts bumped on any concept page.* Each link is a candidate for future ingestion if the user wants depth.

## Bug report templates (Google Sheets)

These are **concrete artifacts** — actual templates the user can adopt or adapt. Higher leverage than article links because they translate immediately into practice.

| Link | Use |
|---|---|
| [Short Bug Report Template](https://docs.google.com/spreadsheets/d/1GFeWY3WRLjV-qK4jDeb5GWVN3WYQGh9EaAa3f4J1IC8/edit) | Minimal-fields template aligned with the seven essential fields on [[concepts/bug-report]] |
| [Extended Bug Report Template](https://docs.google.com/spreadsheets/d/1HxZNw7IPS6CF_wpf3he8dmc-QD-1sKgr0oROdcl3Ifg/edit#gid=1478349058) | Fuller version — likely covers the additional fields the wiki flagged as missing (bug ID, reporter/assignee, status, version, reproduction rate) |

If the user downloads either, drop into `raw/` and the wiki can lift fields and conventions onto [[concepts/bug-report]].

## Self-check checklists

| Link | Pairs with |
|---|---|
| [Bug report checklist (ClickUp)](https://doc.clickup.com/24383048/p/h/q83j8-713955/2f4fb8cedf65da8) | [[concepts/bug-report]] |
| [UI element checklist (mate-academy.github.io)](https://mate-academy.github.io/qa-program/checklists/ui_elements.html) | [[concepts/ui-elements-glossary]] — direct companion to that page |

## Articles

| # | Link | Most likely to expand |
|---|---|---|
| 1 | [100 must-have English words for QA](https://training.qatestlab.com/blog/helpful-materials/100-must-have-words-in-english-for-the-qa-engineer/) | Could feed [[concepts/ui-elements-glossary]] and a future *QA terminology* topic page |
| 2 | [How to write a good bug report](https://how-to.dev/how-to-write-a-good-bug-report) | [[concepts/bug-report]] |
| 3 | [How to write a bug report that will make your engineers love you](https://testlio.com/blog/the-ideal-bug-report/) | [[concepts/bug-report]] — title hints at the *empathy/communication* angle Mate misses |
| 4 | [Bug Investigation](https://medium.com/@olha.holota/bug-investigation-5d4ad06d0c36) | New page — *bug investigation* (the diagnostic activity *between* "saw a problem" and "wrote a report") is a real senior skill not covered yet |
| 5 | [How to write a good bug report: step-by-step instructions](https://musescore.org/en/node/309537) | [[concepts/bug-report]] |

## Suggested ingestion priority

1. **Extended Bug Report Template** (sheets) — most concrete; would directly fill the open-thread gaps on [[concepts/bug-report]] (additional fields, status workflow).
2. **UI element checklist** (mate-academy.github.io) — direct companion to [[concepts/ui-elements-glossary]]; second source on it would lift `sources` to 2.
3. **Bug Investigation** (medium) — opens a new concept page; senior-relevant.
4. **Testlio "make your engineers love you"** — communication/empathy angle; senior signal.
5. **how-to.dev / musescore** — generic "how to write a good bug report" — likely lowest-leverage; only ingest if the user wants thoroughness.
6. **100 must-have words for QA** — vocabulary expansion for [[concepts/ui-elements-glossary]] and an interview-prep topic page.

## What this list *doesn't* cover

Same shape as the Testing Types reading list: breadth-oriented, doesn't address the wiki's hardest open threads. Specifically missing from this list:

- Severity vs Priority distinction (still single-sourced from general knowledge).
- Error / defect / failure taxonomy.
- Bug-tracking tool comparison (Jira, Linear, GitHub Issues, Bugzilla).
- Triage workflow / bug-grooming meetings.
- OWASP / security bug categorization.
