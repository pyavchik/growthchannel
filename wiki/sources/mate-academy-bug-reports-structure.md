---
type: source
tags: [interview, fundamentals, mate-academy, bug-report]
url: https://mate.academy/en/study/qa/qa-manual/bug-reports?learnItemsFilter=Theory&section=theory&theoryId=3887
ingested: 2026-05-09
---

# Mate Academy — Bug Reports Structure (theory)

First theory page of the **What is a Bug Report** lesson. Covers how to write effective bug reports and the 7 essential fields. Lesson sidebar shows: Bug reports structure (this page), UI Elements Guide, Functional & Non-functional bugs, Summary, Useful links, Tech Check Questions.

## Pre-reporting questions

Three checks before writing a bug report:

- **What happened?** Describe the issue.
- **Where did it happen?** Exact location, webpage, environment.
- **When did it happen?** Actions leading up to the error.

## Two report types

| Type | What it does | Example |
|---|---|---|
| **Descriptive** | States the issue without suggesting a fix | "The 'Show Password' button on the login page does not function." |
| **Prescriptive** | States the issue *and* suggests a remedy | "Replace the checkboxes with radio buttons on the gender selection in the registration form." |

## Key guidelines

- **Focus on clarity over perfect English.**
- **Avoid lengthy explanations** — concise reports save time.
- **Separate different issues into individual reports** — allows different priorities/assignees per problem.

## Seven essential fields (in order)

> Any bug report must include below fields, in this order:

1. **Title / Summary** — concise description of the error, its location, and the conditions. Avoid details that don't help reproduce.
2. **Environment** — software/hardware where the bug was found.
3. **Steps to reproduce** — clear, step-by-step instructions.
4. **Expected result** — what would have happened if the bug were not present.
5. **Actual result** — what actually happened.
6. **Visual proof (attachments)** — screenshots, videos, or logs.
   - Videos for *complex* errors.
   - Screenshots for *simpler*, visual defects.
7. **Severity / priority** — importance and urgency.

## Quotes worth keeping

> Focus on clarity over perfect English.

> Separate different issues into individual reports. This ensures clarity and allows for assigning different priorities or developers to each problem.

## Open questions / gaps to chase

- The page lumps **severity** and **priority** into a single field. They're conceptually distinct and a frequent senior interview question:
  - **Severity** = technical impact (data loss? security? UX broken?). Set by the tester.
  - **Priority** = business urgency (when do we fix it?). Set by the product owner / triage.
  - A bug can be high-severity / low-priority (rare cosmetic issue in a critical area) or low-severity / high-priority (small visual issue but blocking demo). Worth its own concept page later.
- Mate doesn't define **bug** itself. The wiki has used the word loosely; ISO 9126 already defines [[entities/iso-9126|defect vs nonconformity]]. The full senior-level taxonomy is **error → defect → failure** (human error introduces a defect in code; a defect in execution produces a failure visible to the user). Worth its own concept page once a source covers it.
- Modern bug reports often add: **bug ID**, **reporter**, **assignee**, **status workflow** (Open → In Progress → Fixed → Verified → Closed), **labels/tags**, **affected version** vs **fixed version**. Mate's seven fields are the *minimum*, not the full set. Open thread.
- Triage workflows (who reads bug reports, who decides priority, the bug-grooming meeting) — Mate doesn't address; high senior value. Open thread.
- **Bug reproduction rate** (always vs intermittently) — implicit in "steps to reproduce" but not named. Senior-level concern.
