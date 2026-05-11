---
type: concept
tags: [fundamentals, testing-types, non-functional, compatibility]
sources: 1
updated: 2026-05-09
---

# Compatibility Testing

Testing that the **same set of tests passes across different browsers, operating systems, and devices**. ([[sources/mate-academy-by-object-of-testing]])

In [[entities/iso-iec-25010|ISO/IEC 25010]] this corresponds to **Compatibility**, a top-level characteristic newly added in 2011 (it didn't exist as a top-level concept in [[entities/iso-9126|9126]]).

## What gets tested

- **Different hardware** — processors, GPUs.
- **Different operating systems** — Windows versions, macOS versions, Linux distributions.
- **Other software installed on the device** — antivirus, browser plugins, regional input methods.
- **Different browsers** — covered below.
- **Different mobile devices** — iOS and Android, plus per-device variations (screen size, OS version).

## How to choose what to test

The combinatorial space is huge. Senior judgment lives in *prioritization*:

> Even with clear requirements, you'll rarely have time to test all possible combinations of systems and devices. To maximize coverage, you can use test design techniques and analytics from multiple sources.

Practical heuristics:

- **Read the requirements** — which platforms must be supported.
- **Check usage analytics** — global and regional browser/OS/device share. Mate links to [`gs.statcounter.com`](https://gs.statcounter.com/) for this.
- **Group by [[entities/browser-rendering-engines|browser rendering engine]]** — if a feature works on Chrome (Blink), it'll usually work on Edge and Opera (also Blink). Test one per engine, then expand if differences appear.
- **Test design techniques** — equivalence partitioning, pairwise testing, reduce the combinatorial space rationally.

## Browser rendering engines

> When choosing which browsers to test, start with their rendering engines: ([[sources/mate-academy-by-object-of-testing]])

- **Blink** — Chromium-based (Chrome, Opera, Edge).
- **Gecko** — Mozilla Firefox.
- **WebKit** — Safari.

See [[entities/browser-rendering-engines]] for fuller treatment.

## Why it matters separately

A product can pass every functional test on the developer's Chrome and crash on Safari. Compatibility testing exists because *the same code runs differently in different environments* — different rendering engines parse HTML/CSS differently, different OSes handle file paths and fonts differently, different devices have different input methods.

## Related

- [[entities/browser-rendering-engines]] — the three engines that matter for web compatibility.
- [[non-functional-testing]] — parent.
- [[object-of-testing]] — grandparent axis.
- [[entities/iso-iec-25010]] — where Compatibility became a top-level characteristic.
- [[software-quality-characteristics]].

## Open threads

- **Pairwise / orthogonal array testing** — formal techniques for sampling combinations efficiently. See [[pairwise-testing]] — directly applicable to the browser × OS × device matrix this page describes.
- **Cloud testing platforms** — BrowserStack, SauceLabs, LambdaTest — modern way to handle the device matrix without owning hardware. Major gap.
- **Mobile-specific compatibility** — OS fragmentation (especially Android), per-device quirks. Worth its own page when a mobile-focused source is ingested.
