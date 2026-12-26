import type {
  DifficultyPreset,
  HeroId,
  Lang,
  LocalizedSpiceText,
  NamingStyle,
  Spice,
  TimeSlot,
  Verb,
} from '../types/game';

export const pickText = (t: LocalizedSpiceText, lang: Lang, spice: Spice): string =>
  t[lang][spice] || t[lang].sarcastic || t.en.sarcastic;

export const getHeroName = (
  names: { realistic: { hu: string; en: string }; pun: { hu: string; en: string }; role: { hu: string; en: string }; english: { hu: string; en: string } },
  style: NamingStyle,
  lang: Lang
): string => names[style][lang];

export const VERB_LABELS: Record<Verb, { hu: string; en: string; emoji: string }> = {
  LOOK: { hu: 'Megnéz', en: 'Look at', emoji: '👀' },
  USE: { hu: 'Használ', en: 'Use', emoji: '✨' },
  TALK: { hu: 'Beszél', en: 'Talk to', emoji: '💬' },
  PICKUP: { hu: 'Felvesz', en: 'Pick up', emoji: '✋' },
  GIVE: { hu: 'Ad', en: 'Give', emoji: '🎁' },
  PUSH: { hu: 'Megtol', en: 'Push', emoji: '👉' },
  PULL: { hu: 'Meghúz', en: 'Pull', emoji: '👈' },
  OPEN: { hu: 'Kinyit', en: 'Open', emoji: '🚪' },
  CLOSE: { hu: 'Becsuk', en: 'Close', emoji: '🔒' },
};

export const SLOT_LABELS: Record<TimeSlot, { hu: string; en: string }> = {
  morning: { hu: 'Reggel', en: 'Morning' },
  afternoon: { hu: 'Délután', en: 'Afternoon' },
  evening: { hu: 'Este', en: 'Evening' },
};

export const DIFFICULTY_PRESETS: Record<
  DifficultyPreset,
  {
    label: { hu: string; en: string };
    desc: { hu: string; en: string };
    custom: {
      hints: number;
      puzzleComplexity: number;
      timePressure: number;
      meterDrain: number;
      npcPickiness: number;
      disasterFrequency: number;
    };
  }
> = {
  relaxed: {
    label: { hu: 'Laza ünnep', en: 'Relaxed' },
    desc: { hu: 'Nincs időnyomás, az idő csak a célokkal halad.', en: 'No time pressure — time moves only on goals.' },
    custom: { hints: 95, puzzleComplexity: 20, timePressure: 0, meterDrain: 20, npcPickiness: 20, disasterFrequency: 15 },
  },
  normal: {
    label: { hu: 'Normál', en: 'Normal' },
    desc: { hu: 'Kiegyensúlyozott humor, enyhe rohanás.', en: 'Balanced chaos and forgiving meters.' },
    custom: { hints: 65, puzzleComplexity: 50, timePressure: 35, meterDrain: 50, npcPickiness: 50, disasterFrequency: 45 },
  },
  hard: {
    label: { hu: 'Kemény', en: 'Hard' },
    desc: { hu: 'Reggel / délután / este időpontok!', en: 'Strict Morning / Afternoon / Evening slots!' },
    custom: { hints: 35, puzzleComplexity: 80, timePressure: 80, meterDrain: 75, npcPickiness: 75, disasterFrequency: 75 },
  },
  hungarian: {
    label: { hu: 'Magyar Családi Karácsony', en: 'Hungarian Family Christmas' },
    desc: { hu: 'Maximális káosz, nulla titok, végtelen bejgli.', en: 'Peak holiday chaos. May the bejgli be with you.' },
    custom: { hints: 15, puzzleComplexity: 95, timePressure: 95, meterDrain: 95, npcPickiness: 95, disasterFrequency: 95 },
  },
};

export const UI_COPY = {
  title: { hu: 'Mindenki Karácsonya', en: "Everybody's Christmas" },
  subtitle: {
    hu: 'Őszinte cím egy ironikus kalandhoz · Alsóbejgli → Felsőbejgli → Szilveszter',
    en: 'A sincere title for an ironic point-and-click holiday adventure',
  },
  play: { hu: 'Játék', en: 'Play' },
  continue: { hu: 'Folytatás', en: 'Continue' },
  locked: { hu: 'Zárolva', en: 'Locked' },
  completed: { hu: 'Kész', en: 'Done' },
  trueEnding: { hu: 'Igazi Befejezés', en: 'True Ending' },
  corkboard: { hu: 'Titkok Táblája', en: 'Secrets Board' },
  leaderboard: { hu: 'Ranglista', en: 'Leaderboard' },
  settings: { hu: 'Beállítások', en: 'Settings' },
  worldMap: { hu: 'Térkép', en: 'Map' },
  checklist: { hu: 'Teendők', en: 'To-Do' },
  hintBuddy: { hu: 'Bejgli tipp', en: 'Bejgli Hint' },
  signIn: { hu: 'Belépés Google-lel', en: 'Sign in with Google' },
  signOut: { hu: 'Kilépés', en: 'Sign out' },
  budget: { hu: 'Kassza', en: 'Budget' },
  sanity: { hu: 'Nyugalom', en: 'Sanity' },
  harmony: { hu: 'Béke', en: 'Harmony' },
  spirit: { hu: 'Hangulat', en: 'Spirit' },
  karma: { hu: 'Karma', en: 'Karma' },
  inventory: { hu: 'Zsebeid', en: 'Inventory' },
  emptyInventory: { hu: 'Üres zsebek — akár egy diák december 20-án.', en: 'Empty pockets — just like a student on Dec 20.' },
  backToMenu: { hu: 'Főmenü', en: 'Heroes' },
  reportCard: { hu: 'Ünnepi Bizonyítvány', en: 'Report Card' },
  downloadPng: { hu: 'Letöltés PNG', en: 'Download PNG' },
  shareCard: { hu: 'Megosztás', en: 'Share' },
  submitScore: { hu: 'Felkerülök a ranglistára', en: 'Post to Leaderboard' },
  saveSynced: { hu: 'Mentve a felhőbe!', en: 'Saved to cloud!' },
  exportCode: { hu: 'Mentés export', en: 'Export Code' },
  importCode: { hu: 'Mentés import', en: 'Import Code' },
};

export const PARODY_ADS: LocalizedSpiceText[] = [
  {
    hu: {
      cute: '📻 Alsóbejgli Rádió: "Ma délután közös hóemberépítés a főtéren! Hozz egy sálat!"',
      sarcastic: '📺 Reklám: "Felsőbejgli Pláza — most minden 29%-kal drágább, de piros masniban!"',
      savage: '📺 Reklám: "Kimerültél? Vegyél még egy illatgyertyát, az biztos megoldja az életed."',
    },
    en: {
      cute: '📻 Alsóbejgli Radio: "Community snowman building at 4 PM on the square — bring a scarf!"',
      sarcastic: '📺 Ad Break: "Felsőbejgli Mall — everything is 29% pricier now, but with a red bow!"',
      savage: '📺 Ad Break: "Stressed out? Buy another overpriced pine candle. Therapy is extra."',
    },
  },
  {
    hu: {
      cute: '📺 Esti mese előtt: Reszkessetek, betörők! — idén is a családi kedvenc!',
      sarcastic: '📺 Programajánló: Ma este a TV-ben a Reszkessetek, betörők! (Igen, az összes csatornán.)',
      savage: '📺 Törvényi kötelezettség: Ha nincs bekapcsolva a Reszkessetek, betörők!, elszáll az áram.',
    },
    en: {
      cute: '📺 Tonight on TV: Home Alone (Reszkessetek, betörők!) — cozy family classic!',
      sarcastic: '📺 TV Guide: Home Alone is on Channels 1, 2, 3, and probably your microwave.',
      savage: '📺 Hungarian Law #24: Turning off Home Alone immediately drops the neighborhood Wi-Fi.',
    },
  },
  {
    hu: {
      cute: '📻 Időjárás: Havazás várható, a villamosok kicsit lassabban, de mosolyogva járnak.',
      sarcastic: '📻 MÁV közlemény: "A hó teljesen váratlanul decemberben érkezett. Türelmüket köszönjük!"',
      savage: '📻 MÁV infó: "A vonat elméletileg létezik, gyakorlatilag a szívünkben él."',
    },
    en: {
      cute: '📻 Weather: Gentle snow ahead — trams are running slow and cozy.',
      sarcastic: '📻 MÁV Alert: "Winter shockingly arrived in December. Expect +145 min charm."',
      savage: '📻 MÁV Alert: "Your train is currently a philosophical concept. Enjoy the 48°C heater."',
    },
  },
  {
    hu: {
      cute: '📺 Konyhatipp: Egy kis szeretet, és a mákos bejgli mindig finom lesz!',
      sarcastic: '📺 Hírek: A töltött káposzta-békekonferencia ismét eredménytelenül ért véget.',
      savage: '📺 Breaking: Az unokanővér továbbra is úgy gondolja, az ő halászleve a "valódi".',
    },
    en: {
      cute: '📺 Kitchen Tip: A pinch of warmth makes every poppy-seed bejgli taste like home!',
      sarcastic: '📺 News: The annual Stuffed Cabbage Peace Summit ended with zero winners.',
      savage: '📺 Breaking: Your aunt insists her fish soup recipe predates the Danube itself.',
    },
  },
];

export const BEJGLI_QUIPS: LocalizedSpiceText[] = [
  {
    hu: {
      cute: 'Szia! Én vagyok a Bejgli — kicsit repedt, de nagyon szurkolok neked!',
      sarcastic: 'Hét éve adnak tovább. Csak egy szelet szeretetet kérek. És hogy nézz körül.',
      savage: '2019 óta utazom fóliában. Ha továbbadsz, legalább válts celofánt, légyszi.',
    },
    en: {
      cute: 'Hi! I’m the Bejgli — slightly cracked, fiercely cheering for you!',
      sarcastic: 'Regifted since 2019. I just want to be eaten once. Also: click the glowing bits.',
      savage: 'I have survived seven Christmases in this tape. Do better than my last owner.',
    },
  },
  {
    hu: {
      cute: 'Tipp: Kattints a csillogó tárgyakra, vagy kombináld őket a zsebedben!',
      sarcastic: 'Pszt! Nézd meg a tárgyakat, aztán használd őket okosan — én nem tudok járni.',
      savage: 'Nincs időd pánikolni, ember! Kombinálj két cuccot, vagy beszélj valakivel!',
    },
    en: {
      cute: 'Tip: Tap glowing objects, pick them up, or combine two in your inventory!',
      sarcastic: 'Psst — check your To-Do checklist and try combining items. I have no hands.',
      savage: 'Stop admiring my crack and click something before the carp files a complaint!',
    },
  },
];

export const formatBudget = (amountFt: number, currency: 'HUF' | 'EUR'): string => {
  if (currency === 'EUR') {
    const eur = Math.round(amountFt / 400);
    return `${eur} €`;
  }
  return `${Math.round(amountFt).toLocaleString('hu-HU')} Ft`;
};

export const getKarmaBadge = (
  karma: number,
  lang: Lang
): { id: string; label: string; emoji: string } => {
  if (karma >= 45) return { id: 'saint_of_alsó', label: lang === 'hu' ? 'Alsóbejgli Szentje' : 'Saint of Alsóbejgli', emoji: '😇' };
  if (karma >= 15) return { id: 'cozy_elf', label: lang === 'hu' ? 'Jószívű Manó' : 'Warm-Hearted Elf', emoji: '🎁' };
  if (karma <= -45) return { id: 'bejgli_grinch', label: lang === 'hu' ? 'Bejgli-Grincs' : 'Bejgli Grinch', emoji: '🧌' };
  if (karma <= -15) return { id: 'ironic_scrooge', label: lang === 'hu' ? 'Ironikus Morc' : 'Ironic Scrooge', emoji: '🤨' };
  return { id: 'holiday_survivor', label: lang === 'hu' ? 'Ünnepi Túlélő' : 'Holiday Survivor', emoji: '🎄' };
};

export const STARTER_HERO_IDS: HeroId[] = ['manager', 'cat', 'student', 'retail'];

export const VERB_FALLBACK_LINES: Record<'PUSH' | 'PULL' | 'OPEN' | 'CLOSE' | 'GIVE' | 'TALK_PROP', LocalizedSpiceText> = {
  PUSH: {
    hu: {
      cute: 'Finoman megtoltad, de inkább maradjon a helyén!',
      sarcastic: 'Megtoltad. Semmi sem mozdult, kivéve a derekad.',
      savage: 'Bravó, fizikai zseni! Pont így kezdődik a karácsonyi sérv.',
    },
    en: {
      cute: 'You gave it a gentle nudge — looks cozy right where it is!',
      sarcastic: 'You pushed it. Nothing moved except your lower back.',
      savage: 'Bold strategy. Still firmly attached to Central European stubbornness.',
    },
  },
  PULL: {
    hu: {
      cute: 'Egy kicsit meghúztad — jó stabilan áll!',
      sarcastic: 'Meghúztad, mint a határidőt dec 23-án. Nulla eredmény.',
      savage: 'Ha ennyire húzod, elszakad, akár a nagynéni türelme.',
    },
    en: {
      cute: 'A friendly tug — nicely secured!',
      sarcastic: 'You pulled it like a Dec 23 deadline. Zero movement.',
      savage: 'Pull any harder and you will unlock a surprise plumbing emergency.',
    },
  },
  OPEN: {
    hu: {
      cute: 'Ez most nincs kinyitva, de milyen jó kis meglepetés lenne!',
      sarcastic: 'Nem nyílik ki. Próbáld meg csillogó mosollyal vagy egy fűrésszel.',
      savage: 'Ez nem ajándékdoboz, ember — hagyd békén, mielőtt harap!',
    },
    en: {
      cute: 'That doesn’t open — good thing we checked!',
      sarcastic: 'No hinge, no latch, no mercy. Not every prop is an Advent calendar.',
      savage: 'Unless it secretly hides fondant candy, stop trying to pry it open.',
    },
  },
  CLOSE: {
    hu: {
      cute: 'Már szépen zárva van — jó meleg marad bent!',
      sarcastic: 'Becsuknád? Akár a munkahelyi e-mail fiókot dec 24-én!',
      savage: 'Becsukni nem lehet, sajnos a családi drámával ellentétben ez nem tab.',
    },
    en: {
      cute: 'Already tucked nicely shut!',
      sarcastic: 'Can’t close it — unlike your work laptop, which you definitely should.',
      savage: 'Doesn’t close. Neither does your aunt’s 40-minute soup monologue.',
    },
  },
  GIVE: {
    hu: {
      cute: 'Kedves ötlet, de most nincs nálad megfelelő ajándék hozzá.',
      sarcastic: 'Válassz előbb egy tárgyat a zsebedből — üres kézzel csak ölelni lehet!',
      savage: 'A "jó szándék" szép ajándék, de a tárgy-kombinálás hatékonyabb.',
    },
    en: {
      cute: 'Sweet thought! Pick an item from your pockets first to share it.',
      sarcastic: 'Select an item from your inventory first — "vibes" aren’t accepted currency.',
      savage: 'Giving empty air only works if you’re wrapping szaloncukor wrappers.',
    },
  },
  TALK_PROP: {
    hu: {
      cute: 'Halkan köszöntél neki — szép tőled!',
      sarcastic: 'Elbeszélgettél vele. Meglepő módon jobb hallgatóság, mint a főnököd.',
      savage: 'Gratulálunk, hivatalosan is társalogsz a bútorral. Kérsz egy teát?',
    },
    en: {
      cute: 'You wished it a warm Merry Christmas — how sweet!',
      sarcastic: 'Surprisingly, it’s a much better listener than the office Secret Santa.',
      savage: 'Level up: talking to furniture! Next stage is debating the bathtub carp.',
    },
  },
};

export interface SeasonalMiniEvent {
  id: string;
  text: LocalizedSpiceText;
  delta: { sanity?: number; harmony?: number; spirit?: number; karma?: number; chaos?: number; budget?: number };
}

export const SEASONAL_MINI_EVENTS: SeasonalMiniEvent[] = [
  {
    id: 'evt_empty_wrapper',
    text: {
      hu: {
        cute: 'Valaki csendben otthagyott egy üres szaloncukor-papírt — nevetve tovább sétáltál!',
        sarcastic: 'Helyszíni hír: az éjszaka valaki művészien kicsomagolta az összes marcipánosat.',
        savage: 'Bűntett a főtéren: 14 gyönyörűen visszacsavart, 100%-ban üres szaloncukor-papír!',
      },
      en: {
        cute: 'Spotted a sneaky empty szaloncukor wrapper — you chuckled and moved on!',
        sarcastic: 'Mini-crisis: someone artfully left an empty fondant wrapper on the tree.',
        savage: 'Holiday felony: 100% shiny foil, 0% actual candy inside. Classic.',
      },
    },
    delta: { sanity: -3, chaos: 8, spirit: 4 },
  },
  {
    id: 'evt_home_alone',
    text: {
      hu: {
        cute: 'Egy nyitott ablakból felhangzott a Reszkessetek, betörők! vidám zenéje!',
        sarcastic: 'A szomszéd ablakon át elcsíptél 6 másodpercet a Reszkessetek, betörők!-ből (+nosztalgia).',
        savage: 'Áthaladtál a városon — mind a 4 TV-ből pontosan ugyanaz a Kevin-jelenet üvöltött.',
      },
      en: {
        cute: 'Cheerful Home Alone music drifted out of a warm glowing window!',
        sarcastic: 'Caught 6 seconds of Home Alone through a neighbor’s curtain (+nostalgia).',
        savage: 'Every living room in town just synced up on the paint-can scene.',
      },
    },
    delta: { spirit: 6, sanity: 4 },
  },
  {
    id: 'evt_cocoa_angel',
    text: {
      hu: {
        cute: 'Egy mosolygó szomszéd egy kis fahéjas keksszel kínált út közben!',
        sarcastic: 'Váratlan csoda: egy rokon NEM kérdezett semmit, csak egy mézeskalácsot nyomott a kezedbe!',
        savage: 'Történelmi glitch a mátrixban: ingyen mézeskalács, zéró kéretlen élet-tanács.',
      },
      en: {
        cute: 'A smiling neighbor handed you a warm cinnamon cookie along the way!',
        sarcastic: 'Shocking anomaly: a neighbor gave you gingerbread with zero advice attached!',
        savage: 'Simulation glitch detected: free pastry, zero guilt-tripping.',
      },
    },
    delta: { harmony: 5, spirit: 5, karma: 3 },
  },
  {
    id: 'evt_slush_boot',
    text: {
      hu: {
        cute: 'Hoppá, egy kis latyak fröccsent a csizmádra — gyorsan megszárad!',
        sarcastic: 'Beleléptél a tócsa-álcázott hóba. Üdvözöljük a vizes zokni klubban!',
        savage: 'Káosz-esemény: fél lábad most hivatalosan is a Balaton téli kihelyezett tagozata.',
      },
      en: {
        cute: 'Oops, a playful splash of slush kissed your boot — nothing a radiator can’t dry!',
        sarcastic: 'Stepped right into disguised slush. Welcome to the damp-sock club!',
        savage: 'Critical puddle hit! One sock is now legally a freshwater swamp.',
      },
    },
    delta: { sanity: -4, chaos: 10 },
  },
  {
    id: 'evt_group_chat',
    text: {
      hu: {
        cute: 'Megjött egy aranyos csillagos gif a családi csoportba!',
        sarcastic: '47 új üzenet a "Karácsony 2026!!!" csoportban. Mindegyik arról szól, ki hoz szalvétát.',
        savage: 'A családi csoportchat felrobbant: 3 unokanővér csillogó rózsás gifekkel bombáz.',
      },
      en: {
        cute: 'A sweet glittering snowflake GIF landed in the family group chat!',
        sarcastic: '47 unread texts in "Christmas 2026!!!" arguing about paper napkins.',
        savage: 'Family group chat detonated: incoming volley of sparkling rose GIFs.',
      },
    },
    delta: { sanity: -3, chaos: 7, harmony: 2 },
  },
  {
    id: 'evt_snow_sparkle',
    text: {
      hu: {
        cute: 'Gyönyörű friss hópelyhek táncoltak a lámpafényben!',
        sarcastic: 'Három percig tényleg úgy nézett ki a város, mint egy drága képeslap.',
        savage: 'Két perc tiszta képeslap-romantika, mielőtt a hókotró elalszik.',
      },
      en: {
        cute: 'Fresh snowflakes twirled gently beneath the amber streetlamps!',
        sarcastic: 'For three golden minutes, town actually looked like a postcard.',
        savage: 'Peak magic right before someone remembers shoveling exists.',
      },
    },
    delta: { spirit: 7, karma: 2 },
  },
];

