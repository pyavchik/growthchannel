---
type: concept
tags: [fundamentals, bug-report, artifact, communication]
sources: 3
updated: 2026-05-09
---

# Bug Report

A structured document that captures a defect so a developer can reproduce, fix, and verify it. Bug reports are one of the primary outputs of [[software-testing|testing]] — the artifact that turns "I saw something broken" into "here is the fix to ship." ([[sources/mate-academy-bug-reports-structure]])

## Pre-report checklist

Three questions to answer *before* writing:

- **What happened?** — describe the issue.
- **Where did it happen?** — exact location, page, environment.
- **When did it happen?** — actions leading to the error.

If you can't answer those, you're not ready to file. Half-filed bug reports waste more time than they save.

## Two report styles

| Style | Description | Example |
|---|---|---|
| **Descriptive** | States the issue, doesn't suggest a fix | "The *Show Password* button on the login page does not function." |
| **Prescriptive** | States the issue *and* suggests a remedy | "Replace the checkboxes with radio buttons on the gender selection in the registration form." |

In practice: **default to descriptive**. Prescriptive reports overstep — the developer has more context on the right fix. Use prescriptive only when you're confident in the remedy or when the fix is obvious (e.g., a typo, a config value).

## Seven essential fields (in order)

> Any bug report must include the following fields, in this order. ([[sources/mate-academy-bug-reports-structure]])

| # | Field | What it captures |
|---|---|---|
| 1 | **Title / Summary** | Concise description: the error, its location, the conditions. No fluff that doesn't help reproduce. |
| 2 | **Environment** | Conditions that affect reproduction (see breakdown below). |
| 3 | **Steps to reproduce** | Numbered, deterministic steps — *shortest* reliable path. |
| 4 | **Expected result** | What should have happened — be specific, not just "shouldn't crash." |
| 5 | **Actual result** | What actually happened — pinpoint the issue. |
| 6 | **Visual proof** | Screenshots for simple visual defects, videos for complex flows, logs for backend issues. |
| 7 | **Severity / Priority** | Importance and urgency. *(See the senior-level note below.)* |

### Environment — what to record

> Environment is all conditions that can impact bug reproduction. ([[sources/mate-academy-bug-report-fields]])

- **Device type** — computer / mobile / tablet.
- **Operating system** — type *and* version.
- **Account used** — when permissions matter (admin vs user, free vs paid, role-specific access).
- **App version** — concrete version number. *Not* "latest" or "app store version"; some bugs are version-specific, and the version becomes hard to look up later.

(Common additions worth capturing too, even if Mate doesn't list them: browser + viewport for web, network condition, locale/language. See open threads.)

### Steps to reproduce — quality bar

> Narrow down the bug's location, identify the conditions under which it reproduces, and describe the **shortest path** to reproduce. ([[sources/mate-academy-bug-report-fields]])

Include necessary preconditions (logged in, subscribed, has items in cart) — see the **Precondition** field below.

Format:

```
1. Go to the Cart page
2. Click the 'Checkout' button
3. Fill the 'Shipping Details' form
```

### Expected & Actual — be specific

- **Expected**: aim beyond "the application shouldn't crash." Describe what the user thought would happen.
- **Actual**: pinpoint the issue. Bad: *"The button does not work as expected."* Good: *"The button closes the program across various platforms, OS versions, or screen sizes."*

> 💡 "Nothing happens" isn't only a bad summary, but also a bad "actual result". ([[sources/mate-academy-bug-report-fields]])

## Key guidelines

- **Clarity over English.** A grammatically broken but unambiguous report is better than polished prose that obscures the issue.
- **Keep it short.** Concise reports save time. Engineers read fast.
- **One issue per report.** Don't bundle unrelated bugs — each should be triageable, prioritizable, and assignable independently.

## Severity vs Priority

Two **independent** axes for triage. The intro lesson lumped them into one field; the *Bug Reports in details* lesson treats them separately, with separate scales and separate owners.

- **Severity** — technical impact, set by the tester. Mate's 4-level scale: S1 Critical / S2 Major / S3 Moderate / S4 Minor.
- **Priority** — business urgency, set by the product owner / triage. Mate's 3-level scale: P1 High (sometimes P0) / P2 Medium / P3 Low.

A bug can be high on one axis and low on the other (e.g., a 50,000-char search input that hangs the system: high severity, low priority because almost no one hits it). Confusing the two is a junior tell.

See [[severity-and-priority]] for the full breakdown — scales, ownership, examples, alternative scales, and senior nuance.

## Additional fields that may be needed

Beyond the seven essentials, the *Bug Reports in details* lesson surfaces three more fields that are common in real bug trackers ([[sources/mate-academy-bug-report-fields]]):

### Reproducibility rate

How consistently the bug reproduces from your steps. Format:

- **Percentage** — `100%`, `70%`.
- **Ratio** — `10/10`, `7/10`.

> Aim for 100% reproducibility when accurately localized. ([[sources/mate-academy-bug-report-fields]])

A non-100% rate signals either missing preconditions or a state/timing-dependent bug ([[bug-categories|race condition]]).

### Precondition

Conditions that must hold *before* the steps run. Examples: "user is logged in," "cart contains items," "account has a paid subscription." Listing these separately keeps Steps short and pure-execution.

### Version

Always verify you're testing the latest release. For web testing, **clear the cache** to prevent outdated data from confounding the result. (Overlaps with App version in Environment — emphasized twice because version mismatch is a top cause of "can't reproduce" reports.)

## Lifecycle

Bug reports move through a state machine: **New → Assigned → Open → In Progress → Fixed → Retest → Closed** (with rejection and "can't reproduce" branches off Open). See [[bug-lifecycle]] for the full state diagram, the "can't reproduce" troubleshooting protocol, and per-tracker variations.

## Still missing — open threads

- **Bug ID**, **reporter / assignee** — basic tracker metadata, every system has them.
- **Labels / tags / component** — taxonomy on top of categories.
- **Affected version vs fixed version** — version diffing.
- **Network condition, browser + viewport, locale** — environment fields Mate omits but that matter for reproducible web bugs.
- **Triage workflow** — the operational layer (who reads incoming bug reports, when, with whom, how priority is decided) where most senior QA work happens.

## Related

- [[software-testing]] — bug reports are one of testing's primary outputs (along with testing reports and feedback).
- [[test-engineer]] — writing high-quality bug reports is core to the role.
- [[stakeholder]] — bug reports communicate to stakeholders (developers, product owners, managers).
- [[retesting]] — retesting closes the loop: a bug report is filed → fixed → retested → closed.
- [[bug-categories]] — classification by functional / non-functional / sub-types; shapes triage and routing.
- [[bug-lifecycle]] — the state machine bugs flow through from New to Closed.
- [[severity-and-priority]] — the two independent triage axes.
- [[ui-elements-glossary]] — vocabulary for describing UI elements precisely in bug reports.
- [[entities/iso-9126]] — formal definition of *defect* vs *nonconformity*.
- [[entities/jira]], [[entities/azure-devops]], [[entities/clickup]] — common bug-tracking tools.

## Open threads

- The error / defect / failure taxonomy (the formal QA terminology distinguishing the human error, the latent defect, and the observable failure) — Mate doesn't formalize. Worth its own page when sourced.
- Bug-tracking tools (Jira, Linear, GitHub Issues, Bugzilla) — Mate doesn't name any. Future entity pages.
