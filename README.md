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
