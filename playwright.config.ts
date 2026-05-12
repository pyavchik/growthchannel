import { defineConfig, devices } from '@playwright/test';

// Three-tier suite. See wiki/topics/playwright-suite-tiered.md for the methodology
// and Confluence "QA Automation Initiative v1" for the Growth Channel instance.
export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },

  // Public marketing site is rate-limit-sensitive — cap workers to a polite number.
  fullyParallel: true,
  workers: process.env.CI ? 4 : 6,

  // Regression failures retry once to soak out network flake; synthetics don't retry
  // (a flake there is a finding to be triaged, not silently retried away).
  retries: process.env.CI ? 1 : 0,

  forbidOnly: !!process.env.CI,

  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        // Use Playwright's describe block as the Allure suite, so the Allure
        // report's tree mirrors the spec file structure.
        suiteTitle: false,
        environmentInfo: {
          baseURL: 'https://www.growthchannel.com',
          node: process.version,
        },
      },
    ],
  ],

  use: {
    baseURL: 'https://www.growthchannel.com',
    userAgent:
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36',
    viewport: { width: 1280, height: 800 },
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Video on failure so Allure can play back the run leading into the bug.
    // Heavier than screenshots/traces but invaluable when triaging async issues.
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'synthetics',
      testDir: './tests/synthetics',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'regression-marketing',
      testDir: './tests/regression/marketing',
      use: { ...devices['Desktop Chrome'] },
    },
    // Tier C — authenticated app. Deferred until a test account is provisioned
    // on v2.growthchannel.io. The fixture seam exists at fixtures/auth.fixture.ts.
    // To wire: remove `testIgnore`, point `storageState` at the persisted login,
    // and add specs under tests/app/.
    {
      name: 'app',
      testDir: './tests/app',
      testIgnore: ['**/*'],
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://v2.growthchannel.io',
      },
    },
  ],
});
