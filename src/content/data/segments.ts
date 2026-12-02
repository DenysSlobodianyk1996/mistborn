import type { Book, Localized } from '../../domain/wheel';
import type { Fact, SegmentRecord } from '../types';

const known = (firstBook: Book, uk: string, en: string): Fact<Localized> => ({
  known: true,
  firstBook,
  value: { uk, en },
});
/** Not revealed in the trilogy. Book 3 completes the picture, so the absence is a Book 3 fact. */
const unrevealed: Fact<Localized> = { known: false, firstBook: 3 };

/**
 * The 16 Segments of the Wheel (ADR-0002). Facts from docs/content-catalogue.md,
 * every summary written in our own words (ADR-0001); names are the Source
 * editions' vocabulary. UA names marked provisional in the catalogue (Електрум,
 * Дюралюміній, Гемалургія, Оловоокий) follow the approved design until #6
 * verifies them. First books follow the catalogue's spoiler tags; Feruchemy
 * details beyond Sazed's basics are tagged Book 2, Hemalurgy Book 3.
 *
 * Order: Quarter clockwise from the top, Internal before External, Pull before Push.
 * Metal detail prev/next follows this order.
 */
export const SEGMENT_RECORDS: readonly SegmentRecord[] = [
  // Physical
  {
    kind: 'metal', id: 'tin', quarter: 'physical', ring: 'internal', polarity: 'pull', firstBook: 1, pairId: 'pewter',
    name: { uk: 'Олово', en: 'Tin' },
    misting: known(1, 'Оловоокий', 'Tineye'),
    arts: {
      allomancy: known(1,
        'Загострює всі відчуття: зір у темряві, слух, дотик. Але гучний звук чи спалах світла б’ють сильніше.',
        'Sharpens every sense: sight in the dark, hearing, touch. In return a sudden noise or flash of light hits harder.'),
      feruchemy: known(1,
        'Накопичує одне з відчуттів — зір, слух, нюх — щоб потім мати його гострішим.',
        'Stores one sense, such as sight, hearing or smell, to have it keener later.'),
      hemalurgy: known(3, 'Відбирає людські відчуття.', 'Steals human senses.'),
    },
    example: {
      firstBook: 1,
      text: {
        uk: 'Оловоокі стоять на варті й чують кроки, яких не почує ніхто інший.',
        en: 'Tineyes keep watch and hear footsteps that nobody else would.',
      },
    },
  },
  {
    kind: 'metal', id: 'pewter', quarter: 'physical', ring: 'internal', polarity: 'push', firstBook: 1, pairId: 'tin',
    name: { uk: "П'ютер", en: 'Pewter' },
    misting: known(1, 'Громило', 'Thug'),
    arts: {
      allomancy: known(1,
        'Робить тіло сильнішим, швидшим і витривалішим; рани та втома відчуваються слабше, поки метал горить.',
        'Makes the body stronger, quicker and tougher; wounds and fatigue fade into the background while it burns.'),
      feruchemy: known(1,
        'Накопичує фізичну силу: слабшаєш зараз, щоб стати велетнем пізніше.',
        'Stores physical strength: weaker now, a giant later.'),
      hemalurgy: known(3, 'Відбирає ферухімічні фізичні здібності.', 'Steals Feruchemical physical powers.'),
    },
    example: {
      firstBook: 1,
      text: {
        uk: 'Громила ловить важкі удари й не падає, доки не скінчиться п’ютер.',
        en: 'A Thug takes heavy blows and stays on his feet until the pewter runs out.',
      },
    },
  },
  {
    kind: 'metal', id: 'iron', quarter: 'physical', ring: 'external', polarity: 'pull', firstBook: 1, pairId: 'steel',
    name: { uk: 'Залізо', en: 'Iron' },
    misting: known(1, 'Смикач', 'Lurcher'),
    arts: {
      allomancy: known(1,
        'Тягне найближчий метал до алломанта — або алломанта до металу, якщо той важчий.',
        'Pulls nearby metal toward the Allomancer, or the Allomancer toward the metal if it is the heavier one.'),
      feruchemy: known(2,
        'Накопичує вагу: стаєш легшим зараз, щоб бути важчим потім.',
        'Stores weight: lighter now, heavier later.'),
      hemalurgy: known(3, 'Відбирає людську фізичну силу.', 'Steals human strength.'),
    },
    example: {
      firstBook: 1,
      text: {
        uk: 'Смикачі виривають зброю з рук і притягують себе до металевих опор.',
        en: 'Lurchers rip weapons out of hands and haul themselves toward metal anchors.',
      },
    },
  },
  {
    kind: 'metal', id: 'steel', quarter: 'physical', ring: 'external', polarity: 'push', firstBook: 1, pairId: 'iron',
    name: { uk: 'Сталь', en: 'Steel' },
    misting: known(1, 'Монетостріл', 'Coinshot'),
    arts: {
      allomancy: known(1,
        'Відштовхує найближчий метал від алломанта: монета стає кулею, а цвях під ногами — трампліном для стрибка над дахами.',
        'Pushes nearby metal away from the Allomancer: a coin becomes a bullet, a nail underfoot a springboard over the rooftops.'),
      feruchemy: known(2,
        'Накопичує фізичну швидкість: повільніший зараз — швидший пізніше.',
        'Stores physical speed: slower now, faster later.'),
      hemalurgy: known(3, 'Відбирає алломантичні фізичні здібності.', 'Steals Allomantic physical powers.'),
    },
    example: {
      firstBook: 1,
      text: {
        uk: 'Вночі З-імли-народжені летять над містом, відштовхуючись від монет, кинутих під ноги.',
        en: 'At night Mistborn sail over the city, pushing off coins dropped at their feet.',
      },
    },
  },
  // Mental
  {
    kind: 'metal', id: 'copper', quarter: 'mental', ring: 'internal', polarity: 'pull', firstBook: 1, pairId: 'bronze',
    name: { uk: 'Мідь', en: 'Copper' },
    misting: known(1, 'Димник', 'Smoker'),
    arts: {
      allomancy: known(1,
        'Створює «мідну хмару»: усі, хто в ній, спалюють метали непомітно для чужих відчуттів.',
        'Raises a "coppercloud": everyone inside it can burn metals without other Allomancers sensing it.'),
      feruchemy: known(1, 'Накопичує спогади.', 'Stores memories.'),
      hemalurgy: known(3, 'Відбирає людську ментальну стійкість.', 'Steals human mental fortitude.'),
    },
  },
  {
    kind: 'metal', id: 'bronze', quarter: 'mental', ring: 'internal', polarity: 'push', firstBook: 1, pairId: 'copper',
    name: { uk: 'Бронза', en: 'Bronze' },
    misting: known(1, 'Шукач', 'Seeker'),
    arts: {
      allomancy: known(1,
        'Дає «чути» алломантичні пульсації: хто поруч спалює метал і який саме.',
        'Lets you "hear" Allomantic pulses: who nearby is burning a metal, and which one.'),
      feruchemy: known(2, 'Накопичує недрімливість.', 'Stores wakefulness.'),
      hemalurgy: known(3, 'Відбирає алломантичні ментальні здібності.', 'Steals Allomantic mental powers.'),
    },
    example: {
      firstBook: 1,
      text: {
        uk: 'Шукач відчуває ритм пульсацій, як далекий барабан.',
        en: 'A Seeker feels the rhythm of the pulses like a distant drum.',
      },
    },
  },
  {
    kind: 'metal', id: 'zinc', quarter: 'mental', ring: 'external', polarity: 'pull', firstBook: 1, pairId: 'brass',
    name: { uk: 'Цинк', en: 'Zinc' },
    misting: known(1, 'Підбурювач', 'Rioter'),
    arts: {
      allomancy: known(1,
        'Збурює емоції інших людей: підсилює ту, що вже є, — гнів, сміливість, відчай.',
        'Stirs up other people\'s emotions, strengthening one that is already there: anger, courage, despair.'),
      feruchemy: known(2, 'Накопичує швидкість думки.', 'Stores speed of thought.'),
      hemalurgy: known(3, 'Відбирає людську емоційну стійкість.', 'Steals human emotional fortitude.'),
    },
  },
  {
    kind: 'metal', id: 'brass', quarter: 'mental', ring: 'external', polarity: 'push', firstBook: 1, pairId: 'zinc',
    name: { uk: 'Латунь', en: 'Brass' },
    misting: known(1, 'Гамівник', 'Soother'),
    arts: {
      allomancy: known(1,
        'Гамує емоції інших: притлумлює зайві, щоб лишилася та, яка потрібна.',
        'Calms other people\'s emotions, dampening the rest so that only the one you want remains.'),
      feruchemy: known(2, 'Накопичує тепло.', 'Stores warmth.'),
      hemalurgy: known(3, 'Відбирає ферухімічні ментальні здібності.', 'Steals Feruchemical mental powers.'),
    },
    example: {
      firstBook: 1,
      text: {
        uk: 'Досвідчений гамівник заспокоює натовп так тонко, що ніхто цього не помічає.',
        en: 'A skilled Soother quiets a crowd so gently that nobody notices.',
      },
    },
  },
  // Temporal
  {
    kind: 'metal', id: 'gold', quarter: 'temporal', ring: 'internal', polarity: 'pull', firstBook: 1, pairId: 'electrum',
    name: { uk: 'Золото', en: 'Gold' },
    misting: unrevealed,
    arts: {
      allomancy: known(1,
        'Показує тінь себе з минулого — ким ти міг би стати.',
        'Shows a shadow of your past self: who you might have become.'),
      feruchemy: known(1, 'Накопичує здоров’я.', 'Stores health.'),
      hemalurgy: unrevealed,
    },
  },
  {
    kind: 'metal', id: 'electrum', quarter: 'temporal', ring: 'internal', polarity: 'push', firstBook: 2, pairId: 'gold',
    name: { uk: 'Електрум', en: 'Electrum' },
    misting: unrevealed,
    arts: {
      allomancy: known(2,
        'Показує тінь власного майбутнього на мить уперед.',
        'Shows a shadow of your own future, a moment ahead.'),
      feruchemy: unrevealed,
      hemalurgy: unrevealed,
    },
  },
  {
    kind: 'metal', id: 'atium', quarter: 'temporal', ring: 'external', polarity: 'pull', firstBook: 1, pairId: 'malatium',
    name: { uk: 'Атій', en: 'Atium' },
    misting: unrevealed,
    arts: {
      allomancy: known(1,
        'Показує тіні майбутніх рухів людей поруч — за мить до того, як вони їх зроблять.',
        'Shows shadows of what the people nearby are about to do, a moment before they do it.'),
      feruchemy: known(3, 'Накопичує вік.', 'Stores age.'),
      hemalurgy: known(3, 'Відбирає алломантичні часові здібності.', 'Steals Allomantic temporal powers.'),
    },
    example: {
      firstBook: 1,
      text: {
        uk: 'Двоє, що спалюють атій, б’ються, бачачи безліч тіней одне одного.',
        en: 'Two atium burners fight, each seeing countless shadows of the other.',
      },
    },
  },
  {
    kind: 'metal', id: 'malatium', quarter: 'temporal', ring: 'external', polarity: 'push', firstBook: 1, pairId: 'atium',
    name: { uk: 'Малатій', en: 'Malatium' },
    misting: unrevealed,
    arts: {
      allomancy: known(1,
        'Показує тінь минулого іншої людини — ким вона була.',
        'Shows a shadow of another person\'s past: who they once were.'),
      feruchemy: unrevealed,
      hemalurgy: unrevealed,
    },
  },
  // Enhancement
  {
    kind: 'metal', id: 'aluminum', quarter: 'enhancement', ring: 'internal', polarity: 'pull', firstBook: 2, pairId: 'duralumin',
    name: { uk: 'Алюміній', en: 'Aluminum' },
    misting: unrevealed,
    arts: {
      allomancy: known(2,
        'Миттєво знищує всі металеві запаси алломанта.',
        'Instantly wipes out every metal reserve the Allomancer holds.'),
      feruchemy: unrevealed,
      hemalurgy: known(3, 'Відбирає алломантичні підсилювальні здібності.', 'Steals Allomantic enhancement powers.'),
    },
  },
  {
    kind: 'metal', id: 'duralumin', quarter: 'enhancement', ring: 'internal', polarity: 'push', firstBook: 2, pairId: 'aluminum',
    name: { uk: 'Дюралюміній', en: 'Duralumin' },
    misting: unrevealed,
    arts: {
      allomancy: known(2,
        'Наступний спалений метал вибухає всією силою одразу — і вигорає за мить.',
        'The next metal burned releases all its power in one burst, and is gone in an instant.'),
      feruchemy: unrevealed,
      hemalurgy: unrevealed,
    },
  },
  // Unknown slots: locked and unnamed at every Reading progress, so their
  // (nameless) existence is safe from Book 1 on.
  { kind: 'unknown', id: 'unknown-pull', quarter: 'enhancement', ring: 'external', polarity: 'pull', firstBook: 1, pairId: 'unknown-push' },
  { kind: 'unknown', id: 'unknown-push', quarter: 'enhancement', ring: 'external', polarity: 'push', firstBook: 1, pairId: 'unknown-pull' },
];
