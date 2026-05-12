/**
 * GROW-14 — /contact map is blank — Google Maps fails with `lng: NaN`,
 *           leaving a large empty area below the form.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-14
 * Severity:  S3
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   /contact must render a working map. Asserts both signals:
 *     1. No `lng: NaN` (or related NaN-coordinate) error in the console.
 *        Captures the original symptom — even if the map element renders
 *        empty, this signal indicates the underlying init bug returned.
 *     2. A map container is present and has non-zero size.
 *
 *   Per the wiki nuance "test the feature, not the bug shape": the spec
 *   asserts the map *renders*, with the bug's symptom (`lng: NaN`) as a
 *   secondary signal.
 */

import { test, expect } from '@playwright/test';
import { url } from '../../../fixtures/url-inventory';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-14', severity: 'S3', feature: 'Contact page', story: '/contact map blank with lng:NaN' });

test('GROW-14: /contact map renders without lng:NaN', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await navigate(page, url('/contact'), { waitUntil: 'networkidle' });

  // Symptom signal — the bug's underlying error.
  const nanErrors = errors.filter((e) => /lng:\s*NaN|setCenter.*NaN/i.test(e));
  expect(nanErrors, `NaN-coordinate errors on /contact:\n  ${nanErrors.join('\n  ')}`).toEqual([]);

  // Feature signal — the map renders. Try several plausible selectors for the
  // map container. If the page restructures, broaden this list rather than
  // asserting on a specific class.
  const mapCandidates = [
    'iframe[src*="google.com/maps"]',
    'iframe[src*="maps.google"]',
    '[class*="gm-style"]',
    '[id*="map" i]',
    '[class*="google-map" i]',
  ];

  let mapEl = null;
  for (const selector of mapCandidates) {
    const loc = page.locator(selector).first();
    if ((await loc.count()) > 0) {
      mapEl = loc;
      break;
    }
  }

  expect(mapEl, `at least one map container found on /contact (tried: ${mapCandidates.join(', ')})`).not.toBeNull();

  const box = await mapEl!.boundingBox();
  expect(box, 'map container has a bounding box').not.toBeNull();
  expect(box!.width, 'map width > 0').toBeGreaterThan(0);
  expect(box!.height, 'map height > 0').toBeGreaterThan(0);
});
