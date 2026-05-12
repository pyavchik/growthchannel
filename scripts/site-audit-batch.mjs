// Variant of site-audit.mjs that accepts URLs from a file (first arg).
// Same per-page checks. Outputs JSON to stdout.
import { chromium } from 'playwright';
import { readFileSync } from 'fs';

const urlsFile = process.argv[2];
if (!urlsFile) { console.error('usage: node site-audit-batch.mjs <urls-file>'); process.exit(2); }
const urls = readFileSync(urlsFile, 'utf8').split('\n').filter(l => l && !l.startsWith('#'));

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36',
  viewport: { width: 1280, height: 800 },
});
const results = [];
for (const url of urls) {
  const page = await ctx.newPage();
  const consoleErrors = [], consoleWarnings = [], networkFails = [], mixedContent = [];
  let pageError = null, finalStatus = null, finalUrl = null;
  page.on('console', msg => {
    const t = msg.type(); if (t === 'error') consoleErrors.push(msg.text()); else if (t === 'warning') consoleWarnings.push(msg.text());
  });
  page.on('pageerror', err => consoleErrors.push('pageerror: ' + err.message));
  page.on('requestfailed', req => networkFails.push({ url: req.url(), method: req.method(), failure: req.failure()?.errorText || 'unknown' }));
  page.on('response', res => {
    const s = res.status();
    if (s >= 400 && s < 600) networkFails.push({ url: res.url(), method: res.request().method(), status: s });
    if (res.url().startsWith('http://') && !res.url().startsWith('http://localhost')) mixedContent.push(res.url());
  });
  try {
    const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    finalStatus = resp?.status() ?? null;
    finalUrl = page.url();
    await page.waitForTimeout(1500);
  } catch (e) {
    pageError = e.message;
  }
  let title = null, metaDesc = null, metaRobots = null, canonical = null;
  try {
    title = await page.title();
    metaDesc = await page.locator('meta[name="description"]').first().getAttribute('content').catch(() => null);
    metaRobots = await page.locator('meta[name="robots"]').first().getAttribute('content').catch(() => null);
    canonical = await page.locator('link[rel="canonical"]').first().getAttribute('href').catch(() => null);
  } catch {}
  results.push({
    url, finalUrl, finalStatus, title, metaDesc, metaRobots, canonical, pageError,
    consoleErrors: dedupe(consoleErrors),
    consoleWarnings: dedupe(consoleWarnings),
    networkFails: dedupeBy(networkFails, n => `${n.status || n.failure}|${n.url}`),
    mixedContent: dedupe(mixedContent),
  });
  await page.close();
}
await browser.close();
function dedupe(a) { return [...new Set(a)]; }
function dedupeBy(a, fn) { const m = new Map(); for (const x of a) m.set(fn(x), x); return [...m.values()]; }
console.log(JSON.stringify(results, null, 2));
