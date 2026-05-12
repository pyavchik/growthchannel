---
type: topic
tags: [test-design, test-case, conventions, authoring, peer-review]
sources: 0
updated: 2026-05-12
---

# Test Case Authoring Conventions

Field-tested conventions that sit on top of [[concepts/test-case]] — what to do *when* the canonical field list and Mate's "no formal standard for size" leave the author room to drift. These are the rules to apply at authoring time and surface in peer review.

## When this applies

- You are authoring test cases in a tool like [[entities/zephyr|Zephyr]], [[entities/testrail|TestRail]], [[entities/qase|Qase]], etc., where the case is the durable artifact (not just a JS `it(...)` block).
- A suite is being bootstrapped or extended, and naming / coverage-linking patterns aren't yet locked in.
- Senior-author standard: every case is one assertion, independently runnable, traceable to either a requirement or a filed defect.

## Naming convention

```
<SUITE>-<TYPE>-<NN> <Verb phrase> [on <surface>]
```

- **SUITE** — 2–4 letter epic or folder code. `MKT` = marketing site, `KC` = knowledge center, `AUTH` = auth & account, etc. Avoid stamping the product name (the folder already encodes it).
- **TYPE** — 3 letters for the case role:
  - `SMK` — [[concepts/smoke-testing|smoke]] (synthetic, broad/shallow, post-build sentinel)
  - `REG` — [[concepts/regression-testing|regression]] (covers a filed defect or a named risky behavior)
  - `LOG` — login-specific (when login depth merits its own namespace)
  - `BVA`, `EQV`, `DEC`, `STT` — when the design technique *is* the case identity ([[concepts/boundary-value-analysis]], [[concepts/equivalence-class-testing]], [[concepts/decision-table-testing]], [[concepts/state-transition-testing]])
- **NN** — two-digit sequence inside the SUITE+TYPE namespace (`01`..`99`). Restart sequencing per SUITE+TYPE; don't share a global counter.
- **Verb phrase** — present-tense indicative starting with a verb: `Loads`, `Rejects`, `Accepts`, `Returns`, `Redirects`. Self-describing without context.
- **`on <surface>`** — include when ambiguous which surface is under test (`on www.growthchannel.com`, `on /pricing`); omit when the SUITE code already pins it.

Examples:

- `MKT-SMK-01 Loads homepage cleanly on www.growthchannel.com`
- `REG-05 Rejects password below minimum length with policy hint`
- `AUTH-BVA-03 Accepts password at exact minimum length`

Why: the wiki standard *"self-describing"* (Mate, [[sources/mate-academy-test-case-structure]]) under-specifies in practice; teams without a convention drift toward names like *"Test homepage"* or *"Login test 2"* that reveal nothing in a triage view.

## One assertion per case — the practical filter

The wiki rule is *"a test case should fail for exactly one reason"* ([[concepts/test-case]] § Size). The practical heuristic:

> **If the case name needs the word *and*, you have two cases.**

`Sitemap reachable and lists all sections and all URLs alive` ⟶ three cases, not one.

**Acceptable composite**: a single property asserted across N inputs (e.g. *"all section URLs return < 400"* is one assertion across N URLs — fails for one reason: at least one URL is dead).

**Not acceptable**: asserting reachability, completeness, and liveness as three independent properties of one artifact.

When in doubt, split. Two atomic cases are cheaper to maintain than one bundle that has to be rewritten every time the failure mode changes.

## Coverage-link convention (Jira ↔ Zephyr)

Two questions decide the link target on a Zephyr `COVERAGE` link to a Jira issue:

1. **Is this case proactive — covers a requirement or risk with no filed bug?** → Link to the suite epic only (e.g., a Smoke Suite v1 epic, a Regression Suite v1 epic).
2. **Does this case directly correspond to a filed defect?** → **Dual-link**: the suite epic *and* the specific bug.

Why dual-link, not just to the bug:

| Link target | What it tells the reader |
|---|---|
| Suite epic only | "This case is included in cycle X" |
| Specific bug only | "This case is the regression proof for bug Y" |
| **Both** | "Cycle X owns this case; failure of this case is a regression of Y" — full story preserved |

A regression case linked only to its bug loses the cycle/suite context when the bug is closed. A regression case linked only to the suite epic loses the *why this exists* — its provenance.

This is also how to read existing Zephyr coverage to reverse-engineer intent: dual-link = regression-of-known-bug; single-link to suite epic = proactive coverage.

## Steps fidelity

Each step entry has a `description` and an `expectedResult`. Hold to:

- **One action verb in the description.** "Navigate to X" — not "Navigate to X and verify Y" (that mixes action and assertion).
- **One observable outcome in the expectedResult.** What a reader could check by looking at the screen, log, or response.
- **Selector-precise where access permits, generic where it doesn't.** During pre-credential phases (no app login yet), it is acceptable to write selectors as `<sign-in CTA>` or `<the primary form's submit button>` — flag these so they're tightened when access lands.
- **No assumed state from prior steps beyond what the description implies.** If step 4 depends on a value from step 2, restate it in step 4. This protects against partial-execution reading.
- **Match the convention of pre-existing cases in the same suite** unless deliberately changing the pattern. Inconsistent fidelity inside a suite is a peer-review smell.

## Authoring cadence

The wiki workflow ([[concepts/test-case]] § Workflow) names peer review as a best practice but doesn't say *when*. Three cadences observed in practice:

| Cadence | When to use | Tradeoff |
|---|---|---|
| **Per case** | Adversarial domains (auth, payments, telemetry); new suite type; junior or unfamiliar author; high-blast-radius surface | Highest signal, slowest throughput |
| **Per pair** | Same-pattern cases differing only in input (positive/negative twin; on-boundary/off-boundary BVA twin) | Balanced |
| **Per batch (5–10)** | Mature suite, repeated pattern, senior author, low blast radius | Fastest, weakest coverage of authoring drift |

**Default to per case when the suite is new.** Promote to per pair after 2–3 cases set the pattern; promote to per batch only after a reviewer has confirmed the suite-shape is stable.

The risk per-batch hides: subtle drift (selector convention, label vocabulary, priority calibration) compounds across the batch before anyone catches it. Per-case review trades throughput for the cheaper authoring-correction phase.

## Anti-patterns to surface in review

Beyond the two Mate names ([[concepts/test-case]] § Anti-patterns: inter-case dependency, over-detailing):

- **Smoke that's actually regression.** Smoke proves the build is *testable* — a sentinel for "did anything obvious break." If a case's *primary value* is "catches the specific bug from Q1," it's regression. Mis-classifying as smoke pollutes the smoke pass-rate signal and over-broadens what gets re-run on every build.
- **Regression with no bug reference.** A regression case without a filed defect *or* a named risk is either really a smoke/feature case mislabeled, or speculative coverage that should be promoted to a named requirement and linked accordingly. *"Just in case"* is not provenance.
- **Steps that paraphrase the title.** If step 1 says *"Navigate to the homepage"* and the title says *"Homepage loads cleanly,"* check that step 1 isn't just the title rephrased. It should pin down the specific action: *"Navigate to https://www.growthchannel.com from a fresh browser context with no cookies and no extensions."*
- **Mixing technique and role in the name.** `SMK-BVA-01` is incoherent — smoke is a role, BVA is a technique. Pick the dimension that's the case's identity. (Smoke cases use techniques but their identity is the role.)
- **Priority calibrated to scenario type alone, ignoring risk.** Mate's heuristic (positive = Critical) is a default. In security-adjacent contexts (auth, payments, telemetry pixel scoping bugs), negative cases routinely deserve High/Critical via [[concepts/risk-based-testing|risk-based]] override. See the priority note on [[concepts/test-case]].

## Cross-references

- [[concepts/test-case]] — the 11 canonical fields, Mate's anti-patterns, the priority heuristic.
- [[concepts/test-suite]] — how cases compose; suite-naming aligns with the SUITE code above.
- [[concepts/regression-testing]], [[concepts/smoke-testing]] — what each role's cases cover.
- [[concepts/risk-based-testing]] — the priority-override path for security/auth/payments.
- [[topics/marketing-site-audit-recipe]] — sibling recipe whose findings become regression cases following these conventions.
- [[topics/qa-process-bootstrap-startup]] — when these conventions are first set (Step 4: smoke suite).

## Open threads

- A worked example: take one finding from the marketing-site audit and walk it through name → split-or-keep decision → coverage link → steps. Would make the conventions concrete.
- Per-tool quirks: Zephyr lets dual-link via two `COVERAGE` rows; TestRail does it via a custom field. Worth a per-tool table when those mappings are confirmed by usage.
- Automation-status field interaction: how `automated` as a label vs. `Automation Status: Automated` as a Mate-canonical field should reconcile in tools where both exist.
