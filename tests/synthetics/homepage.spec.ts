import { test, expect } from '../../fixtures/audit-collectors';
import { url } from '../../fixtures/url-inventory';
import { tagSynthetics } from '../../fixtures/allure-meta';
import { navigate } from '../../fixtures/nav';

tagSynthetics({ feature: 'Homepage audit' });

// Synthetics tier — soft-asserted. Goal: surface ALL findings per page in
// one report, not stop at the first. A run that fails should produce a
// readable list of every signal that crossed a threshold.

test.describe('Homepage', () => {
  test('homepage is clean across audit signals', async ({ page, audit }) => {
    await navigate(page, url('/'), { waitUntil: 'networkidle' });

    // Console: no errors, no warnings outside the allowlist.
    expect.soft(audit.consoleErrors, 'no console errors').toEqual([]);
    expect.soft(audit.consoleWarnings, 'no console warnings').toEqual([]);

    // Network: no failing requests (4xx/5xx, net::ERR_*) outside the allowlist.
    expect.soft(audit.networkFails, 'no failing requests').toEqual([]);

    // Mixed content: nothing loaded over http on an https page.
    expect.soft(audit.mixedContent, 'no mixed content').toEqual([]);

    // SEO hygiene — page-level, not exhaustive (that's seo-hygiene.spec.ts).
    const title = await page.title();
    expect.soft(title.length, 'title is not empty').toBeGreaterThan(0);
    expect.soft(title.length, 'title is not over-long for SERPs').toBeLessThanOrEqual(70);

    const metaDescription = await page
      .locator('meta[name="description"]')
      .first()
      .getAttribute('content')
      .catch(() => null);
    expect.soft(metaDescription, 'meta description is present').not.toBeNull();
    expect.soft(metaDescription?.length ?? 0, 'meta description is non-empty').toBeGreaterThan(0);

    const canonical = await page
      .locator('link[rel="canonical"]')
      .first()
      .getAttribute('href')
      .catch(() => null);
    expect.soft(canonical, 'canonical link is present').not.toBeNull();
  });
});
