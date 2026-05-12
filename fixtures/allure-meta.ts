import { test } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

// Per-spec Allure metadata. Call at module scope inside each spec file
// (above the test() blocks) and it registers a beforeEach hook that tags
// every test in the file.
//
// Two flavours — keeps regression and synthetics groupings clean in the report:
//   tagRegression({ jira: 'GROW-13', severity: 'S4', feature: 'Footer' });
//   tagSynthetics({ feature: 'Homepage audit' });

const JIRA_BASE = 'https://bestrpricecomua.atlassian.net/browse/';

export type GrowSeverity = 'S1' | 'S2' | 'S3' | 'S4';

// Map Growth Channel's QA Strategy severity scale to Allure's.
// S1 (critical, blocks release, pages on-call) → blocker
// S2 (high, blocks release without workaround)  → critical
// S3 (medium, ships if accepted)                → normal
// S4 (low, cosmetic)                            → minor
const SEVERITY_MAP: Record<GrowSeverity, Severity> = {
  S1: Severity.BLOCKER,
  S2: Severity.CRITICAL,
  S3: Severity.NORMAL,
  S4: Severity.MINOR,
};

export interface RegressionMeta {
  jira: string;         // e.g. 'GROW-13'
  severity: GrowSeverity;
  feature: string;      // logical area, e.g. 'Footer', 'Lead Gen Forms'
  story?: string;       // short one-line summary
}

export function tagRegression(meta: RegressionMeta): void {
  test.beforeEach(async () => {
    // parentSuite overrides Playwright's project name in Allure's Suites tree.
    // We want the human-readable label, not the CLI slug.
    await allure.parentSuite('Marketing Site Regression');
    await allure.epic('Marketing Site Regression');
    await allure.feature(meta.feature);
    if (meta.story) await allure.story(meta.story);
    await allure.severity(SEVERITY_MAP[meta.severity]);
    // allure.issue signature is (url, name) — NOT (name, url). Getting this
    // backwards makes the link's href become the ticket id ("GROW-13"), so the
    // Allure report resolves the click as a relative URL (http://<allure>/GROW-13)
    // instead of jumping to Jira. Confirmed against allure-js-commons facade.d.ts.
    await allure.issue(`${JIRA_BASE}${meta.jira}`, meta.jira);
    await allure.tag('regression');
    await allure.tag(meta.jira.toLowerCase());
    await allure.owner('qa');
    await allure.label('grow_severity', meta.severity);
  });
}

export interface SyntheticsMeta {
  feature: string;
  story?: string;
}

export function tagSynthetics(meta: SyntheticsMeta): void {
  test.beforeEach(async () => {
    // parentSuite overrides Playwright's project name ("synthetics" CLI slug)
    // in Allure's Suites tree, so both Suites and Behaviors trees agree.
    await allure.parentSuite('Live Site Monitoring');
    await allure.epic('Live Site Monitoring');
    await allure.feature(meta.feature);
    if (meta.story) await allure.story(meta.story);
    await allure.severity(Severity.NORMAL);
    await allure.tag('monitoring');
    await allure.owner('qa');
  });
}
