import type { HeroDef } from '../../types/game';
import { buildHero } from './factory';
import { sp, txt } from './helpers';

export const GROUP_4_HEROES: HeroDef[] = [
  buildHero({
    id: 'newlyweds', order: 12, town: 'felsobejgli', accentColor: '#c96f6b',
    names: {
      realistic: txt('Dóra & Ádám', 'Dóra & Ádám'),
      pun: txt('Két-Konyhás Kareszék', 'Double-Dinner Duo'),
      role: txt('Az Újdonsült Házasok', 'The Newly-Weds'),
      english: txt('Amy & Adam (2 Dinners)', 'Amy & Adam (2 Dinners)'),
    },
    tagline: sp(
      'Mindkét családot boldoggá akarják tenni — dupla vacsorával és sok mosollyal!',
      'Dec 24: két helyszín, két töltött káposzta, egyetlen gyomor.',
      'A "melyikük mamájához megyünk előbb?" kérdés diplomatái.'
    , 'Making both families feel deeply loved — over two huge dinners!',
      'Two kitchens, two competing fish soups, one brave stomach.',
      'Olympic-level diplomacy between two loving sets of in-laws.'
    ),
    intro: sp(
      'Keresd meg a 42-es villamos titkos menetrendjét, és juss el mindkét családhoz időben!',
      'Hármas fogás itt, ötfogásos lakoma ott. Ne mondd, hogy "már ettünk"!',
      'Aki lemarad a 17:12-es villamosról, az két káposzta közé szorul.'
    , 'Catch the secret Tram 42 schedule and make both family dinners glow!',
      'Three courses here, five courses there. Never utter the forbidden words "we ate."',
      'Miss the 17:12 tram and both mothers deploy emotional soup.'
    ),
    hint: sp('Vedd fel a dobozokat a vásáron, nézd meg a villamost, és zárj a konyhában!', 'Vásár (villamos nyom + ételhordó) → Falu → Zárás!', 'Két család, nulla vita!', 'Grab the food tubs, note the Tram 42 shortcut, and ace both dinners!', 'Tram 42 timing + Tubs → Double-dinner diploma!', 'Smile, compliment both soups.'),
    stats: { budget: 52000, sanity: 70, harmony: 82, spirit: 80 },
    unlockedByHint: txt('Feloldva a Csóró Egyetemista sztorijában', 'Unlocked via Broke Student'),
    startingItem: { id: 'ring_box', icon: '💍', name: txt('Közös naptár', 'Shared Calendar'), desc: sp('Szív alakú emlékeztetőkkel!', 'Két színben villog dec 24-én.', 'Harciterv két ebédhez.', 'Heart-marked plans!', 'Color-coded by mother-in-law.', 'Dual-feast battle plan.') },
    scene1: {
      id: 'felsobejgli_market', date: txt('Dec 24 · 16:40 Átszállás', 'Dec 24 · 4:40 PM Transfer'),
      tv: sp('Szépen csilingel a 42-es villamos!', 'Két város, egyetlen szerelmes sprint.', 'Készítsétek a gyomor-tartalékot!', 'Yellow tram glides gracefully!', 'Sprint of pure romance!', 'Tums sold separately.'),
      ambient: txt('Villamoscsengő és forralt tea illat.', 'Tram bell and cinnamon.'),
      itemHotspot: { id: 'nw_tub', x: 78, y: 60, icon: '🥡', label: txt('Ételhordó szett', 'Spare Tupperware'), look: sp('Minden jó házasság alapja!', 'Elfogadni mindkét mama csomagját = örök béke.', 'A hűtő fele máris foglalt.', 'Foundation of every happy marriage!', 'Accepting tubs from both moms = Nobel Peace Prize.', 'Clear the fridge until February.'), itemId: 'double_tub', itemName: txt('Dupla doboz', 'Dual Tubs'), itemDesc: sp('Két mamának egyformán!', 'Diplomáciai arany!', 'Életmentő!', 'Equal honor!', 'Diplomatic gold!', 'Lifesaver!') },
      clueHotspot: { id: 'nw_tram', x: 48, y: 66, icon: '🚊', label: txt('17:12-es villamos', '17:12 Tram Express'), shortcutClueId: 'clue_two_clocks', look: sp('9 perc alatt átér Alsóból Felsőbe!', 'Kétszer ennyi idő ölelésre!', 'Gyorsabb, mint bármelyik ajándékcsomagoló.', '9 minutes town to town!', 'Saves 30 minutes for hugs!', 'Faster than holiday traffic.'), clueId: 'clue_two_clocks', unlockHero: 'parent', msg: sp('Menetrend elmentve! Extra idő!', 'Sikerült mindkét vacsora!', 'Bajnok időzítés!', 'Express route locked!', 'Both dinners saved!', 'Champion timing!') },
      propHotspot: { id: 'nw_wine', x: 18, y: 58, icon: '☕', label: txt('Meleg alma-puncs', 'Hot Spiced Cider'), look: sp('Két bögre kéz a kézben!', 'Egy kis pihenő a két család között.', 'Édes pillanat.', 'Two warm mugs hand in hand!', 'Five quiet minutes together.', 'Sweet pause.'), msg: sp('„Micsoda jó csapat vagyunk!”', 'Puszit kaptál!', 'Mindig ez számít.', '"We make a great team!"', 'Quick smile!', 'What matters most.') },
    },
    scene2: {
      id: 'countryside_kitchen', date: txt('Dec 24 · 19:00 Két vacsora', 'Dec 24 · 7 PM Feast'),
      tv: sp('Mindkét család nagyon boldog!', 'A két recept végül összeért.', 'Egyik helyen halászlé, másikon káposzta!', 'Both sides beaming!', 'Two legends harmoniously tasted.', 'Diplomacy tasted delicious.'),
      ambient: txt('Csörgő evőeszközök és nagy nevetés.', 'Warm clatter and huge smiles.'),
      npcId: 'grandma', npcName: txt('Két Nagymama', 'Both Grandmas'),
      npcLine: sp('No, melyik káposzta ízlett jobban? (Csak mosolyogva kérdezzük!)', 'Mindkettő? Okos válasz, gyerekeim!', 'Tessék még egy kicsit vinni az útra!', 'So… which stuffed cabbage won? (Asked purely with love!)', '"Both are equally wonderful!" — smart kids!', 'Take two more boxes just in case!'),
      choiceKindLabel: txt('„Mindkettő a legjobb — cseréljünk receptet!”', '"Both win — let’s swap recipes!"'),
      choiceKindResp: sp('A két nagymama összeölelkezett!', 'Történelmi békekötés!', 'Kérem a nobeldíjat!', 'Both grandmas hugged!', 'Historic culinary peace!', 'Nobel Prize awarded!'),
      choiceSarcLabel: txt('Kérjetek mindkettőből dupla repetát!', 'Request double seconds of both!'),
      choiceSarcResp: sp('„Ügyesek vagytok!”', 'Boldog nagymamák!', 'A nadrágok sírnak, a szívek örülnek!', '"Such good appetites!"', 'Ecstatic grandmas!', 'Worth every button!'),
      targetHotspot: { id: 'nw_peace', x: 54, y: 66, icon: '❤️', label: txt('Közös asztal', 'United Table'), look: sp('Két család egyetlen meleg körben!', 'A legjobb ötlet idén!', 'Végre senki nem maradt ki.', 'Two families around one glowing table!', 'Best merge of the year!', 'Zero FOMO, double love.'), msg: sp('Együtt koccintottak! Tökéletes első házas karácsony!', 'Béke, káposzta, szeretet!', 'Örök emlék!', 'Cheers across both clans!', 'Peace, cabbage, and love!', 'Core memory unlocked!') },
    },
    scene3: {
      id: 'panel_living', date: txt('Dec 26 · Pizsama-maraton', 'Dec 26 · Pajama Day'),
      tv: sp('Közös kanapé és két doboz süti.', 'Végre senkihez nem kell sietni.', 'Csak ti ketten és Kevin.', 'Cozy couch and leftover cookies.', 'Nowhere to rush today.', 'Just you two and Home Alone.'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Mindkét családból hozott egy-egy darabot!', 'Kész a zárás?', 'Dupla pont!', 'Both families cheered for you!', 'Ready to wrap up?', 'Double win!'),
      finaleLine: sp('Túlélitek az első közös karácsonyt — szerelemmel!', 'Készen álltok a bizonyítványra?', 'Győztetek!', 'Survived your first married Christmas with flying colors!', 'Ready for your report card?', 'Champions!'),
      finaleBtn: txt('Kéz a kézben! (Befejezés)', 'Cheers to us!'),
    },
    unlockHeroIds: ['parent', 'grumpyuncle'],
    endingHeartTitle: txt('Két Család, Egy Szív', 'Two Families, One Heart'),
    endingHeartSummary: sp('A titkos villamos megmentette az estét, mindkét nagymama összebarátkozott, és maradt süti januárra is.', 'Sikeres kétfrontos lakoma: 0 sértődés, 4 doboz káposzta!', 'Hivatalos béke-nagykövetek vagytok.', 'Tram 42 saved the evening, both grandmas swapped recipes, and leftovers lasted till Jan 3.', 'Dual-dinner triumph: zero offense, four full tubs!', 'Official holiday diplomats.'),
    endingHeartEpilogue: sp('Próbáld ki a többi karaktert is!', 'Új szálak nyíltak!', 'Boldog ünnepeket!', 'More neighbors unlocked!', 'Check your roster!', 'Happy holidays!'),
    endingBejgliNote: sp('Kétszer ennyi szeretet — még nekem is jut!', 'Gratulálok, fiatalok!', 'Cukik vagytok!', 'Double the love — even for me!', 'Congrats lovebirds!', 'Adorable!'),
    endingChaosTitle: txt('Túl Sok Káposzta a Villamoson', 'Cabbage Express'),
    endingChaosSummary: sp('A 42-es villamos azóta is finom fűszerillatú!', 'Minden utas nevetett!', 'Legendás!', 'Tram 42 smelled deliciously festive for a week!', 'Passengers cheered!', 'Iconic!'),
  }),

  buildHero({
    id: 'grumpyuncle', order: 14, town: 'alsobejgli', accentColor: '#7a634b',
    names: {
      realistic: txt('Kelemen István', 'István Kelemen'),
      pun: txt('Morc Marci', 'Grumble-dorf Gus'),
      role: txt('A Morcos Bácsi, Aki Felfedezi a Szívét', 'The Grumpy Uncle'),
      english: txt('Uncle Steve (Softie)', 'Uncle Steve (Softie)'),
    },
    tagline: sp(
      'Kívül komoly, de titokban ő teszi a legtöbb apró jócselekedetet a házban!',
      'Morgolódik a hó, a lift és a zene miatt — majd névtelenül kesztyűt vesz a gyerekeknek.',
      'A szíve két számmal nagyobb, mint a bajusza.'
    , 'Looks stern outside, yet quietly performs the kindest deeds on the block!',
      'Grumbles about snow, then anonymously buys warm mittens for the kids.',
      'Heart officially two sizes larger than his mustache.'
    ),
    intro: sp(
      'Csempészd oda a meleg kesztyűket a lépcsőházba, és engedd, hogy megmosolyogtassanak!',
      'Titkos küldetés: ne bukj le, hogy te vagy a ház legnagyobb titkos jótevője.',
      'Ha valaki megdicséri a bajszodat, tagadj mindent — aztán adj teát.'
    , 'Quietly deliver the warm mittens without getting caught being wholesome!',
      'Stealth mission: remain grumpy while secretly saving everyone’s holiday.',
      'If praised, cough loudly and offer more tea.'
    ),
    hint: sp('Vedd fel a kesztyűcsomagot, nézd meg a faliújságot, és lépj be a nappaliba!', 'Lépcsőház (kesztyű + cetli) → Nappali (Nagymama) → Főtér!', 'A jóságod kiderül az Igazi Befejezésben!', 'Pick up the mittens, inspect the note, and visit Grandma in the living room!', 'Mittens + Secret note → Thaw completely → True Ending hero!', 'Stealth Santa activated.'),
    stats: { budget: 60000, sanity: 70, harmony: 65, spirit: 60 },
    unlockedByHint: txt('Feloldva a Pénztáros vagy Nagymama sztorijában', 'Unlocked via Retail or Grandma'),
    startingItem: { id: 'brown_scarf', icon: '🧣', name: txt('Kötött sál', 'Old Wool Scarf'), desc: sp('Meleg és klasszikus!', '1989 óta szolgál.', 'Titkos jótevő uniformis.', 'Warm and classic!', 'Serving since 1989.', 'Stealth Santa cloak.') },
    scene1: {
      id: 'panel_staircase', date: txt('Dec 23 · 06:15 Titkos küldetés', 'Dec 23 · 6:15 AM Stealth'),
      tv: sp('Csendes reggel, csak a hó esik.', 'Ideális időpont egy névtelen jócselekedethez.', 'Mielőtt bárki felébred!', 'Quiet snow falls past the stairwell.', 'Prime window for anonymous kindness.', 'Zero witnesses.'),
      ambient: txt('Halk léptek és meleg csizma.', 'Quiet footsteps and crisp snow.'),
      itemHotspot: { id: 'gru_mittens', x: 78, y: 72, icon: '🧤', label: txt('Három pár kesztyű', 'Three Pairs of Mittens'), look: sp('Puha gyapjú kesztyűk a gyerekeknek!', 'Morgolódva vetted, de gondosan becsomagoltad.', '„Csak mert hideg volt!” — aha, persze.', 'Soft wool mittens for the kids upstairs!', 'Bought while grumbling, wrapped with huge care.', '"Just so they don’t catch cold." Sure, softie.'), itemId: 'mittens_pack', itemName: txt('Meleg kesztyűk', 'Warm Mittens'), itemDesc: sp('Titkos ajándék!', 'A legaranyosabb titok!', 'Lebuktál!', 'Secret gift!', 'Sweetest secret!', 'Caught caring!') },
      clueHotspot: { id: 'gru_note', x: 64, y: 40, icon: '📌', label: txt('Faliújság cetli', 'Noticeboard Note'), shortcutClueId: 'clue_wool_mittens', look: sp('„Köszönjük a névtelen szomszédnak a lesöpört lépcsőt!”', 'Valaki már sejti, hogy te voltál!', 'A szíved már nem titok!', '"Thanks to whoever shoveled the stairs!"', 'Wait… they actually noticed!', 'Your cover is gently cracking!'), clueId: 'clue_wool_mittens', unlockHero: 'palinkauncle', msg: sp('Kedves köszönet rögzítve a táblán!', 'Titkos jóságod kiderült!', 'A lépcsőház hőse!', 'Thank-you clue pinned!', 'Kindness recognized!', 'Stairwell legend!') },
      propHotspot: { id: 'gru_rad', x: 18, y: 62, icon: '♨️', label: txt('Hallway radiátor', 'Stairwell Radiator'), look: sp('Kicsit kotyog, de meleg!', 'Megigazítottad a szelepét.', 'Titkos szerelés 10/10.', 'Clanks gently, keeps the ferns cozy!', 'You quietly bled the valve last Tuesday.', 'Secret maintenance hero.'), msg: sp('Most már hangtalanul fűt!', 'Szuper munka!', 'Senki nem tudta meg — te mégis mosolyogsz.', 'Quiet warm bliss!', 'Good deed done!', 'Quiet smile achieved.') },
    },
    scene2: {
      id: 'panel_living', date: txt('Dec 24 · Nappali látogatás', 'Dec 24 · Living Room'),
      tv: sp('Mindenki nevetve díszíti a fát!', 'A ponty barátságosan buborékol.', 'Édes bejgli illat.', 'Cheerful chatter and warm stove!', 'Carp blows polite bubbles.', 'Fresh pastry aroma.'),
      ambient: txt('Tűz pattogása és meleg zsongás.', 'Hearth crackle and smiles.'),
      npcId: 'manager', npcName: txt('Karácsony-Menedzser', 'Christmas Manager'),
      npcLine: sp('Pista bácsi! Köszönjük a kesztyűket és a lapátolást — üljön ide mellénk!', 'Tudjuk ám, hogy maga volt! Itt a legszebb szék!', 'Jöjjön, egyen egy szelet bejglit!', 'Uncle Steve! We know you left those mittens — come sit with us!', 'Busted being the nicest guy on the block!', 'Pull up a chair and grab a slice!'),
      choiceKindLabel: txt('Mosolyodj el és ülj le végre!', 'Smile warmly and join them!'),
      choiceKindResp: sp('„Hát… talán egy kicsit jó ez a karácsony.”', 'Elolvadt a jég — mindenki ölelt!', 'A legnagyobb pillanat idén!', '"Well… maybe Christmas isn’t so bad."', 'Everyone cheered and hugged!', 'Peak heartwarming!'),
      choiceSarcLabel: txt('Mormogj egy kicsit… majd kérj repetát!', 'Grumble softly… then ask for seconds!'),
      choiceSarcResp: sp('„Csak mert már felvágtátok!”', 'Nevetett az egész család!', 'Imádnak, bácsi!', '"Only since you already sliced it!"', 'Whole room laughed!', 'Adored legend!'),
      targetHotspot: { id: 'gru_chair', x: 64, y: 50, icon: '🪑', label: txt('Legmelegebb szék', 'Warmest Chair'), look: sp('Mindenki rád várt!', 'Végre otthon érzed magad a körben.', 'Kályha + bejgli + szeretet.', 'Saved right beside the stove for you!', 'Part of the circle at last.', 'Warmth achieved.'), msg: sp('Békében, melegben, mosolyogva!', 'A szív hivatalosan is 2 számmal nagyobb!', 'Tökéletes szenteste!', 'Peace, warmth, and belonging!', 'Heart officially grown!', 'Perfect Christmas Eve!') },
    },
    scene3: {
      id: 'alsobejgli_square', date: txt('Dec 26 · Séta a téren', 'Dec 26 · Quiet Stroll'),
      tv: sp('A gyerekek az új kesztyűkben hóembert építenek!', 'Látod? Megérte!', 'Csendes büszkeség.', 'Kids build a snowman in those warm mittens!', 'Worth every forint.', 'Quiet happy smile.'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Nagyon hálás a kedvességedért!', 'Már csak egy kis lépés az Igazi Befejezés!', 'A ház igazi hőse!', 'Deeply grateful for your quiet heart!', 'One step closer to the True Ending!', 'Real hero of the block!'),
      finaleLine: sp('Tudtad, hogy mindenki tudja már, mennyire jó ember vagy?', 'Készen állsz?', 'Köszönjük, bácsi!', 'You know everyone figured out you’re a softie, right?', 'Ready to wrap up?', 'Thank you, Uncle!'),
      finaleBtn: txt('Titkos mosoly! (Befejezés)', 'Keep the secret warm!'),
    },
    unlockHeroIds: ['palinkauncle', 'diydad'],
    endingHeartTitle: txt('A Ház Titkos Angyala', 'Secret Angel of the Block'),
    endingHeartSummary: sp('A kesztyűk melegen tartották a kezeket, a lépcsőház tiszta volt, és végre te is elfogadtál egy ölelést.', 'Kívül zord, belül színtiszta karácsonyi máz!', 'Az Igazi Befejezésben mindenki előtted emel majd poharat.', 'Warm hands, shoveled stairs, and for once, you let everyone hug you back.', 'Grumpy shell, pure cinnamon heart!', 'Everyone will toast to you in the True Ending.'),
    endingHeartEpilogue: sp('Már csak a finomhangolás és jön a 16-hősös Nagy Finálé!', 'Még egy-két szál!', 'Következő!', 'One step closer to the 16-hero True Ending!', 'Check the roster!', 'Onward!'),
    endingBejgliNote: sp('Te vagy a kedvencem a házban!', 'Nem mondom el senkinek, hogy mosolyogtál.', 'Kösz, bácsi!', 'You’re my favorite resident!', 'Won’t tell anyone you smiled.', 'Thanks, Uncle!'),
    endingChaosTitle: txt('A Meglepett Hóember', 'Caught Shoveling at 5 AM'),
    endingChaosSummary: sp('Három szomszéd rajtakapott, és forró teával körbevettek!', 'Lebuktál a jóságban!', 'Tündéri pillanat!', 'Three neighbors caught you shoveling and ambushed you with cocoa!', 'Busted doing good!', 'So wholesome!'),
  }),

  buildHero({
    id: 'palinkauncle', order: 15, town: 'alsobejgli', accentColor: '#c46c2e',
    names: {
      realistic: txt('Kovács Sándor', 'Sándor Kovács'),
      pun: txt('Villamos Viktor', 'Tram-Law Terry'),
      role: txt('A Helyi Politika- & Szilvatea-Bácsi', 'The Local-Politics Uncle'),
      english: txt('Uncle Sanyi (Plum-Tea / Pálinka)', 'Uncle Sanyi (Plum-Tea / Pálinka)'),
    },
    tagline: sp(
      'Erős szilvateával a kezében elemzi Alsóbejgli és Felsőbejgli nagy fenyő-költségvetését!',
      'Két korty házi pálinka, és máris elmagyarázza a 42-es villamos 1984-es összeesküvését.',
      'A házi pálinka gőzétől még a halászlé is tisztelettel vigyázzba áll.'
    , 'Sips strong plum tea while passionately debating Alsóbejgli vs. Felsőbejgli’s tree budget!',
      'Two drops of homemade pálinka and he unveils the 1984 Tram 42 conspiracy.',
      'Unrivaled historian of fictional tram budgets, stuffed-cabbage laws, and MÁV delays.'
    ),
    intro: sp(
      'Vidd el az 1984-es fenyő-jegyzőkönyvet a főtérre, és bizonyítsd be egy jókedvű szilvatea mellett: Alsóbejgli a legjobb!',
      'Készülj: három perc múlva indul a nagy helyi vita a 42-es villamosról, a káposzta-törvényről és a pálinka hőfokáról!',
      'Szigorúan fikciós helyi politika — nulla valós politikus, 100% nagybácsi-energia!'
    , 'Bring the 1984 tree ledger to the square and win the fictional local debate over strong plum tea!',
      'Three minutes until a passionate lecture on Tram 42 zoning laws and homemade pálinka physics!',
      'Strictly fictional town politics — zero real politicians, 100% loud uncle energy!'
    ),
    hint: sp('Vedd fel a bögrét/jegyzőkönyvet, látogasd meg a konyhát, és győzd meg békével a főteret!', 'Főtér (1984-es jegyzőkönyv + termosz) → Konyha (káposzta-törvény) → Zárás!', 'Emlékezz: békés humorral minden vita nevetéssel végződik!', 'Grab the ledger on the Square, check the Cabbage Treaty in the kitchen, then toast peace!', '1984 Tram Ledger + Kitchen debate → Whole village laughs!', 'Win the fake town debate with pure charm!'),
    stats: { budget: 38000, sanity: 74, harmony: 62, spirit: 84 },
    unlockedByHint: txt('Feloldva a Pénztáros, Nagymama vagy Morcos Bácsi sztorijában', 'Unlocked via Retail, Grandma, or Grumpy Uncle'),
    startingItem: {
      id: 'uncle_flask', icon: '🍵',
      name: txt('Bácsi kulacsa', "Uncle's Favorite Flask"),
      desc: sp(
        'Illatos, forró szilvatea fahéjjal — a nagy helyi beszédekhez!',
        'Házi pálinka (hivatalosan "gyógynövényes toroköblítő").',
        'A legenda szerint 62%-os jókedv — óvatosan a torkoddal!'
      , 'Fragrant hot plum tea with cinnamon — fuel for big town speeches!',
        'Homemade pálinka (legally classified as "herbal throat medicine").',
        '62% pure holiday courage. Do not spill on the tablecloth!'
      ),
    },
    scene1: {
      id: 'alsobejgli_square', date: txt('Dec 24 · Főtéri Fenyő-Börze', 'Dec 24 · Tree Budget Debate'),
      tv: sp(
        'A helyi rádióban a nagy fenyő-kérdésről beszélnek — békésen!',
        'Alsóbejgli fája vs Felsőbejgli mű-arany fája: indul a kocsmai parlamenti ülés!',
        'Híradó: "A 42-es villamos 12 másodpercet késett. A bácsi vizsgálatot követel."'
      , 'Town radio covers the cozy tree festival!',
        'Alsóbejgli pine vs. Felsőbejgli gold cone: the pub summit begins!',
        'News flash: "Tram 42 arrived 12 seconds late. Uncle demands an inquiry."'
      ),
      ambient: txt('Szilvatea illat, hóropogás és hangos nevetés.', 'Warm mug steam, snow, and booming laughter.'),
      itemHotspot: {
        id: 'pal_charter', x: 40, y: 58, icon: '📜', label: txt('1984-es villamos irat', '1984 Tram Ledger'),
        look: sp('Bizonyítja: Alsóbejgli fája 12 cm-rel magasabb volt 1984-ben!', 'A helyi érvelés atombombája!', 'Ezzel még a felsőbejgli polgármester is elhallgat!', 'Proves Alsóbejgli’s pine was 12 cm taller back in 1984!', 'The ultimate fake-politics ace card!', 'Silences Felsőbejgli’s entire HOA in one wave!'),
        itemId: 'charter_1984', itemName: txt('1984-es Irat', '1984 Ledger'),
        itemDesc: sp('Szép régi pecséttel!', 'Történelmi bizonyíték!', 'Megsemmisítő helyi érvelés!', 'Lovely vintage stamp!', 'Undisputed evidence!', 'Devastating local lore!'),
      },
      clueHotspot: {
        id: 'pal_clue_tram', x: 64, y: 74, icon: '🚊', label: txt('42-es villamos tábla', 'Tram 42 Sign'), shortcutClueId: 'clue_tram_charter',
        look: sp('Milyen aranyos régi villamos!', 'Két megálló: Realitás és Felsőbejgli!', '1984 óta gyanúsan mindig zöldet kap a másik város!', 'Charming historic tram stop!', 'Bridges humble Alsóbejgli and fancy Felsőbejgli.', 'Clearly biased traffic lights since 1984!'),
        clueId: 'clue_tram_charter', unlockHero: 'diydad',
        msg: sp('Helyi legenda rögzítve — mindenki mosolygott!', 'Megnyerted a fiktív villamos-vitát!', '42-es villamos szindróma: megoldva!', 'Town legend pinned — everybody grinned!', 'Fake tram conspiracy peacefully resolved!', 'Tram 42 mystery solved!'),
      },
      propHotspot: {
        id: 'pal_pub', x: 30, y: 46, icon: '🏠', label: txt('Arany Bejgli vendéglő', 'Arany Bejgli Pub'),
        look: sp('Meleg szilvatea és sok barát vár bent!', 'A körzet legfontosabb parlamentje.', 'A pultnál mindenki szakértő mindenből!', 'Warm plum tea and friendly faces inside!', 'The neighborhood’s unofficial parliament.', 'Everyone inside holds three honorary PhDs in opinions.'),
        msg: sp('Kedvesen integettek az ablakból!', 'Mindenki egyetért: a káposzta finom!', 'Taps a pultnál!', 'Warm waves from the window!', 'Unanimous vote: cabbage rules!', 'Standing ovation at the counter!'),
      },
    },
    scene2: {
      id: 'countryside_kitchen', date: txt('Dec 25 · Káposzta-Törvény', 'Dec 25 · Cabbage Law Summit'),
      tv: sp('Mindenki vidáman eszik a nagy asztalnál!', 'A bácsi felállt beszédet tartani… csak ne boruljon a leves!', 'Töltött káposzta: alkotmányos alapjog!', 'Cheerful feast at the big table!', 'Uncle clears his throat for a historic toast!', 'Stuffed cabbage declared a constitutional right!'),
      ambient: txt('Buborékoló fazék és hangos sztorik.', 'Simmering pot and booming stories.'),
      npcId: 'grandma', npcName: txt('Nagymama', 'Grandma'),
      npcLine: sp(
        'Sándor, ne politizálj a szilvatea fölött — inkább egyél egy tányér levest!',
        'Sándor, tedd le a pálinkát és a villamos-térképet, hűl a halászlé!',
        'Ha még egy szót szólsz a felsőbejgli körforgalomról, te mosogatsz!'
      , 'Sanyi, pause the town-budget speech over your plum tea and eat some soup!',
        'Put down the pálinka and the Tram 42 map — the halászlé is getting cold!',
        'Mention the Felsőbejgli roundabout once more and you’re doing the dishes!'
      ),
      choiceKindLabel: txt('„Igazad van, Ilonka — a te levesed a győztes!”', '"You’re right — your soup wins the vote!"'),
      choiceKindResp: sp('Az egész konyha vidáman nevetett és tapsolt!', 'A legbölcsebb visszavonulás a történelemben!', 'Káposzta-béke 100%!', 'The entire kitchen erupted in happy applause!', 'Wisest tactical retreat in village history!', 'Cabbage Peace Treaty signed!'),
      choiceSarcLabel: txt('Javasolj 12 cm-es fa-minimum törvényt!', 'Propose a 12 cm tree-height bill!'),
      choiceSarcResp: sp('Mindenki kuncogva megszavazta: 12 igen!', 'Hivatalos ünnepi törvény!', 'Alsóbejgli büszkesége!', 'Passed unanimously amidst giggles!', 'Signed into festive law!', 'Alsóbejgli rejoices!'),
      targetHotspot: {
        id: 'pal_table', x: 52, y: 66, icon: '🍲', label: txt('Közös vacsora', 'Peace Feast'),
        look: sp('Egy kis szilvatea és finom vacsora mindent megold!', 'Két korty, egy vicc, és mindenki barát.', 'A legjobb helyi politika: az üres tányér!', 'Warm plum tea and dinner heal everything!', 'One toast, one bad joke, instant unity.', 'Only law that matters: clean plates!'),
        msg: sp('Mindenki nevetett — a bácsi végre hátradőlt és élvezte az estét!', 'Egyhangú győzelem: béke a konyhában!', '10/10 nagybácsi-beszéd!', 'Everyone laughed and Uncle finally leaned back smiling!', 'Unanimous win: peace in the kitchen!', '10/10 holiday toast!'),
      },
    },
    scene3: {
      id: 'countryside_street', date: txt('Dec 31 · Éjféli beszéd', 'Dec 31 · Midnight Speech'),
      tv: sp('Tűzijátékok ragyognak a hó felett!', 'Mindenki várja a bácsi rövid (45 perces) köszöntőjét!', 'Idén csak a szeretetről és a jókedvről beszél!', 'Fireworks sparkle overhead!', 'Brace for the "short" (20-minute) toast!', 'Ends with the biggest group hug!'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Megnyerted a helyi jókedv-választást!', 'Kész a riport?', 'A legjobb bácsi!', 'Won the fake election by a landslide!', 'Ready for your scorecard?', 'Uncle of the Year!'),
      finaleLine: sp('„És egy szóval se többet… boldog új évet mindenkinek!”', 'Kész az összegzésre?', 'Koccintsunk!', '"In short… Happy New Year to every last one of you!"', 'Ready to wrap up?', 'Cheers!'),
      finaleBtn: txt('Koccintás a békére! (Befejezés)', 'Toast to Alsóbejgli!'),
    },
    unlockHeroIds: ['diydad', 'grumpyuncle'],
    endingHeartTitle: txt('A Főtér Örök Tiszteletbeli Polgármestere', 'Honorary Mayor of Good Vibes'),
    endingHeartSummary: sp(
      'Erős szilvateával, vicces helyi történetekkel és egy őszinte mosollyal mindenkit összehoztál az utcában.',
      'A 1984-es irat győzött, a káposzta elfogyott, és a bácsi idén csak a kedvességért kampányolt!',
      'A 42-es villamos késett, a pálinka ütött, de éjfélkor mindenki sírva nevetve ölelkezett.'
    , 'With hot plum tea, silly town legends, and a giant heart, you united the entire street.',
      'The 1984 ledger won, the cabbage vanished, and Uncle only campaigned for hugs!',
      'Tram 42 ran late, the toast ran long, and at midnight everyone hugged till they cried laughing.'
    ),
    endingHeartEpilogue: sp('Próbáld ki DIY Apukát és a Nagy Finálét!', 'Új szálak nyíltak!', 'Boldog Új Évet!', 'Try DIY Dad and approach the True Ending!', 'More clues unlocked!', 'Happy New Year!'),
    endingBejgliNote: sp('Köszönöm, hogy nem mondtál beszédet rólam!', 'Nagyon jókat nevettem!', 'Egészségedre!', 'Thanks for not putting me in a subcommittee!', 'Actually hilarious!', 'Cheers!'),
    endingChaosTitle: txt('A 45 Perces Villamos-Előadás', 'The 45-Minute Tram Lecture'),
    endingChaosSummary: sp('A szomszédok elaludtak… majd tapsra ébredtek éjfélkor!', 'Mindenki szeretettel ugratott!', 'Legendás beszéd!', 'Neighbors snoozed politely… then cheered loud at midnight!', 'Affectionately roasted forever!', 'Legendary filibuster!'),
  }),

  buildHero({
    id: 'diydad', order: 16, town: 'alsobejgli', accentColor: '#4c8044',
    names: {
      realistic: txt('Szőke Ferenc', 'Ferenc Szőke'),
      pun: txt('Fűrész Feri', 'Hacksaw Henry'),
      role: txt('A Barkács Apuka (Fűrésszel)', 'DIY Dad w/ Handsaw'),
      english: txt('Frank (Saw Ready)', 'Frank (Saw Ready)'),
    },
    tagline: sp(
      'Mindig kéznél van a fűrésze, egy kis faék és egy nagy mosoly!',
      'Évente egyszer előkerül a szerszámosláda — és a fél nappali fűrészporos lesz.',
      'Nem létezik olyan karácsonyfa, amit ne lehetne "egy kicsit még" lefaragni.'
    , 'Always armed with a handsaw, wooden wedges, and boundless optimism!',
      'Opens the toolbox once a year and turns the rug into a sawmill.',
      'Never met a pine trunk that did not need "just two more millimeters."'
    ),
    intro: sp(
      'Faragd tökéletesre a karácsonyfát, segíts a LED-Szomszédnak, és legyél a nappali hőse!',
      'Küldetés: egyenes fa, nulla szilánk a talpban, és 100% szerszámosláda-büszkeség.',
      'A kézikönyv szerint ez 5 perc. A valóságban dec 24. 16:40.'
    , 'Carve the pine trunk to laser perfection and build a shockproof splitter with LED Neighbor!',
      'Mission: straight tree, intact rug, zero trips to the hardware store.',
      'Box says "5-minute setup." Current time: Dec 24, 4:40 PM.'
    ),
    hint: sp('Vedd fel a mérőszalagot, nézd meg a 4,2 cm vázlatot, és menj segíteni a LED-Szomszédnak!', 'Nappali (mérőszalag + vázlat) → Főtér (biztosíték) → Zárás!', '4,2 cm = örök dicsőség!', 'Grab the tape measure, check the 4.2 cm sketch, then help LED Neighbor!', 'Tape + Sketch → Straight tree + Safe splitter!', 'Measure twice, saw dramatically once.'),
    stats: { budget: 48000, sanity: 80, harmony: 78, spirit: 85 },
    unlockedByHint: txt('Feloldva a Menedzser, Fenyőfa vagy LED-Szomszéd sztorijában', 'Unlocked via Manager, Tree, or LED Neighbor'),
    startingItem: { id: 'dad_saw', icon: '🪚', name: txt('Szent Fűrész', 'Sacred Handsaw'), desc: sp('Éles és megbízható!', 'A család dicsősége.', 'Dec 24 hivatalos hangszere.', 'Sharp and trusty!', 'Family heirloom.', 'Dec 24’s official orchestra.') },
    scene1: {
      id: 'panel_living', date: txt('Dec 24 · 14:15 Nagy Faragás', 'Dec 24 · 2:15 PM Carving'),
      tv: sp('„Már majdnem jó!” — mondta Apuka negyedszer.', 'Még egy milliméter!', 'A macska biztonságos távolságból nézi.', '"Almost level!" — Dad, attempt #4.', 'Just one more millimeter!', 'Cirmi watches from elevated safety.'),
      ambient: txt('Fűrészhang és friss gyanta.', 'Crisp saw strokes and pine scent.'),
      itemHotspot: { id: 'dad_tape', x: 34, y: 74, icon: '📏', label: txt('Mérőszalag', 'Tape Measure'), look: sp('Mérj kétszer, vágj egyszer!', 'A bölcsesség sárga szalagja.', 'Mindig visszapattan!', 'Measure twice, cut once!', 'Yellow ribbon of wisdom.', 'Snaps back dramatically!'), itemId: 'tape_measure', itemName: txt('Mérőszalag', 'Tape Measure'), itemDesc: sp('Pontos!', '4,2 cm jelölve!', 'Mesteri!', 'Exact!', '4.2 cm marked!', 'Precision!') },
      clueHotspot: { id: 'dad_sketch', x: 46, y: 66, icon: '📐', label: txt('4,2 cm-es vázlat', '4.2 cm Sketch'), shortcutClueId: 'clue_saw_recipe', look: sp('Ez az! Elsőre tökéletes szög!', 'Mérnöki csoda a nappaliban.', 'A fa már nem dől el!', 'Exact angle! Dead-center perfection!', 'Living room engineering!', 'Vertical victory!'), clueId: 'clue_saw_recipe', unlockHero: 'tree', msg: sp('Egyenesre faragtad a fát — 4,2 cm Mester!', 'Zseniális munka!', 'Mindenki tapsolt!', 'Tree carved razor-straight!', 'Absolute craft!', 'Standing ovation!') },
      propHotspot: { id: 'dad_rug', x: 24, y: 80, icon: '🧹', label: txt('Forgács-halom', 'Sawdust Pile'), look: sp('A porszívó már készül a bevetésre!', 'Ezt májusig fogják találni.', 'Rusztikus erdei dekoráció.', 'Vacuum cleaner awaits battle!', 'Organic flooring till May.', 'Rustic forest chic.'), msg: sp('Összesöpörted a nagyját!', 'Még mindig édes fenyőillat!', 'Tiszta győzelem!', 'Swept the big bits!', 'Smells like mountains!', 'Clean enough!') },
    },
    scene2: {
      id: 'alsobejgli_square', date: txt('Dec 24 · 16:00 Főtéri segítség', 'Dec 24 · 4 PM Wiring Help'),
      tv: sp('Már készül a fények felkapcsolása!', 'Zoli nagyon örül a segítségednek.', 'Még egy elosztó és kész!', 'Countdown to the big light-up!', 'Zoltán is thrilled you came!', 'One more zip-tie!'),
      ambient: txt('Hóropogás és csavarhúzó.', 'Snow crunch and screwdriver clicks.'),
      npcId: 'ledneighbor', npcName: txt('LED-Szomszéd', 'LED Neighbor'),
      npcLine: sp('Feri, megmentetted a biztosítéktáblát!', 'Háromfázisú zseni vagy!', 'Most már jöhet Felsőbejgli!', 'Frank, you saved the entire breaker panel!', 'Three-phase genius!', 'Felsőbejgli stands no chance!'),
      choiceKindLabel: txt('Kössük be biztonságosan és igyunk teát!', 'Wire it safely & share cocoa!'),
      choiceKindResp: sp('Katt — 48 000 tökéletes fény!', 'Minden ablakból taps!', 'Igazi barkács-diadal!', 'Click — 48,000 safe sparkles!', 'Cheers from every window!', 'Workshop legend!'),
      choiceSarcLabel: txt('Tegyél még rá egy plusz hosszabbítót viccből!', 'Add one decorative backup cord!'),
      choiceSarcResp: sp('„Biztos, ami biztos!”', 'Örök apuka-logika!', 'Soha nem árt!', '"Just in case!"', 'Classic dad logic!', 'Certified safe!'),
      targetHotspot: { id: 'dad_box', x: 82, y: 48, icon: '⚡', label: txt('Biztonsági elosztó', 'Safety Splitter'), look: sp('Működik, mint a svájci óra!', 'Nulla szikra, 100% fény!', 'Történelmi szerelés!', 'Runs like a Swiss watch!', 'Zero sparks, 100% sparkle!', 'Masterpiece!'), msg: sp('Háromfázisú csoda elkészült!', 'Az egész utca ünnepel!', '10/10 apuka!', 'Three-phase legend completed!', 'Street cheering!', '10/10 dad energy!') },
    },
    scene3: {
      id: 'panel_staircase', date: txt('Dec 24 · 17:30 Büszke pillanat', 'Dec 24 · 5:30 PM Pride'),
      tv: sp('A csúcsdísz ragyog, a szőnyeg tiszta!', 'Végre elteheted a fűrészt 2027-ig.', 'Mindjárt jön az Igazi Befejezés!', 'Star straight, rug mostly clean!', 'Retire the saw until 2027.', 'Almost time for the True Ending!'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Ő is csodálja a 4,2 cm-es éket!', 'Kész a zárás?', 'Minden a helyén!', 'Even the Bejgli admires your angle!', 'Ready for your scorecard?', 'Level as a laser!'),
      finaleLine: sp('Apuka, ez a fa még áprilisban is egyenes lenne!', 'Gratulálunk!', 'Kész?', 'That tree could survive an earthquake!', 'Masterpiece!', 'Ready?'),
      finaleBtn: txt('Fűrészt tokba! (Befejezés)', 'Holster the saw!'),
    },
    unlockHeroIds: ['tree', 'ledneighbor'],
    endingHeartTitle: txt('A 4,2 cm-es Legenda', 'Legend of the 4.2 cm Cut'),
    endingHeartSummary: sp('A fenyő vízmérték szerint is tökéletesen állt, a fények biztonságosan ragyogtak, és mindenki büszke volt rád!', 'Még a fa is megköszönte a szép faragást.', 'A szerszámosláda ünnepi dicsősége!', 'Level to the millimeter, breakers rock-solid, and every neighbor asked for your number.', 'Even the pine thanked you for the tidy trim.', 'Toolbox Hall of Fame!'),
    endingHeartEpilogue: sp('Most már közel a 16-hősös Igazi Befejezés!', 'Ellenőrizd a listád!', 'Szép munka!', 'So close to the 16-hero True Ending!', 'Check your roster!', 'Great job!'),
    endingBejgliNote: sp('Köszi, hogy nem engem vágtál ketté!', 'Igazi úriember!', 'Bravó, Feri!', 'Thanks for not carving me!', 'True craftsman!', 'Bravo!'),
    endingChaosTitle: txt('Egy Kicsit Több Forgács', 'Oops, Indoor Forest'),
    endingChaosSummary: sp('A fa mégis tökéletes — csak kicsit alacsonyabb lett, úgy 80 centi!', '„Asztali karácsonyfa!” — mondta büszkén.', 'Zseniális!', 'The tree ended up 80 cm tall — "modern tabletop aesthetic!"', 'Pure confidence!', 'Iconic!'),
  }),
];
