/**
 * GROW-12 — Demo-request pages link to a dead help article — 404 on every
 *           "ad formats per exchange" CTA.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-12
 * Severity:  S2 (lead-gen pages; user clicks the link and hits a 404)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   On the three demo-request pages identified in the ticket, any anchor
 *   pointing to the "ad formats per exchange" help article (matched by
 *   HREF pattern, not visible text) must resolve to a 2xx page. If no
 *   such anchor is present, the bug is fixed (the fix path "remove the
 *   link" is acceptable per the ticket's expected result).
 *
 * Why match by href, not visible text:
 *   v1 of this spec matched by visible link text (/ad formats per exchange/i)
 *   and added a skip-on-not-found guard. The actual rendered link text
 *   doesn't contain that phrase, so the locator missed and the spec
 *   silently SKIPPED on all three pages — while the bug remained live in
 *   production. The bug's actual signal is the href, which the original
 *   filing pinned down (.../ad-formats-per-exchnage with the typo, or
 *   the corrected .../ad-formats-per-exchange).
 */

import { test, expect } from '@playwright/test';
import { url } from '../../../fixtures/url-inventory';
import { probeLink } from '../../../fixtures/http';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-12', severity: 'S2', feature: 'Lead Gen Forms', story: 'Demo-request CTA → dead help article' });

// Per the Jira description: bug affects /contact, /request-demo, /meta-ads-request-demo.
const AFFECTED_PAGES = ['/contact', '/request-demo', '/meta-ads-request-demo'];

// Match both the typo'd and corrected URLs — fixing the typo alone is a
// possible (but incomplete) remediation, and we want to catch that case
// only if the corrected article also 404s.
const DEAD_ARTICLE_HREF = /ad-formats-per-exch(nage|ange)/i;

for (const path of AFFECTED_PAGES) {
  test(`GROW-12: "ad formats per exchange" article link on ${path} resolves (or is removed)`, async ({ page, request }) => {
    const target = url(path);
    await navigate(page, target, { waitUntil: 'domcontentloaded' });

    const hrefs = await page.locator('a[href]').evaluateAll((nodes) =>
      (nodes as HTMLAnchorElement[]).map((a) => a.getAttribute('href') ?? '')
    );

    const candidates = hrefs.filter((h) => DEAD_ARTICLE_HREF.test(h));

    // If no link to the help article exists on the page, the bug is fixed
    // by the "remove the link" path. This is an explicit pass, not a skip.
    if (candidates.length === 0) return;

    // For every link that DOES exist, the destination must be 2xx final.
    // Probing in parallel because the same href may appear multiple times.
    const probes = await Promise.all(candidates.map((href) => probeLink(request, href)));
    const dead = probes.filter((p) => !p.ok);

    expect(
      dead,
      `On ${path}, ${dead.length}/${probes.length} matching link(s) to the help article 404:\n` +
        dead.map((d) => `  ${d.status} ${d.url} → ${d.finalUrl}`).join('\n')
    ).toEqual([]);
  });
}
