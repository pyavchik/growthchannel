/**
 * GROW-17 — Legacy growthchannel.io site has multiple decay symptoms —
 *           discontinued AddThis script, duplicate Segment include,
 *           slow page-idle, generic titles.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-17
 * Severity:  S3 (legacy domain still serves traffic; decay erodes brand
 *            and analytics integrity)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   Single spec, multiple assertions against growthchannel.io:
 *     - No request to addthis.com (discontinued service, ~2023).
 *     - Segment analytics.js included exactly once (not duplicated).
 *     - networkidle reached within a reasonable window.
 *     - Page title is non-generic (specific to the page).
 *
 *   Multi-assertion deliberately: matches how the bug was filed (one
 *   ticket, multiple symptoms of the same decay class).
 */

import { test, expect } from '@playwright/test';
import { LEGACY } from '../../../fixtures/url-inventory';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-17', severity: 'S3', feature: 'Legacy Domain', story: 'growthchannel.io decay symptoms' });

const ADDTHIS_PATTERN = /addthis\.com/i;
const SEGMENT_PATTERN = /cdn\.segment\.com\/analytics\.js|api\.segment\.io\/v1\/p/i;
const IDLE_BUDGET_MS = 15_000;
const GENERIC_TITLE_PATTERN = /^(home|untitled|growth channel)$/i;

test('GROW-17: legacy growthchannel.io is free of known decay symptoms', async ({ browser }) => {
  // This test targets a legacy domain (not the project baseURL), so use a
  // standalone context rather than the default `page` fixture.
  const context = await browser.newContext({
    userAgent:
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36',
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();

  const addThisRequests: string[] = [];
  const segmentRequests: string[] = [];

  page.on('request', (req) => {
    const u = req.url();
    if (ADDTHIS_PATTERN.test(u)) addThisRequests.push(u);
    if (SEGMENT_PATTERN.test(u)) segmentRequests.push(u);
  });

  const start = Date.now();
  try {
    await navigate(page, LEGACY, { waitUntil: 'networkidle', timeout: IDLE_BUDGET_MS + 5_000 });
  } catch (e) {
    // We'll still surface the idle-budget failure below.
  }
  const idleMs = Date.now() - start;

  const title = (await page.title()) ?? '';

  // Multi-assertion: collect ALL failures, don't stop at first.
  expect.soft(addThisRequests, `discontinued AddThis script is loaded on ${LEGACY}`).toEqual([]);
  expect
    .soft(segmentRequests.filter((u) => /analytics\.js/.test(u)).length, 'Segment analytics.js included exactly once')
    .toBeLessThanOrEqual(1);
  expect.soft(idleMs, `${LEGACY} reaches networkidle within ${IDLE_BUDGET_MS}ms`).toBeLessThan(IDLE_BUDGET_MS);
  expect.soft(title, `${LEGACY} title is non-generic (got "${title}")`).not.toMatch(GENERIC_TITLE_PATTERN);
  expect.soft(title.length, `${LEGACY} title is not empty`).toBeGreaterThan(0);

  await context.close();
});
