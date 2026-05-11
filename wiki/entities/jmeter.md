---
type: entity
tags: [tool, performance, load-testing, open-source, jvm]
sources: 1
updated: 2026-05-09
---

# Apache JMeter

The most widely-deployed **open-source performance testing tool**. JVM-based; supports HTTP, REST, SOAP, JDBC, JMS, FTP, TCP, and more protocols. ([[sources/mate-academy-test-checklist]])

## Position in the ecosystem

- **The default open-source choice** for load and performance testing.
- **Free** (Apache 2.0 license) — major reason for adoption.
- **GUI for authoring + CLI for execution** — author tests interactively, run them headless in CI.
- **Distributed testing** — multiple JMeter slaves can drive one master for higher load.
- Mature ecosystem of plugins (jp@gc); integrates with Grafana / InfluxDB for live dashboards.

## Reputation

- **Configuration-heavy**: tests are XML files (.jmx); diffs are noisy in version control.
- **Steeper learning curve** than newer tools like k6.
- **High capability** — can simulate realistic, complex traffic patterns once configured.

## What testers use it for

- HTTP/HTTPS load testing.
- API performance testing (REST, SOAP, GraphQL via plugins).
- Database load testing via JDBC.
- Mixed-protocol scenarios (web + DB + queue at once).
- CI integration (Jenkins, GitLab CI) for performance regression.

## Related

- [[concepts/performance-testing]] — primary use case.
- [[loadrunner]], [[neoload]] — commercial alternatives.
- [[concepts/automated-testing]] — performance testing is essentially automation-only.

## Open threads

- Comparison topic across performance tools (JMeter / LoadRunner / NeoLoad / k6 / Locust / Gatling) — high interview value.
- JMeter modular Test Plan structure deserves its own reference once a tooling-deep source is ingested.
