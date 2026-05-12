/**
 * GROW-9 — reCAPTCHA timeout fires on 4 lead-gen pages.
 *
 * Ticket:    https://bestrpricecomua.atlassian.net/browse/GROW-9
 * Severity:  S2-tbc (lead-gen impact; form submission may fail silently)
 * Filed:     2026-05-11
 *
 * What this spec guards against:
 *   On the four lead-gen pages where reCAPTCHA is wired, no reCAPTCHA
 *   timeout error should fire within a reasonable observation window.
 *   Asserts on the symptom — the timeout console error — not on form
 *   submission, because the bug is the timeout itself.
 */

import { test, expect } from '@playwright/test';
import { url } from '../../../fixtures/url-inventory';
import { tagRegression } from '../../../fixtures/allure-meta';
import { navigate } from '../../../fixtures/nav';

tagRegression({ jira: 'GROW-9', severity: 'S2', feature: 'Lead Gen Forms', story: 'reCAPTCHA timeout on lead-gen pages' });

const LEAD_GEN_PAGES = [
  '/request-demo',
  '/contact',
  '/meta-ads-request-demo',
  '/programmatic-display-benchmarks',
];

const RECAPTCHA_TIMEOUT_PATTERN = /recaptcha.*timeout|timeout.*recaptcha/i;

for (const path of LEAD_GEN_PAGES) {
  test(`GROW-9: no reCAPTCHA timeout on ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' || msg.type() === 'warning') errors.push(msg.text());
    });

    await navigate(page, url(path), { waitUntil: 'networkidle', timeout: 30_000 });
    // reCAPTCHA timeouts fire after their own internal threshold — wait briefly
    // past networkidle so we observe whether the timeout fires.
    // Documented exception to the "no waitForTimeout" rule: the bug IS a timer.
    await page.waitForTimeout(3_000);

    const captchaTimeouts = errors.filter((e) => RECAPTCHA_TIMEOUT_PATTERN.test(e));
    expect(
      captchaTimeouts,
      `reCAPTCHA timeout(s) on ${path}:\n  ${captchaTimeouts.join('\n  ')}`
    ).toEqual([]);
  });
}
