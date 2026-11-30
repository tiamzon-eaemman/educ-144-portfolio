# Assessment Portfolio Website

A static, read-only academic portfolio built with **Astro + TypeScript + plain CSS**, following
`../ASSESSMENT_PORTFOLIO_WEBSITE_PLAN.md`. The Term Assessment Plan (`/tap/`) is the main table of
contents, and every assessment is one click away from its TAP row.

## Commands

Requires Node 18.20+ / 20.3+ / 22+. Astro is pinned to v5 because Astro 7 needs Node ≥ 22.23.4.

```bash
npm install
npm run dev       # http://localhost:4321 (includes the dev-only checklist at /checks/)
npm run build     # static output in dist/
npm run preview   # serve the production build locally
```

## Where content goes

There is one source of truth for every value. `null` shows as a visible **Pending** marker.
Never replace a `null` with a guess.

| What | File |
|---|---|
| Subject, grade, key stage, school year, term, dates, DO 015 weight group | `src/data/portfolio.ts` |
| Competencies, objectives, TAP rows (route, rule citation, rationale) | `src/data/tap.ts` |
| Entry metadata, exit-ticket decision tables, analytic rubric | `src/data/entries.ts` |
| Final TOS and final mock exam (exact wording) | `src/data/tosExam.ts` |
| Appendix file index | `src/data/appendix.ts` |
| AI Use Note fields | `src/data/aiUse.ts` |
| Verified DepEd policy tables and citations | `src/data/policy.ts` |
| Your own prose (intro, rationale, reflections, items, keys) | `src/writing/**.md` (see `content-templates/`) |
| Public PDFs / originals (PII redacted) | `public/documents/` |

### Adding an assessment entry
1. Add an object to `entries` in `src/data/entries.ts` (unique ID such as `Q-02`).
2. Create `src/writing/entries/q-02/material.md`, `key.md`, `rationale.md` and `reflection.md` from `content-templates/`.
3. Put the file in `public/documents/`, then add an appendix record with its `path`.
4. Reference the entry ID in the right TAP row(s) in `src/data/tap.ts`.

The entry page `/assessment/q-02/`, the category card, the TAP link and the appendix row are all generated from these.

### Weights
Set `keyStage` (`KS2` / `KS3` / `KS4`) and copy the exact `group` string from `src/data/policy.ts`
into `weightGroup`. The TAP then shows WW / PT / EX with the table and page citation.

### Before submission
- Run `npm run dev` and open `/checks/`. Resolve every **error** and **gap**, and decide on every **review** item.
- Delete all records marked `placeholder: true`.
- The yellow "Draft" banner disappears only when the checklist is empty.

## Deployment (static, no login)

Any static host works. Output is `dist/`, there is no backend, and no secrets are needed.

- **Netlify / Vercel:** import the repo. Build command `npm run build`, output directory `dist`.
- **GitHub Pages (project site):** build with
  `BASE_PATH=/<repo-name>/ SITE_URL=https://<user>.github.io npm run build` and publish `dist/`
  (e.g. with the official `withastro/action`). All internal links already respect the base path.
  On Windows Git Bash, prefix the command with `MSYS_NO_PATHCONV=1`. Otherwise Git Bash rewrites `/<repo-name>/` into a Windows path.

After deploying (only once the author approves):
1. Open the production URL in a signed-out / incognito window on desktop and mobile.
2. Reload deep links directly (`/tap/`, `/assessment/pt-01/`, `/mock-exam/#item-1`).
3. Open every View / Download link in the Appendix.
4. If any evidence remains in Google Drive, check that each file's sharing is set to "Anyone with the link".

Do not commit confidential source files, student records, credentials or private feedback logs.
`CONTENT_GAPS.md` is an internal note: it is outside `public/` and is never published.
