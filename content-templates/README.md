# Authoring templates

Copy a template into `src/writing/...` and replace the prompts with your own words.
Files in this folder are never rendered by the site.

| Copy to | Template |
|---|---|
| `src/writing/intro/journey.md`, `philosophy.md`, `practice.md` | `prose.md` |
| `src/writing/reflections/tap.md`, `tos-coverage.md`, `appendix.md` | `prose.md` |
| `src/writing/reflections/tos-exam.md` | `reflection.md` |
| `src/writing/entries/<id>/material.md` | `material.md` |
| `src/writing/entries/<id>/key.md` | `key.md` |
| `src/writing/entries/<id>/rationale.md` | `prose.md` |
| `src/writing/entries/<id>/reflection.md` | `reflection.md` |

`<id>` is the entry ID in lowercase, e.g. `q-01`, `pt-01`.
Add `draft: true` to the frontmatter to keep a file hidden while you work on it.
