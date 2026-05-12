---
type: topic
tags: [automation, playwright, regression, synthetics, recipe]
sources: 0
updated: 2026-05-12
---

# Playwright suite, tiered for a startup with deferred app auth

A recipe for the first QA hire to design a Playwright automation suite when *part* of the product surface is unreachable — most commonly because a test account on the authenticated app hasn't been provisioned yet. The shape: three tiers separated by what unblocks each one, written so the deferred tier has a real seam waiting for it rather than being a future rewrite.

## When this applies

- You own QA at a startup that has a public marketing site **and** an authenticated app. ([[topics/qa-process-bootstrap-startup]])
- The marketing site is fully reachable today; the app needs credentials you don't yet have.
- A backlog of bugs has been filed from manual + audit work ([[topics/marketing-site-audit-recipe]]) and you want them not to recur.
- You've decided that "no automation until everything is ready" is the wrong call — partial automation today beats perfect automation in three months.

This is the "make the suite useful immediately while leaving the door open" shape. The alternative — wait for auth, then build everything — defers value indefinitely and tends to produce a more brittle suite, because the synthetics layer never gets the design attention it deserves.

## Why this works

1. **The marketing site is the cheapest place to make automation pay off.** No auth, deterministic URLs, public surface — every bug found is fileable without follow-up questions. The audit recipe surfaces these bugs; this recipe turns them into asserting tests.
2. **Bug-regression specs are 1:1 with Jira tickets.** Each filed bug becomes a named spec that asserts "this cannot recur." The spec name *is* the ticket reference; on failure, triage is one click. ([[concepts/regression-testing]])
3. **The deferred tier is a scaffolded seam, not a TODO.** When the test account arrives, you wire an existing fixture rather than redesigning the suite.
4. **`@playwright/test` is the multiplier.** Parallelism, retries, trace-on-failure, HTML reporter, and CI integration come free. You write specs; you don't build harness.

## The three tiers

| Tier | What it covers | Unblock condition | Failure semantics |
|---|---|---|---|
| **A. Synthetics** | Every public page — console errors, network failures, mixed content, SEO hygiene, link rot | None (build now) | Soft-assert: collect *all* findings per page, don't stop at first |
| **B. Bug-regression** | One spec per filed Jira bug, asserting it cannot recur | None (build now, one per filed bug) | Hard-assert: any failure is a true regression and breaks CI |
| **C. App (authenticated)** | Smoke + critical-path flows behind login | Test account provisioned | Hard-assert, with auth fixture and storage state |

The split matters: synthetics tolerate noise (the site has lots of legitimate not-our-bug events), regression doesn't. Conflating the two means either drowning in flake or shipping bugs.

## Tier A — Synthetics: turning captures into assertions

The audit recipe produces a JSON of findings. The synthetics tier promotes that workflow into specs that *fail* on findings. Key design moves:

### Use `expect.soft` for per-page audits

A synthetics run for one page might surface five issues: a console error, a 4xx pixel, a missing canonical, a stale title, a mixed-content asset. With hard assertions, the test stops at the first; you re-run, fix, re-run, repeat. With `expect.soft`, you get the full list in one report. Audit-style tests want *coverage*, not first-failure short-circuit.

```ts
expect.soft(consoleErrors, 'no console errors').toEqual([]);
expect.soft(networkFails.filter(notAllowlisted), 'no failing requests').toEqual([]);
expect.soft(canonical, 'page has canonical link').not.toBeNull();
```

### Link-check via `request` fixture, not `page.goto`

The BFS link crawl that the audit recipe describes should use Playwright's `request` API, not browser navigation. Two orders of magnitude faster, no JS engine warm-up, and the only signal you need (HTTP status) is what `request.head()` returns.

Browser navigation is reserved for what only the browser can see: JS execution, CORS, mixed content, layout.

### Avoid `waitForTimeout` — the script-style anti-pattern

The original audit scripts use `await page.waitForTimeout(2000)` to "let deferred errors land." This is a Playwright anti-pattern (slow + flaky). Replace with explicit conditions:

- `await page.waitForLoadState('networkidle')` — finished requesting
- `await expect.poll(() => collected.length).toBeGreaterThan(0)` — actually saw what we expected
- For genuinely async telemetry, a *short* timeout with a clear comment is acceptable; treat it as technical debt

### Noise allowlist as a single source of truth

The recipe's "suppress known noise" step (ad-blockers, ORB, chrome extensions, 103 Early Hints) becomes a code module. Every entry carries a one-line comment with *why it's allowlisted*. This is the difference between a maintainable suite and a black box.

```ts
export const networkNoise = [
  /^chrome-extension:\/\//,        // browser extension noise, not page bugs
  /ERR_BLOCKED_BY_ORB/,            // Chrome ORB on legit cross-origin sync, not our bug
  /doubleclick\.net.*\/ads/,       // third-party ads, intentionally ad-blocker-eaten
  // Add a new entry here ONLY with a comment justifying it.
];
```

A growing allowlist with no comments is a smell; review periodically.

## Tier B — Bug-regression: one spec per Jira ticket

The naming convention is the convention. Each spec file:

- Named `<ticket>-<short-symptom>.spec.ts` (e.g., `grow-14-contact-map-blank.spec.ts`).
- Opens with a header comment: ticket link, severity, original symptom, what specifically must be true for "fixed."
- Asserts the *minimum* condition for the bug to be considered un-fixed. Not the full feature — just the regression.
- Uses hard assertions (`expect`, not `expect.soft`). Any failure = a regression that broke something the fix was supposed to protect.

Why 1:1 with Jira:

- **Traceability**: failure → spec name → ticket → context. No detective work.
- **Closes the loop the bug template opens**: the bug-report visual proof is the spec's reference; the spec replaces "test case per bug" with code. ([[concepts/bug-report]])
- **Easy to retire**: when a bug is permanently fixed and the fix is covered by Tier A's synthetics, the spec can be dropped without losing coverage. The ticket history records the reason.

### What to assert

Choose assertions that fail *only* when the original bug returns. A copyright-year bug:

- ❌ `expect(footer).toContain('© 2026')` — breaks every January
- ✅ `expect(currentCopyrightYear()).toBeGreaterThanOrEqual(new Date().getFullYear())`

A "broken link" bug:

- ❌ `expect(page.url()).not.toContain('/old-home')` — fragile to URL changes
- ✅ Fetch the link's `href`, follow redirects, assert final status `< 400`

The right assertion is the one a year from now still flags exactly the original symptom and nothing else.

## Tier C — Authenticated app: scaffold the seam, leave it empty

Don't write tests. Don't fake auth. Don't put a single skipped spec in. Do put:

- `tests/app/README.md` explaining what unblocks this tier and what the contract for the auth fixture is.
- `fixtures/auth.fixture.ts` as a stub with the signature the future tests will use (`test.extend<{ authedPage: Page }>(...)`), throwing a clear "not yet configured" error if invoked.
- The Playwright `projects` config entry, commented out or marked `testIgnore: '**/*'`, so the wiring is *recognizable* when the test account ships.

When the credentials arrive, the first authenticated test is a 10-line PR, not a refactor.

## Repo layout

```
playwright.config.ts            base config; projects for synthetics, regression, app(deferred)
tests/
  synthetics/                   per-section audits, soft-asserted
  regression/                   per-bug specs, hard-asserted
  app/                          README + auth fixture stub (deferred tier)
fixtures/
  audit-collectors.ts           console/network/mixedContent listeners (extracted from ad-hoc scripts)
  noise-allowlist.ts            allowlisted patterns + comments
  url-inventory.ts              master URL list, section-grouped
  auth.fixture.ts               stubbed authedPage fixture
scripts/                        ad-hoc one-off audit scripts kept; suite is the production tool
tests/README.md                 quickstart for the suite operator
```

The fixtures aren't there to be clever — they exist so each spec stays declarative. `audit-collectors.ts` is the place every spec gets identical capture semantics; `url-inventory.ts` is the place every spec finds URLs. New specs read more like configuration than orchestration.

## CI cadence

| Tier | Trigger | Why |
|---|---|---|
| Synthetics | Daily cron + on-demand | Catches decay (link rot, third-party drift, content rot); daily is the right granularity |
| Regression | Every push to main + nightly safety run | These are real regressions, not site decay; treat as build gate |
| App | TBD | Defer wiring until tests exist |

Output the HTML report as a build artifact, traces-on-failure, and (eventually) a Slack or Jira hook from the JSON output. The reporter is the QA dashboard for free.

## Reporting and triage

Output the HTML report as a build artifact; for richer triage, layer Allure (or equivalent) on top. The choice isn't either/or — they answer different questions:

| Reporter | Strength | Use |
|---|---|---|
| Playwright HTML | Fast, native, no extra deps | Day-to-day local triage |
| Allure | Severity / Jira-link / owner metadata, history correlation, behaviors-vs-suites grouping | CI artifact, archival, cross-run trends |

### Test parameters > step-title overrides

Playwright's `page.goto()` step title shows the path *relative to baseURL* — `Navigate to "/"` regardless of whether you passed `/` or the fully-qualified URL. This is hard-wired and not configurable. For single-domain suites it's fine; for **multi-domain** suites (production + legacy + staging) it's actively ambiguous because the report can't tell you which environment was tested.

The idiomatic fix: record the full URL as a **test parameter**, not in the step title:

```ts
await allure.parameter('url', target);
await allure.parameter('environment', classifyEnvironment(target));
await page.goto(target, { ... });
```

The chip appears at the top of the test card alongside `Project`, which is where readers look for inputs. The step list still says `Navigate to "/"`; the parameter chip says `url: https://prod.example.com/` and `environment: production`. Wrap this in a `navigate(page, url, opts)` helper so it's one line per spec.

### Metadata fixtures, not per-test boilerplate

Per-test metadata (epic, feature, story, severity, Jira link, owner) belongs in a fixture, not at the top of every spec. The pattern:

- A `tagRegression({ jira, severity, feature, story })` helper that calls `allure.epic / .feature / .story / .severity / .issue / .tag / .owner` in a `test.beforeEach`.
- A `tagSynthetics({ feature })` helper for the monitoring tier.
- Specs call the helper once at file scope; every test in the file inherits.

This keeps individual spec files focused on the assertion, not the labelling. Renaming an epic is one line of code, not 13.

### Allure `issue()` signature

When you wire Jira links via `allure.issue(...)`, **the first arg is the URL, the second is the display name** — `(url, name?)`, not `(name, url)` as the analogy with most libraries suggests. Getting this backwards makes the report render the ticket id (`GROW-13`) as the link's href, so clicks resolve as a relative URL on the Allure host (`http://<allure>/GROW-13`) instead of jumping to Jira. The first time you see this it costs a confused half-hour.

### CLI flags that replace, not append

Playwright's `--reporter=<name>` CLI flag **replaces the reporter array in your config**, it doesn't append to it. Pass `--reporter=list` and you've just disabled every other reporter (including Allure, the JSON dump, and anything else you set up) for that run. The default `list` reporter is already the first entry in most configs, so the flag is rarely useful — and usually a footgun. Treat it the same as any other config override: scope it intentionally, not casually.

### Default video off, retain on failure

`video: 'retain-on-failure'` adds a webm clip to every failing test for ~free at storage cost. For multi-second async failures (a CTA that should appear, doesn't), video is the artifact that finally explains what the test "saw" — much more actionable than a single screenshot. Set it to `'off'` only if storage is genuinely a constraint.

## Senior gotchas

- **Synthetics should be soft-asserted, regression should be hard-asserted.** Conflating the two is the most common design mistake: hard-asserted synthetics flake constantly; soft-asserted regression silently lets bugs back through.
- **`waitForTimeout` is debt.** Every instance of it should have a comment justifying why no explicit wait exists. New tests should not introduce it.
- **The allowlist will grow. Comment every entry.** An uncommented suppression is a future false-negative.
- **Link-check via `request`, not `page.goto`.** The latter is 50× slower; you only need it for JS/CORS/layout.
- **Don't trace-on-pass.** `trace: 'retain-on-failure'` (or `on-first-retry`) — traces are heavy artifacts, useful only on failure.
- **Workers cap matters on marketing sites.** Default `workers: undefined` will spawn one per CPU and may trip WAF rate-limits. Pin to 4–6 for public-site synthetics.
- **A regression spec that never fails was always passing — or never asserting.** Periodically temporarily-revert the fix and rerun the spec to verify it would catch the regression. (Or write the spec *before* the fix lands, which is the proper TDD-shaped flow.)
- **The Jira-ID naming convention is non-negotiable once it starts.** Renaming a regression spec to a non-Jira-ID name severs traceability silently. CI lint catching `[^a-z]\d` in `regression/` filenames is a worthwhile guard.

## What this recipe doesn't cover

- **Lighthouse / Core Web Vitals** — a sibling tier; runs less often, has its own thresholds.
- **Accessibility (a11y)** — axe-core integration is a sibling fixture; its findings need their own triage taxonomy.
- **Load / performance** — k6 or JMeter; out of scope for product-correctness automation.
- **Visual regression** — Playwright's `toHaveScreenshot` is viable but has its own brittleness story; add as a fourth tier when there's a visual-regression budget.
- **Auto-filing Jira tickets from CI** — an attractive idea, but its own design problem (dedup, severity inference, ownership routing). Open thread.

## Related

- [[topics/marketing-site-audit-recipe]] — the audit recipe that produces the findings this suite asserts on. Tier A is the productization of that recipe.
- [[topics/qa-process-bootstrap-startup]] — where this initiative fits in the first-QA-hire arc (step 5: codify automation once smoke is stable).
- [[concepts/regression-testing]] — the principle Tier B operationalizes (one test per fixed bug, asserts the fix holds).
- [[concepts/smoke-testing]] — Tier A's daily run is the automated smoke for the public site.
- [[concepts/bug-report]] — the artifact each Tier B spec is downstream of; the bug's reproduction *is* the spec's assertion.
- [[entities/playwright]] — the tool.

## Open threads

- Auto-filing from CI to Jira — design problem in its own right.
- Visual regression as a fourth tier.
- A test-stability dashboard (flake rate per spec) — early-warning for allowlist drift.
- A pre-commit lint that enforces Jira-ID spec naming in `regression/`.
