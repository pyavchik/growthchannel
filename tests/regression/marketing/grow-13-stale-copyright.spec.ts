/**
 * GROW-13 — Footer shows "© 2025" on every page, stale copyright year.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-13
 * Severity:  S4 (cosmetic, sitewide)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   The footer copyright year must be >= the current year.
 *   Originally hard-coded to "© 2025" in the footer template; fix must use
 *   a dynamic year or be updated yearly. Asserting on >= today avoids the
 *   anti-pattern of pinning to the exact current year (which breaks every Jan 1).
 *
 * The footer is shared across every page; we check a representative sample
 * (primary section). If the template is rebuilt per page, expand the inventory.
 */

import { test, expect } from '@playwright/test';
import { sections, url } from '../../../fixtures/url-inventory';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-13', severity: 'S4', feature: 'Footer / Legal', story: 'Stale copyright year' });

const CURRENT_YEAR = new Date().getFullYear();
const SAMPLE_PATHS = [...sections.primary, '/blog', '/contact'];

for (const path of SAMPLE_PATHS) {
  test(`GROW-13: footer copyright on ${path} is >= ${CURRENT_YEAR}`, async ({ page }) => {
    await navigate(page, url(path), { waitUntil: 'domcontentloaded' });

    const footer = page.locator('footer').first();
    await expect(footer, 'footer present').toBeVisible();

    const footerText = (await footer.innerText()) ?? '';
    const yearMatch = footerText.match(/©\s*(\d{4})/);

    expect(yearMatch, `footer contains a "© YYYY" pattern (text was: ${footerText.slice(0, 200)})`).not.toBeNull();

    const year = Number(yearMatch![1]);
    expect(year, `footer copyright year ${year} is current or later`).toBeGreaterThanOrEqual(CURRENT_YEAR);
  });
}
