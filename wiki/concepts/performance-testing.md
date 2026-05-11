---
type: concept
tags: [fundamentals, testing-types, non-functional, performance]
sources: 2
updated: 2026-05-09
---

# Performance Testing

Testing **how stable the system remains under certain loads**. ([[sources/mate-academy-by-object-of-testing]])

In [[entities/iso-iec-25010|ISO/IEC 25010]] this corresponds to **Performance Efficiency** (renamed from "Efficiency" in [[entities/iso-9126|9126]]). See [[software-quality-characteristics]].

## The four sub-types (Mate Academy)

### Load Testing

System behavior **under near-maximum load** — the load you actually expect at peak.

Asks: *Does performance degrade as we approach the design limit?*

### Stress Testing

System behavior **beyond the maximum limit** — past what the system was designed for.

Asks: *Does it crash? Slow down? Recover gracefully?* Stress testing finds the breaking point and the failure mode.

### Volume Testing

The **highest data volume the system can handle before failing.**

Asks: *How big can the database get? How many records before queries time out? How many files before storage misbehaves?*

### Spike Testing

How the system reacts to a **sudden surge in load** — a flash sale, a viral moment, a TV mention.

Asks: *Can the system absorb a 10× burst without crashing? Does autoscaling kick in fast enough?*

## What Mate doesn't cover

Two more performance testing types are common but absent here:

- **Endurance testing** (a.k.a. **soak testing**) — sustained load over hours or days. Catches memory leaks, resource exhaustion, log overflow.
- **Scalability testing** — how well the system scales as resources are added (horizontal/vertical). Different from stress: stress finds the limit; scalability characterizes the *shape* of growth.

(Flagged as open thread.)

## Common tools

Mate's *Test Checklist* lesson names six. The wiki has entity pages for the most-cited:

- **[[entities/jmeter|Apache JMeter]]** — open-source, JVM-based, widely used; the de-facto open-source default.
- **[[entities/loadrunner|LoadRunner]]** (OpenText / Micro Focus) — legacy enterprise standard, deep protocol support, expensive.
- **[[entities/neoload|NeoLoad]]** (Tricentis) — modern enterprise, CI/CD-friendly, low-code authoring.
- **Silk Performer** (Micro Focus) — older commercial tool.
- **Rational Performance Tester** (IBM) — older / legacy enterprise tool.
- **WAPT** — commercial, niche.

Modern open-source tools Mate doesn't name but should be in any senior conversation:

- **k6** — modern, JS-based, dev-friendly. Most-loved in the modern stack.
- **Locust** — Python, scalable, code-as-test approach.
- **Gatling** — Scala, high-performance, async I/O design.

## Senior framing

Performance testing is one of the highest-value non-functional areas. A non-functional defect in performance can take down the entire product (the launch crashes, the Black Friday event fails, the demo lags). Senior testers think about:

- **SLI / SLO / SLA** — what metric, what target, what contract.
- **Percentiles, not means** — p50, p95, p99 — the long tail is what users feel.
- **Production-realistic data and traffic shape** — synthetic load with the wrong distribution gives false confidence.

(General-knowledge framing; lacks a source. Open thread.)

## Related

- [[non-functional-testing]] — parent.
- [[object-of-testing]] — grandparent axis.
- [[entities/iso-iec-25010]] — Performance Efficiency characteristic.
- [[software-quality-characteristics]].

## Open threads

- Endurance/soak testing and scalability testing are missing from Mate's framing.
- Tooling — JMeter, LoadRunner, NeoLoad now have entity pages. k6, Locust, Gatling, Silk Performer, Rational Performance Tester, WAPT still pending.
- SLI/SLO/SLA, percentile-based reporting, production-realistic load shaping — senior performance topics that need their own pages.
