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
 * Луґадель, Пан Всевладар, Гатсінські провалля, the Misting names, the book
 * titles). Every other UA name and term (Хранитель, Кандра, Руїна, Збереження,
 * Гемалургія, Електрум, Дюралюміній, the people, places and Kandra & Terris
 * names) is final: the owner chose the translator's judgment over waiting for
 * the UA editions (#6, 2026-12-02). Follow the same style for new entries.
 */
export const GLOSSARY_ENTRIES: readonly GlossaryEntryRecord[] = [
  // Magic
  {
    id: 'allomancy', category: 'magic', firstBook: 1,
    title: l('Алломантія', 'Allomancy'),
    definition: l(
      'Вроджений дар «спалювати» проковтнутий метал і брати з нього силу; кожен метал дає своє.',
      'An inborn gift for "burning" a swallowed metal to draw power from it; each metal grants something different.'),
    seeAlso: ['misting', 'mistborn', 'flare', 'feruchemy', 'hemalurgy', 'aluminum', 'allomantic-metals', 'burn', 'hazekiller'],
  },
  {
    id: 'flare', category: 'magic', firstBook: 1,
    title: l('Спалахнути', 'Flare'),
    definition: l(
      'Палити метал на повну: сила зростає, але запас вигорає значно швидше.',
      'To burn a metal harder than usual: more power, but the reserve runs out much faster.'),
    seeAlso: ['allomancy', 'burn', 'duralumin'],
  },
  {
    id: 'anchor', category: 'magic', firstBook: 1,
    title: l('Якір', 'Anchor'),
    definition: l(
      'Металевий предмет, на який спирається алломант, коли відштовхується від нього чи тягне до себе.',
      'A metal object an Allomancer braces against when pushing away from it or pulling on it.'),
    seeAlso: ['steel', 'iron', 'push'],
  },
  {
    id: 'coppercloud', category: 'magic', firstBook: 1,
    title: l('Мідна хмара', 'Coppercloud'),
    definition: l(
      'Невидимий заслін довкола Димника, під яким алломантію не чути ззовні.',
      'An unseen shelter around a Smoker; Allomancy used inside it cannot be sensed from outside.'),
    seeAlso: ['smoker', 'copper', 'allomantic-pulse'],
  },
  {
    id: 'feruchemy', category: 'magic', firstBook: 1,
    title: l('Ферухімія', 'Feruchemy'),
    definition: l(
      'Мистецтво відкладати частку себе — силу, вагу, спогади — у металі, щоб забрати її згодом.',
      'The Art of setting aside part of yourself, such as strength, weight or memories, in metal to take back later.'),
    seeAlso: ['metalmind', 'keeper', 'hemalurgy', 'allomancy', 'tap', 'feruchemist'],
  },
  {
    id: 'metalmind', category: 'magic', firstBook: 1,
    title: l('Металоум', 'Metalmind'),
    definition: l(
      'Металева прикраса — браслет, перстень, — у якій ферухімік зберігає накопичене.',
      'A piece of metal jewellery, such as a bracer or ring, in which a Feruchemist keeps what they have stored.'),
    seeAlso: ['feruchemy', 'sazed', 'tap', 'feruchemist', 'release'],
  },
  {
    id: 'hemalurgy', category: 'magic', firstBook: 3,
    title: l('Гемалургія', 'Hemalurgy'),
    definition: l(
      'Мистецтво, що металевим шипом відриває силу в однієї людини й передає її іншій.',
      'The Art of tearing a power out of one person with a metal spike and passing it to another.'),
    seeAlso: ['allomancy', 'feruchemy', 'steel-inquisitor'],
  },

  // Mistings
  {
    id: 'misting', category: 'mistings', firstBook: 1,
    title: l('Імлистий', 'Misting'),
    definition: l(
      'Алломант, якому підвладний лише один метал; у кожного металу своя назва такого алломанта.',
      'An Allomancer who can burn just one metal; each metal\'s Misting has a name of its own.'),
    seeAlso: ['mistborn', 'coinshot', 'lurcher', 'smoker', 'thug', 'allomancy', 'rioter', 'seeker', 'soother', 'tineye'],
  },
  {
    id: 'mistborn', category: 'mistings', firstBook: 1,
    title: l('З-імли-народжений', 'Mistborn'),
    definition: l(
      'Рідкісний алломант, здатний спалювати кожен алломантичний метал.',
      'A rare Allomancer able to burn every Allomantic metal.'),
    seeAlso: ['misting', 'allomancy', 'vin', 'mist'],
  },
  {
    id: 'coinshot', category: 'mistings', firstBook: 1,
    title: l('Монетостріл', 'Coinshot'),
    definition: l(
      'Імлистий зі сталлю: відштовхує метал, часто запускаючи монети, мов кулі.',
      'A Misting who burns steel and pushes on metal, often firing coins like bullets.'),
    seeAlso: ['steel', 'misting', 'hazekiller'],
  },
  {
    id: 'lurcher', category: 'mistings', firstBook: 1,
    title: l('Смикач', 'Lurcher'),
    definition: l(
      'Імлистий із залізом: притягує метал до себе або себе до металу.',
      'A Misting who burns iron, pulling metal towards themselves, or themselves towards metal.'),
    seeAlso: ['iron', 'misting', 'ironpull'],
  },
  {
    id: 'smoker', category: 'mistings', firstBook: 1,
    title: l('Димник', 'Smoker'),
    definition: l(
      'Імлистий з міддю, що ховає алломантію — свою й сусідів — від чужого чуття.',
      'A Misting who burns copper, hiding their own and others\' Allomancy from being sensed.'),
    seeAlso: ['copper', 'coppercloud', 'misting', 'seeker', 'clubs'],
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
    seeAlso: ['coinshot', 'iron', 'anchor', 'push'],
  },
  {
    id: 'iron', category: 'metals', firstBook: 1, metalId: 'iron',
    title: l('Залізо', 'Iron'),
    definition: l(
      'Метал, що дає змогу тягнути довколишній метал до себе.',
      'The metal that lets an Allomancer pull nearby metal closer.'),
    seeAlso: ['lurcher', 'steel', 'anchor', 'ironpull'],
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
    seeAlso: ['smoker', 'coppercloud', 'bronze'],
  },
  {
    id: 'atium', category: 'metals', firstBook: 1, metalId: 'atium',
    title: l('Атій', 'Atium'),
    definition: l(
      'Рідкісний і дорогий метал з Гатсінських проваль; той, хто його палить, бачить чужі рухи на мить наперед.',
      'A rare, costly metal from the Pits of Hathsin; whoever burns it sees what others will do a moment ahead.'),
    seeAlso: ['pits-of-hathsin', 'malatium', 'electrum'],
  },
  {
    id: 'aluminum', category: 'metals', firstBook: 2, metalId: 'aluminum',
    title: l('Алюміній', 'Aluminum'),
    definition: l(
      'Метал, що, згоряючи, разом знищує всі інші метали в запасі алломанта.',
      'A metal that, once burned, wipes out every other metal the Allomancer has in reserve.'),
    seeAlso: ['allomancy', 'duralumin'],
  },

  // People
  {
    id: 'kelsier', category: 'people', firstBook: 1,
    title: l('Кельсі', 'Kelsier'),
    aliases: [alias(1, 'Кел', 'Kell'), alias(1, 'Уцілілий з Гатсіну', 'Survivor of Hathsin')],
    definition: l(
      'Ватажок злодійської ватаги, З-імли-народжений, що вирвався з Гатсінських проваль і задумав повалити імперію.',
      'Leader of a thieving crew; a Mistborn who escaped the Pits of Hathsin and set out to bring down the empire.'),
    seeAlso: ['vin', 'pits-of-hathsin', 'lord-ruler', 'hammond', 'breeze', 'clubs', 'demoux', 'dockson', 'mare', 'yeden'],
  },
  {
    id: 'vin', category: 'people', firstBook: 1,
    title: l('Вен', 'Vin'),
    aliases: [alias(1, 'Валетт Рену', 'Valette Renoux')],
    definition: l(
      'Вулична злодійка, яка дізнається, що вона З-імли-народжена, і пристає до ватаги Кельсі.',
      'A street thief who learns she is Mistborn and joins Kelsier\'s crew.'),
    seeAlso: ['kelsier', 'mistborn', 'camon', 'elend', 'goradel', 'reen', 'renoux'],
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
    seeAlso: ['keeper', 'terris', 'metalmind', 'tindwyl'],
  },
  {
    id: 'lord-ruler', category: 'people', firstBook: 1,
    title: l('Пан Всевладар', 'Lord Ruler'),
    aliases: [alias(1, 'Рашек', 'Rashek')],
    definition: l(
      'Безсмертний імператор, що тисячу років тримає Останню Імперію у своїй владі.',
      'The immortal emperor who has held the Final Empire in his grip for a thousand years.'),
    seeAlso: ['luthadel', 'skaa', 'kelsier', 'steel-inquisitor', 'alendi', 'deepness', 'final-empire', 'koloss', 'kredik-shaw', 'storage-cavern', 'collapse', 'ascension'],
  },

  // Kandra & Terris
  {
    id: 'keeper', category: 'kandra-terris', firstBook: 1,
    title: l('Хранитель', 'Keeper'),
    definition: l(
      'Ферухімік із Террису, що відкладає в металоуми знання, аби вони не загинули.',
      'A Terris Feruchemist who stores knowledge in metalminds so that it is never lost.'),
    seeAlso: ['feruchemy', 'terris', 'sazed', 'feruchemist', 'tindwyl', 'synod', 'worldbringers'],
  },
  {
    id: 'terris', category: 'kandra-terris', firstBook: 1,
    title: l('Террис', 'Terris'),
    definition: l(
      'Північний край і його народ, відомий вишколеними управителями на службі знаті.',
      'A northern land and its people, known for the trained stewards who serve the nobility.'),
    seeAlso: ['keeper', 'sazed', 'tathingdwen', 'vedlew'],
  },
  {
    id: 'kandra', category: 'kandra-terris', firstBook: 1,
    title: l('Кандра', 'Kandra'),
    definition: l(
      'Істота без власного скелета, що позичає чужі кістки й так набуває чужої подоби.',
      'A creature with no skeleton of its own that borrows another\'s bones to take on their likeness.'),
    seeAlso: ['tensoon', 'blessing', 'oreseur', 'generations', 'homeland', 'mistwraith'],
  },
  {
    id: 'tensoon', category: 'kandra-terris', firstBook: 2,
    title: l('ТенСун', 'TenSoon'),
    definition: l(
      'Кандра, що служить за Контрактом і дедалі більше сумнівається в законах свого народу.',
      'A kandra serving under Contract who comes to doubt the laws of his people.'),
    seeAlso: ['kandra', 'oreseur', 'kanpaar', 'melaan'],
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
    seeAlso: ['lord-ruler', 'skaa', 'penrod', 'channerel', 'kredik-shaw', 'siege-of-luthadel', 'mount-tyrian'],
  },
  {
    id: 'pits-of-hathsin', category: 'places', firstBook: 1,
    title: l('Гатсінські провалля', 'Pits of Hathsin'),
    definition: l(
      'Печери, де в’язні видобувають атій і звідки майже ніхто не повертається живим.',
      'Caverns where prisoners mine atium, and from which almost no one comes back alive.'),
    seeAlso: ['atium', 'kelsier', 'mare'],
  },
  {
    id: 'mist', category: 'places', firstBook: 1,
    title: l('Імла', 'Mist'),
    definition: l(
      'Густий туман, що щоночі огортає землю; прості люди його бояться, а алломанти в ньому як удома.',
      'A thick fog that cloaks the land every night; ordinary folk fear it, while Allomancers feel at home in it.'),
    seeAlso: ['mistborn', 'mistsickness', 'mistwraith'],
  },
  {
    id: 'skaa', category: 'places', firstBook: 1,
    title: l('Скаа', 'Skaa'),
    definition: l(
      'Поневолений трудовий люд Останньої Імперії, що працює на знать без права голосу.',
      'The enslaved working people of the Final Empire, toiling for the nobility with no say of their own.'),
    seeAlso: ['lord-ruler', 'luthadel', 'yeden'],
  },
  {
    id: 'well-of-ascension', category: 'places', firstBook: 2,
    title: l('Джерело Вознесіння', 'Well of Ascension'),
    definition: l(
      'Переказне місце сили, що нібито дарує тому, хто його знайде, змогу змінити світ.',
      'A place of power from legend, said to grant whoever finds it the means to change the world.'),
    seeAlso: ['ruin', 'conventical-of-seran', 'ascension'],
  },

  // Powers
  {
    id: 'ruin', category: 'powers', firstBook: 2,
    title: l('Руїна', 'Ruin'),
    definition: l(
      'Прадавня сила, що прагне розпаду й кінця всього сущого.',
      'An ancient power that craves decay and the end of all things.'),
    seeAlso: ['preservation', 'well-of-ascension'],
  },
  {
    id: 'preservation', category: 'powers', firstBook: 3,
    title: l('Збереження', 'Preservation'),
    definition: l(
      'Прадавня сила сталості й незмінності, противага Руїні.',
      'An ancient power of stability and permanence, the counterweight to Ruin.'),
    seeAlso: ['ruin'],
  },

  // #15: the rest of the Ars Arcanum inventory (docs/content-catalogue.md).

  // Magic
  {
    id: 'allomantic-metals', category: 'magic', firstBook: 1,
    title: l('Алломантичні метали', 'Allomantic metals'),
    definition: l(
      'Метали й сплави, які алломант здатен спалювати; вони йдуть парами: один притягує, другий штовхає.',
      'The metals and alloys an Allomancer is able to burn; they come in pairs, one that pulls and one that pushes.'),
    seeAlso: ['allomancy', 'burn', 'pull', 'push'],
  },
  {
    id: 'allomantic-pulse', category: 'magic', firstBook: 1,
    title: l('Алломантичний пульс', 'Allomantic pulse'),
    definition: l(
      'Відлуння, що розходиться від алломанта, поки він палить метал; Шукач його чує.',
      'The ripple an Allomancer gives off while burning a metal; a Seeker can hear it.'),
    seeAlso: ['bronzepulse', 'seeker', 'coppercloud'],
  },
  {
    id: 'bronzepulse', category: 'magic', firstBook: 1,
    title: l('Бронзовий пульс', 'Bronzepulse'),
    definition: l(
      'Алломантичний пульс так, як його чує той, хто палить бронзу: ритм, з якого можна вгадати метал.',
      'An Allomantic pulse as a bronze burner hears it: a rhythm that tells which metal is in use.'),
    seeAlso: ['allomantic-pulse', 'bronze', 'seeker'],
  },
  {
    id: 'burn', category: 'magic', firstBook: 1,
    title: l('Спалювати', 'Burn'),
    definition: l(
      'Витрачати проковтнутий метал усередині себе й черпати з нього алломантичну силу.',
      'To use up a swallowed metal inside yourself and draw Allomantic power from it.'),
    seeAlso: ['allomancy', 'flare', 'extinguish', 'allomantic-metals'],
  },
  {
    id: 'extinguish', category: 'magic', firstBook: 1,
    title: l('Загасити', 'Extinguish'),
    definition: l(
      'Перестати палити метал; те, що лишилося, чекає в тілі на наступний раз.',
      'To stop burning a metal; whatever is left waits inside you for next time.'),
    seeAlso: ['burn'],
  },
  {
    id: 'ironpull', category: 'magic', firstBook: 1,
    title: l('Залізне притягання', 'Ironpull'),
    definition: l(
      'Ривок, яким алломант за допомогою заліза тягне метал до себе.',
      'A tug on metal towards the Allomancer, made by burning iron.'),
    seeAlso: ['pull', 'iron', 'lurcher'],
  },
  {
    id: 'pull', category: 'magic', firstBook: 1,
    title: l('Притягання', 'Pull'),
    definition: l(
      'Алломантична дія, спрямована до алломанта; так діють притягальні метали.',
      'An Allomantic action aimed towards the Allomancer; it is what the pulling metals do.'),
    seeAlso: ['push', 'ironpull', 'allomantic-metals'],
  },
  {
    id: 'push', category: 'magic', firstBook: 1,
    title: l('Штовхання', 'Push'),
    definition: l(
      'Алломантична дія, спрямована геть від алломанта; так діють штовхальні метали.',
      'An Allomantic action aimed away from the Allomancer; it is what the pushing metals do.'),
    seeAlso: ['pull', 'steel', 'anchor', 'allomantic-metals'],
  },
  {
    id: 'tap', category: 'magic', firstBook: 1,
    title: l('Черпати', 'Tap'),
    definition: l(
      'Забирати з металоуму те, що ферухімік відклав туди раніше.',
      'To draw back out of a metalmind what a Feruchemist put into it earlier.'),
    seeAlso: ['feruchemy', 'metalmind', 'feruchemist', 'release'],
  },
  {
    id: 'riot', category: 'magic', firstBook: 1,
    title: l('Підбурювати', 'Riot'),
    definition: l(
      'Розпалювати чужі почуття цинком, роблячи їх сильнішими.',
      'To stir up someone else\'s emotions with zinc, making them stronger.'),
    seeAlso: ['rioter', 'zinc', 'soothe'],
  },
  {
    id: 'soothe', category: 'magic', firstBook: 1,
    title: l('Гамувати', 'Soothe'),
    definition: l(
      'Притлумлювати чужі почуття латунню, щоб верх узяли ті, що лишилися.',
      'To dampen someone else\'s emotions with brass, so that the ones left take the lead.'),
    seeAlso: ['soother', 'brass', 'riot'],
  },
  {
    id: 'feruchemist', category: 'magic', firstBook: 1,
    title: l('Ферухімік', 'Feruchemist'),
    definition: l(
      'Той, хто володіє ферухімією; у трилогії це передусім Хранителі з Террису.',
      'Someone who practises Feruchemy; in the trilogy, mostly the Keepers of Terris.'),
    seeAlso: ['feruchemy', 'keeper', 'tap', 'metalmind'],
  },
  {
    id: 'steel-inquisitor', category: 'magic', firstBook: 1,
    title: l('Сталевий Інквізитор', 'Steel Inquisitor'),
    definition: l(
      'Грізний слуга Пана Всевладаря з металевими шипами в очницях, що вистежує алломантів серед скаа.',
      'A dreaded servant of the Lord Ruler, with metal spikes through his eyes, who hunts down Allomancers among the skaa.'),
    seeAlso: ['steel-ministry', 'lord-ruler', 'hemalurgy', 'canton'],
  },
  {
    id: 'mistsickness', category: 'magic', firstBook: 2,
    title: l('Імляна хвороба', 'Mistsickness'),
    definition: l(
      'Недуга, що вражає частину людей, які виходять в імлу: одних валить з ніг, інших убиває.',
      'An illness that strikes some of the people who go out into the mist, laying some low and killing others.'),
    seeAlso: ['mist'],
  },
  {
    id: 'hazekiller', category: 'magic', firstBook: 1,
    title: l('Убивця імлистих', 'Hazekiller'),
    definition: l(
      'Звичайний вояк, вишколений битися з алломантами: зброя з дерева й жодного металу на собі.',
      'An ordinary soldier trained to fight Allomancers, armed with wood and carrying no metal.'),
    seeAlso: ['allomancy', 'coinshot'],
  },

  // Mistings
  {
    id: 'rioter', category: 'mistings', firstBook: 1,
    title: l('Підбурювач', 'Rioter'),
    definition: l(
      'Імлистий із цинком, що розпалює чужі почуття.',
      'A Misting who burns zinc to inflame other people\'s emotions.'),
    seeAlso: ['zinc', 'riot', 'soother', 'misting'],
  },
  {
    id: 'seeker', category: 'mistings', firstBook: 1,
    title: l('Шукач', 'Seeker'),
    definition: l(
      'Імлистий з бронзою, що чує, коли хтось поблизу палить метал.',
      'A Misting who burns bronze and can hear when someone nearby is burning metal.'),
    seeAlso: ['bronze', 'allomantic-pulse', 'bronzepulse', 'smoker', 'misting'],
  },
  {
    id: 'soother', category: 'mistings', firstBook: 1,
    title: l('Гамівник', 'Soother'),
    definition: l(
      'Імлистий з латунню, що притлумлює чужі почуття.',
      'A Misting who burns brass to calm and dampen other people\'s emotions.'),
    seeAlso: ['brass', 'soothe', 'rioter', 'breeze', 'misting'],
  },
  {
    id: 'tineye', category: 'mistings', firstBook: 1,
    title: l('Оловоокий', 'Tineye'),
    definition: l(
      'Імлистий з оловом: його зір, слух, нюх і дотик гостріші за людські.',
      'A Misting who burns tin, sharpening sight, hearing, smell and touch beyond the ordinary.'),
    seeAlso: ['tin', 'misting', 'spook'],
  },

  // Metals
  {
    id: 'tin', category: 'metals', firstBook: 1, metalId: 'tin',
    title: l('Олово', 'Tin'),
    definition: l(
      'Метал, що загострює всі чуття.',
      'The metal that sharpens every sense.'),
    seeAlso: ['tineye'],
  },
  {
    id: 'zinc', category: 'metals', firstBook: 1, metalId: 'zinc',
    title: l('Цинк', 'Zinc'),
    definition: l(
      'Метал, що дає змогу розпалювати чужі емоції.',
      'The metal that lets an Allomancer inflame the emotions of others.'),
    seeAlso: ['rioter', 'riot', 'brass'],
  },
  {
    id: 'brass', category: 'metals', firstBook: 1, metalId: 'brass',
    title: l('Латунь', 'Brass'),
    definition: l(
      'Метал, що дає змогу притлумлювати чужі емоції.',
      'The metal that lets an Allomancer dampen the emotions of others.'),
    seeAlso: ['soother', 'soothe', 'zinc'],
  },
  {
    id: 'bronze', category: 'metals', firstBook: 1, metalId: 'bronze',
    title: l('Бронза', 'Bronze'),
    definition: l(
      'Метал, що дає змогу чути, як поблизу палять інші метали.',
      'The metal that lets an Allomancer hear others burning metals nearby.'),
    seeAlso: ['seeker', 'bronzepulse', 'copper'],
  },
  {
    id: 'gold', category: 'metals', firstBook: 1, metalId: 'gold',
    title: l('Золото', 'Gold'),
    definition: l(
      'Метал, що показує алломантові проблиск його власного колишнього «я».',
      'The metal that shows the Allomancer a glimpse of their own past self.'),
    seeAlso: ['malatium', 'electrum'],
  },
  {
    id: 'malatium', category: 'metals', firstBook: 1, metalId: 'malatium',
    title: l('Малатій', 'Malatium'),
    definition: l(
      'Сплав, що показує іншу людину такою, якою вона була колись.',
      'An alloy that shows another person as they once were.'),
    seeAlso: ['gold', 'atium'],
  },
  {
    id: 'electrum', category: 'metals', firstBook: 2, metalId: 'electrum',
    title: l('Електрум', 'Electrum'),
    definition: l(
      'Метал, що показує алломантові його власне найближче майбутнє.',
      'The metal that shows the Allomancer their own near future.'),
    seeAlso: ['atium', 'gold'],
  },
  {
    id: 'duralumin', category: 'metals', firstBook: 2, metalId: 'duralumin',
    title: l('Дюралюміній', 'Duralumin'),
    definition: l(
      'Метал, що змушує решту металів, які палить алломант, вивільнити всю силу одним вибухом і згоріти дотла.',
      'The metal that makes the other metals being burned release all their power in one burst, using them up completely.'),
    seeAlso: ['aluminum', 'flare'],
  },

  // People
  {
    id: 'alendi', category: 'people', firstBook: 1,
    title: l('Аленді', 'Alendi'),
    definition: l(
      'Чоловік із далекого минулого, якого вважали обіцяним Героєм; його давній щоденник потрапляє до рук ватаги.',
      'A man from long ago who was taken to be the promised Hero; his old journal falls into the crew\'s hands.'),
    seeAlso: ['kwaan', 'lord-ruler', 'deepness', 'khlennium'],
  },
  {
    id: 'allrianne', category: 'people', firstBook: 2,
    title: l('Аллріанна', 'Allrianne'),
    definition: l(
      'Жвава донька лорда Сетта, що втікає від батька до Луґаделя й закохується в Бриза.',
      'Lord Cett\'s lively daughter, who runs away from her father to Luthadel and falls for Breeze.'),
    seeAlso: ['cett', 'breeze'],
  },
  {
    id: 'beldre', category: 'people', firstBook: 3,
    title: l('Белдре', 'Beldre'),
    definition: l(
      'Сестра Квелліона, правителя Урто; Примара закохується в неї.',
      'The sister of Quellion, ruler of Urteau; Spook falls for her.'),
    seeAlso: ['quellion', 'spook'],
  },
  {
    id: 'breeze', category: 'people', firstBook: 1,
    title: l('Бриз', 'Breeze'),
    aliases: [alias(2, 'Ладріан', 'Ladrian')],
    definition: l(
      'Гамівник з ватаги Кельсі: чепурун і дотепник, що весь час підправляє настрій тих, хто поруч.',
      'A Soother in Kelsier\'s crew: dapper, witty and forever nudging the moods of the people around him.'),
    seeAlso: ['soother', 'kelsier', 'allrianne'],
  },
  {
    id: 'camon', category: 'people', firstBook: 1,
    title: l('Камон', 'Camon'),
    definition: l(
      'Жорстокий і жадібний ватажок злодійської ватаги, на яку Вен працює спершу.',
      'The cruel, greedy leader of the thieving crew Vin works for at first.'),
    seeAlso: ['vin'],
  },
  {
    id: 'cett', category: 'people', firstBook: 2,
    title: l('Сетт', 'Cett'),
    aliases: [alias(2, 'Ешвезер', 'Ashweather')],
    definition: l(
      'Лорд із Західної Домінії, що приводить військо до Луґаделя; не ходить на власних ногах, грубуватий і хитрий.',
      'A lord from the Western Dominance who brings an army to Luthadel; unable to walk, blunt and cunning.'),
    seeAlso: ['allrianne', 'siege-of-luthadel', 'dominance', 'wellen'],
  },
  {
    id: 'clubs', category: 'people', firstBook: 1,
    title: l('Кийок', 'Clubs'),
    aliases: [alias(3, 'Кладент', 'Cladent')],
    definition: l(
      'Буркотливий Димник з ватаги Кельсі, тесля, що кульгає; дядько Примари.',
      'A grumpy Smoker in Kelsier\'s crew, a carpenter with a limp; Spook\'s uncle.'),
    seeAlso: ['smoker', 'spook', 'kelsier'],
  },
  {
    id: 'demoux', category: 'people', firstBook: 1,
    title: l('Демо', 'Demoux'),
    definition: l(
      'Молодий капітан у війську повсталих скаа, відданий ватазі Кельсі.',
      'A young captain in the skaa rebel army, loyal to Kelsier\'s crew.'),
    seeAlso: ['kelsier'],
  },
  {
    id: 'dockson', category: 'people', firstBook: 1,
    title: l('Доксон', 'Dockson'),
    aliases: [alias(1, 'Докс', 'Dox')],
    definition: l(
      'Права рука Кельсі, що тримає на собі плани, гроші й щоденні справи ватаги.',
      'Kelsier\'s right-hand man, who handles the plans, the money and the daily running of the crew.'),
    seeAlso: ['kelsier'],
  },
  {
    id: 'elend', category: 'people', firstBook: 1,
    title: l('Еленд Вентур', 'Elend Venture'),
    definition: l(
      'Спадкоємець Дому Вентур, книжник і мрійник, що читає заборонені книжки й розмірковує про справедливість.',
      'Heir to House Venture, a bookish dreamer who reads forbidden books and thinks hard about justice.'),
    seeAlso: ['straff', 'vin', 'telden', 'fatren', 'felt', 'jastes', 'noorden', 'penrod', 'shan-elariel', 'tindwyl', 'new-empire'],
  },
  {
    id: 'fatren', category: 'people', firstBook: 3,
    title: l('Фатрен', 'Fatren'),
    definition: l(
      'Ватажок невеликого селища скаа, яке Еленд і Вен беруть під свій захист.',
      'The leader of a small skaa village that Elend and Vin take under their protection.'),
    seeAlso: ['elend', 'fedre'],
  },
  {
    id: 'felt', category: 'people', firstBook: 2,
    title: l('Фелт', 'Felt'),
    definition: l(
      'Розвідник і шпигун, що збирає вісті для Еленда та його людей.',
      'A scout and spy who gathers news for Elend and his people.'),
    seeAlso: ['elend'],
  },
  {
    id: 'goradel', category: 'people', firstBook: 1,
    title: l('Горадель', 'Goradel'),
    definition: l(
      'Вартовий з палацу, що допомагає Вен знайти дорогу крізь Кредік Шоу.',
      'A palace guard who helps Vin find her way through Kredik Shaw.'),
    seeAlso: ['kredik-shaw', 'vin'],
  },
  {
    id: 'hoid', category: 'people', firstBook: 3,
    title: l('Гойд', 'Hoid'),
    definition: l(
      'Загадковий мандрівник, що продає відомості кожному, хто заплатить.',
      'A mysterious wanderer who sells information to whoever will pay.'),
  },
  {
    id: 'janarle', category: 'people', firstBook: 2,
    title: l('Джанарл', 'Janarle'),
    definition: l(
      'Лорд на службі Страффа Вентура, його права рука у війську.',
      'A lord in Straff Venture\'s service, his second in command.'),
    seeAlso: ['straff'],
  },
  {
    id: 'jastes', category: 'people', firstBook: 2,
    title: l('Джастес Лекал', 'Jastes Lekal'),
    definition: l(
      'Давній приятель Еленда, молодий лорд, що приводить до Луґаделя військо колосів.',
      'An old friend of Elend\'s, a young lord who leads an army of koloss to Luthadel.'),
    seeAlso: ['elend', 'koloss', 'siege-of-luthadel'],
  },
  {
    id: 'kwaan', category: 'people', firstBook: 2,
    title: l('Кваан', 'Kwaan'),
    definition: l(
      'Террисійський учений давнини, що першим назвав Аленді Героєм, а згодом про це пошкодував.',
      'A Terris scholar of old who first named Alendi the Hero and later came to regret it.'),
    seeAlso: ['alendi', 'worldbringers'],
  },
  {
    id: 'mare', category: 'people', firstBook: 1,
    title: l('Мейр', 'Mare'),
    definition: l(
      'Дружина Кельсі, що разом з ним потрапила до Гатсінських проваль.',
      'Kelsier\'s wife, who was sent to the Pits of Hathsin along with him.'),
    seeAlso: ['kelsier', 'pits-of-hathsin'],
  },
  {
    id: 'noorden', category: 'people', firstBook: 2,
    title: l('Норден', 'Noorden'),
    definition: l(
      'Колишній облігатор Міністерства, що стає писарем у Еленда.',
      'A former obligator of the Ministry who becomes a scribe for Elend.'),
    seeAlso: ['steel-ministry', 'elend'],
  },
  {
    id: 'oreseur', category: 'people', firstBook: 1,
    title: l('ОреСур', 'OreSeur'),
    definition: l(
      'Кандра, якого найняв Кельсі, щоб той зіграв роль лорда Рену.',
      'A kandra hired by Kelsier to play the part of Lord Renoux.'),
    seeAlso: ['kandra', 'renoux', 'tensoon'],
  },
  {
    id: 'penrod', category: 'people', firstBook: 2,
    title: l('Пенрод', 'Penrod'),
    definition: l(
      'Літній поважний лорд, один із членів Зібрання Луґаделя.',
      'A respected older lord who sits on Luthadel\'s Assembly.'),
    seeAlso: ['elend', 'luthadel'],
  },
  {
    id: 'quellion', category: 'people', firstBook: 3,
    title: l('Квелліон', 'Quellion'),
    definition: l(
      'Правитель Урто, що зве себе Громадянином: скинув знать і тримає місто суворими законами.',
      'The ruler of Urteau, who calls himself the Citizen; he overthrew the nobility and holds the city with harsh laws.'),
    seeAlso: ['urteau', 'beldre'],
  },
  {
    id: 'reen', category: 'people', firstBook: 1,
    title: l('Рін', 'Reen'),
    definition: l(
      'Старший брат Вен, що навчив її нікому не вірити й виживати на вулиці.',
      'Vin\'s older brother, who taught her to trust no one and to survive on the street.'),
    seeAlso: ['vin'],
  },
  {
    id: 'renoux', category: 'people', firstBook: 1,
    title: l('Рену', 'Renoux'),
    definition: l(
      'Лорд, що нещодавно прибув із заходу; під його іменем ватага Кельсі пробирається до знаті.',
      'A lord newly arrived from the west; his name gives Kelsier\'s crew a way into noble society.'),
    seeAlso: ['oreseur', 'vin'],
  },
  {
    id: 'shan-elariel', category: 'people', firstBook: 1,
    title: l('Шан Еларіель', 'Shan Elariel'),
    definition: l(
      'Високородна панна, колишня наречена Еленда, що дивиться на Вен згори вниз.',
      'A high-born lady, once promised to Elend, who looks down on Vin.'),
    seeAlso: ['elend'],
  },
  {
    id: 'spook', category: 'people', firstBook: 1,
    title: l('Примара', 'Spook'),
    aliases: [alias(1, 'Лестібурн', 'Lestibournes')],
    definition: l(
      'Наймолодший у ватазі Кельсі: Оловоокий, що говорить вуличним говірком, небіж Кийка.',
      'The youngest of Kelsier\'s crew: a Tineye who talks in street slang, and Clubs\' nephew.'),
    seeAlso: ['tineye', 'clubs', 'beldre'],
  },
  {
    id: 'straff', category: 'people', firstBook: 1,
    title: l('Страфф Вентур', 'Straff Venture'),
    definition: l(
      'Голова Дому Вентур і батько Еленда, владний і безжальний.',
      'Head of House Venture and Elend\'s father, domineering and ruthless.'),
    seeAlso: ['elend', 'janarle', 'siege-of-luthadel', 'urteau'],
  },
  {
    id: 'telden', category: 'people', firstBook: 1,
    title: l('Телден', 'Telden'),
    definition: l(
      'Друг Еленда ще з юності, з яким той ділиться книжками й ідеями.',
      'A friend of Elend\'s since youth, with whom he shares books and ideas.'),
    seeAlso: ['elend'],
  },
  {
    id: 'tindwyl', category: 'people', firstBook: 2,
    title: l('Тіндвіл', 'Tindwyl'),
    definition: l(
      'Террисійська Хранителька, що вчить Еленда поводитися як король.',
      'A Terris Keeper who teaches Elend how to carry himself as a king.'),
    seeAlso: ['keeper', 'elend', 'sazed'],
  },
  {
    id: 'yeden', category: 'people', firstBook: 1,
    title: l('Єден', 'Yeden'),
    definition: l(
      'Ватажок повстання скаа, що наймає ватагу Кельсі.',
      'The leader of the skaa rebellion, who hires Kelsier\'s crew.'),
    seeAlso: ['kelsier', 'skaa'],
  },
  {
    id: 'yomen', category: 'people', firstBook: 3,
    title: l('Йомен', 'Yomen'),
    definition: l(
      'Облігатор, що править Фадрексом і досі вірить у Пана Всевладаря.',
      'An obligator who rules Fadrex and still keeps faith in the Lord Ruler.'),
    seeAlso: ['fadrex', 'steel-ministry'],
  },

  // Kandra & Terris
  {
    id: 'generations', category: 'kandra-terris', firstBook: 3,
    title: l('Покоління', 'Generations'),
    definition: l(
      'Кандри поділені на Покоління за часом появи; що старше Покоління, то більша його влада.',
      'Kandra are ranked in Generations by when they came to be; the older the Generation, the greater its authority.'),
    seeAlso: ['kandra', 'haddek', 'kanpaar'],
  },
  {
    id: 'haddek', category: 'kandra-terris', firstBook: 3,
    title: l('Хаддек', 'Haddek'),
    definition: l(
      'Очільник Першого Покоління кандр.',
      'The leader of the First Generation of kandra.'),
    seeAlso: ['generations', 'trustwarren'],
  },
  {
    id: 'homeland', category: 'kandra-terris', firstBook: 3,
    title: l('Батьківщина', 'Homeland'),
    definition: l(
      'Печери, де кандри живуть між службами й ховають свої таємниці.',
      'The caverns where kandra live between contracts and keep their secrets.'),
    seeAlso: ['kandra', 'trustwarren'],
  },
  {
    id: 'kanpaar', category: 'kandra-terris', firstBook: 3,
    title: l('Канпаар', 'Kanpaar'),
    definition: l(
      'Кандра з Другого Покоління, що судить ТенСуна.',
      'A kandra of the Second Generation who sits in judgement over TenSoon.'),
    seeAlso: ['tensoon', 'generations'],
  },
  {
    id: 'melaan', category: 'kandra-terris', firstBook: 3,
    title: l('МеЛаан', 'MeLaan'),
    definition: l(
      'Кандра, що виросла під опікою ТенСуна й стає його союзницею.',
      'A kandra raised under TenSoon\'s care who becomes his ally.'),
    seeAlso: ['tensoon'],
  },
  {
    id: 'trustwarren', category: 'kandra-terris', firstBook: 3,
    title: l('Сховище Довіри', 'Trustwarren'),
    definition: l(
      'Найсвятіша зала Батьківщини кандр, де вони бережуть довірене їм.',
      'The most sacred chamber of the kandra Homeland, where they guard what was entrusted to them.'),
    seeAlso: ['homeland', 'haddek'],
  },
  {
    id: 'synod', category: 'kandra-terris', firstBook: 3,
    title: l('Синод', 'Synod'),
    definition: l(
      'Рада старших Хранителів, що веде їх і виносить рішення.',
      'The council of senior Keepers that leads them and passes judgement.'),
    seeAlso: ['keeper', 'tathingdwen'],
  },
  {
    id: 'tathingdwen', category: 'kandra-terris', firstBook: 3,
    title: l('Татінгдвен', 'Tathingdwen'),
    definition: l(
      'Столиця Террису.',
      'The capital city of Terris.'),
    seeAlso: ['terris', 'synod'],
  },
  {
    id: 'worldbringers', category: 'kandra-terris', firstBook: 2,
    title: l('Світоносці', 'Worldbringers'),
    definition: l(
      'Давній орден террисійських учених-ферухіміків, що мандрували краєм і навчали людей.',
      'An ancient order of Terris Feruchemist scholars who travelled the land teaching people.'),
    seeAlso: ['kwaan', 'keeper'],
  },

  // Places & World
  {
    id: 'ashfalls', category: 'places', firstBook: 1,
    title: l('Попелопади', 'Ashfalls'),
    definition: l(
      'Вулканічний попіл, що раз у раз сиплеться з неба на Останню Імперію.',
      'The volcanic ash that keeps drifting down from the sky over the Final Empire.'),
    seeAlso: ['ashmounts'],
  },
  {
    id: 'ashmounts', category: 'places', firstBook: 1,
    title: l('Попелогори', 'Ashmounts'),
    definition: l(
      'Вулкани, що викидають попіл, від якого сіріє вся імперія.',
      'The volcanoes that spew the ash which turns the whole empire grey.'),
    seeAlso: ['ashfalls', 'final-empire', 'mount-tyrian'],
  },
  {
    id: 'burnlands', category: 'places', firstBook: 2,
    title: l('Випалені землі', 'Burnlands'),
    definition: l(
      'Безплідні пустки на краях імперії, куди мало хто наважується йти.',
      'Barren wastes at the edges of the empire, where few people dare to go.'),
    seeAlso: ['final-empire'],
  },
  {
    id: 'canton', category: 'places', firstBook: 1,
    title: l('Кантон', 'Canton'),
    definition: l(
      'Один з відділів Сталевого Міністерства, кожен зі своїм обов’язком.',
      'One of the divisions of the Steel Ministry, each with a duty of its own.'),
    seeAlso: ['steel-ministry', 'steel-inquisitor'],
  },
  {
    id: 'channerel', category: 'places', firstBook: 1,
    title: l('Ченнерел', 'Channerel'),
    definition: l(
      'Річка, що тече крізь Луґадель.',
      'The river that runs through Luthadel.'),
    seeAlso: ['luthadel'],
  },
  {
    id: 'conventical-of-seran', category: 'places', firstBook: 2,
    title: l('Конвентикл Серана', 'Conventical of Seran'),
    definition: l(
      'Віддалений притулок Міністерства, де Вен натрапляє на підказки про Джерело Вознесіння.',
      'A remote Ministry retreat where Vin comes upon clues about the Well of Ascension.'),
    seeAlso: ['well-of-ascension', 'steel-ministry'],
  },
  {
    id: 'deepness', category: 'places', firstBook: 1,
    title: l('Глибина', 'Deepness'),
    definition: l(
      'Давнє лихо, від якого, кажуть, Пан Всевладар урятував світ; що це було, напевно не знає ніхто.',
      'The ancient menace the Lord Ruler is said to have saved the world from; no one knows for sure what it was.'),
    seeAlso: ['lord-ruler', 'alendi'],
  },
  {
    id: 'dominance', category: 'places', firstBook: 1,
    title: l('Домінія', 'Dominance'),
    definition: l(
      'Одна з великих провінцій Останньої Імперії; Луґадель лежить у Центральній.',
      'One of the large provinces of the Final Empire; Luthadel lies in the Central one.'),
    seeAlso: ['final-empire', 'cett'],
  },
  {
    id: 'fadrex', category: 'places', firstBook: 3,
    title: l('Фадрекс', 'Fadrex'),
    definition: l(
      'Укріплене місто серед скель на заході, яким править Йомен.',
      'A fortified city among the western rocks, ruled by Yomen.'),
    seeAlso: ['yomen', 'storage-cavern', 'patresen'],
  },
  {
    id: 'final-empire', category: 'places', firstBook: 1,
    title: l('Остання Імперія', 'Final Empire'),
    definition: l(
      'Держава, якою Пан Всевладар править тисячу років.',
      'The realm the Lord Ruler has ruled for a thousand years.'),
    seeAlso: ['lord-ruler', 'dominance', 'ashmounts', 'burnlands', 'new-empire', 'fedre'],
  },
  {
    id: 'khlennium', category: 'places', firstBook: 2,
    title: l('Кленніум', 'Khlennium'),
    definition: l(
      'Стародавнє місто, що стояло задовго до Останньої Імперії.',
      'An ancient city that stood long before the Final Empire.'),
    seeAlso: ['alendi'],
  },
  {
    id: 'koloss', category: 'places', firstBook: 1,
    title: l('Колоси', 'Koloss'),
    definition: l(
      'Велетенські синьошкірі звіроподібні воїни на службі Пана Всевладаря.',
      'Huge, blue-skinned, brutish warriors in the Lord Ruler\'s service.'),
    seeAlso: ['jastes', 'lord-ruler'],
  },
  {
    id: 'kredik-shaw', category: 'places', firstBook: 1,
    title: l('Кредік Шоу', 'Kredik Shaw'),
    definition: l(
      'Палац Пана Всевладаря в Луґаделі, увінчаний гострими шпилями.',
      'The Lord Ruler\'s palace in Luthadel, crowned with sharp spires.'),
    seeAlso: ['luthadel', 'lord-ruler', 'goradel'],
  },
  {
    id: 'mistwraith', category: 'places', firstBook: 1,
    title: l('Імлопривид', 'Mistwraith'),
    definition: l(
      'Безкостий падлоїд, що никає в нічній імлі й живиться мертвими.',
      'A boneless scavenger that roams the night mist and feeds on the dead.'),
    seeAlso: ['mist', 'kandra'],
  },
  {
    id: 'new-empire', category: 'places', firstBook: 3,
    title: l('Нова Імперія', 'New Empire'),
    definition: l(
      'Держава, яку будує Еленд, коли Пана Всевладаря вже немає.',
      'The realm Elend builds once the Lord Ruler is gone.'),
    seeAlso: ['elend', 'final-empire', 'collapse'],
  },
  {
    id: 'siege-of-luthadel', category: 'places', firstBook: 2,
    title: l('Облога Луґаделя', 'Siege of Luthadel'),
    definition: l(
      'Час, коли під мурами Луґаделя стоять одразу кілька військ.',
      'The time when several armies at once camp outside Luthadel\'s walls.'),
    seeAlso: ['luthadel', 'straff', 'cett', 'jastes', 'wellen'],
  },
  {
    id: 'steel-ministry', category: 'places', firstBook: 1,
    title: l('Сталеве Міністерство', 'Steel Ministry'),
    definition: l(
      'Жрецтво Пана Всевладаря, що пильнує знать і закони імперії.',
      'The Lord Ruler\'s priesthood, which keeps watch over the nobility and the empire\'s laws.'),
    seeAlso: ['canton', 'steel-inquisitor', 'noorden', 'yomen', 'conventical-of-seran'],
  },
  {
    id: 'storage-cavern', category: 'places', firstBook: 3,
    title: l('Печера-сховище', 'Storage cavern'),
    definition: l(
      'Потаємний склад їжі й припасів, який Пан Всевладар лишив на чорний день.',
      'A hidden store of food and supplies the Lord Ruler left for a time of need.'),
    seeAlso: ['lord-ruler', 'fadrex', 'urteau', 'satren'],
  },
  {
    id: 'urteau', category: 'places', firstBook: 2,
    title: l('Урто', 'Urteau'),
    definition: l(
      'Північне місто, звідки походить Дім Вентур.',
      'The northern city that is the seat of House Venture.'),
    seeAlso: ['straff', 'quellion', 'storage-cavern', 'streetslot'],
  },
  {
    id: 'collapse', category: 'places', firstBook: 2,
    title: l('Крах', 'Collapse'),
    definition: l(
      'Так називають загибель Пана Всевладаря й безлад, що настав після неї.',
      'The name for the Lord Ruler\'s death and the turmoil that followed it.'),
    seeAlso: ['lord-ruler', 'new-empire'],
  },
  {
    id: 'ascension', category: 'places', firstBook: 1,
    title: l('Вознесіння', 'Ascension'),
    definition: l(
      'Мить тисячу років тому, коли Пан Всевладар здобув божественну силу.',
      'The moment a thousand years ago when the Lord Ruler gained godlike power.'),
    seeAlso: ['lord-ruler', 'well-of-ascension'],
  },
  {
    id: 'mount-tyrian', category: 'places', firstBook: 3,
    title: l('Гора Тиріан', 'Mount Tyrian'),
    definition: l(
      'Одна з попелогір: здіймається з озера на захід від Луґаделя, а в останні дні світу вивергає ріки лави.',
      'One of the ashmounts, rising out of a lake west of Luthadel; in the world\'s last days it sends out rivers of lava.'),
    seeAlso: ['ashmounts', 'luthadel'],
  },
  {
    id: 'satren', category: 'places', firstBook: 3,
    title: l('Сатрен', 'Satren'),
    definition: l(
      'Місто Останньої Імперії, під яким Пан Всевладар сховав одну зі своїх печер-сховищ. У пізніших виданнях його звуть Статлін.',
      'A city of the Final Empire beneath which the Lord Ruler hid one of his storage caverns. Later printings call it Statlin.'),
    seeAlso: ['storage-cavern'],
  },
  // #19: facts checked against the owner's photos of the EN Ars Arcanum
  {
    id: 'streetslot', category: 'places', firstBook: 3,
    title: l('Вуличний рів', 'Streetslot'),
    definition: l(
      'Так в Урто кличуть старі канали, з яких давно спустили воду: їх не засипали, тож містяни ходять просто їхнім дном, нижче за будинки.',
      'Urteau\'s word for its old canals, long since drained; nobody filled them in, so people walk along their beds below the level of the houses.'),
    seeAlso: ['urteau'],
  },
  {
    id: 'release', category: 'magic', firstBook: 1,
    title: l('Відпустити', 'Release'),
    definition: l(
      'Перестати черпати з металоуму: ферухімік більше не тягне з нього збережену силу.',
      'To stop tapping a metalmind, so the Feruchemist no longer draws on the power stored in it.'),
    seeAlso: ['tap', 'metalmind'],
  },
  {
    id: 'fedre', category: 'people', firstBook: 3,
    title: l('Федре', 'Fedre'),
    definition: l(
      'Сумнозвісний пройдисвіт-шляхтич, що у восьмому столітті правління Пана Всевладаря тримав місто Ветітан; найбільше любив котів і канали.',
      'A notorious noble rogue who held the city of Vetitan in the eighth century of the Lord Ruler\'s reign; best remembered for loving cats and canals.'),
    seeAlso: ['final-empire', 'fatren'],
  },
  {
    id: 'patresen', category: 'people', firstBook: 3,
    title: l('Патресен', 'Patresen'),
    definition: l(
      'Шляхтянка з Фадрекса, яку цінують за пильне око до помилок у текстах.',
      'A noblewoman of Fadrex valued for her sharp eye in checking texts for mistakes.'),
    seeAlso: ['fadrex'],
  },
  {
    id: 'vedlew', category: 'people', firstBook: 3,
    title: l('Ведлю', 'Vedlew'),
    definition: l(
      'Один зі старійшин народу Терріс, що мають найбільшу вагу серед своїх.',
      'One of the most senior elders of the Terris people.'),
    seeAlso: ['terris'],
  },
  {
    id: 'wellen', category: 'people', firstBook: 3,
    title: l('Веллен', 'Wellen'),
    aliases: [alias(3, 'Веллс', 'Wells')],
    definition: l(
      'Вояк Сетта, що прийшов із ним до Луґаделя під час облоги. Єдиний вижив із великої варти тієї ночі, коли Вен і Зейн напали на табір Сетта.',
      'One of Cett\'s soldiers, brought into Luthadel during the siege. He alone lived through the night Vin and Zane struck Cett\'s camp, out of a large company on watch.'),
    seeAlso: ['cett', 'siege-of-luthadel'],
  },
];
