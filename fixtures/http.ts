import type { APIRequestContext } from '@playwright/test';

// Link-checking helpers. We use Playwright's request API (not browser
// navigation) because the only signal we need for link-rot detection is
// the final HTTP status. Browser navigation is ~50x slower and runs JS
// we don't need.

export interface LinkProbeResult {
  url: string;
  finalUrl: string;
  status: number;
  method: 'HEAD' | 'GET';
  ok: boolean;
}

// Probe a URL with HEAD; if HEAD is unsupported (405) or the server
// returns a status that suggests it lied (some CDNs return 200 to HEAD
// on a missing page), fall back to GET. Follows redirects up to 5 hops.
export async function probeLink(
  request: APIRequestContext,
  url: string,
  { timeout = 15_000 }: { timeout?: number } = {}
): Promise<LinkProbeResult> {
  try {
    const head = await request.head(url, { maxRedirects: 5, timeout, failOnStatusCode: false });
    const status = head.status();
    // Some servers send 405 for HEAD; some send 403/200 misleadingly. For 4xx-on-HEAD,
    // confirm with GET — the cost of one extra GET is negligible vs a false-positive bug.
    if (status === 405 || (status >= 400 && status < 500)) {
      const get = await request.get(url, { maxRedirects: 5, timeout, failOnStatusCode: false });
      return {
        url,
        finalUrl: get.url(),
        status: get.status(),
        method: 'GET',
        ok: get.ok(),
      };
    }
    return {
      url,
      finalUrl: head.url(),
      status,
      method: 'HEAD',
      ok: head.ok(),
    };
  } catch (e) {
    // Network failure / DNS / TLS — treat as a hard fail.
    return {
      url,
      finalUrl: url,
      status: 0,
      method: 'GET',
      ok: false,
    };
  }
}

// Probe many URLs concurrently, capped to a polite parallelism.
export async function probeMany(
  request: APIRequestContext,
  urls: readonly string[],
  { concurrency = 8 }: { concurrency?: number } = {}
): Promise<LinkProbeResult[]> {
  const results: LinkProbeResult[] = [];
  const queue = [...urls];
  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length) {
      const next = queue.shift();
      if (!next) break;
      results.push(await probeLink(request, next));
    }
  });
  await Promise.all(workers);
  return results;
}

// Known bot-block patterns. Social sites return 4xx to anonymous, header-less
// probes (no cookies, no real browser fingerprint) as anti-scraping measures.
// These statuses are NOT link-rot — opening the same URL in a real browser
// returns 200. Filter probe results through this helper before asserting.
//
// Discipline: every entry must carry a comment explaining the host+status
// combination. Add new entries only after manually verifying the URL works
// in a real browser.
const KNOWN_BOT_BLOCKS: Array<{ host: RegExp; statuses: number[]; reason: string }> = [
  // LinkedIn returns 999 to unauthenticated bot probes across all URL shapes.
  { host: /(^|\.)linkedin\.com$/i, statuses: [999], reason: 'LinkedIn anti-scraping 999' },
  // Facebook profile/page URLs return 400 to anonymous probes (no cookie/locale).
  { host: /(^|\.)facebook\.com$/i, statuses: [400, 403], reason: 'Facebook anti-scraping 4xx on profile URLs' },
  // AngelList (now Wellfound) returns 403 on company-page probes without a session.
  { host: /(^|\.)(angel\.co|wellfound\.com)$/i, statuses: [403], reason: 'Wellfound/AngelList anti-scraping 403' },
  // Twitter/X profile URLs return 400 to anonymous probes.
  { host: /(^|\.)(twitter\.com|x\.com)$/i, statuses: [400, 403], reason: 'X/Twitter anti-scraping 4xx' },
  // Instagram returns 401 to anonymous probes on profile pages.
  { host: /(^|\.)instagram\.com$/i, statuses: [401], reason: 'Instagram anti-scraping 401' },
];

export function isKnownBotBlock(result: LinkProbeResult): boolean {
  let host: string;
  try {
    host = new URL(result.finalUrl || result.url).hostname;
  } catch {
    return false;
  }
  return KNOWN_BOT_BLOCKS.some(
    (entry) => entry.host.test(host) && entry.statuses.includes(result.status)
  );
}

// Resolve a possibly-relative href against a base URL. Returns null for
// non-http schemes (mailto:, tel:, javascript:, etc.) which aren't link-rot candidates.
export function resolveHref(href: string, base: string): string | null {
  if (!href) return null;
  if (/^(mailto:|tel:|javascript:|#)/i.test(href)) return null;
  try {
    return new URL(href, base).toString();
  } catch {
    return null;
  }
}
