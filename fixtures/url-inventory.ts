// Master URL inventory for the marketing-site synthetics tier.
// Grouped by section so synthetics specs can target a section
// without re-listing pages, and so cross-section template bugs
// (e.g., GROW-15 missing canonical across /knowledge-center-secondary/*)
// have an obvious place to live.

export const BASE = 'https://www.growthchannel.com';
export const LEGACY = 'https://growthchannel.io';

export const sections = {
  primary: [
    '/',
    '/about',
    '/product',
    '/agency',
    '/pricing',
    '/insights',
  ],
  leadGen: [
    '/contact',
    '/request-demo',
    '/meta-ads-request-demo',
    '/programmatic-display-benchmarks',
    '/events-iq',
  ],
  content: [
    '/blog',
    '/case-studies',
    '/events',
    '/knowledge-center',
  ],
  // Sample-deep-link pages — one per content template, to exercise the template.
  contentDeep: [
    '/blog/programmatic-advertising-trends-to-watch-in-2026',
    '/case-studies/diamond-nexus-scaling-ecommerce-roas',
    '/knowledge-center/getting-started',
    '/knowledge-center-secondary/creating-a-pixel',
  ],
} as const;

export const allPaths: readonly string[] = [
  ...sections.primary,
  ...sections.leadGen,
  ...sections.content,
  ...sections.contentDeep,
];

export const allUrls: readonly string[] = allPaths.map((p) => BASE + p);

export function url(path: string): string {
  return BASE + path;
}

export function legacyUrl(path: string): string {
  return LEGACY + path;
}
