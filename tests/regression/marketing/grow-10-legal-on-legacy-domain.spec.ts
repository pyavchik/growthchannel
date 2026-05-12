/**
 * GROW-10 — Legal pages hosted on growthchannel.io instead of growthchannel.com.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-10
 * Severity:  S4 (link hygiene; risk = .io domain lapses)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   Footer links to legal pages (terms, privacy, cookies, etc.) must point
 *   at growthchannel.com — NOT growthchannel.io. The .io domain is legacy
 *   and a future renewal lapse would silently break compliance.
 *
 *   Asserts on the HREFs the page emits, not on whether the .io pages exist.
 *   If marketing later migrates legal hosting properly, this spec stays green.
 */

import { test, expect } from '@playwright/test';
import { sections, url } from '../../../fixtures/url-inventory';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-10', severity: 'S4', feature: 'Footer / Legal', story: 'Legal pages hosted on growthchannel.io' });

const LEGAL_KEYWORDS = /(terms|privacy|cookie|legal|gdpr|ccpa|dmca)/i;

// Sample one page per primary section — the footer is shared sitewide.
const SAMPLE_PATHS = sections.primary.slice(0, 3);

for (const path of SAMPLE_PATHS) {
  test(`GROW-10: legal links on ${path} do not point to growthchannel.io`, async ({ page }) => {
    await navigate(page, url(path), { waitUntil: 'domcontentloaded' });

    const hrefs = await page.locator('footer a').evaluateAll((nodes) =>
      (nodes as HTMLAnchorElement[])
        .map((a) => ({ text: a.textContent?.trim() ?? '', href: a.href }))
        .filter((x) => x.href.startsWith('http'))
    );

    const legalLinks = hrefs.filter(
      (x) => LEGAL_KEYWORDS.test(x.text) || LEGAL_KEYWORDS.test(x.href)
    );

    expect(legalLinks.length, 'at least one legal link found in footer').toBeGreaterThan(0);

    const offenders = legalLinks.filter((x) => /growthchannel\.io/i.test(x.href));
    expect(
      offenders,
      `legal links should point to growthchannel.com; found ${offenders.length} on .io`
    ).toEqual([]);
  });
}
