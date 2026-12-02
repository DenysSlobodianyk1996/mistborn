# Allomancy Wheel («Коло Алломантії»)

Unofficial fan reference for Brandon Sanderson's Mistborn trilogy: a clickable Wheel of Metals plus a Glossary. Web app → PWA → Android (Capacitor).

**Status:** [spec #1](https://github.com/DenysSlobodianyk1996/mistborn/issues/1) implemented and merged (PR #18; tickets #5, #7–#16 done); live at https://denysslobodianyk1996.github.io/mistborn/ (auto-deployed from `main` by `.github/workflows/pages.yml`), built to the approved design in `docs/design/ash-and-mist/`. Open follow-ups: #6 (provisional UA terms, needs a human) and #19 (8 missing Glossary entries, wording spot check). Key commands: `npm run check` (types, lint, unit tests), `npm run e2e` (Playwright smoke), `npm run build:pages` (GitHub Pages build); Android: `docs/android-build.md`.

## Read first

- `GLOSSARY.md`: domain language. Use these terms in code, issues and tests.
- `docs/adr/`: decisions; flag anything that contradicts them.
- `docs/content-catalogue.md`: what the reference photos contain, the metal data, and what still needs translating.
- `docs/design/`: design rounds and a local snapshot of the Claude Design canvas (https://claude.ai/artifact/DQheCLtepVWoedhdQ9u1NG). Once a round is approved, it is the source of truth for layout, tokens and motion.

## Hard rules

- **Legal ([ADR-0001](docs/adr/0001-own-art-own-words-no-scans.md)):** never commit, ship or trace the book photos in `docs/reference/` or `docs/copyrights/` (they're git-ignored). Reuse facts only, and write all content in our own words. Never quote the Ars Arcanum verbatim.
- **Spoilers:** every content fact carries a First book (1–3). Nothing beyond the reader's Reading progress may render unveiled.
- **Locales:** UA is the default, EN the second. Every content item exists in both, or the content check fails.
- **Stack ([ADR-0003](docs/adr/0003-react-not-vue.md)):** React + Vite + TypeScript. `~/work/rest/dot-line` and `~/work/rest/teach-clock` (Vue) show the approach for PWA, Capacitor and signing; don't copy their code.
- **Android ([ADR-0004](docs/adr/0004-android-builds-local-only.md)):** local APK/AAB builds only. No store, no Android CI/CD, no automatic deploy.

## Git workflow

Work on feature branches in git worktrees; never commit to `main` directly. Commit freely, push feature branches, open pull requests **ready for review**. Merge only when the owner asks.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues on `DenysSlobodianyk1996/mistborn` (`gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
