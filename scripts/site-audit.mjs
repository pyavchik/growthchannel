// Broad marketing-site audit. Captures per-page:
//  - console errors (any severity error/warning)
//  - failed network requests (status >=400 or net::ERR_*)
//  - mixed content (HTTP requests on HTTPS pages)
//  - basic SEO: <title>, meta description, meta robots
// Usage: node scripts/site-audit.mjs > audit.json
import { chromium } from 'playwright';

const PAGES = [
  '/', '/contact', '/pricing', '/about', '/agency', '/request-demo',
  '/knowledge-center', '/case-studies', '/events', '/blog',
  '/product', '/insights', '/meta-ads-request-demo', '/events-iq',
  '/programmatic-display-benchmarks',
  '/blog/programmatic-advertising-trends-to-watch-in-2026',
  '/case-studies/diamond-nexus-scaling-ecommerce-roas',
  '/knowledge-center/getting-started',
  '/knowledge-center-secondary/creating-a-pixel',
].map(p => 'https://www.growthchannel.com' + p);

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36',
  viewport: { width: 1280, height: 800 },
});

const results = [];

for (const url of PAGES) {
  const page = await ctx.newPage();
  const consoleErrors = [];
  const consoleWarnings = [];
  const networkFails = [];
  const mixedContent = [];
  let pageError = null;

  page.on('console', msg => {
    const type = msg.type();
    const text = msg.text();
    if (type === 'error') consoleErrors.push(text);
    else if (type === 'warning') consoleWarnings.push(text);
  });
  page.on('pageerror', err => consoleErrors.push('pageerror: ' + err.message));
  page.on('requestfailed', req => {
    networkFails.push({
      url: req.url(),
      method: req.method(),
      failure: req.failure()?.errorText || 'unknown',
    });
  });
  page.on('response', async res => {
    const s = res.status();
    if (s >= 400 && s < 600) {
      networkFails.push({ url: res.url(), method: res.request().method(), status: s });
    }
    if (res.url().startsWith('http://') && !res.url().startsWith('http://localhost')) {
      mixedContent.push(res.url());
    }
  });

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    // Linger to catch deferred errors
    await page.waitForTimeout(2000);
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
    url,
    title,
    metaDesc,
    metaRobots,
    canonical,
    pageError,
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
