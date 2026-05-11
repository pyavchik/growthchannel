---
type: source
tags: [interview, fundamentals, mate-academy, bug-report]
url: https://mate.academy/en/study/qa/qa-manual/qa-bug-reports-in-details?learnItemsFilter=Theory&section=theory&theoryId=3885
ingested: 2026-05-09
---

# Mate Academy — Bug Report Fields (theory)

First theory page of the **Bug Reports in details** lesson — Mate Academy's deep-dive sequel to the introductory bug-report lesson. Sidebar shows: Bug Report Fields (this page), Priority & Severity, Bug Lifecycle, Summary, Useful Links, Tech-Check Questions.

## Restated: must-have fields

Same seven as the intro lesson:

- Title and summary
- Environment
- Steps to reproduce
- Expected result
- Actual result
- Visual proof (screenshots, videos, text)
- Severity and priority

## NEW: Environment sub-fields

Mate now decomposes "Environment" into the conditions that affect reproduction:

- **Device type** — computer or mobile.
- **Operating system** — type and version.
- **Account used** — important when the system has roles/permissions. Examples given: a QA student can only access a QA course; an item description can only be edited by a moderator.
- **App version** — *not* "latest version" or "app store version" (because some bugs are version-specific, and the version is hard to look up later).

## NEW: Quality guidance for Steps to Reproduce

> Before creating a bug report, we must narrow down the bug's location, identify the conditions under which it reproduces, and describe the **shortest path** to reproduce the bug with step-by-step instructions.

> Unrelated actions should be included, too, like specifying if a user needs to be logged in, or subscribed, for the bug to manifest.

Example formatting:

```
1. Go to the Cart page
2. Click the 'Checkout' button
3. Fill the 'Shipping Details' form
```

## NEW: Quality guidance for Expected / Actual

- **Expected result**: aim beyond *"the application shouldn't crash."* Be specific about what the user thought would happen.
- **Actual result**: pinpoint the issue. *"The button does not work as expected"* is not helpful. *"The button closes the program across various platforms, OS versions, or screen sizes"* is.

> 💡 "Nothing happens" isn't only a bad summary, but also a bad "actual result".

## NEW: Other fields that may be needed

This is the part that resolves a known open thread on [[concepts/bug-report]]. Three additional fields:

### Reproducibility rate

How consistently the bug reproduces from the steps. Expressed as:

- **Percentage** — 100%, 70%, etc.
- **Ratio** — 10/10, 7/10.

> Aim for 100% reproducibility when accurately localized.

A non-100% rate signals the steps are missing a hidden precondition or the bug is timing/state-dependent.

### Precondition

Conditions that must hold *before* the steps run. Examples:

- The user must be logged in.
- There must be items in the shopping cart.
- The account must have a paid subscription.

Listing these separately keeps the Steps section short and pure-execution.

### Version

> We should always verify whether we're testing the app's latest release. For web testing, we should clear the cache to prevent outdated data from affecting the results.

(Overlaps with the *App version* sub-field of Environment — Mate emphasizes it twice because version mismatches cause a disproportionate share of "can't reproduce" reports.)

## Quotes worth keeping

> "Nothing happens" isn't only a bad summary, but also a bad "actual result".

> Aim for 100% reproducibility when accurately localized.

> Simply writing "latest version" or "app store version" won't be helpful since some bugs are version-specific, and it's difficult to find the app version when searching the store later.

## Open questions / gaps to chase

- **Reproducibility rate** as a metric is itself worth a section: low rates correlate with race conditions and state-dependent bugs (which the wiki's [[concepts/bug-categories]] page lists as a category Mate doesn't formalize). Worth flagging.
- **Network conditions** missing from Environment — speed, latency, online/offline. Modern apps care a lot. Open thread.
- **Locale / language settings** missing from Environment — relevant when a bug is locale-specific. See [[concepts/localization-testing]].
- **Browser version + viewport size** missing from Environment — these are routine in web bug reports.
- The page is silent on **screenshot/video best practices** (annotations, full-screen vs cropped, recording length). Visual proof is mentioned but not detailed.
