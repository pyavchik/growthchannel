/**
 * GROW-8 — Pxl SDK has a JS scoping bug — `gtag is not defined` on every page.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-8
 * Severity:  S2 (telemetry broken sitewide; GA4 events not firing)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   No page should emit a `gtag is not defined` runtime error. The bug
 *   originally surfaced as a Pxl SDK script-loading issue; the assertion
 *   here is on the *symptom*, which protects against any future regression
 *   that re-introduces the same error from any source.
 */

import { test, expect } from '@playwright/test';
import { sections, url } from '../../../fixtures/url-inventory';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-8', severity: 'S2', feature: 'Telemetry / Pxl SDK', story: 'gtag is not defined sitewide' });

// Bug is sitewide; check primary + lead-gen as a representative sample.
const SAMPLE_PATHS = [...sections.primary, ...sections.leadGen];

for (const path of SAMPLE_PATHS) {
  test(`GROW-8: no "gtag is not defined" error on ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await navigate(page, url(path), { waitUntil: 'networkidle', timeout: 30_000 });

    const gtagErrors = errors.filter((e) => /gtag is not defined/i.test(e));
    expect(
      gtagErrors,
      `"gtag is not defined" surfaced on ${path}:\n  ${gtagErrors.join('\n  ')}`
    ).toEqual([]);
  });
}
