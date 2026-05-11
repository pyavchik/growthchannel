# SeniorQA Wiki — Schema

This repo is a personal, LLM-maintained knowledge base on senior-level QA engineering. It follows the LLM Wiki pattern: raw sources are immutable, the wiki is owned by the LLM, this file is the schema.

## Layout

```
raw/                    immutable source material — articles, papers, transcripts, clips
wiki/
  index.md              catalog of every wiki page (one-line summary each)
  log.md                chronological append-only record of ingests, queries, lints
  sources/              one page per ingested source (summary + key takeaways)
  concepts/             testing concepts, methodologies, processes (TDD, BDD, regression, exploratory…)
  entities/             tools, frameworks, companies, people (Playwright, k6, Postman…)
  topics/               cross-cutting syntheses, comparisons, deep dives
```

You (the LLM) own everything under `wiki/`. Never modify files under `raw/`.

## Page conventions

- File name: `kebab-case.md`. Match the canonical concept/entity name.
- Each page starts with a H1 title and a one-sentence definition/scope.
- Use Obsidian-style `[[wiki-links]]` for cross-references between wiki pages.
- Cite sources inline as `[[sources/source-slug]]` whenever a claim came from a specific source.
- YAML frontmatter is optional but useful for entity/concept pages:

  ```yaml
  ---
  type: concept | entity | source | topic
  tags: [automation, api, performance]
  sources: 3        # number of sources backing this page
  updated: 2026-05-09
  ---
  ```

- Keep pages focused. If a section grows beyond ~one screen, split it into its own page and link.

## Operations

### Ingest

When the user adds a source to `raw/` (or pastes one into chat) and asks to ingest:

1. Read the source end-to-end.
2. Discuss key takeaways briefly with the user before writing.
3. Create `wiki/sources/<slug>.md` — title, link to original (if any), 5–15 bullet takeaways, key quotes, open questions.
4. Identify which existing concept/entity pages this source touches. Update each:
   - Add a new fact or nuance, citing the source.
   - If it contradicts an existing claim, flag explicitly: `> ⚠️ Contradiction: [[sources/old]] says X; [[sources/new]] says Y`.
   - Bump `sources` count and `updated` date in frontmatter.
5. Create new concept/entity pages for any concepts/entities introduced that don't have a page yet.
6. Update `wiki/index.md` — add the new source, plus any new pages created.
7. Append an entry to `wiki/log.md`:
   ```
   ## [YYYY-MM-DD] ingest | <Source title>
   - touched: <list of pages>
   - new pages: <list>
   - notes: <one line>
   ```

A single ingest typically touches 5–15 wiki pages. That is expected.

### Query

When the user asks a question against the wiki:

1. Read `wiki/index.md` first to find candidate pages.
2. Drill into the relevant pages (and their links).
3. Answer with citations to wiki pages and (transitively) to sources.
4. If the answer is non-trivial — a comparison, synthesis, or new connection — propose filing it back as a `wiki/topics/<slug>.md` page. Do not file automatically; ask first.
5. Append a `query` entry to `log.md` only if the query produced a new page or surfaced a gap worth tracking.

### Lint

When the user asks for a lint pass:

- Contradictions across pages.
- Stale claims newer sources have superseded.
- Orphan pages (no inbound links).
- Concepts mentioned across many pages but lacking their own page.
- Missing cross-references where a page clearly relates to another.
- Data gaps that warrant a web search or a new source.

Report findings as a checklist; only act after the user picks what to address. Append a `lint` entry to `log.md`.

## Index format (`wiki/index.md`)

Grouped by category. Each line: `- [[path/page]] — one-line summary`. Keep it sorted within each section.

## Log format (`wiki/log.md`)

Append-only. Each entry begins with `## [YYYY-MM-DD] <op> | <subject>` so it's greppable: `grep "^## \[" wiki/log.md | tail -10`.

## Style for this domain (senior QA)

- Be precise about the difference between manual / automation, unit / integration / e2e, functional / non-functional.
- When ingesting tooling sources, separate "what the tool does" from "what this source claims about it" — the latter is opinion, the former is fact.
- Prefer citing primary sources (official docs, RFCs, standards) over secondary commentary when both are available.
- Interview-prep content is welcome but should be tagged `tags: [interview]` so it can be filtered.

## What not to do

- Don't restructure the wiki silently. Propose moves/renames before doing them.
- Don't summarize sources without reading them in full.
- Don't write the wiki on the user's behalf without an explicit ingest/query/lint request.
- Don't add Co-Authored-By lines or AI attribution to commits.
