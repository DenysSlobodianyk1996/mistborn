# Content catalogue

What the reference photos contain, what the app may reuse, and what still has to be written or translated.

> **Legal rule for everything below** (see [ADR-0001](adr/0001-own-art-own-words-no-scans.md)): the photos are *reference only*. They are never committed and never shipped. The app reuses **facts** (which metal does what, which names exist) and writes every description **in its own words**. Book art (the wheel illustrations, metal glyphs, covers) is never copied; the app draws its own.

## Source editions

| Lang | Book | Publisher | Notes |
|------|------|-----------|-------|
| EN | *The Hero of Ages* (Mistborn Book Three) | Gollancz, 2010. © Dragonsteel, LLC 2008. ISBN 978 0 575 08994 5 | Ars Arcanum, pp. 726–741 |
| UA | *Джерело Вознесіння* (*The Well of Ascension*), серія «З-імли-народжені» | Артвидавництво «Небо», Київ, 2024. Переклад: Олексій Чупа. Ілюстрації: Тарас Копанський. ISBN 978-617-8383-58-9 | Ars Arcanum, pp. ~831–834 |

These two editions, plus the trilogy as a whole (*The Final Empire*, *The Well of Ascension*, *The Hero of Ages*), are credited on the app's About screen.

## Photo inventory

Photos live locally in `docs/reference/{en,ua}/` and `docs/copyrights/` and are git-ignored. File names are the ones the user supplied.

### EN: *The Hero of Ages*

| File (`docs/reference/en/`) | Pages | Contents |
|---|---|---|
| `…184563.jpg` | (front matter) | "The Mistborn Saga": three cover thumbnails. *Not reusable* (cover art). Gives the visual mood: white page, ink figures, blue mist ribbons. |
| `…184572.jpg` | 726–727 | **Metals Quick Reference Chart**: small round 4×4 wheel illustration plus a table of 14 metals × Allomantic / Feruchemical / Hemalurgic power. **Main data source.** |
| `…184570.jpg`, `…184571.jpg` | 728–729 | Names and Terms: Alendi → Burnlands (same spread, photographed twice) |
| `…184568.jpg` | 730–731 | Camon → Fedre |
| `…184569.jpg` | 732–733 | Felt → Kandra |
| `…184567.jpg` | 734–735 | Kandra (cont.) → Mistcloak |
| `…184566.jpg` | 736–737 | Mistcloak (cont.) → Reen |
| `…184565.jpg` | 738–739 | Release → Streetslot |
| `…184564.jpg` | 740–741 | Survivor of Hathsin → Yomen; start of "Summaries of Previous Books" |

### UA: *Джерело Вознесіння*

| File (`docs/reference/ua/`) | Pages | Contents |
|---|---|---|
| `…184575.jpg` | ~830–831 | **«Таблиця алломантичних металів»**: a large illustrated wheel with three labelled quarters (ФІЗИЧНІ, МЕНТАЛЬНІ, ЧАСОВІ), each split into Внутрішні / Зовнішні rings, with the fourth quarter cut away. Plus a table of 12 metals × Алломантична / Ферухімічна сила. Footnote: italic = external, bold = "pushing". **Main UA source and the layout reference for the wheel.** |
| `…184574.jpg` | 832–833 | «Словничок алломантичних термінів»: Алюміній, Атій, Бронза, Гамівник, Громило, Димник, Залізо, З-імли-народжений, Золото, Латунь, Малатій… |
| `…184573.jpg` | 834 | (cont.): Мідь, Монетостріл, Олово, Оловоокий, Підбурювач, П'ютер, П'ютеромʼяз, Смикач, Сталь, Шукач, Цинк |

### Copyright pages (`docs/copyrights/`)

| File | Edition |
|---|---|
| `…184615.jpg` | UA *Джерело Вознесіння*: imprint page (credits above) |
| `…184616.jpg` | EN *The Hero of Ages*: imprint page (credits above) |

## Metal data: reusable facts

Facts merged from both tables. The app stores them in its own content files with its **own wording**. The cells below are short fact labels for cross-checking, not text to ship.

Axes: **Quarter** (Physical / Mental / Temporal / Enhancement), **Direction** (Internal / External), **Polarity** (Pull / Push).

| # | EN | UA | Quarter | Dir. | Pol. | Allomancy | Feruchemy (stores) | Hemalurgy (steals) | Misting EN / UA |
|---|----|----|---------|------|------|-----------|--------------------|--------------------|-----------------|
| 1 | Iron | Залізо | Physical | External | Pull | pulls nearby metal | weight | human strength | Lurcher / Смикач |
| 2 | Steel | Сталь | Physical | External | Push | pushes nearby metal | physical speed | Allomantic physical powers | Coinshot / Монетостріл |
| 3 | Tin | Олово | Physical | Internal | Pull | enhances senses | senses | human senses | Tineye / Оловоокий |
| 4 | Pewter | П'ютер | Physical | Internal | Push | enhances physical abilities | strength | Feruchemical physical powers | Thug, Pewterarm / Громило, П'ютеромʼяз |
| 5 | Zinc | Цинк | Mental | External | Pull | riots (inflames) emotions | mental speed | human emotional fortitude | Rioter / Підбурювач |
| 6 | Brass | Латунь | Mental | External | Push | soothes (dampens) emotions | warmth | Feruchemical mental attributes | Soother / Гамівник |
| 7 | Copper | Мідь | Mental | Internal | Pull | hides Allomantic pulses (coppercloud) | memories | human mental fortitude | Smoker / Димник |
| 8 | Bronze | Бронза | Mental | Internal | Push | hears Allomantic pulses | wakefulness | Allomantic mental powers | Seeker / Шукач |
| 9 | Atium | Атій | Temporal | External | Pull | sees others' futures | age | Allomantic temporal powers | (Atium Misting not named in trilogy) |
| 10 | Malatium | Малатій | Temporal | External | Push | sees others' pasts | unknown | unknown | (not named) |
| 11 | Gold | Золото | Temporal | Internal | Pull | sees own past | health | unknown | (not named) |
| 12 | Electrum | *«Невідомо»* in UA Book 2 | Temporal | Internal | Push | sees own future | unknown | unknown | (not named) |
| 13 | Aluminum | Алюміній | Enhancement | (Internal) | (Pull) | wipes all metal reserves | unknown | Allomantic enhancement powers | (not named) |
| 14 | Duralumin | — (not in UA Book 2) | Enhancement | (Internal) | (Push) | enhances next metal burned | unknown | unknown | (not named) |
| 15 | *unknown slot* | — | Enhancement | External | Pull | spoiler beyond trilogy | — | — | — |
| 16 | *unknown slot* | — | Enhancement | External | Push | spoiler beyond trilogy | — | — | — |

Values in brackets are **not printed in the two tables**. Verify them against the trilogy text before writing content. Slots 15–16 stay "unknown" in the trilogy; see [ADR-0002](adr/0002-sixteen-slot-wheel.md).

### Spoiler tags (first book where each fact is revealed)

Use these as the starting point and verify each one while writing content.

- **Book 1 (*The Final Empire*)**: the 8 basic metals (Allomancy), atium, gold, malatium (named, effect revealed at the end), Mistborn, Mistings, the basics of Feruchemy (Sazed, Keepers), Steel Inquisitors (without the mechanism).
- **Book 2 (*The Well of Ascension*)**: aluminum, electrum (UA edition prints it as «Невідомо»), duralumin, kandra Blessings, fuller Feruchemy detail.
- **Book 3 (*The Hero of Ages*)**: Hemalurgy (the whole third tab), Ruin/Preservation, the full 16-metal theory, the Hemalurgic column.

## Glossary inventory

### EN *Names and Terms* (pp. 728–741): about 150 entries

Grouped by the app's **Glossary category** (see `GLOSSARY.md`):

- **Magic**: Allomancy, Allomantic metals, Allomantic pulse, Anchor, Bronzepulse, Burn, Coppercloud, Extinguish, Flare, Ironpull, Metalmind, Pull, Push, Release, Tap, Riot, Soothe, Feruchemist / Keeper, Hemalurgy (via Inquisitor), Mistborn, Misting, Mistsickness, Hazekiller.
- **Mistings**: Coinshot, Lurcher, Pewterarm / Thug, Rioter, Seeker, Smoker, Soother, Tineye.
- **Metals**: Aluminum, Atium, Duralumin, Malatium (plus the chart metals).
- **People**: Alendi, Allrianne, Beldre, Breeze/Ladrian, Camon, Cett/Ashweather, Clubs/Cladent, Demoux, Dockson/Dox, Elend Venture, Fatren, Fedre, Felt, Goradel, Ham/Hammond, Hoid, Janarle, Jastes Lekal, Kelsier/Kell, Kwaan, Lekal, Lord Ruler/Rashek, Mare, Noorden, OreSeur, Patresen, Penrod, Quellion, Reen, Renoux, Sazed/Saze, Shan Elariel, Spook/Lestibournes, Straff Venture, Telden, Tindwyl, Vedlew, Vin/Valette Renoux, Wellen, Yeden, Yomen.
- **Kandra & Terris**: Blessing, Generations, Haddek, Homeland, Kanpaar, MeLaan, TenSoon, Trustwarren, Synod, Terris, Tathingdwen, Worldbringers, Keeper.
- **Places & World**: Ashfalls, Ashmounts, Burnlands, Canton, Channerel, Conventical of Seran, Deepness, Dominance, Fadrex, Final Empire, Khlennium, Koloss, Kredik Shaw, Luthadel, Mist, Mistwraith, New Empire, Pits of Hathsin, Satren, Siege of Luthadel, Skaa, Steel Ministry, Storage cavern, Streetslot, Tyrian Mount, Urteau, Well of Ascension, Collapse, Ascension.
- **Powers**: Preservation, Ruin.
- **Meta**: Llamas, Mistborn (Brandon's writing group): **excluded** (real people, not world lore).

### UA «Словничок алломантичних термінів» (pp. 832–834): about 25 entries

Allomancy terms only: the 12 metals plus the Misting names (Гамівник, Громило, Димник, Монетостріл, Оловоокий, Підбурювач, П'ютеромʼяз, Смикач, Шукач), З-імли-народжений, імлистий (Misting). It also gives canon UA names: Пан Всевладар (Lord Ruler), Вен (Vin), Кельсі (Kelsier), Луґадель (Luthadel), Гатсінські провалля (Pits of Hathsin), «штовхальний» / «притягальний» (push/pull), Фізичні / Ментальні / Часові, Внутрішні / Зовнішні.

## Reuse vs. translate

| Item | EN | UA | Action |
|---|---|---|---|
| Metal names, quarter/direction/polarity | ✅ chart | ✅ table (12/14) | Reuse as facts. Duralumin UA name: «Дюралюміній» (final, #6). |
| Allomantic power (1 line) | ✅ | ✅ | Rewrite in own words, both languages |
| Feruchemical power | ✅ | ✅ | Rewrite in own words, both languages |
| Hemalurgic power | ✅ | ❌ not in UA Book 2 | Written in our own words; the UA term for the Art is «Гемалургія» (final, #6) |
| Misting names | ✅ | ✅ | Reuse the names (single-word terms, used as vocabulary) |
| Section labels (Physical/Mental/Temporal, Internal/External, Push/Pull) | ✅ | ✅ | Reuse |
| "Enhancement" quarter label | from the trilogy text | ❌ | «Підсилювальні» (final, #6) |
| Glossary: magic terms | ✅ | ✅ partly | Rewrite own-words definitions; UA wording for Flare/Anchor/Burn/Extinguish/Coppercloud: translator's choice, final (#6) |
| Glossary: people, places, kandra, Terris | ✅ | ❌ | Translated. The UA edition's transliterations where it has them (Вен, Кельсі, Луґадель…); every other name is the translator's choice, final (#6) |
| Wheel illustration, metal glyphs | ✅ | ✅ | ❌ **Not reused**. Draw our own SVG symbols in a similar spirit, not traced |
| Covers | ✅ | ✅ | ❌ Not reused. Mood reference only |

## Confirmed UA terms

Checked by the owner against the physical UA editions ([#6](https://github.com/DenysSlobodianyk1996/mistborn/issues/6)):

| Term | UA | Source |
|---|---|---|
| Book 1 title (*The Final Empire*) | «Остання Імперія» | owner, UA edition |
| Book 3 title (*The Hero of Ages*) | «Герой Віків» | owner, UA edition |
| Tineye | «Оловоокий» | owner, UA *Джерело Вознесіння*, p. 834 |
| Pewterarm | «П'ютеромʼяз» | owner, UA *Джерело Вознесіння*, p. 834 |

Everything else the UA Source edition lacks is **final by owner decision 2026-12-02, translator's judgment** (#6): Електрум, Дюралюміній, Гемалургія, Підсилювальні (the Enhancement quarter), Хранитель (Keeper), Кандра, Руїна (Ruin), Збереження (Preservation), and the UA names of the Glossary's people, places, Kandra & Terris and magic terms. No UA term is provisional any more.

## Open content questions (for content tickets, not blocking the spec)

1. Do the two post-trilogy Enhancement slots show anything at all at spoiler level 3? Current decision: a locked "unknown" segment, no name.
