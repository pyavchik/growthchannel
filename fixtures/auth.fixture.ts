import { test as base, type Page } from '@playwright/test';

// Tier C scaffold — authenticated app fixture.
// DELIBERATELY NOT WIRED. The auth flow lives here in skeleton form so the
// shape of the future test file is already correct. When a test account on
// v2.growthchannel.io is provisioned:
//
//   1. Replace the throw with a real login flow (or storageState-based reuse).
//   2. Remove `testIgnore: ['**/*']` from the `app` project in playwright.config.ts.
//   3. Add specs under tests/app/.
//
// Tracking: QA Automation Initiative v1 in Confluence GCQA; blocker is
// "Test account credentials for v2.growthchannel.io" in QA Strategy v1.

export const test = base.extend<{ authedPage: Page }>({
  authedPage: async ({ page: _page }, _use) => {
    throw new Error(
      'auth.fixture.ts is a deferred-tier stub. Tier C (authenticated app) is ' +
        'blocked on test-account provisioning for v2.growthchannel.io. See Confluence ' +
        '"QA Automation Initiative v1" and QA Strategy v1 → Open Questions for status.'
    );
  },
});

export { expect } from '@playwright/test';
