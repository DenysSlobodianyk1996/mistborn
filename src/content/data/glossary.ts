import type { Book, Localized } from '../../domain/wheel';
import type { GlossaryAlias, GlossaryEntryRecord } from '../types';

const l = (uk: string, en: string): Localized => ({ uk, en });
const alias = (firstBook: Book, uk: string, en: string): GlossaryAlias => ({ firstBook, text: { uk, en } });

/**
 * The Glossary entries: the Ars Arcanum's names and terms, retold in our own
 * words (ADR-0001: never quote the books). Each entry needs both Locales, a
 * Glossary category and a First book; aliases carry their own First book.
 * A definition may only use facts from its entry's First book or earlier.
 *
 * Adding entries (#15): append a record anywhere (the Glossary sorts itself),
 * keep ids kebab-case and unique, point `seeAlso` at existing ids, and give
 * Metal entries a `metalId`. `npm run check` runs the content check over all
 * of them (`checkGlossary`).
 *
 * UA names: the Source edition's vocabulary where it has one (Вен, Кельсі,
 * Луґадель, Пан Всевладар, Гатсінські провалля, the Misting names). Other
 * people's names (Сейзед, Гаммонд, ТенСун) and Хранитель, Кандра, Руїна,
 * Збереження, Гемалургія are provisional until checked against the UA books (#6).
 */
export const GLOSSARY_ENTRIES: readonly GlossaryEntryRecord[] = [
  // Magic
  {
    id: 'allomancy', category: 'magic', firstBook: 1,
    title: l('Алломантія', 'Allomancy'),
    definition: l(
      'Вроджений дар «спалювати» проковтнутий метал і брати з нього силу; кожен метал дає своє.',
      'An inborn gift for "burning" a swallowed metal to draw power from it; each metal grants something different.'),
    seeAlso: ['misting', 'mistborn', 'flare', 'feruchemy'],
  },
  {
    id: 'flare', category: 'magic', firstBook: 1,
    title: l('Спалахнути', 'Flare'),
    definition: l(
      'Палити метал на повну: сила зростає, але запас вигорає значно швидше.',
      'To burn a metal harder than usual: more power, but the reserve runs out much faster.'),
    seeAlso: ['allomancy'],
  },
  {
    id: 'anchor', category: 'magic', firstBook: 1,
    title: l('Якір', 'Anchor'),
    definition: l(
      'Металевий предмет, на який спирається алломант, коли відштовхується від нього чи тягне до себе.',
      'A metal object an Allomancer braces against when pushing away from it or pulling on it.'),
    seeAlso: ['steel', 'iron'],
  },
  {
    id: 'coppercloud', category: 'magic', firstBook: 1,
    title: l('Мідна хмара', 'Coppercloud'),
    definition: l(
      'Невидимий заслін довкола Димника, під яким алломантію не чути ззовні.',
      'An unseen shelter around a Smoker; Allomancy used inside it cannot be sensed from outside.'),
    seeAlso: ['smoker', 'copper'],
  },
  {
    id: 'feruchemy', category: 'magic', firstBook: 1,
    title: l('Ферухімія', 'Feruchemy'),
    definition: l(
      'Мистецтво відкладати частку себе — силу, вагу, спогади — у металі, щоб забрати її згодом.',
      'The Art of setting aside part of yourself, such as strength, weight or memories, in metal to take back later.'),
    seeAlso: ['metalmind', 'keeper', 'hemalurgy'],
  },
  {
    id: 'metalmind', category: 'magic', firstBook: 1,
    title: l('Металоум', 'Metalmind'),
    definition: l(
      'Металева прикраса — браслет, перстень, — у якій ферухімік зберігає накопичене.',
      'A piece of metal jewellery, such as a bracer or ring, in which a Feruchemist keeps what they have stored.'),
    seeAlso: ['feruchemy'],
  },
  {
    id: 'hemalurgy', category: 'magic', firstBook: 3,
    title: l('Гемалургія', 'Hemalurgy'),
    definition: l(
      'Мистецтво, що металевим шипом відриває силу в однієї людини й передає її іншій.',
      'The Art of tearing a power out of one person with a metal spike and passing it to another.'),
    seeAlso: ['allomancy', 'feruchemy'],
  },

  // Mistings
  {
    id: 'misting', category: 'mistings', firstBook: 1,
    title: l('Імлистий', 'Misting'),
    definition: l(
      'Алломант, якому підвладний лише один метал; у кожного металу своя назва такого алломанта.',
      'An Allomancer who can burn just one metal; each metal\'s Misting has a name of its own.'),
    seeAlso: ['mistborn', 'coinshot', 'lurcher', 'smoker', 'thug'],
  },
  {
    id: 'mistborn', category: 'mistings', firstBook: 1,
    title: l('З-імли-народжений', 'Mistborn'),
    definition: l(
      'Рідкісний алломант, здатний спалювати кожен алломантичний метал.',
      'A rare Allomancer able to burn every Allomantic metal.'),
    seeAlso: ['misting', 'allomancy'],
  },
  {
    id: 'coinshot', category: 'mistings', firstBook: 1,
    title: l('Монетостріл', 'Coinshot'),
    definition: l(
      'Імлистий зі сталлю: відштовхує метал, часто запускаючи монети, мов кулі.',
      'A Misting who burns steel and pushes on metal, often firing coins like bullets.'),
    seeAlso: ['steel', 'misting'],
  },
  {
    id: 'lurcher', category: 'mistings', firstBook: 1,
    title: l('Смикач', 'Lurcher'),
    definition: l(
      'Імлистий із залізом: притягує метал до себе або себе до металу.',
      'A Misting who burns iron, pulling metal towards themselves, or themselves towards metal.'),
    seeAlso: ['iron', 'misting'],
  },
  {
    id: 'smoker', category: 'mistings', firstBook: 1,
    title: l('Димник', 'Smoker'),
    definition: l(
      'Імлистий з міддю, що ховає алломантію — свою й сусідів — від чужого чуття.',
      'A Misting who burns copper, hiding their own and others\' Allomancy from being sensed.'),
    seeAlso: ['copper', 'coppercloud', 'misting'],
  },
  {
    id: 'thug', category: 'mistings', firstBook: 1,
    title: l('Громило', 'Thug'),
    aliases: [alias(1, "П'ютеромʼяз", 'Pewterarm')],
    definition: l(
      "Імлистий з п'ютером: дужчий, швидший і витриваліший за звичайну людину.",
      'A Misting who burns pewter, growing stronger, quicker and tougher than anyone ordinary.'),
    seeAlso: ['pewter', 'misting', 'hammond'],
  },

  // Metals
  {
    id: 'steel', category: 'metals', firstBook: 1, metalId: 'steel',
    title: l('Сталь', 'Steel'),
    definition: l(
      'Метал, що дає змогу відштовхувати від себе довколишній метал.',
      'The metal that lets an Allomancer push nearby metal away.'),
    seeAlso: ['coinshot', 'iron', 'anchor'],
  },
  {
    id: 'iron', category: 'metals', firstBook: 1, metalId: 'iron',
    title: l('Залізо', 'Iron'),
    definition: l(
      'Метал, що дає змогу тягнути довколишній метал до себе.',
      'The metal that lets an Allomancer pull nearby metal closer.'),
    seeAlso: ['lurcher', 'steel', 'anchor'],
  },
  {
    id: 'pewter', category: 'metals', firstBook: 1, metalId: 'pewter',
    title: l("П'ютер", 'Pewter'),
    definition: l(
      'Метал, що підсилює тіло: силу, рівновагу, стійкість до болю й ран.',
      'The metal that strengthens the body: power, balance, and endurance of pain and wounds.'),
    seeAlso: ['thug'],
  },
  {
    id: 'copper', category: 'metals', firstBook: 1, metalId: 'copper',
    title: l('Мідь', 'Copper'),
    definition: l(
      'Метал, що приховує алломантію від тих, хто її відчуває.',
      'The metal that hides Allomancy from anyone trying to sense it.'),
    seeAlso: ['smoker', 'coppercloud'],
  },
  {
    id: 'atium', category: 'metals', firstBook: 1, metalId: 'atium',
    title: l('Атій', 'Atium'),
    definition: l(
      'Рідкісний і дорогий метал з Гатсінських проваль; той, хто його палить, бачить чужі рухи на мить наперед.',
      'A rare, costly metal from the Pits of Hathsin; whoever burns it sees what others will do a moment ahead.'),
    seeAlso: ['pits-of-hathsin'],
  },
  {
    id: 'aluminum', category: 'metals', firstBook: 2, metalId: 'aluminum',
    title: l('Алюміній', 'Aluminum'),
    definition: l(
      'Метал, що, згоряючи, разом знищує всі інші метали в запасі алломанта.',
      'A metal that, once burned, wipes out every other metal the Allomancer has in reserve.'),
    seeAlso: ['allomancy'],
  },

  // People
  {
    id: 'kelsier', category: 'people', firstBook: 1,
    title: l('Кельсі', 'Kelsier'),
    aliases: [alias(1, 'Кел', 'Kell'), alias(1, 'Уцілілий з Гатсіну', 'Survivor of Hathsin')],
    definition: l(
      'Ватажок злодійської ватаги, З-імли-народжений, що вирвався з Гатсінських проваль і задумав повалити імперію.',
      'Leader of a thieving crew; a Mistborn who escaped the Pits of Hathsin and set out to bring down the empire.'),
    seeAlso: ['vin', 'pits-of-hathsin', 'lord-ruler'],
  },
  {
    id: 'vin', category: 'people', firstBook: 1,
    title: l('Вен', 'Vin'),
    definition: l(
      'Вулична злодійка, яка дізнається, що вона З-імли-народжена, і пристає до ватаги Кельсі.',
      'A street thief who learns she is Mistborn and joins Kelsier\'s crew.'),
    seeAlso: ['kelsier', 'mistborn'],
  },
  {
    id: 'hammond', category: 'people', firstBook: 1,
    title: l('Гаммонд', 'Hammond'),
    aliases: [alias(1, 'Гем', 'Ham')],
    definition: l(
      'Громило з ватаги Кельсі, який понад усе любить заплутані філософські суперечки.',
      'A Thug in Kelsier\'s crew who loves nothing more than a tangled philosophical argument.'),
    seeAlso: ['thug', 'kelsier'],
  },
  {
    id: 'sazed', category: 'people', firstBook: 1,
    title: l('Сейзед', 'Sazed'),
    aliases: [alias(1, 'Сейз', 'Saze'), alias(3, 'Герой Віків', 'Hero of Ages')],
    definition: l(
      'Террисійський управитель і Хранитель, що допомагає ватазі Кельсі й носить у металоумах пам’ять про давні віри.',
      'A Terris steward and Keeper who helps Kelsier\'s crew and carries the memory of old faiths in his metalminds.'),
    seeAlso: ['keeper', 'terris', 'metalmind'],
  },
  {
    id: 'lord-ruler', category: 'people', firstBook: 1,
    title: l('Пан Всевладар', 'Lord Ruler'),
    definition: l(
      'Безсмертний імператор, що тисячу років тримає Останню Імперію у своїй владі.',
      'The immortal emperor who has held the Final Empire in his grip for a thousand years.'),
    seeAlso: ['luthadel', 'skaa'],
  },

  // Kandra & Terris
  {
    id: 'keeper', category: 'kandra-terris', firstBook: 1,
    title: l('Хранитель', 'Keeper'),
    definition: l(
      'Ферухімік із Террису, що відкладає в металоуми знання, аби вони не загинули.',
      'A Terris Feruchemist who stores knowledge in metalminds so that it is never lost.'),
    seeAlso: ['feruchemy', 'terris', 'sazed'],
  },
  {
    id: 'terris', category: 'kandra-terris', firstBook: 1,
    title: l('Террис', 'Terris'),
    definition: l(
      'Північний край і його народ, відомий вишколеними управителями на службі знаті.',
      'A northern land and its people, known for the trained stewards who serve the nobility.'),
    seeAlso: ['keeper', 'sazed'],
  },
  {
    id: 'kandra', category: 'kandra-terris', firstBook: 1,
    title: l('Кандра', 'Kandra'),
    definition: l(
      'Істота без власного скелета, що позичає чужі кістки й так набуває чужої подоби.',
      'A creature with no skeleton of its own that borrows another\'s bones to take on their likeness.'),
    seeAlso: ['tensoon', 'blessing'],
  },
  {
    id: 'tensoon', category: 'kandra-terris', firstBook: 2,
    title: l('ТенСун', 'TenSoon'),
    definition: l(
      'Кандра, що служить за Контрактом і дедалі більше сумнівається в законах свого народу.',
      'A kandra serving under Contract who comes to doubt the laws of his people.'),
    seeAlso: ['kandra'],
  },
  {
    id: 'blessing', category: 'kandra-terris', firstBook: 2,
    title: l('Благословення', 'Blessing'),
    definition: l(
      'Особливий дар кандри, що дає їй додаткову здатність, як-от силу чи ясність думки.',
      'A kandra\'s special gift that grants an extra ability, such as strength or clarity of mind.'),
    seeAlso: ['kandra'],
  },

  // Places & World
  {
    id: 'luthadel', category: 'places', firstBook: 1,
    title: l('Луґадель', 'Luthadel'),
    definition: l(
      'Столиця Останньої Імперії: місто кузень, ткацьких майстерень, високих твердинь знаті й попелу.',
      'The Final Empire\'s capital: a city of forges, mills, noble keeps and ash.'),
    seeAlso: ['lord-ruler', 'skaa'],
  },
  {
    id: 'pits-of-hathsin', category: 'places', firstBook: 1,
    title: l('Гатсінські провалля', 'Pits of Hathsin'),
    definition: l(
      'Печери, де в’язні видобувають атій і звідки майже ніхто не повертається живим.',
      'Caverns where prisoners mine atium, and from which almost no one comes back alive.'),
    seeAlso: ['atium', 'kelsier'],
  },
  {
    id: 'mist', category: 'places', firstBook: 1,
    title: l('Імла', 'Mist'),
    definition: l(
      'Густий туман, що щоночі огортає землю; прості люди його бояться, а алломанти в ньому як удома.',
      'A thick fog that cloaks the land every night; ordinary folk fear it, while Allomancers feel at home in it.'),
    seeAlso: ['mistborn'],
  },
  {
    id: 'skaa', category: 'places', firstBook: 1,
    title: l('Скаа', 'Skaa'),
    definition: l(
      'Поневолений трудовий люд Останньої Імперії, що працює на знать без права голосу.',
      'The enslaved working people of the Final Empire, toiling for the nobility with no say of their own.'),
    seeAlso: ['lord-ruler', 'luthadel'],
  },
  {
    id: 'well-of-ascension', category: 'places', firstBook: 2,
    title: l('Джерело Вознесіння', 'Well of Ascension'),
    definition: l(
      'Переказне місце сили, що нібито дарує тому, хто його знайде, змогу змінити світ.',
      'A place of power from legend, said to grant whoever finds it the means to change the world.'),
    seeAlso: ['ruin'],
  },

  // Powers
  {
    id: 'ruin', category: 'powers', firstBook: 2,
    title: l('Руїна', 'Ruin'),
    definition: l(
      'Прадавня сила, що прагне розпаду й кінця всього сущого.',
      'An ancient power that craves decay and the end of all things.'),
    seeAlso: ['preservation'],
  },
  {
    id: 'preservation', category: 'powers', firstBook: 3,
    title: l('Збереження', 'Preservation'),
    definition: l(
      'Прадавня сила сталості й незмінності, противага Руїні.',
      'An ancient power of stability and permanence, the counterweight to Ruin.'),
    seeAlso: ['ruin'],
  },
];
