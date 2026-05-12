# Tier C — Authenticated app (deferred)

This directory holds the seam for Tier C of the [QA Automation Initiative](https://bestrpricecomua.atlassian.net/wiki/spaces/GCQA/pages/720898). It is **intentionally empty** of specs.

## Why deferred

Tier C tests run against `v2.growthchannel.io` and require a working test account. Provisioning that account is tracked as an open question in [QA Strategy v1](https://bestrpricecomua.atlassian.net/wiki/spaces/GCQA/pages/425985) → *Open questions* and on the Automation Initiative page → *Open questions*.

Until that lands, this directory exists to make the *shape* of the future work obvious: the project is wired in `playwright.config.ts` (with `testIgnore: ['**/*']`), the auth fixture stub exists at `fixtures/auth.fixture.ts`, and the path forward is a 10-line PR rather than a refactor.

## What unblocks this tier

A single requirement: a stable, non-admin test account on `v2.growthchannel.io` whose credentials can live in CI as repository secrets (`GROW_TEST_USER`, `GROW_TEST_PASS`).

Once that exists:

1. Replace the `throw` in `fixtures/auth.fixture.ts` with a real login flow. Recommended pattern: log in once, persist storage state to disk, reuse via Playwright's `storageState` config.
2. Remove `testIgnore: ['**/*']` from the `app` project in `playwright.config.ts`.
3. Wire `storageState` on the `app` project pointing at the persisted login.
4. Write the first authenticated spec — start with the GROW smoke suite's highest-priority case (suggested: login + dashboard load).
5. Add a CI guard that skips the `app` project if the credentials secret is absent (don't fail CI on local PR forks).

## Fixture contract

```ts
import { test } from '../../fixtures/auth.fixture';

test('an authenticated thing', async ({ authedPage }) => {
  // authedPage is a Page already signed in; cookies/storage in place.
  await authedPage.goto('/dashboard');
  // ...
});
```

The `authedPage` fixture is the only contract specs depend on. Re-wiring the underlying login flow (cookie, OAuth, magic-link, whatever) shouldn't require changes to the specs.

## Seed candidates (for when this tier comes online)

In rough priority order:

1. **GROW-7** — "User not confirmed" login error vague (the one app-tier bug already filed).
2. **Login + role boundaries** — Strategy v1 release verification step 5; admin / partner / white-label separation.
3. **Smoke suite GROW-T1..T13** — re-implement the manual Zephyr cases as automated specs once selectors are stable.
4. **Critical-path flows** — audience builder save, campaign create, reporting load.

Don't pre-write these. Write them once auth works.
