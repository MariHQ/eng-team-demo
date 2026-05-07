# eng-team-demo

A pretend application used to exercise the Mari GitHub App install + docs deploy pipeline.

- `docs/` — markdown that Mari builds into a Docusaurus site at `https://eng-team-demo.marihq.mari.guru/`
- `src/` — a tiny TypeScript service (no real functionality; just gives Mari something realistic to read)
- `package.json` — scaffolding so the repo looks like a real Node project to crawlers

Folders inside `docs/` become document hierarchies on the published site.
