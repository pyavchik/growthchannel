/**
 * GROW-18 — 404 page "Go back to home" button is itself broken — links to
 *           /old-home (also 404), trapping users in a 404 loop.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-18
 * Severity:  S3 (every user who lands on a 404 hits this; high erosion-of-trust impact)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   When a user lands on a 404 page, none of the anchors on that page may
 *   themselves return a non-2xx status. The bug's actual signal is "the
 *   404 page exposes a dead recovery link," not "a link with text Home" —
 *   so we assert the structural property (no dead anchors) rather than
 *   match a specific CTA by visible text.
 *
 * Why match by structural property, not visible text:
 *   v1 of this spec found the recovery CTA by visible text (matching
 *   /go.*back.*home|go home|.../i) then probed its href. That worked by
 *   coincidence: the 404 page is bare, so the only "Home"-text link IS
 *   the broken one. But the locator pattern is the same defect class as
 *   GROW-12 v1 — see wiki/concepts/regression-testing.md → "Locator drift".
 *   If marketing later adds a header nav with a Home link, v1's .first()
 *   would pick up the nav's Home link (200 OK), and the spec would
 *   silently pass while the broken recovery CTA below stays unmonitored.
 *
 *   v2 probes every anchor on the page and asserts they all resolve.
 *   Covers the original symptom AND any future dead link on the 404 page
 *   (broken footer link, dead "search" link, etc.).
 */

import { test, expect } from '@playwright/test';
import { url } from '../../../fixtures/url-inventory';
import { probeMany, resolveHref, isKnownBotBlock } from '../../../fixtures/http';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-18', severity: 'S3', feature: '404 page', story: '404 page contains dead recovery links' });

// A path we are confident doesn't exist — long, salted, unmistakable.
const PROBE_404 = '/this-page-does-not-exist-grow-18-probe-7a4c9f';

test('GROW-18: 404 page contains no dead anchors (no 404 loop)', async ({ page, request }) => {
  const target = url(PROBE_404);
  const response = await navigate(page, target, { waitUntil: 'domcontentloaded' });

  // Sanity: we should actually be on the 404 page. If this returns 200,
  // the probe URL is no longer unique enough — pick a fresher salt.
  expect(response?.status(), `${PROBE_404} should return 404 (got ${response?.status()})`).toBe(404);

  const hrefs = await page.locator('a[href]').evaluateAll((nodes) =>
    (nodes as HTMLAnchorElement[]).map((a) => a.getAttribute('href') ?? '')
  );

  // De-dupe, resolve to absolute, drop non-http and same-page anchors.
  const absolute = [
    ...new Set(hrefs.map((h) => resolveHref(h, target)).filter((u): u is string => !!u)),
  ];

  expect(absolute.length, '404 page must expose at least one navigation anchor').toBeGreaterThan(0);

  const probes = await probeMany(request, absolute, { concurrency: 8 });
  const dead = probes.filter((p) => !p.ok && !isKnownBotBlock(p));

  expect(
    dead,
    `Dead anchors on the 404 page (would re-trap the user in a 404 loop):\n` +
      dead.map((d) => `  ${d.status} ${d.url} → ${d.finalUrl}`).join('\n')
  ).toEqual([]);
});
