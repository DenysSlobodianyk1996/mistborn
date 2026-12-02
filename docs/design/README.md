# Design

The Design phase from the [spec (#1)](https://github.com/DenysSlobodianyk1996/mistborn/issues/1). Implementation waits until the owner approves a design.

| Round | Live canvas | Local snapshot | Status |
|---|---|---|---|
| 1 · Ash & Mist | [Claude Design canvas](https://claude.ai/artifact/DQheCLtepVWoedhdQ9u1NG) (private to the owner) | [`ash-and-mist/`](ash-and-mist/) | ✅ Approved 2026-12-02 |

## Round 1 · Ash & Mist (2026-12-02)

| Board | File | Shows |
|---|---|---|
| Welcome / Reading progress | `Welcome.dc.html` | First launch: "How many books have you read?" (1 / 2 / all 3, default 3) |
| Wheel | `Main.dc.html` | 16-Segment Wheel, Reading progress chip, Locale switch, legend, bottom nav |
| Metal detail | `Detail.dc.html` | Wheel faces the chosen Segment down; panel with Allomancy / Feruchemy / Hemalurgy tabs, prev/next/pair, veiled spoilers |
| Glossary | `Glossary.dc.html` | Search, Grouping (category / book / A–Я), collapsible groups, veiled entries |
| Desktop | `Desktop.dc.html` | Wheel faces right; the three Arts side by side |
| Wheel component | `Wheel.dc.html` | The reusable Wheel (props: lang, selected, progress, face, dim, lift, size) |
| Motion | `Motion.dc.html` | Storyboard: flare → turn → lift → travel → mist reveal → return, plus reduce-motion |
| Metal symbols | `Symbols.dc.html` | 14 original symbols plus the Unknown slot, by Quarter, each with the idea behind it |

**Metal symbols:** a 24 × 24 grid, 1.6 stroke, round caps. Internal metals sit in a filled roundel, External ones in a hollow ring. Each symbol shows the power, not the book glyph:

- **Physical:**
  - Iron: horseshoe magnet
  - Steel: coin in flight
  - Tin: eye
  - Pewter: shield with a rising chevron
- **Mental:**
  - Zinc: flame
  - Brass: calm waves
  - Copper: cloud
  - Bronze: waves from a point
- **Temporal:**
  - Gold: clock turning back
  - Electrum: clock turning forward
  - Atium: shadows ahead of a figure
  - Malatium: shadows behind a figure
- **Enhancement:**
  - Aluminum: empty crossed-out circle
  - Duralumin: burst

The SVG paths live in `Symbols.dc.html` (`ICON`) and are reused by the Wheel, the Metal detail, Desktop and Motion.

**Look:** ash-dark ground `#0E1013`, mist `#9FB3C8`, text `#E8E6E1`. Quarter accents: Physical `#8FB4E3`, Mental `#D6B36A`, Temporal `#B9A6E0`, Enhancement `#86C7B5`. Type: Cormorant Garamond (display) and Inter (text), both with Cyrillic.

**Open points:**
- Metal symbols: the first original set is drawn (see above). Push/Pull is no longer marked on the symbol; the pair sits side by side in each Ring, and the Metal detail shows Polarity as a badge.
- Ukrainian terms marked `*` are provisional (see `docs/content-catalogue.md`). The UA titles of Books 1 and 3 are confirmed: «Остання Імперія» and «Герой Віків».
- All descriptions are our own words.

### About the snapshot

`ash-and-mist/` is a copy of the canvas files (`canvas.json` + `*.dc.html`) at the time of this PR. They are Claude Design components: they render only inside the Claude Design runtime (`support.js`), not as standalone pages. Treat them as the design source of truth for implementation (layout, tokens, copy, Wheel geometry in `Wheel.dc.html`). The live canvas may move ahead of this snapshot; refresh it when a design round is approved.
