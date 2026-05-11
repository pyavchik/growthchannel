---
type: entity
tags: [tool, performance, load-testing, enterprise, commercial]
sources: 1
updated: 2026-05-09
---

# LoadRunner

The longest-established **enterprise performance testing tool**, originally from Mercury Interactive (acquired by HP, later spun out as Micro Focus, now OpenText). ([[sources/mate-academy-test-checklist]])

## Position in the ecosystem

- **The legacy enterprise standard** — many large/regulated organizations have decade-old LoadRunner investments.
- **Commercial / paid** — historically expensive licensing, often per-virtual-user.
- **Multi-protocol** — extensive protocol support including legacy enterprise protocols (Citrix, SAP GUI, Oracle, Siebel) that newer tools don't cover.
- **Dominant in finance, telecom, government** where legacy systems still rule.

## Reputation

- **Deep capabilities** but heavy ceremony.
- **Vendor lock-in** is a real concern; migration to open-source ([[jmeter|JMeter]], k6) is a common modernization story.
- **Cloud variant**: LoadRunner Cloud (formerly StormRunner) for SaaS / CI use.

## What testers use it for

- Enterprise application load testing.
- Legacy protocol load testing (Citrix, SAP, mainframe terminals).
- Compliance-driven performance testing where established tooling is required.

## Related

- [[concepts/performance-testing]] — primary use case.
- [[jmeter]], [[neoload]] — alternatives.

## Open threads

- LoadRunner vs JMeter vs k6 migration paths — common topic in modernization-focused QA work; needs a source.
