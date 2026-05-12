import { test as base, type Page, type TestInfo } from '@playwright/test';
import {
  isConsoleNoise,
  isNetworkNoise,
  isRequestFailureNoise,
  isMixedContentNoise,
} from './noise-allowlist';

// Captures the four signals the site-audit recipe cares about, with the
// noise allowlist applied. Specs read declarative results — listener
// wiring lives here, not duplicated across files.

export interface NetworkFailure {
  url: string;
  method: string;
  status?: number;
  failure?: string;
}

export interface AuditCollectors {
  consoleErrors: string[];
  consoleWarnings: string[];
  networkFails: NetworkFailure[];
  mixedContent: string[];
  attachTo(testInfo: TestInfo): Promise<void>;
}

export function attachAuditCollectors(page: Page): AuditCollectors {
  const consoleErrors: string[] = [];
  const consoleWarnings: string[] = [];
  const networkFails: NetworkFailure[] = [];
  const mixedContent: string[] = [];

  page.on('console', (msg) => {
    const text = msg.text();
    if (isConsoleNoise(text)) return;
    const type = msg.type();
    if (type === 'error') consoleErrors.push(text);
    else if (type === 'warning') consoleWarnings.push(text);
  });

  page.on('pageerror', (err) => {
    consoleErrors.push('pageerror: ' + err.message);
  });

  page.on('requestfailed', (req) => {
    const failure = req.failure()?.errorText ?? 'unknown';
    if (isRequestFailureNoise(failure)) return;
    if (isNetworkNoise(req.url())) return;
    networkFails.push({ url: req.url(), method: req.method(), failure });
  });

  page.on('response', (res) => {
    const status = res.status();
    if (status >= 400 && status < 600 && !isNetworkNoise(res.url())) {
      networkFails.push({
        url: res.url(),
        method: res.request().method(),
        status,
      });
    }
    if (
      res.url().startsWith('http://') &&
      !res.url().startsWith('http://localhost') &&
      !isMixedContentNoise(res.url())
    ) {
      mixedContent.push(res.url());
    }
  });

  return {
    consoleErrors,
    consoleWarnings,
    networkFails,
    mixedContent,
    async attachTo(testInfo: TestInfo) {
      // Attach raw captures to the test result on failure so triage doesn't
      // need a separate run. testInfo.attach is the right home for HARs,
      // console dumps, and other failure-only diagnostics.
      if (testInfo.status === testInfo.expectedStatus) return;
      await testInfo.attach('console-errors.txt', {
        body: consoleErrors.join('\n'),
        contentType: 'text/plain',
      });
      await testInfo.attach('console-warnings.txt', {
        body: consoleWarnings.join('\n'),
        contentType: 'text/plain',
      });
      await testInfo.attach('network-failures.json', {
        body: JSON.stringify(networkFails, null, 2),
        contentType: 'application/json',
      });
      await testInfo.attach('mixed-content.txt', {
        body: mixedContent.join('\n'),
        contentType: 'text/plain',
      });
    },
  };
}

// Fixture form for specs that want the auditor injected automatically.
// Usage: import { test } from '@fixtures/audit-collectors'; test('...', async ({ audit, page }) => { ... });
export const test = base.extend<{ audit: AuditCollectors }>({
  audit: async ({ page }, use, testInfo) => {
    const collectors = attachAuditCollectors(page);
    await use(collectors);
    await collectors.attachTo(testInfo);
  },
});

export { expect } from '@playwright/test';
