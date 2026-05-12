// Single source of truth for what we DELIBERATELY ignore during audits.
// Discipline: every entry MUST carry a comment explaining WHY it is allowlisted.
// An uncommented suppression is a future false-negative. Code review enforces.

export const consoleNoise: RegExp[] = [
  // Cookie-banner / consent-management libraries log info-level messages we don't own.
  /OneTrust|Cookiebot|Osano/i,
  // Browser dev-warning that the page used a deprecated API third-party scripts emit.
  // Re-enable only if we have a first-party deprecation to address.
  /\[Deprecation\]/,
  // Chrome's "third-party cookies will be blocked" notice — informational, not a bug.
  /third-party cookie/i,
];

export const networkNoise: RegExp[] = [
  // Chrome extension URLs — never our pages' bug.
  /^chrome-extension:\/\//,
  // Browser-blocked cross-origin reads under ORB — legit third-party cookie syncs,
  // not our integration bug. If our OWN pixel triggers ORB, file a bug and remove this.
  /ERR_BLOCKED_BY_ORB/,
  // Ad-blocker pattern: doubleclick-served ads are blocked at the extension layer.
  // We don't run ad-blockers in CI, so this should rarely match — keep narrow.
  /doubleclick\.net.*\/ads/,
  // Google ad-tech bouncer pixel — blocked by default in most environments, not our bug.
  /googleads\.g\.doubleclick\.net/,
];

export const requestFailureNoise: RegExp[] = [
  // Browser cancelling in-flight requests due to navigation. Informational, not failure.
  // (Site-audit recipe gotcha #2: ERR_ABORTED is downstream of a navigation, not a server reject.)
  /net::ERR_ABORTED/,
  // ad-blocker / privacy-extension blocks; never our pages' bug.
  /net::ERR_BLOCKED_BY_CLIENT/,
];

export const mixedContentNoise: RegExp[] = [
  // No entries yet. Mixed content should generally be a hard failure;
  // add an entry here only if a specific URL is verified safe and unavoidable.
];

// Helpers
export function isConsoleNoise(text: string): boolean {
  return consoleNoise.some((re) => re.test(text));
}

export function isNetworkNoise(url: string): boolean {
  return networkNoise.some((re) => re.test(url));
}

export function isRequestFailureNoise(failure: string): boolean {
  return requestFailureNoise.some((re) => re.test(failure));
}

export function isMixedContentNoise(url: string): boolean {
  return mixedContentNoise.some((re) => re.test(url));
}
