import * as allure from 'allure-js-commons';
import type { Page, Response } from '@playwright/test';

// Drop-in replacement for page.goto() that records the full URL + environment
// as Allure parameters. Playwright's auto-step title shows only the path
// (stripping baseURL), which is ambiguous in multi-domain suites — see the
// methodology page wiki/topics/playwright-suite-tiered.md for rationale.

const LEGACY_HOST = /(^|\.)growthchannel\.io$/i;
const APP_HOST = /v2\.growthchannel\.io$/i;

function classifyEnvironment(target: string): string {
  let host: string;
  try {
    host = new URL(target).hostname;
  } catch {
    return 'unknown';
  }
  if (APP_HOST.test(host)) return 'app (v2.growthchannel.io)';
  if (LEGACY_HOST.test(host)) return 'legacy (growthchannel.io)';
  return 'production (growthchannel.com)';
}

export async function navigate(
  page: Page,
  url: string,
  opts?: Parameters<Page['goto']>[1]
): Promise<Response | null> {
  await allure.parameter('url', url);
  await allure.parameter('environment', classifyEnvironment(url));
  return page.goto(url, opts);
}
