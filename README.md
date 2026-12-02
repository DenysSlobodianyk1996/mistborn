# Allomancy Wheel · Коло Алломантії

An unofficial, free fan reference for the **Mistborn** trilogy by Brandon Sanderson:

1. *The Final Empire* (*Mistborn*)
2. *The Well of Ascension*
3. *The Hero of Ages*

Tap a metal on the **Wheel** to see what it does in Allomancy, Feruchemy and Hemalurgy. Browse the **Glossary** of the world's names and terms. Tell the app how many books you've read and it keeps later spoilers veiled in mist. Ukrainian by default, English too.

Planned as a web app, an installable PWA and an Android app (Capacitor).

## Status

🛠️ **In progress.** Design round 1 (Ash & Mist) is approved, and implementation is split into [tickets #5–#16](https://github.com/DenysSlobodianyk1996/mistborn/issues/1). The walking skeleton (#5) renders the Wheel from content.

## Develop

Node 24+.

```bash
npm install
npm run dev     # the app at http://localhost:5173
npm run check   # type-check + lint + tests, in one command
npm run build   # production build into dist/
```

### Smoke tests (Playwright)

```bash
npm run e2e:install   # once: download Playwright's Chromium
npm run e2e           # build into dist-e2e/, serve it, run every smoke test
```

`npm run e2e` runs the flows in `e2e/` against a production build (service worker included) in three projects: **desktop** (1280 px), **phone** (390 px) and **small-phone** (320 px). It covers Wheel → Segment → Metal detail → switch Arts → close, the same flow with `prefers-reduced-motion: reduce`, the Locale switch, Glossary search → open an entry (and a Metal entry's link to the Wheel), and a reload with the network off after one visit. One project: `npm run e2e -- --project=phone`. Set `PW_PORT` (default 4180) to run two checkouts side by side.

When a flow fails, Playwright keeps a screenshot and a trace (every step's DOM, network and console) in `test-results/`; open them with `npx playwright show-report` or `npx playwright show-trace <path>/trace.zip`. The smoke tests are not part of `npm run check`.

### PWA and GitHub Pages

The build is an installable PWA: a Workbox service worker precaches every built asset (fonts included), so after one online visit the app works with the network off. When a new version is deployed, the app shows an update prompt; nothing reloads until the reader taps **Update**.

Live at **https://denysslobodianyk1996.github.io/mistborn/**. Every push to `main` deploys it: the [`pages.yml`](.github/workflows/pages.yml) workflow runs `npm run check`, then `npm run build:pages`, and publishes `dist/` to GitHub Pages (it can also be run by hand from the Actions tab). This covers the web app only; Android builds stay local (ADR-0004).

The base path comes from `BASE_PATH` (default `./`, which suits Capacitor and any static host). To try the Pages build locally:

```bash
npm run build:pages     # BASE_PATH=/mistborn/ npm run build
npm run preview:pages   # serve dist/ at http://localhost:4173/mistborn/ to try it
```

The install manifests (`start_url`, `scope`) and the service worker scope follow the base. `dist/404.html` is a copy of the page, so Pages serves the app for any path under the base; routes live in the URL hash (`#/glossary`).

Each Locale has its own install manifest (`manifest.uk.webmanifest`, `manifest.en.webmanifest`), and the page links the current one. The icons in `public/` are drawn from our own Wheel mark (`src/pwa/mark.ts`); after changing it, run `npm run generate-icons` and commit the files it writes.

### Android

Local APK and AAB builds via Capacitor (no store, no CI): see [`docs/android-build.md`](docs/android-build.md) for prerequisites, `npm run android:apk` / `android:release:apk` / `android:release:aab`, and the `ANDROID_KEYSTORE_*` signing variables.

| Doc | What |
|---|---|
| [Spec, issue #1](https://github.com/DenysSlobodianyk1996/mistborn/issues/1) | Problem, user stories, design phase, decisions, testing |
| [Design canvas](https://claude.ai/artifact/DQheCLtepVWoedhdQ9u1NG) | Live Claude Design canvas (private to the owner) |
| [`docs/design/`](docs/design/README.md) | Design rounds, local snapshot of the canvas, tokens, open points |
| [`GLOSSARY.md`](GLOSSARY.md) | Project vocabulary |
| [`docs/adr/`](docs/adr/) | Decisions and why |
| [`docs/content-catalogue.md`](docs/content-catalogue.md) | Source material inventory, metal data, translation to-dos |
| [`docs/reference/`](docs/reference/README.md) | Where the (local-only) book photos go |

## Disclaimer

This is an unofficial fan project. It is not affiliated with or endorsed by Brandon Sanderson, Dragonsteel, Gollancz/Tor or Артвидавництво «Небо». *Mistborn* and all related names are © Dragonsteel, LLC. The app is non-commercial, uses its own artwork, and describes the books' concepts in its own words.

Based on:
- Brandon Sanderson, *The Hero of Ages*. Gollancz, 2010. © Dragonsteel, LLC 2008.
- Брендон Сандерсон, *Джерело Вознесіння*, пер. Олексій Чупа. Артвидавництво «Небо», 2024 (серія «З-імли-народжені»).
- The Mistborn trilogy as a whole: *The Final Empire* (2006), *The Well of Ascension* (2007), *The Hero of Ages* (2008).
