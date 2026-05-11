---
type: concept
tags: [fundamentals, testing-types, change-related]
sources: 1
updated: 2026-05-09
---

# Change-Related Testing

Axis that classifies tests by **their relationship to a code change**. Axis 5 of [[testing-types]]. ([[sources/mate-academy-related-to-changes]])

Four types form an ordered pipeline applied to each new build:

| Type | Purpose | When | Page |
|---|---|---|---|
| [[smoke-testing]] | Is the build stable enough to be worth testing? | First, on every build | [[smoke-testing]] |
| [[sanity-testing]] | Does the specific area we changed work? | After smoke, before regression | [[sanity-testing]] |
| [[regression-testing]] | Did the change break anything previously working? | After sanity | [[regression-testing]] |
| [[retesting]] | Is this *one* fixed bug actually fixed? | Whenever a bug is fixed | [[retesting]] |

## The pipeline

```
new build → smoke → sanity → regression
                                  ↓
                          (bug found, fixed)
                                  ↓
                              retesting
```

In a healthy CI/CD pipeline, smoke and a curated regression subset run on every commit. Sanity runs against the area touched by a change. Full regression runs on a slower cadence (nightly, pre-release). Retesting runs whenever a fix is checked in.

## Why this axis matters separately

These four sit on a different axis from [[testing-levels|levels]] (unit/integration/system) and [[test-scenarios|scenarios]] (positive/negative). A regression test can be a unit test or an E2E test; a smoke test can be positive or negative. The "relative to changes" axis is about *when and why* you run a test, not *what* it tests.

## Related

- [[testing-types]] — parent umbrella; this is axis 5.
- [[smoke-testing]], [[sanity-testing]], [[regression-testing]], [[retesting]]
