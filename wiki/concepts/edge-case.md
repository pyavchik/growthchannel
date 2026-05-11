---
type: concept
tags: [fundamentals, definitions, test-design]
sources: 1
updated: 2026-05-09
---

# Edge Case

A situation that is **hard to reproduce but might result in bugs**. ([[sources/mate-academy-test-engineer-responsibility]])

In practice: inputs, states, or conditions that sit at the boundary of what the system was designed for — the rare combinations developers don't naturally think to handle, but real users eventually hit.

## Why edge cases matter

Most defects in production are not violations of the *happy path* — those are caught in dev. They are violations at the edges: empty inputs, maximum-length strings, concurrent access, network drops mid-request, timezone changes, leap seconds, the 366th day of the year. A senior tester's value is largely in *enumerating* these systematically rather than waiting for users to find them.

## Common categories

- **Boundary values** — min/max, off-by-one, zero, negative, just-above and just-below thresholds.
- **Empty / null / missing** — empty string vs null vs undefined vs absent.
- **Concurrency** — two writes to the same resource, race conditions, retry storms.
- **Network / IO** — timeouts, partial failures, connection drops mid-stream.
- **Time** — DST transitions, leap years, clock skew, expired sessions.
- **Locale / encoding** — RTL languages, multi-byte characters, Unicode normalization.
- **Scale** — empty dataset, single item, many items, very many items.

(This list expands as more sources are ingested — the Mate Academy source itself doesn't enumerate categories; it just names the term.)

## Related

- [[test-engineer]] — surfacing edge cases is one of the role's four core responsibilities.
- [[software-quality]] — many edge cases violate *implicit* requirements; finding them tightens the implicit spec.
- [[negative-testing]] — most edge cases are tested as negative scenarios.
- [[test-scenarios]] — the positive/negative axis these inhabit.
- [[boundary-value-analysis]] — the *systematic* technique for finding boundary edges.
- [[equivalence-class-testing]] — paired technique that picks one edge case per behavior class.

## Open threads

- The categories above are general-knowledge defaults, not from a source. Lint should flag when a real source on edge-case taxonomy gets ingested (boundary value analysis, equivalence partitioning) so this list can be replaced/cited.
