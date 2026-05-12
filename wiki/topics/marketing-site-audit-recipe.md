---
type: topic
tags: [audit, automation, marketing-site, recipe]
sources: 0
updated: 2026-05-12
---

# Marketing-site automated audit recipe

A practical recipe for a QA engineer to audit a marketing/public site for production bugs without needing app credentials. Pairs a Python/curl link-checker with a Playwright crawler to surface link rot, telemetry decay, content rot, SEO hygiene gaps, and third-party-script failures — issues that quietly accumulate when no one owns the site.

## When this applies

- You have access to a company's public marketing site but not (yet) the authenticated app.
- The marketing site is more than a one-pager (homepage + blog + case studies + pricing + knowledge center, etc.).
- No one is currently running synthetic checks against it — issues land and stay.
- You need a fast way to surface a backlog of real, fileable bugs that demonstrates the QA function's value before deeper app-level work is unblocked.

This commonly applies to the **first QA hire** at a startup ([[topics/qa-process-bootstrap-startup]]) — site audits are one of the few activities open to you on day one without credentials.

## Why this works

Three reasons site audits punch above their weight as an early QA activity:

1. **Public sites accumulate decay.** Marketing pages outlive the people who built them; tracking pixels reference services that have shut down; copyright years go stale on Jan 1; help-article migrations leave 404s behind. No one is paid to notice — until QA arrives.
2. **The findings are concrete and easy to triage.** A 404 is a 404. A `gtag is not defined` is a `gtag is not defined`. Engineering can act on them without follow-up questions, unlike subjective UX feedback.
3. **It seeds a synthetic check.** Once the audit script exists, it can be promoted to a weekly CI cron — the same audit that found the bugs now prevents their return.

## Tooling

- **Python + `urllib`** — link-status crawler. Cheap, fast, no JS-engine cost. Catches 4xx/5xx and follows redirects.
- **Playwright** (headless Chromium) — real-browser audit. Catches console errors, network failures with their JS context, mixed content, and SPA 404s that look like 200 to a curl request.
- **curl with `-IL`** — verifies headers and redirect chains with a realistic User-Agent. Useful when urllib's HTTP/2 + Early Hints handling misses things.

The combination matters: curl/urllib see network-layer issues; Playwright sees the JS layer. Many production bugs live only in the latter (CORS, gtag errors, script-injection scoping bugs).

## The recipe

### 1. Inventory the surface

Build the URL list before touching tools. Sources:

- Top nav + footer of the homepage.
- Sitemap (`/sitemap.xml`) if exposed.
- Section index pages (`/blog`, `/case-studies`, `/knowledge-center`) → enumerate child URLs.
- Anything that 301-redirects to your domain (separately-owned legacy domains the company is migrating away from).

Don't audit a single page in isolation — section-level patterns are where the systemic bugs live. If a footer is shared across pages, a bug in the footer ships on every page.

### 2. Crawl + link-check

A simple BFS crawler starting at the homepage, capping at ~50–100 pages, checks every link's final HTTP status. Output: list of 4xx/5xx URLs grouped by source page.

Suppress bot-detection noise. Anti-scraping is widespread; every social and analytics host has its own signature. Document each entry in your allowlist with a reason — see the bot-block patterns table below — and verify any new entry in a real browser before adding it:

- LinkedIn returns `999` to unauthenticated tools → false positive.
- Cloudflare / Imperva-protected pages may return `403` to bots → false positive.
- HTTP `103 Early Hints` is informational, not failure → browsers follow through to the final status.

#### Known bot-block patterns

The set worth allowlisting in a marketing-site link-rot scanner. Status codes here are *anti-scraping responses*, not real link rot — the URL opens fine in a real browser:

| Host pattern | Status(es) | Reason |
|---|---|---|
| `linkedin.com` | `999` | LinkedIn's anti-scraping; their non-standard status for unauthenticated probes |
| `facebook.com` | `400`, `403` | Anti-scraping on profile / page URLs; no cookie / no realistic UA |
| `wellfound.com`, `angel.co` | `403` | Wellfound (formerly AngelList) blocks company-page probes without session |
| `twitter.com`, `x.com` | `400`, `403` | X anti-scraping on profile URLs |
| `instagram.com` | `401` | Instagram's anti-scraping on profile pages |

Discipline rules for the allowlist:

- **Every entry needs a justification comment** — what host, what status, why it's not real link rot. Uncommented entries become future false-negatives.
- **Manually verify in a real browser before adding.** If the URL is dead in the browser too, the entry is wrong — file it as a real bug.
- **Don't allowlist your *own* site.** If `growthchannel.com/foo` returns 4xx, that's a real bug, even if it pattern-matches a known noise category.
- **Periodically audit the allowlist.** Hosts change their anti-scraping policies. Today's `403` from a host might be tomorrow's real 404.

Verify suspects in a real browser (Playwright headless or manual) before filing.

### 3. Per-page Playwright pass

For each page, capture:

| Signal | Why it matters | Common findings |
|---|---|---|
| Console errors | Runtime JS bugs the eye doesn't see | `gtag is not defined`, `setCenter: lng NaN`, library scope bugs |
| Network requests with `status >= 400` | Failing analytics/tracking calls | StackAdapt CORS, GA4 `ERR_ABORTED`, dead pixel endpoints |
| `requestfailed` events with `net::ERR_*` | DNS / TLS / redirect failures | Discontinued services (AddThis post-2023), redirect loops |
| Mixed content (HTTP on HTTPS) | TLS hygiene | Old hard-coded `http://` asset URLs |
| Page title | SEO + content correctness | Duplicate / generic titles across pages |
| `<link rel="canonical">` presence | SEO hygiene | Missing canonical on whole sections (template bug) |
| `<meta name="description">` | SEO completeness | Missing or duplicate descriptions |
| Time to `networkidle` | Performance signal | Pages never reach idle → broken retry loops |

### 4. Cross-domain check (often the highest-yield)

If the company owns multiple domains (acquisitions, migrations, legacy sites), check every link from the *current* domain that points to the *other* domains. Migrations that didn't update outbound links are a top source of dead links.

Confirm with `curl -IL` using a realistic User-Agent — bot-blockers will skew this otherwise.

### 5. Triage: dedupe + group by root cause

The crawler's raw output is overwhelming. Group findings before filing:

- **Suppress known noise**: ad-blocker patterns (`ERR_BLOCKED_BY_ORB`), third-party cookie-syncs, Chrome extension URLs (`chrome-extension://*`), tracking pixels you know are intentionally blocked.
- **Group by root cause, not symptom**: the *same* misconfigured pixel firing on 35 content pages is *one* bug, not 35. Filing 35 inflates the count and confuses engineering.
- **Sort by surface impact**: bugs on conversion pages (`/contact`, `/request-demo`, `/pricing`) before bugs on archive pages.

### 6. Capture proof for each filed bug

Per [[concepts/bug-report]]: the proof artifact (screenshot, console capture, HAR) must be attached at file time. The proof-capture step often **corrects the diagnosis** — running the bug in a real browser surfaces details the crawler missed. Bugs filed without proof rot; bugs filed without verified diagnosis embarrass.

### 7. Promote to a synthetic check

The script that found the bugs can run in CI on a weekly cron. Each finding pattern becomes an assertion; regressions become red tests. This converts a one-time audit into ongoing coverage — the durable value.

## Common finding categories (by yield)

Ranked by how often they surface in a typical first-audit:

1. **Telemetry / tracking decay** — broken pixels, CORS-blocked analytics, discontinued third-party scripts. Affects measurement, not user-visible UX, so easy to miss.
2. **Link rot** — outbound links to deleted webinars, retired help articles, partner domains that lapsed. High-impact on conversion pages.
3. **Content rot** — copyright year stuck on the previous year, "2023 benchmarks" still up in 2026, retired team-member bios.
4. **Third-party DNS failures** — services that have shut down (AddThis, etc.) but whose snippets are still hard-coded.
5. **SEO hygiene gaps** — missing canonical / meta description on whole sections, duplicate titles after content migrations.
6. **Functional breaks on low-traffic features** — maps that don't render, calculators that throw, forms that silently fail after token expiry.

## Senior gotchas

- **`103 Early Hints` is not a failure.** Some HTTP libraries surface it as the final status. Verify with curl, which follows through.
- **`ERR_ABORTED` ≠ "the server rejected this."** It means the page (or a script) navigated/unloaded before the request completed. Often cascades from a separate JS error upstream.
- **`ERR_BLOCKED_BY_ORB`** is the browser refusing a cross-origin resource based on Chrome's Opaque Response Blocking policy. Often a third-party cookie-sync; not your bug unless your own pixel triggers it.
- **CORS errors are almost always real bugs**, not bot blocks. The `Access-Control-Allow-Origin` header is misconfigured at the source.
- **A site-wide error on a shared template counts as one bug, not N.** Splitting it inflates triage and obscures the fix.
- **Don't auto-promote severity by count.** "35 pages affected" reads as huge but is usually one shared component; severity should reflect business impact, not multiplicity.

## What this recipe doesn't cover

- **Accessibility (a11y)** — needs axe-core injection and a different triage taxonomy. Worth a separate recipe.
- **Performance / Core Web Vitals** — Lighthouse is the right tool; the metrics need their own thresholds and storytelling.
- **Authenticated app surface** — needs test credentials and selector strategy; this recipe stops at the public site.
- **Security** — surface-level findings (missing HSTS, mixed content) overlap with this recipe, but real security testing is its own discipline. See [[concepts/security-testing]].

## Related

- [[topics/qa-process-bootstrap-startup]] — when a marketing-site audit fits into the first-weeks sequence (Step 1, recon).
- [[concepts/bug-report]] — every audit finding becomes a bug report; the visual-proof discipline applies.
- [[concepts/smoke-testing]] — synthetic checks promoted from this recipe are essentially smoke tests for the public site.
- [[concepts/regression-testing]] — once a synthetic check exists, it regresses every finding it caught.
- [[concepts/decomposition]] — the section-level grouping (blog / case-studies / knowledge-center / etc.) is the decomposition that lets you find shared-template bugs.
- [[entities/playwright]] — the audit tool.

## Open threads

- A reference implementation in TypeScript using `@playwright/test` (rather than ad-hoc `chromium.launch()`) would be cleaner and CI-friendlier. Not yet written.
- Automated Jira filing from CI: each new finding pattern → POST to Jira with the bug template. Worth its own recipe once the auth pattern is settled.
- A11y and performance recipes are siblings to this one — same shape, different tools. Open as future topics.
