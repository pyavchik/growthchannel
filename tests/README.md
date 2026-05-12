# Growth Channel — Playwright suite

Tiered automation for Growth Channel. Methodology: `wiki/topics/playwright-suite-tiered.md`. Operational plan: [QA Automation Initiative v1](https://bestrpricecomua.atlassian.net/wiki/spaces/GCQA/pages/720898) in Confluence.

## Install

```sh
npm install
npx playwright install --with-deps chromium
```

Chromium-only by default — cross-browser coverage is added per-component when traffic data justifies it (per QA Strategy v1). Allure also requires **Java 11+** on PATH (already present on dev/CI machines).

## Run

```sh
npm test                      # everything
npm run test:synthetics       # Tier A: Live Site Monitoring (soft-asserted audits)
npm run test:regression       # Tier B: per-Jira-bug regression specs
npm run test:headed           # any of the above, with a visible browser
npm run report                # open the Playwright HTML report
```

Run a single spec:

```sh
npx playwright test tests/regression/marketing/grow-13-stale-copyright.spec.ts
```

> **Don't pass `--reporter=list` from the CLI.** It replaces the reporter array in `playwright.config.ts`, which disables the Allure (and JSON) reporter for that run. The default `list` is already the first reporter in the config.

## Allure report

Every test run emits to `allure-results/`; failed tests get a **screenshot + video + trace + error-context** attached, plus per-spec metadata (Jira link, severity, feature/story, owner).

```sh
npm test                       # populates allure-results/
npm run allure:generate        # build static report at allure-report/
npm run allure:open            # open allure-report/ in browser

# Or, one-shot ephemeral server (no static report retained):
npm run allure:serve
```

The report has three useful trees:

| Tree | What you see |
|---|---|
| **Behaviors** | Grouped by Epic → Feature → Story (e.g., *Marketing Site Regression → Footer / Legal → Stale copyright year*) |
| **Suites** | Grouped by spec file structure |
| **Categories** | Auto-grouped by failure type (defect / broken / etc.) |

Severity filter maps Growth Channel's S1–S4 (per QA Strategy v1):

| GROW Severity | Allure | Meaning |
|---|---|---|
| S1 | `blocker` | Critical; blocks release |
| S2 | `critical` | High; blocks release without workaround |
| S3 | `normal` | Medium; ships if accepted |
| S4 | `minor` | Cosmetic |

Per-test metadata is set via `tagRegression(...)` (or `tagSynthetics(...)`) at the top of each spec file — see [`fixtures/allure-meta.ts`](../fixtures/allure-meta.ts).

## Add a regression spec from a new Jira bug

1. **Confirm the bug is fixed** (or commit to writing the spec *before* the fix lands — that's the cleaner TDD-shaped flow).
2. **Create the spec file** at `tests/regression/marketing/<ticket-id>-<short-symptom>.spec.ts`. Naming is non-negotiable: lowercase ticket id + a 2–4-word symptom. Example: `grow-14-contact-map-blank.spec.ts`.
3. **Open with a header comment** that lists: ticket URL, severity, filed date, what specifically must be true for "fixed."
4. **Choose an assertion that fails only when the original symptom returns.** Not the whole feature — just the regression. (See `wiki/topics/playwright-suite-tiered.md` → "What to assert" for examples.)
5. **Hard-assert** (`expect`, not `expect.soft`). Any failure should be treated as a real regression.
6. **Verify the spec would catch the bug** by temporarily reverting the fix locally and re-running. A regression spec that never fails was either passing or never asserting.

## Triage a CI failure

1. Download the HTML report artifact from the CI run.
2. Open `index.html` — failures are listed first, with trace, screenshot, and the auto-attached console/network logs.
3. Re-run locally against the failing URL: `npx playwright test --grep <spec name>`.
4. If the failure is a real regression, file a Jira bug *first* (with the trace as evidence), then disable the spec with a `test.fixme()` and a comment linking the new bug. Don't leave broken specs red on `main`.
5. If the failure is allowlistable noise, update `fixtures/noise-allowlist.ts` with a one-line comment justifying the entry.

## Layout

```
playwright.config.ts            base config; three projects
tests/
  synthetics/                   Tier A — Live Site Monitoring (soft-asserted per-page audits)
  regression/
    marketing/                  Tier B — one spec per Jira bug
  app/                          Tier C (deferred) — README + stub
fixtures/
  audit-collectors.ts           console/network listeners + test.extend({ audit })
  noise-allowlist.ts            allowlisted patterns; every entry has a reason
  url-inventory.ts              master URL list, section-grouped
  auth.fixture.ts               stubbed authedPage fixture (throws clearly)
scripts/                        ad-hoc audit scripts; kept for one-off runs
```

## Conventions

- **Live Site Monitoring uses `expect.soft`** — collect every finding per page in one run.
- **Regression uses `expect`** (hard) — any failure breaks CI.
- **Noise allowlist entries require a comment.** Uncommented suppression = future false-negative.
- **Link checks use Playwright's `request` fixture, not `page.goto`** — orders-of-magnitude faster, since the only signal needed is HTTP status.
- **No `page.waitForTimeout`** — use `expect.poll`, `waitForLoadState`, or `waitForResponse`. New tests don't introduce timer-based waits.
- **Workers capped at 4–6 for Live Site Monitoring** to avoid tripping WAF rate-limits on `www.growthchannel.com`.

> **Terminology note.** The Allure report uses *Live Site Monitoring* as the friendly display label. Internally, the Playwright project slug, the `tests/synthetics/` directory, the `npm run test:synthetics` script, and the `tagSynthetics()` fixture function all keep the technical term *synthetics* (the canonical QA/SRE name for this category of testing — see `wiki/topics/playwright-suite-tiered.md`). Same thing, two names: the slug for code, the friendly label for humans reading the report.
