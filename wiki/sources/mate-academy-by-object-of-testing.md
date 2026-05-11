---
type: source
tags: [interview, fundamentals, mate-academy, testing-types, non-functional]
url: https://mate.academy/en/study/qa/qa-manual/testing-types?learnItemsFilter=Theory&section=theory&theoryId=3882
ingested: 2026-05-09
---

# Mate Academy — Object of Testing (theory)

Seventh and largest theory page of the **Testing Types** lesson. Axis 8 of [[testing-types]]. Covers the functional/non-functional split and seven distinct non-functional testing types.

## Functional / non-functional split

> Here, we can divide into functional and non-functional testing.

### Functional testing

> The most crucial testing type, because without functionality, there would be no use of all other aspects of the system. The system is tested against the functional requirements by feeding its input and examining the output.

> Functional testing is usually performed within the **system and acceptance** levels. Tests product features and operational behavior. Ignores internal mechanism; focuses on outputs from inputs.

### Non-functional testing

The page lists seven types under this umbrella.

## L10n — Localization testing

> Verifies whether an application works correctly according to the local culture or settings. Checks linguistic and cultural aspects relevant to a specific region.

Checks:

- Are all interface elements properly translated?
- Currency, date, time correctly displayed for the region?
- Culturally inappropriate elements? (Mate's example: Nokia avoids "4" in phone models for Asian markets — culturally unlucky.)

Common bug: a translated string takes more space than the source, breaking the layout.

## i18n — Internationalization

> The process of designing and developing a product so that it can later be localized for any culture, region, or language. Can our product be used outside the country in the future?

Examples:

- Designing for vertical text (Asian languages).
- Mirroring music app controls for RTL Arabic interfaces.

## Usability testing

> Verifies how easy and pleasant it is to use a product. A product may be convenient to use but have a poor interface, or vice versa.

Checks: design consistency, problem-solving ease (steps required), horizontal scrolls, hints/tooltips, comfort, intuitiveness, visual appeal.

> If you join a team and feel pain or discomfort while using the product, the end users will likely feel the same.

### A/B testing (introduced inside usability)

> New functionality is shown only to half of users (randomly selected when connecting to the product), and the results of both groups (old design vs. new design) are compared to decide whether to keep or replace the design or functionality.

### UI vs UX

- **UI** — how visually appealing the product is.
- **UX** — how convenient and intuitive it is to use.

> If you run an A/B test with a new homepage design and later see that clicks increased but purchases decreased — it may mean that although the new UI looks better, the UX became worse and less intuitive.

Examples given:

- Old government/university websites — poor UI, but functional UX (familiar, gets the job done).
- **Instagram** — feature-rich app where the most popular functions are accessible in 2–3 taps.

## GUI testing

> Ensures all interface elements look [~~fancy and polished~~] according to the design and are free from visual bugs.

Visual bugs:

- Broken images.
- Incorrectly sized elements.
- Overlapping elements making others unclickable.

> "Interface" doesn't always mean a graphical one. An interface is simply the point where information enters the system.

Interfaces:

- **Command line interface** — data via command line.
- **Voice interface** — data via speech.
- **Hardware interface** — interaction with physical devices.
- **GUI** — buttons, menus, text fields.

## Security testing

> Checks for vulnerabilities in an application, usually performed by dedicated security testers.

Common web vulnerabilities listed:

- **XSS** (link to xss-game.appspot.com).
- **SQL injection** (link to a CodinGame demo).
- **CORS** misconfiguration.
- **Man-in-the-middle attacks**.
- **DoS**.

> Security testing is especially critical for products that store personal user data — banking details, personal photos, or sensitive information.

> Security testers typically check how easily someone can gain unauthorized access to user accounts or exploit vulnerabilities.

XSS explained: an attacker injects malicious code into a text field; every user visiting the affected page unknowingly executes the code. Demo links to `conduit.mate.academy` showing a benign XSS payload that displays user info.

## Compatibility testing

> Ensures that the same set of tests passes across different browsers, operating systems, and devices.

Targets:

- Different hardware (processors, GPUs).
- Different operating systems.
- Other installed software.
- Different browsers.
- Different mobile devices (iOS, Android).

Decision basis: product requirements (which platforms must be supported).

> Even with clear requirements, you'll rarely have time to test all possible combinations.

### Browser rendering engines (recommended starting point)

> When choosing which browsers to test, start with their rendering engines:

- **Blink** — Chromium-based (Chrome, Opera, Edge); generally behave similarly.
- **Gecko** — Mozilla Firefox.
- **WebKit** — Safari.

Recommendation: check `gs.statcounter.com` for global and regional browser usage stats and prioritize accordingly.

## Performance testing

> Evaluates how stable the system remains under certain loads.

Four sub-types:

- **Load Testing** — system behavior under near-maximum load (does performance degrade?).
- **Stress Testing** — system behavior beyond maximum limit (does it crash or slow down?).
- **Volume Testing** — highest data volume the system can handle before failing.
- **Spike Testing** — how the system reacts to a sudden surge in load.

## Quotes worth keeping

> Functional testing is the most crucial testing type, because without functionality, there would be no use of all other aspects of the system.

> If you join a team and feel pain or discomfort while using the product, the end users will likely feel the same.

> An interface is simply the point where information enters the system.

## Open questions / gaps to chase

- The Mate framing puts security and compatibility under non-functional. In ISO/IEC 25010 these are **top-level characteristics** alongside Functional Suitability — they aren't really "non-functional," they're separate quality dimensions. Worth flagging.
- L10n and i18n are paired but their relationship is muddled here. The cleaner framing: i18n is *enablement* (architecture allowing localization), l10n is the actual *act* of adapting per locale. Mate touches this but doesn't make it crisp.
- Performance sub-types (load/stress/volume/spike) plus **endurance** (sustained load) and **scalability** (how well the system scales up/out) — Mate omits the latter two. Worth noting on the performance page.
- Security testing types are listed only as vulnerabilities, not as testing methods. **SAST**, **DAST**, **IAST**, **penetration testing**, **threat modeling** are the methods QA actually uses. Major gap.
- "GUI testing" vs "Visual regression testing" — Mate covers basic GUI checks but not the modern visual-diff tooling (Percy, Applitools, Chromatic). Open thread.
- A/B testing is introduced as a usability technique. It's actually a much broader product-experimentation method — most A/B tests today aren't usability per se but conversion/engagement experiments. Note the framing.
- Mate's Instagram example as "great usability" hasn't aged well — Instagram has been criticized for dark patterns. Cosmetic point but flag if a senior interview goes deep on usability ethics.
