/**
 * GROW-15 — All 10 /knowledge-center-secondary/* articles missing
 *           <link rel="canonical"> (whole template bug).
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-15
 * Severity:  S3 (SEO; affects every page using this template)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   Every /knowledge-center-secondary/* article must have a non-empty
 *   <link rel="canonical"> in the document head.
 *
 *   The bug filing identified 10 URLs. We assert on the ones we can
 *   enumerate today. When the sitemap-crawl synthetics spec lands, this
 *   list should be replaced with a dynamic enumeration so new pages added
 *   to the template are covered automatically.
 */

import { test, expect } from '@playwright/test';
import { url } from '../../../fixtures/url-inventory';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-15', severity: 'S3', feature: 'SEO / Knowledge Center', story: 'KC-secondary articles missing canonical' });

// TODO: replace with sitemap-driven enumeration once tests/synthetics/sitemap-crawl.spec.ts exists.
// Seed URLs from the bug evidence — extend as more are confirmed.
const KC_SECONDARY_PATHS = [
  '/knowledge-center-secondary/creating-a-pixel',
];

for (const path of KC_SECONDARY_PATHS) {
  test(`GROW-15: ${path} has <link rel="canonical">`, async ({ page }) => {
    await navigate(page, url(path), { waitUntil: 'domcontentloaded' });

    const canonical = await page
      .locator('link[rel="canonical"]')
      .first()
      .getAttribute('href')
      .catch(() => null);

    expect(canonical, `canonical link present on ${path}`).not.toBeNull();
    expect((canonical ?? '').length, `canonical href is non-empty on ${path}`).toBeGreaterThan(0);
  });
}
