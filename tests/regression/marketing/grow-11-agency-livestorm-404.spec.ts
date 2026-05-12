/**
 * GROW-11 — /agency links to a deleted Livestorm webinar — returns 404.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-11
 * Severity:  S3
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   Outbound links from /agency must not 404. Asserts the *general*
 *   property (no dead links on /agency), not just the specific Livestorm
 *   URL that triggered the bug — a different dead link on the same page
 *   would be the same regression.
 */

import { test, expect } from '@playwright/test';
import { url } from '../../../fixtures/url-inventory';
import { probeMany, resolveHref, isKnownBotBlock } from '../../../fixtures/http';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-11', severity: 'S3', feature: 'Link Hygiene', story: '/agency has dead outbound links' });

test('GROW-11: /agency has no dead outbound links', async ({ page, request }) => {
  const target = url('/agency');
  await navigate(page, target, { waitUntil: 'domcontentloaded' });

  const hrefs = await page.locator('a[href]').evaluateAll((nodes) =>
    (nodes as HTMLAnchorElement[]).map((a) => a.getAttribute('href') ?? '')
  );

  // De-dupe and resolve to absolute, drop non-http schemes and same-page anchors.
  const absolute = [...new Set(hrefs.map((h) => resolveHref(h, target)).filter((u): u is string => !!u))];

  const probes = await probeMany(request, absolute, { concurrency: 8 });
  const dead = probes.filter((p) => !p.ok && !isKnownBotBlock(p));

  expect(
    dead,
    `dead links on /agency:\n${dead.map((d) => `  ${d.status} ${d.url}`).join('\n')}`
  ).toEqual([]);
});
