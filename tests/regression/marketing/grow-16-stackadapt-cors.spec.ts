/**
 * GROW-16 — StackAdapt tracking pixel CORS-blocked on every blog/case-study/
 *           knowledge-center page (35 pages) — no StackAdapt data collected.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-16
 * Severity:  S2 (paid-media measurement broken across content surface)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   Across the content template (blog / case-studies / knowledge-center),
 *   no StackAdapt request should fail. CORS-blocked requests surface in
 *   Chromium as `requestfailed` with `net::ERR_FAILED` and a console
 *   error mentioning CORS / Access-Control-Allow-Origin.
 *
 *   Asserts on both: no failed StackAdapt request, AND no CORS console
 *   error mentioning the StackAdapt host.
 */

import { test, expect } from '@playwright/test';
import { sections, url } from '../../../fixtures/url-inventory';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-16', severity: 'S2', feature: 'Telemetry / StackAdapt', story: 'StackAdapt pixel CORS-blocked' });

const STACKADAPT_HOST = /stackadapt|tags\.srv\.stackadapt|sa\.metaad/i;
const CORS_PATTERN = /CORS|Access-Control-Allow-Origin|cross-origin/i;

// Sample one representative page per content template — bug is template-level.
const SAMPLE_PATHS = sections.contentDeep;

for (const path of SAMPLE_PATHS) {
  test(`GROW-16: StackAdapt is not CORS-blocked on ${path}`, async ({ page }) => {
    const failedRequests: { url: string; failure: string }[] = [];
    const corsErrors: string[] = [];

    page.on('requestfailed', (req) => {
      const u = req.url();
      const failure = req.failure()?.errorText ?? 'unknown';
      if (STACKADAPT_HOST.test(u)) {
        failedRequests.push({ url: u, failure });
      }
    });
    page.on('console', (msg) => {
      const text = msg.text();
      if (msg.type() === 'error' && CORS_PATTERN.test(text) && STACKADAPT_HOST.test(text)) {
        corsErrors.push(text);
      }
    });

    await navigate(page, url(path), { waitUntil: 'networkidle', timeout: 30_000 });

    expect(
      failedRequests,
      `StackAdapt requests failed on ${path}:\n${failedRequests.map((r) => `  ${r.failure} ${r.url}`).join('\n')}`
    ).toEqual([]);
    expect(
      corsErrors,
      `StackAdapt CORS errors on ${path}:\n  ${corsErrors.join('\n  ')}`
    ).toEqual([]);
  });
}
