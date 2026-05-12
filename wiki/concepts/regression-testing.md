---
type: concept
tags: [fundamentals, testing-types, change-related]
sources: 1
updated: 2026-05-12
---

# Regression Testing

Re-running already-executed tests after a change to confirm that **previously working features still work**. ([[sources/mate-academy-related-to-changes]])

> Confirms that a recent program or code change has not adversely affected existing features. A full or partial selection of already executed test cases re-executed to ensure existing functionalities work fine.

The whole point: a fix or a new feature can break something far away in the code. Regression catches that.

## Full vs partial regression

> The number of tests in regression suite depends on the available tests. If there are many tests — only those tests that relate to the change module are executed, or those with the highest priority. ([[sources/mate-academy-related-to-changes]])

In practice:

- **Full regression** — every regression test runs. Reserved for major releases, big refactors, or scheduled cadence (nightly, pre-release).
- **Partial / impact-based regression** — only tests touching the changed module run. Cheaper and faster; standard for per-commit CI.
- **Risk-based regression** — only the highest-priority tests run, regardless of where the change was. Used when the suite is too large for full and the change is too cross-cutting for impact-based.

## The regression suite curation problem

A live regression suite grows monotonically — every new feature adds tests, but tests rarely get retired. Senior judgment lives here:

- Which tests still test something that *can* fail?
- Which tests are slow, flaky, or duplicate of others?
- Which areas of the product have outsized regression risk and deserve more coverage?

A 30-minute suite that catches 95% of regressions is more valuable than a 4-hour suite that catches 99% — because the 30-minute suite actually runs on every commit, while the 4-hour suite gets bypassed.

(Mate Academy doesn't address curation; flagged as an open thread.)

## Vs retesting

[[retesting]] re-runs **the one test** that exposed a specific bug, against the fix.
Regression re-runs **previously passing tests**, looking for new failures.

They serve different purposes and are commonly confused.

## "Add a regression test for every bug we find" — when this rule helps and when it hurts

A common piece of QA advice: every bug that is filed should produce a regression test, so the bug can't silently come back. The conventional rationale:

- A bug found in production means the test suite *didn't catch it* — a coverage gap by definition.
- Adding a test closes the gap; without it, the same bug could regress with no visible signal.
- The test suite compounds with team knowledge instead of fading when people leave.

This is the version you'll hear in interviews and ISTQB-style training. It's not wrong, but applying it mechanically produces a worse outcome than the rule suggests. The senior version of the rule is more nuanced:

### Decide per bug, not per rule

For every fixed bug, the question is *"does this earn a permanent regression test, and if so, at what scope?"* Not every yes.

| Signal | Lean toward adding a test | Lean toward skipping |
|---|---|---|
| Surface | High-risk (auth, payments, data correctness, security) | Low-risk (copy typo, one-off CMS misconfig, retired feature) |
| Class | A bug *class* you've seen before in this area | A genuinely one-off mistake unlikely to recur |
| Cost to maintain | Cheap, deterministic, fast | Flaky, selector-fragile, slow, environment-dependent |
| Test scope you can write | A test that exercises *the feature broadly* | A test that only checks *the specific symptom* |
| Detection lead time | The bug stayed hidden because nothing was watching | The bug was caught quickly by an existing check |

The fail mode of the conventional rule is **test-suite bloat**: hundreds of narrow, specific tests added mechanically, each tightly coupled to the exact shape of one historical bug. They cost forever to maintain and rarely catch the *next* bug in the same area, because the next bug looks different.

### Test the feature, not the bug shape

When you do add a regression test, prefer to broaden it. *"GROW-14 — contact map throws NaN longitude"* should not produce a test asserting "the JS doesn't throw `setCenter: lng NaN`". It should produce a test asserting "the contact page renders a working map with a marker." The broader assertion catches the original NaN bug *and* the next failure mode in the same area (wrong center, missing marker, slow load).

This is also why a bug report's [[bug-report|Expected result]] field matters: the expected behavior is the assertion the test should encode.

### Locator drift: when a regression spec silently stops asserting

A regression spec can silently *stop checking the bug* without anyone noticing. The pattern:

1. The spec uses a locator that depends on a surface property — visible link text, an element's CSS class, a button's `aria-label`.
2. That property changes in a routine page refresh (copy edit, redesign, marketing rewrite). The bug itself didn't change; only its surface did.
3. The locator no longer matches. Code in the spec that says "if the element isn't found, skip this case" returns *skipped* — looks safe in the report, isn't.
4. The bug is now live in production AND has zero coverage. The regression suite advertises green/skipped; reality is red.

This is a worse outcome than no spec at all. A missing spec is a known gap; a silently non-asserting spec is a *false sense of safety*.

The cure has two parts:

- **Match the bug's actual signal, not its surface.** For each bug, ask: "what's the minimal stable property that defines this bug existing?" Usually it's something structural — an href pattern, an HTTP status, a network request to a specific host, a DOM attribute the framework owns — not the visible copy a marketer can rewrite on Tuesday. Surface assertions belong in copy/i18n tests, not regression specs.
- **Treat "locator found nothing" as an assertion, not a skip.** If the bug was *"this CTA links to a 404"*, the spec should pass when no such CTA exists at all (link removed = a valid fix per the bug's *Expected result*), but the decision to pass should be explicit and intentional in the spec — not the side-effect of a defensive `test.skip` written for a different reason.

Worked example: a regression spec for *"three demo-request pages link to a deleted help article"* was originally written to find the link by its visible CTA text. The CTA text didn't match (the bug's source page used different wording from the bug filer's prose), the spec's `skip` guard fired, and the bug remained live in production for the lifetime of the spec. Rewritten to match by **href pattern** (the property the bug report actually pinned down), the spec immediately failed red — the bug had been live the whole time.

The general principle: **the right locator for a regression spec is the property whose unchanged presence *is* the bug.** Anything more fragile is a false-negative waiting to happen.

### When a regression test isn't the right artifact

For some classes of bugs, a regression test isn't even the right durable safeguard:

- **Content / config errors** (stale copyright year, wrong link in a CMS): a synthetic site-audit or content-lint check covers a *class* of these without test-per-incident proliferation.
- **Third-party integration decay** (a tracking pixel stops working, a partner endpoint moves): a synthetic monitoring check is a better fit than an in-suite regression test.
- **Performance regressions**: a perf benchmark suite or budget assertion in CI; not the same artifact as a functional regression test.

### The honest answer

The conventional rule survives because it's better than the alternative ("don't bother"). But the senior practice is closer to: **every fixed bug produces a triage decision — add a focused regression test, broaden coverage of the feature, add a synthetic check, or accept the risk — and the decision is recorded as part of closing the bug.** The artifact follows the decision, not the rule.

## Related

- [[change-related-testing]] — parent axis.
- [[retesting]] — distinct but often confused.
- [[smoke-testing]], [[sanity-testing]] — both run before regression.
- [[test-case]], [[test-suite]] — the regression suite is the canonical large [[test-suite]].
- [[testing-types]] — grandparent umbrella.

## Open threads

- Regression suite curation as a senior skill — needs a real source.
- Test selection algorithms (test impact analysis, change-based test selection in modern CI) — Mate doesn't mention; worth its own page when a tooling source is ingested.
