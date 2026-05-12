/**
 * Sitemap-crawl synthetics — broad link-rot detection across the marketing site.
 *
 * Soft-asserted: surfaces ALL dead links in one run rather than stopping at
 * the first. Bug-yield-by-yield: link rot is finding category #2 in the
 * marketing-site audit recipe (after telemetry decay).
 *
 * Reads /sitemap.xml; if unavailable, falls back to the static url-inventory.
 * Probes every URL with the request fixture (~50x faster than browser
 * navigation), grouped result on failure.
 */

import { test, expect } from '@playwright/test';
import { BASE, allUrls } from '../../fixtures/url-inventory';
import { probeMany, isKnownBotBlock } from '../../fixtures/http';
import { tagSynthetics } from '../../fixtures/allure-meta';

tagSynthetics({ feature: 'Sitemap crawl', story: 'Link rot across sitemap.xml' });

const SITEMAP_URL = BASE + '/sitemap.xml';
const MAX_PAGES = 100; // cap to keep runs polite to the marketing site

async function loadInventory(request: { get: (url: string) => Promise<{ ok(): boolean; text(): Promise<string> }> }): Promise<string[]> {
  try {
    const res = await request.get(SITEMAP_URL);
    if (!res.ok()) throw new Error('sitemap not OK');
    const xml = await res.text();
    const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u): u is string => !!u);
    if (matches.length === 0) throw new Error('sitemap empty');
    return matches.slice(0, MAX_PAGES);
  } catch {
    // Fall back to the static inventory. Better partial coverage than none.
    return [...allUrls];
  }
}

test.describe('Sitemap crawl', () => {
  test('every URL in the sitemap returns < 400', async ({ request }) => {
    const urls = await loadInventory(request);
    expect(urls.length, 'inventory is non-empty').toBeGreaterThan(0);

    const results = await probeMany(request, urls, { concurrency: 8 });
    const dead = results.filter((r) => !r.ok && !isKnownBotBlock(r));

    expect.soft(
      dead,
      `dead URLs in sitemap (${dead.length}/${results.length}):\n${dead.map((d) => `  ${d.status} ${d.url}`).join('\n')}`
    ).toEqual([]);
  });
});
