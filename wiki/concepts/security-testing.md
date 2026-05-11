---
type: concept
tags: [fundamentals, testing-types, non-functional, security]
sources: 1
updated: 2026-05-09
---

# Security Testing

Testing for **vulnerabilities** in an application. Usually performed by dedicated security testers. ([[sources/mate-academy-by-object-of-testing]])

In [[entities/iso-iec-25010|ISO/IEC 25010]] this corresponds to **Security**, a top-level characteristic with five sub-attributes: confidentiality, integrity, non-repudiation, accountability, authenticity.

> Security testing is especially critical for products that store personal user data — banking details, personal photos, or sensitive information.

## Common web vulnerabilities (Mate's list)

### XSS — Cross-Site Scripting

> An attacker injects malicious code into a text field on your site. Every user visiting the affected page then unknowingly executes that code.

Three classic flavors:

- **Stored XSS** — the script is saved on the server (e.g., in a comment) and runs for every viewer.
- **Reflected XSS** — the script is in a URL parameter and runs for whoever clicks the link.
- **DOM-based XSS** — the script is constructed client-side from URL/state without ever hitting the server.

Mate's demo: register on `conduit.mate.academy`, visit a crafted article URL — a benign payload pops a message showing user info. In a real banking site, that payload could steal session tokens.

### SQL Injection

User input is concatenated into a SQL query, allowing an attacker to alter the query. Classic example:

```
SELECT * FROM users WHERE name = '$input';

-- with input:  ' OR '1'='1
SELECT * FROM users WHERE name = '' OR '1'='1';
```

Modern frameworks with parameterized queries / ORMs largely eliminate this — but legacy code and dynamic query builders remain at risk.

### CORS misconfiguration

Cross-Origin Resource Sharing rules misconfigured so that any origin can call sensitive APIs. Often surfaces as `Access-Control-Allow-Origin: *` on endpoints that should be restricted.

### Man-in-the-Middle (MITM)

Attacker positions between client and server, intercepting (or modifying) traffic. Mitigated by HTTPS + certificate pinning; surfaces when TLS is misconfigured or downgrade attacks are possible.

### DoS / DDoS

Denial of Service — attacker floods the system with requests to make it unavailable. Distinct from a *security* vulnerability in the strict sense (it's an availability concern), but commonly grouped with security.

## What testers actually do

> Security testers typically check how easily someone can gain unauthorized access to user accounts or exploit vulnerabilities.

Mate doesn't enumerate testing *methods* (only vulnerabilities). The standard methods are:

- **SAST** (Static Application Security Testing) — scans source code for known patterns.
- **DAST** (Dynamic Application Security Testing) — runs against the running app, probes for vulnerabilities.
- **IAST** (Interactive AST) — combines static + dynamic, often as a runtime agent.
- **Penetration testing** — manual or scripted attacks by trained testers.
- **Threat modeling** — pre-implementation: enumerate assets, attackers, attack surfaces.

(General-knowledge framing; lacks a source. Lint should surface this for a future security-focused source ingest.)

## Senior signal

Security is a domain where senior testers know the **OWASP Top 10** by heart, can read a CVE, and can articulate the difference between a vulnerability (latent) and an exploit (operational). Mate's coverage here is junior-level.

## Related

- [[non-functional-testing]] — parent.
- [[object-of-testing]] — grandparent axis.
- [[permission-testing]] — the authorization sub-domain of security testing.
- [[entities/iso-iec-25010]] — Security elevated to top-level characteristic in 2011.
- [[software-quality-characteristics]].

## Open threads

- Each named vulnerability (XSS, SQLi, CORS, MITM, DoS) deserves its own concept page once more sources arrive.
- SAST/DAST/IAST/pentest/threat-modeling methods need dedicated coverage.
- OWASP Top 10 — high interview value, missing.
