import type { HeroDef } from '../../types/game';
import { defaultSoftFails, sp, txt } from './helpers';

export const TRUE_ENDING_HERO: HeroDef = {
  id: 'true_ending',
  order: 17,
  isTrueEnding: true,
  town: 'alsobejgli',
  accentColor: '#ffd859',
  names: {
    realistic: txt('Mindenki Együtt (Szilveszter)', 'Everybody Together (NYE)'),
    pun: txt('Az Áramszünet Szimfóniája', 'Symphony of the Blackout'),
    role: txt('Igazi Befejezés: Lépcsőház', 'True Ending: The Staircase'),
    english: txt('Everybody’s Christmas Finale', "Everybody's Christmas Finale"),
  },
  tagline: sp(
    'Szilveszter éjszaka elmegy az áram — és mind a 16 hős összegyűlik a lépcsőházban!',
    'A LED-szomszéd biztosítéka végre megadta magát dec 31-én 23:45-kor. Csoda történik!',
    '16 hős, egy sötét lépcsőház, gyertyák, pálinka/szilvatea és a 2019-es Bejgli.'
  , 'On New Year’s Eve the power goes out — bringing all 16 heroes together in the staircase!',
    'At 11:45 PM on Dec 31, Circuit #4 finally retires — triggering a miracle!',
    '16 heroes, one pitch-dark panel stairwell, candles, and the 2019 Cursed Bejgli.'
  ),
  intro: sp(
    '1) Vedd fel a gyufát és kombináld a gyertyával · 2) Gyújtsd fel a lámpát · 3) Morcos Bácsi & Angyal · 4) Oszd meg a Bejglit!',
    '23:45. Sötét van. A lift áll. Mind a 16 hős kint van a lépcsőházban. Kombináld a gyertyát + gyufát, és törd meg a 2019-es átkot!',
    'Ha most sem eszi meg senki a Bejglit, újabb hét évig kísért!'
  , '1) Pick up matches & combine with candles · 2) Light the stairwell · 3) Uncle & Angel · 4) Share the Cursed Bejgli with love!',
    '11:45 PM. Power out. All 16 heroes in one stairwell. Combine Candles + Matches to start the miracle!',
    'Eat the darn pastry together before it regifts itself into 2033!'
  ),
  hint: sp(
    'Vedd fel a csillagszóró gyufát (bal oldalt), kombináld a gyertyával, használd a lámpán, aztán beszélj mindhárom hőssel!',
    'Gyufa + Gyertya = Világosság → Morcos Bácsi → Angyal audit → Használd a 2019-es cetlit a Bejglin!',
    'Szívre, nem Excelre!'
  , 'Grab matches, combine with candles, use on the stairwell lantern, then Uncle → Angel → use 2019 Note on Bejgli!',
    'Matches + Candles → Lantern → Uncle → Angel → Break the 2019 curse!',
    'Zero Excel. Pure warmth.'
  ),
  startingStats: { budget: 0, sanity: 92, harmony: 98, spirit: 100 },
  startingItems: ['candles', 'first_recipe'],
  startingSceneId: 'panel_staircase',
  unlockedByHint: txt('Mind a 16 karakter teljesítése után nyílik meg', 'Unlocks after completing all 16 heroes'),
  checklist: [
    { id: 'te_lights', label: txt('Világítsd meg a lépcsőházat', 'Light the dark stairwell'), doneFlag: 'te_lights_on' },
    { id: 'te_uncle', label: txt('Derítsd ki Morcos Bácsi titkát', "Reveal Grumpy Uncle's good deeds"), doneFlag: 'te_uncle_done' },
    { id: 'te_angel', label: txt('Hallgasd meg az égi jelentést', "Hear the Angel's final audit"), doneFlag: 'te_angel_done' },
    { id: 'te_bejgli', label: txt('Oszd meg az Elátkozott Bejglit', 'Share the Cursed Bejgli with love'), doneFlag: 'te_bejgli_done' },
  ],
  items: {
    candles: {
      id: 'candles', icon: '🕯️', name: txt('Meleg gyertyák', 'Warm Stairwell Candles'),
      description: sp('Már csak egy kis gyufa kell hozzá!', 'Fényesebb, mint 48 000 LED — ha meggyújtod.', 'Kombináld a gyufával!', 'Just needs a match to glow!', 'Brighter than 48,000 LEDs once lit.', 'Combine with matches!'),
    },
    sparkler_matches: {
      id: 'sparkler_matches', icon: '🔥', name: txt('Csillagszóró gyufa', 'Sparkler Matches'),
      description: sp('LED-Szomszéd tartalék doboza!', 'Kombináld a gyertyákkal!', 'Egy szikra és jön a varázs.', 'LED Neighbor’s emergency backup box!', 'Combine with the candles!', 'Instant stairwell magic.'),
    },
    lit_candles: {
      id: 'lit_candles', icon: '✨', name: txt('Égő gyertyakoszorú', 'Lit Candle Circle'),
      description: sp('Arany fénnyel festik be a lépcsőházat!', 'Használd a lépcsőházi lámpatartón!', 'Még a lift is irigyli.', 'Paints the stairwell pure gold!', 'Use on the stairwell lantern!', 'Peak cozy.'),
    },
    first_recipe: {
      id: 'first_recipe', icon: '📜', name: txt('A 2019-es cetli', 'The 2019 Note'),
      description: sp('„Aki szereti, annak nem reped.”', 'Használd az Elátkozott Bejglin!', 'Minden ide vezetett.', '"It only waits to be shared with love."', 'Use on the Cursed Bejgli!', 'Pure warmth.'),
    },
  },
  combines: [
    {
      itemA: 'candles',
      itemB: 'sparkler_matches',
      resultId: 'lit_candles',
      consumeInputs: true,
      message: sp(
        'Patt! Arany fénnyel fellobbantak a gyertyák — tedd őket a lépcsőházi tartóra!',
        'Fény a sötétben! 48 000 LED helyett 16 mosolygó arc ragyog fel.',
        'Hivatalos varázslat! Irány a lámpatartó!'
      , 'Whoosh! Golden candlelight blooms — place it on the stairwell lantern!',
        'Light in the blackout! 16 glowing smiles beat 48,000 LEDs any night.',
        'Curse-breaker phase 1 armed! Use on the lantern!'
      ),
      delta: { spirit: 12, harmony: 10, score: 250 },
    },
  ],
  scenes: {
    panel_staircase: {
      sceneId: 'panel_staircase',
      dateLabel: txt('Dec 31 · 23:45 · Áramszünet', 'Dec 31 · 11:45 PM · Blackout'),
      tvGag: sp('A sötétben is hallani a szomszéd rádiójából a vidám visszaszámlálást!', 'Se TV, se Wi-Fi — csak 16 élő ember, akik végre egymásra néznek!', 'A Reszkessetek, betörők! leállt. Így kezdődnek a csodák.', 'A battery radio counts down softly in the stairwell!', 'No TV, no Wi-Fi — 16 humans actually talking!', 'Home Alone stopped. A miracle began.'),
      ambientText: txt('Gyertyafény, nevetés és koccintás.', 'Candlelight, laughter, and cozy warmth.'),
      exits: ['countryside_street'],
      hotspots: [
        {
          id: 'te_matches_spot', x: 14, y: 66, w: 12, h: 14, icon: '🔥', label: txt('Gyufásdoboz', 'Sparkler Matches'),
          defaultVerb: 'PICKUP', pickupItemId: 'sparkler_matches', pickupOnce: true, hiddenWhenFlag: 'te_got_matches',
          look: sp('LED-Szomszéd ide tette biztonság esetére!', 'Aranyos régi gyufásdoboz.', 'Kombináld a gyertyáiddal!', 'Stashed here by LED Neighbor just in case!', 'Combine with your candles!', 'Classic analog backup.'),
          pickupMessage: sp('Megszerezted a gyufát! Kombináld a gyertyákkal!', 'Gyufa + Gyertya = Csoda!', 'Életmentő tűz!', 'Picked up matches! Combine them with your candles!', 'Combine Matches + Candles!', 'Light is coming!'),
          interactSetFlag: 'te_got_matches',
        },
        {
          id: 'te_lantern_spot', x: 50, y: 24, w: 14, h: 14, icon: '🏮', label: txt('Lépcsőházi tartó', 'Stairwell Lantern'),
          defaultVerb: 'USE',
          look: sp('Ide állíthatod az égő gyertyákat!', 'Tedd ide a gyertyakoszorút, hogy mindenki lássa egymást!', '16 ember egy arany fénykörben.', 'Perfect spot to hang the lit candle circle!', 'Use the Lit Candle Circle here!', 'Gold glow for all 16 heroes.'),
          useItemId: 'lit_candles', useItemConsume: true, useItemSetFlag: 'te_lights_on',
          useItemDelta: { spirit: 20, harmony: 20, karma: 15, score: 400 },
          useItemMessage: sp(
            'A gyertyák beragyogták az egész lépcsőházat! Mind a 16 hős egyszerre sóhajtott fel boldogan!',
            'Milyen meleg, csodálatos fény! A LED-szomszéd csendben mosolygott: „Talán ez a legszebb világításom.”',
            'Áram: 0%. Varázslat: 1000%. Hallgasd meg Morcos Bácsit és az Angyalt!'
          , 'Warm gold flooded the entire stairwell — all 16 heroes gasped with pure joy!',
            'LED Neighbor whispered: "Honestly… these candles beat my 48,000 bulbs."',
            'Electricity: 0%. Magic: 1000%. Now talk to Uncle, Angel, and the Bejgli!'
          ),
        },
        {
          id: 'te_uncle_spot', x: 24, y: 54, w: 18, h: 28, icon: '🧓', label: txt('Morcos Bácsi (16 hős)', 'Grumpy Uncle & All 16'),
          isCharacter: true, portrait: 'grumpyuncle', dialogueId: 'te_dlg_uncle',
          look: sp('Mindenki őt nézi szeretettel a gyertyafényben!', 'Kiderült az egész év minden titkos jósága.', 'A bajusz is könnybe lábadt.', 'Everyone watches him warmly by candlelight!', 'Every secret kindness from all season finally revealed!', 'Even the mustache misted up.'),
        },
        {
          id: 'te_angel_spot', x: 76, y: 48, w: 18, h: 28, icon: '😇', label: txt('Angyal Gyakornok', 'Angel Intern'),
          isCharacter: true, portrait: 'angel', dialogueId: 'te_dlg_angel',
          look: sp('Mosolyogva tartja az utolsó audit jelentést.', 'A csillagok is lefelé figyelnek.', 'Melegszívű mennyei értékelés!', 'Holding the final celestial audit with a huge smile.', 'Even the stars leaned in to listen.', 'Pure heartwarming verdict!'),
        },
        {
          id: 'te_bejgli_spot', x: 50, y: 66, w: 20, h: 24, icon: '🥐', label: txt('Az Elátkozott Bejgli', 'The Cursed Bejgli'),
          isCharacter: true, portrait: 'bejgli', dialogueId: 'te_dlg_bejgli',
          useItemId: 'first_recipe', useItemConsume: true, useItemSetFlag: 'te_bejgli_done',
          useItemDelta: { karma: 35, spirit: 30, score: 1200 },
          useItemMessage: sp(
            'Felolvastátok a 2019-es cetlit: „Aki szereti, annak nem reped.” A 16 hős együtt vágta fel a bejglit — frissebb volt, mint valaha!',
            'A 2019-es átok végleg megtört! Nem maradt egy morzsa sem — csak nevetés!',
            'VÉGRE ITTHON! Irány a falusi utca a tűzijátékhoz!'
          , 'You read the 2019 note aloud: "It only waits to be shared with love." Sixteen equal slices later, the curse vanished in smiles!',
            'The 2019 regifting curse shattered completely — tasted fresh out of Grandma’s oven!',
            'Finally home! Step out to the Village Street for the midnight fireworks!'
          ),
          look: sp('2019 óta várt erre a pillanatra.', 'Egyenesen a szívedbe.', 'Készen áll, hogy végre szeretetből megegyétek!', 'Waiting since 2019 for this exact heartbeat.', 'Finally coming home.', 'Ready to be shared with love at last!'),
        },
      ],
    },
    countryside_street: {
      sceneId: 'countryside_street',
      dateLabel: txt('Jan 1 · 00:00 · Himnusz & Tűzijáték', 'Jan 1 · Midnight Fireworks'),
      tvGag: sp('Boldog Új Évet! Himnusz, Szózat, lencse és ölelések!', 'És visszajött az áram is — pont éjfélkor!', 'Mindenki együtt nevet a csillagok alatt!', 'Happy New Year! Anthems, lucky lentils, and midnight hugs!', 'Power blinked right back on at 00:00 sharp!', 'All 16 heroes cheering under the fireworks!'),
      ambientText: txt('Tűzijáték, koccintás és csillogó hó.', 'Fireworks, toasts, and glittering snow.'),
      exits: ['panel_staircase'],
      hotspots: [
        {
          id: 'te_final_spot', x: 50, y: 58, w: 22, h: 26, icon: '🎆', label: txt('Éjféli koccintás (Vége)', 'Midnight Toast (Finale)'),
          isCharacter: true, portrait: 'bejgli', dialogueId: 'te_dlg_final',
          look: sp('Mindenki karácsonya teljes lett!', 'Tökéletes befejezés.', 'Szívből köszönjük a játékot!', 'Everybody’s Christmas is complete!', 'Unforgettable finale.', 'Thank you for playing!'),
        },
      ],
    },
  },
  dialogues: {
    te_dlg_uncle: {
      id: 'te_dlg_uncle', speaker: 'grumpyuncle', portrait: 'grumpyuncle', speakerName: txt('Morcos Bácsi', 'Grumpy Uncle'),
      text: sp(
        'Én csak… nem szerettem volna, ha bárki fázik vagy szomorú idén. A kesztyűk, a lesöpört lépcső, a radiátor… mindenkiért volt.',
        'Jól van na, lebuktam! Igen, én voltam a titkos mikulás. Ne ölelgessetek ennyire… jó, még egyszer!',
        'Kiderült minden: a legmogorvább bácsi tartotta melegen az egész panelházat egész télen.'
      , 'I just… didn’t want anyone cold or left out this year. The mittens, the stairs, the radiator… it was for all of you.',
        'Alright fine, busted! Yes, I was the secret Santa. Stop hugging me… okay, one more!',
        'Turned out the grumpiest mustache on the block spent all December quietly carrying everyone.'
      ),
      choices: [
        { id: 'te_cu', label: txt('Óriási csoportos ölelés!', 'Giant 16-hero group hug!'), isKindness: true, setFlag: 'te_uncle_done', delta: { karma: 25, spirit: 20, score: 500 }, response: sp('Mind a 16 hős egyszerre ölelte meg!', 'Boldog könnyek mindenhol!', 'Csodálatos pillanat!', 'All 16 heroes wrapped him in one huge hug!', 'Not a dry eye in the stairwell!', 'Absolute magic!') },
      ],
    },
    te_dlg_angel: {
      id: 'te_dlg_angel', speaker: 'angel', portrait: 'angel', speakerName: txt('Angyal Gyakornok', 'Angel Intern'),
      text: sp(
        'Égi audit jelentés #2026: "Az emberek vitatkoznak a káposztán és eltévednek a plázában, de amikor kialszik a fény, öleléssel és gyertyával világítanak." Értékelés: Tökéletes.',
        'Végleges jegyzet: "Kicsit hangosak, kicsit repedtek, de elképesztően szeretnivalók. Javaslat: jövőre dupla hó és nullás MÁV-késés!"',
        'Égi verdikt: 100/10 csoda. Még a kávéfoltos glóriám is felragyogott!'
      , 'Celestial Audit #2026: "Humans argue over cabbage and panic in malls, yet the moment the lights go out, they glow with love." Verdict: Perfect.',
        'Final note: "Loud, imperfect, slightly cracked — and ridiculously worth loving. Recommendation: less MÁV delay next year!"',
        'Celestial score: 100/10. Even my coffee-stained halo just turned pure gold!'
      ),
      choices: [
        { id: 'te_ca', label: txt('Nyomjuk rá az arany pecsétet!', 'Stamp it with love!'), isKindness: true, setFlag: 'te_angel_done', delta: { karma: 20, spirit: 20, score: 500 }, response: sp('Az égi csengő halkan megpendült!', 'Csillagok a lépcsőházban!', 'Hivatalosan is csoda!', 'A soft golden chime echoed overhead!', 'Pure stardust!', 'Officially approved!') },
      ],
    },
    te_dlg_bejgli: {
      id: 'te_dlg_bejgli', speaker: 'bejgli', portrait: 'bejgli', speakerName: txt('Az Elátkozott Bejgli', 'The Cursed Bejgli'),
      text: sp(
        '2019 óta utaztam celofánban. Ma este végre itthon vagyok… megvágtok engem egy mosollyal?',
        'Hét év után végre nem adtok tovább a főnöknek! Készen állok… vágjatok 16 szeletre!',
        'Eljött a pillanat! Ha most megesztek szeretettel, végre friss vagyok a szívemben.'
      , 'I’ve been traveling in tape since 2019. Tonight I’m finally home… will you share me with a smile?',
        'After seven Christmases of regifting, cut me into 16 warm slices!',
        'Break the curse! Share me with love and watch what happens.'
      ),
      choices: [
        { id: 'te_cb', label: txt('16 egyforma szelet szeretettel! (Katt)', 'Cut 16 equal slices with love!'), isKindness: true, setFlag: 'te_bejgli_done', delta: { karma: 35, spirit: 30, score: 1000 }, response: sp('Mindenki beleharapott — és csoda történt: olyan friss és finom volt, mint az első napon!', 'A 2019-es átok megtört! Mindenki nevetve tapsolt!', 'VÉGRE! A Bejgli boldogan eltűnt… 16 mosolyban!', 'Every hero took a bite — and magically, it tasted warm and fresh as the day it was baked!', 'The 2019 curse shattered in crumbs and laughter!', 'At last! The Bejgli achieved eternal peace across 16 happy smiles!') },
      ],
    },
    te_dlg_final: {
      id: 'te_dlg_final', speaker: 'bejgli', portrait: 'bejgli', speakerName: txt('Mindenki Karácsonya', "Everybody's Christmas"),
      text: sp(
        'A Himnusz, a Szózat és a tűzijáték alatt mind a 16 hős egyszerre koccintott. Kész vagy a végső ünnepi bizonyítványra?',
        'Visszajött az áram, a LED-ház újra villog, és mindenkinek meleg a szíve!',
        'Boldog Új Évet, Alsóbejgli! Köszönjük, hogy végigkísérted az egész őrült szezont!'
      , 'Under midnight fireworks, anthems, and glittering snow, all 16 heroes raised their mugs together!',
        'Power flickered back on, the LED house glowed, and every heart stayed warm!',
        'Happy New Year, Alsóbejgli! Thank you for surviving every glorious disaster!'
      ),
      choices: [
        { id: 'te_fin', label: txt('Boldog Új Évet! (Igazi Befejezés)', 'Happy New Year! (True Ending)'), triggerEndingId: 'true_finale', delta: { karma: 30, score: 1500 }, response: sp('BUÉK!!', 'BUÉK!!', 'BUÉK!!', 'Happy New Year!!', 'Happy New Year!!', 'Happy New Year!!') },
      ],
    },
  },
  softFails: defaultSoftFails('Mindenki', 'Everybody'),
  endings: [
    {
      id: 'true_finale', kind: 'secret',
      title: txt('Mindenki Karácsonya — Igazi Befejezés', "Everybody's Christmas — True Ending"),
      summary: sp(
        'A gyertyafényes lépcsőházban 16 különböző ember, egy macska, egy fenyő és egy angyal felfedezte: a tökéletlenség, a nevetés és a szeretet teszi igazzá az ünnepet.',
        'Morcos Bácsi lebukott a jóságában, az Elátkozott Bejgli végre elfogyott, és az Égi Logisztika 100%-os csodát jegyzett fel!',
        'Túlélted az egész magyar karácsonyt nov 15-től jan 1-ig — minden ideg, minden kacagás, minden szelet megérte!'
      , 'In a candlelit stairwell, 16 flawed, hilarious neighbors, a cat, a pine, and an angel learned the holiday shines brightest when shared.',
        'Grumpy Uncle’s secret kindness warmed every heart, the 2019 Bejgli finally came home, and Heaven gave humanity a perfect score!',
        'You conquered every minute from Nov 15 to midnight Jan 1 — chaos, sarcasm, and overflowing warmth!'
      ),
      epilogue: sp('Osszd meg az Ünnepi Bizonyítványodat barátaiddal!', 'Felkerültél a legendák közé!', 'Köszönjük a játékot — BUÉK!', 'Download and share your Holiday Survival Report Card!', 'You belong on the All-16 Completionists board!', 'Thank you for playing — BUÉK!'),
      bejgliNote: sp('Köszönöm, hogy végre szerettetek! Boldog Új Évet! ❤️', 'Hét év várakozás megérte. Legyetek jók egymáshoz!', 'Nem maradt egy morzsám sem… tökéletes.', 'Thank you for finally loving me home! Happy New Year! ❤️', 'Seven years worth the wait. Take care of each other!', 'Not a single crumb left… perfection.'),
      unlockHeroIds: [], bonusScore: 2500, karmaDelta: 40, achievementId: 'true_ending',
    },
  ],
};
