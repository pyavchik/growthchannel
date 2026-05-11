---
type: entity
tags: [browser, compatibility, web]
sources: 1
updated: 2026-05-09
---

# Browser Rendering Engines

The three engines that account for ~all web browser rendering in 2026. The right unit of analysis for [[concepts/compatibility-testing|browser compatibility testing]]: instead of testing every browser, test one representative per engine, then expand if differences appear. ([[sources/mate-academy-by-object-of-testing]])

## The three engines

### Blink

Used by **Chromium-based browsers**:

- Google Chrome
- Microsoft Edge (post-2020 rewrite)
- Opera
- Brave
- Arc
- Many embedded browsers (CEF, Electron)

Forked from WebKit in 2013. Dominant by usage share.

### Gecko

Used by:

- Mozilla Firefox

Independent lineage; only major non-Chromium engine on desktop.

### WebKit

Used by:

- Safari (macOS, iOS, iPadOS)
- All iOS browsers — by Apple's policy, every iOS browser uses WebKit under the hood (even Chrome on iPhone). This may change with EU regulation.

## Why this matters for testing

A feature that renders correctly in Blink will *usually* render correctly in Edge, Opera, and Brave. So the testing matrix collapses:

- Chrome (Blink) covers Chrome / Edge / Opera / Brave.
- Firefox (Gecko) covers Firefox.
- Safari (WebKit) covers Safari and all iOS browsers.

Three browsers, not ten. This is the senior-level optimization for a compatibility test plan.

## Where it breaks down

- **Bugs are engine-specific, but they're not the same in every Blink browser** — Chrome and Edge can disagree on the same Blink version due to feature flags, extension interactions, or proprietary additions.
- **iOS Chrome is not Chromium under the hood** — it's Safari's WebKit with a Chrome shell. So testing "Chrome on iOS" is testing WebKit, not Blink.
- **Older versions of browsers** can use older engine versions with materially different behavior; lock to the version the user base actually has.

## Related

- [[concepts/compatibility-testing]] — the activity.
- [[concepts/non-functional-testing]] — parent activity class.

## Open threads

- EU's Digital Markets Act may force Apple to allow non-WebKit browsers on iOS. When that lands, the "iOS = WebKit" rule no longer holds.
- Statcounter (`gs.statcounter.com`) is the standard reference for browser/engine usage by region — should be a reference memory or topic page when a usage-data source is ingested.
