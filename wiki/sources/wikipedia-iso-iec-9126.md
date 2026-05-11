---
type: source
tags: [iso-9126, standard, authoritative, wikipedia]
url: https://en.wikipedia.org/wiki/ISO/IEC_9126
ingested: 2026-05-09
---

# Wikipedia — ISO/IEC 9126

Authoritative Wikipedia article on the ISO 9126 software quality standard. Resolves multiple gaps and surfaces contradictions in [[mate-academy-software-quality-characteristics]].

## Key takeaways

### History

- **1991-12-19** — ISO/IEC 9126 initially issued.
- **2001-06-15** — replaced by ISO/IEC 9126:2001, split into four parts (9126-1 through 9126-4).
- **2011-03-01** — replaced by **ISO/IEC 25010:2011** as part of the SQuaRE series (Systems and software Quality Requirements and Evaluation).

### Structure: four parts (2001 revision)

1. **ISO/IEC 9126-1** — Quality model (the six characteristics + sub-characteristics).
2. **ISO/IEC 9126-2** — External metrics (applicable to running software).
3. **ISO/IEC 9126-3** — Internal metrics (static, no execution required).
4. **ISO/IEC 9126-4** — Quality in use metrics (available only when the final product operates in real conditions).

### The six characteristics — **with full sub-characteristics**

Mate Academy only gave sub-attributes for Reliability and Efficiency, and got the Reliability ones wrong. The actual ISO 9126 list:

| Characteristic | Sub-characteristics |
|---|---|
| **Functionality** | Suitability, Accuracy, Interoperability, **Security**, Functionality compliance |
| **Reliability** | **Maturity**, **Fault tolerance**, Recoverability, Reliability compliance |
| **Usability** | Understandability, Learnability, Operability, Attractiveness, Usability compliance |
| **Efficiency** | **Time behaviour**, **Resource utilization**, Efficiency compliance |
| **Maintainability** | Analyzability, Changeability, **Stability**, Testability, Maintainability compliance |
| **Portability** | Adaptability, Installability, Co-existence, Replaceability, Portability compliance |

### Defect vs nonconformity

- **Defect** — "the nonfulfilment of intended usage requirements." (Implicit + explicit, user-facing.)
- **Nonconformity** — "the nonfulfilment of specified requirements." (Strictly explicit.)

### Foundational framework

Derives from the **GE model** for software quality (McCall et al., 1977), organized as:

- **Factors** — external view (per users).
- **Criteria** — internal view (per developers).
- **Metrics** — measurement scales and methods.

### ISO/IEC 25010:2011 (the successor)

Expanded to **8 characteristics** and 31 sub-characteristics. Major changes:

- "Functionality" → **Functional Suitability** (refined sub-characteristics).
- "Efficiency" → **Performance Efficiency**.
- **Compatibility** added as a new top-level characteristic.
- **Security** elevated from a Functionality sub-characteristic to a top-level characteristic, with five sub-characteristics: confidentiality, integrity, non-repudiation, accountability, authenticity.
- Usability gained: **user error protection**, **accessibility**.
- Reliability gained: **availability**.
- Maintainability gained: **modularity**, **reusability**.

## Contradictions with Mate Academy ([[mate-academy-software-quality-characteristics]])

> ⚠️ **Reliability sub-attributes** — Mate Academy lists *stability, security, recoverability*. Actual ISO 9126: *Maturity, Fault tolerance, Recoverability, Reliability compliance*. Security is under **Functionality**, not Reliability. Stability is under **Maintainability**, not Reliability. **Mate Academy is wrong here** and this is a meaningful interview trap.

> ⚠️ **Efficiency sub-attributes** — Mate Academy lists *technical, business*. Actual ISO 9126: *Time behaviour, Resource utilization, Efficiency compliance*. "Business efficiency" is not in the standard. Mate Academy added a non-standard framing. (Wikipedia confirms our earlier suspicion.)

## Quotes worth keeping

> A defect represents the nonfulfilment of intended usage requirements, whereas a nonconformity indicates the nonfulfilment of specified requirements.

## Open questions / gaps to chase

- Wikipedia is a tertiary source. For interview-level confidence on the 25010 characteristics, ingest the actual ISO/IEC 25010:2011 document or a primary write-up.
- The McCall 1977 GE model is the upstream of all software quality models — worth a separate source ingest if you want full historical depth.
- The "compliance" sub-characteristic appearing once per top-level characteristic suggests a regulatory-compliance framing baked into the standard. Worth a dedicated note when more sources arrive.
