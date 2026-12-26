import type { HeroDef } from '../../types/game';
import { buildHero } from './factory';
import { sp, txt } from './helpers';

export const GROUP_2_HEROES: HeroDef[] = [
  buildHero({
    id: 'parent', order: 2, town: 'alsobejgli', accentColor: '#b84239',
    names: {
      realistic: txt('Nagy Eszter', 'Eszter Nagy'),
      pun: txt('Koffein Kata', 'Espresso Emma'),
      role: txt('A Kimerült Szülő', 'The Exhausted Parent'),
      english: txt('Eszter (Zero Sleep)', 'Eszter (Zero Sleep)'),
    },
    tagline: sp(
      'Mindent megtesz, hogy a gyerekek számára igazi varázslat legyen Jézuska érkezése!',
      'Éjjel 01:30-kor próbál elemes játékot csavarozni hangtalanul.',
      'A kávéja is kávét iszik december 24-én.'
    , 'Working magic behind the scenes so the kids believe in Jézuska!',
      'Silently assembling a 900-piece plastic castle at 1:30 AM.',
      'Operating purely on leftover Advent chocolate and adrenaline.'
    ),
    intro: sp(
      'A gyerekek már várják a csengőt! Rejtsd el a csomagokat, és kérj egy kis segítséget a Nagymamától!',
      'Fedezékbe! A gyerekek gyanakodnak, hogy miért egyforma a csomagolópapír a spájzban és a fa alatt.',
      'Három perc csendet kérsz — válaszul nyolc "anya, nézd!" érkezik.'
    , 'Time to keep the Jézuska magic sparkling! Hide the gifts and ring the bell right on cue.',
      'Alert: kids noticed the wrapping paper under the tree matches your closet!',
      'You requested three minutes of peace and received twelve tiny questions.'
    ),
    hint: sp('Vedd fel a csengőt a nappaliban, és nézd meg a lábtörlőt a lépcsőházban!', 'Csengő + kulcs-tipp → irány a konyha és a finálé!', 'Taktika: elterelés + arany csengő = tökéletes Jézuska-show.', 'Grab the bell, check the staircase key clue, then visit the kitchen!', 'Bell + Spare Key clue → Kitchen decoy → Magic Eve!', 'Distract the kids, ring the bell, collapse happily on the sofa.'),
    stats: { budget: 55000, sanity: 62, harmony: 80, spirit: 78 },
    unlockedByHint: txt('Feloldva a Karácsony-Menedzser sztorijában', 'Unlocked via Christmas Manager'),
    startingItem: { id: 'coffee_mug', icon: '☕', name: txt('Óriás kávé', 'Giant Coffee Mug'), desc: sp('Meleg és biztató!', 'A negyedik ma reggel.', 'Csak ez tartja egyben a téridőt.', 'Warm and comforting!', 'Number four since 6 AM.', 'Load-bearing caffeine.') },
    scene1: {
      id: 'panel_living', date: txt('Dec 24 · 17:00 Jézuska akció', 'Dec 24 · 5 PM Jézuska Op'),
      tv: sp('A Reszkessetek, betörők! eltereli a kicsik figyelmét!', 'Köszönet Kevinnek az 50 perc ingyen bébiszitterkedésért.', 'Magyar állami gyermekfelügyelet: Reszkessetek, betörők! 24/7.', 'Home Alone buys precious wrapping time!', 'Kevin is officially your co-parent today.', 'National babysitter: Kevin McCallister.'),
      ambient: txt('Csengőcsörgés és susogó csomagolópapír.', 'Hidden bells and frantic tape tearing.'),
      itemHotspot: { id: 'par_bell', x: 70, y: 38, icon: '🔔', label: txt('Jézuska-csengő', 'Little Brass Bell'), look: sp('Gyönyörűen csilingel!', 'A legnagyobb illúzió kelléke.', 'Amint megszólal, minden gyerek teleportál.', 'Shimmers with pure magic!', 'The prop holding childhood wonder together.', 'One ring triggers supersonic footsteps.'), itemId: 'magic_bell', itemName: txt('Csengő', 'Magic Bell'), itemDesc: sp('Csing-ling!', 'Tökéletes időzítés!', 'Tökéletes szinkron!', 'Jingle!', 'Timing is everything!', 'Oscar-worthy sound effect!') },
      clueHotspot: { id: 'par_carp_note', x: 87, y: 60, icon: '🐟', label: txt('Ponty-béke cetli', 'Carp Treaty Note'), shortcutClueId: 'clue_carp_peace', look: sp('A gyerekek rajza: "Báró Ponty a barátunk!"', 'Hivatalosan is házi kedvenc lett a kádas vendég.', 'Megmenekült a ponty — most vegyél egy másik kádat.', 'Kids drew a sign: "Lord Carp is our friend!"', 'You now officially own an indoor freshwater roommate.', 'Zero soup tonight, 100% happy kids.'), clueId: 'clue_carp_peace', unlockHero: 'cat', msg: sp('A ponty-béke felkerült a táblára!', 'Báró Ponty megnyugodott. +karma!', 'Micsoda kedves kádas diplomácia!', 'Carp Peace Treaty pinned!', 'Lord Carp nods gracefully.', 'Bathtub diplomacy: successful!') },
      propHotspot: { id: 'par_tree', x: 34, y: 46, icon: '🎄', label: txt('Ajándékok elrejtve', 'Stashed Presents'), look: sp('Már csak az utolsó szalag kell!', 'A konyhaablak alatt még senki nem találta meg.', 'Ha rálépnek a legóra, elbuktál.', 'Almost ready under the pine!', 'Carefully shielded from tiny detectives.', 'One creaky floorboard away from total exposure.'), msg: sp('Sikerült hangtalanul becsúsztatni a dobozt!', 'Ninja-szülői szint: nagymester.', 'Halkabban, mint egy macska!', 'Slid the box smoothly into place!', 'Stealth parenting: 100.', 'Quieter than Cirmi!') },
    },
    scene2: {
      id: 'panel_staircase', date: txt('Dec 24 · 17:45 Elterelés', 'Dec 24 · 5:45 PM Decoy'),
      tv: sp('A lépcsőházban is vidám hangok szűrődnek ki.', 'Valaki elfelejtett csomagolni, a folyosón futkos.', 'A 3. emeletről ugyanaz a csengő hallatszik!', 'Cheerful footsteps echo up the stairs!', 'Every flat on this floor is executing the same heist.', 'Stairwell full of parents whispering code words.'),
      ambient: txt('Halk csilingelés és meleg lámpafény.', 'Soft chimes and stairwell glow.'),
      npcId: 'grandma', npcName: txt('Nagymama', 'Grandma'),
      npcLine: sp('Szia drágám! Elvitted már a gyerekeket sétálni, amíg csilingelek?', 'Itt a pótkulcs! Menjetek egy kört, és mire visszajöttök, kész a varázslat!', 'Add ide azt a csengőt, kisfiam/kislányom. Én 40 éve gyakorlom ezt.', 'Hello sweetheart! Ready to take the kids for a short snow walk while I ring the bell?', 'Grab the spare key — walk them around the block and magic happens!', 'Hand me the bell. I have executed this sting operation since 1982.'),
      choiceKindLabel: txt('Köszönöm, Mama! Ölelés!', 'Thank you, Grandma! Big hug!'),
      choiceKindResp: sp('„Mindenki boldog lesz ma este!”', 'A profik profija!', 'Nagymama megoldotta — 100% varázslat.', '"Tonight will sparkle!"', 'Absolute legend.', 'Operation Jézuska: flawless.'),
      choiceSarcLabel: txt('Kérek még egy kávét is!', 'Also pass me an espresso!'),
      choiceSarcResp: sp('„Persze, termoszban vittem!”', 'Életmentő!', 'Két korty, és látod a jövőt.', '"Brought a whole thermos!"', 'Lifesaver!', 'Fuel restored.'),
      targetHotspot: { id: 'par_key_door', x: 78, y: 66, icon: '🔑', label: txt('14-es ajtó & kulcs', 'Flat 14 & Key'), look: sp('Tökéletes hely a csengős meglepetéshez!', 'Most! Csing-ling!', 'Ajtó becsuk, gyerekek ámulnak!', 'Perfect timing for the bell ring!', 'Now! Cue the magic!', 'Cue wonder in 3… 2… 1!'), msg: sp('A gyerekek szeme ragyogott — csoda történt!', 'Tökéletes Jézuska-akció! Senki sem jött rá!', '10/10 szülői színház!', 'Pure starry-eyed joy!', 'Flawless Jézuska execution!', 'Academy Award for Best Supporting Parent!') },
    },
    scene3: {
      id: 'alsobejgli_square', date: txt('Dec 24 · Este · Séta', 'Dec 24 · Evening Walk'),
      tv: sp('Boldog fények minden ablakban!', 'Fehér karácsony? Majdnem!', 'A csizma is száraz maradt.', 'Warm lights in every window!', 'Cozy crisp snow!', 'Every glove survived.'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Megcsináltad — egy igazi kis csoda!', 'Lássuk a bizonyítványt!', 'Hős vagy, szülő!', 'You made pure holiday magic!', 'Time for your report card!', 'Hall of Fame parent!'),
      finaleLine: sp('Láttad azt a csillogást a szemükben? Kész vagy a zárásra?', 'Sikerült titokban tartani a csomagolópapírt!', 'Pihenhetsz végre!', 'Did you see their eyes light up? Ready to wrap up?', 'Managed to hide the spare tape too!', 'Finally sit down!'),
      finaleBtn: txt('Ünnepeljünk! (Befejezés)', 'Celebrate the magic!'),
    },
    unlockHeroIds: ['grandma', 'newlyweds'],
    endingHeartTitle: txt('Csing-ling a Szívekben', 'Bells in Every Heart'),
    endingHeartSummary: sp('A gyerekek boldogan bontották ki az ajándékokat, te pedig végre leülhettél egy meleg takaróval.', 'Nulla lebukás, egyetlen elveszett elem, végtelen mosoly.', 'Tökéletes szülői logisztika: a kimerültséged hivatalosan is hősiességgé alakult.', 'Kids cheered, magic held, and you finally got to sit under a warm blanket.', 'Zero blown covers, one missing battery, infinite smiles.', 'Parenting level: Mythical. You deserve three uninterrupted naps.'),
    endingHeartEpilogue: sp('Nagymama és az Újdonsült házasok várnak!', 'Új szálak feloldva!', 'Következő hős!', 'Grandma and Newlyweds await!', 'New storylines unlocked!', 'Next hero ready!'),
    endingBejgliNote: sp('A legszebb varázslat a szeretet.', 'Kösz, hogy nem éjjel 3-kor estél el rajtam.', 'Aludj egy jót!', 'Love is the real magic.', 'Glad you didn’t trip over me at 3 AM.', 'Go get some sleep!'),
    endingChaosTitle: txt('Kétszer csengetett a Jézuska', 'The Double-Ringing Bell'),
    endingChaosSummary: sp('A nagy nevetésben mindenkinek tetszett a dupla csengés!', 'A kicsik azt hitték, extra ajándék jött.', 'Káosz, de imádták!', 'Everyone laughed at the double bell ring!', 'The kids thought Jézuska came back for encores!', 'Hilarious victory!'),
  }),

  buildHero({
    id: 'single', order: 3, town: 'countryside', accentColor: '#3c6e71',
    names: {
      realistic: txt('Varga Lili', 'Lili Varga'),
      pun: txt('Szingli Sára', 'Solo-saurus Sarah'),
      role: txt('Az Egyedülálló Hős', 'The Single Person'),
      english: txt('Lily ("Still Single?")', 'Lily ("Still Single?")'),
    },
    tagline: sp(
      'Vidáman és büszkén érkezik — tele izgalmas tervekkel!',
      'A "szóval, mikor házasodsz meg?" kérdés hivatalos célpontja.',
      'Minden egyes nagynéni számára ingyenes párkereső-projekt.'
    , 'Arriving happy, independent, and full of fun stories!',
      'Prime target of "So… when are you getting married?"',
      'Every aunt views her as a personal Q4 matchmaking KPI.'
    ),
    intro: sp(
      'Készülj a családi ebédre — jókedvvel és egy kedves válasszal mindenki el fog mosolyodni!',
      'Kérdés-cunami vár a konyhában. Szerencsére van humorod (és egy MÁV-igazolásod!).',
      'Ha valaki megint felhozza az exedet, mondd: "a ponttyal randizom".'
    , 'Head to the family feast armed with wit and your lucky train delay slip!',
      'Brace for marriage interrogation over stuffed cabbage.',
      'Emergency reply loaded: "I’m focusing on my career and this carp."'
    ),
    hint: sp('Vedd fel a békepapírt a konyhában és beszélj a Nagynénivel!', 'Konyha (MÁV-nyom) → Szilveszteri utca (tini DJ) → Zárás!', 'MÁV késésigazolás = azonnali családi béke.', 'Grab the wit card, talk on the NYE street, and check the Corkboard clue!', 'Delay slip deflects all awkward questions!', 'Deflect, laugh, eat two desserts.'),
    stats: { budget: 42000, sanity: 74, harmony: 68, spirit: 72 },
    unlockedByHint: txt('Feloldva a Csóró Egyetemista sztorijában', 'Unlocked via Broke Student'),
    startingItem: { id: 'witty_card', icon: '🃏', name: txt('Vicc-kártya', 'Emergency Comeback Card'), desc: sp('Kedves válasz minden kíváncsi kérdésre!', '"Épp most találkoztam a boldogsággal — sajnos a zsebemben maradt."', '"A macskámmal közös jelzálogunk van."', 'Sweet answers for nosy questions!', '"I’m currently dating my free time."', '"My cat says I’m not ready to share the sofa."') },
    scene1: {
      id: 'countryside_kitchen', date: txt('Dec 25 · Rokonlátogatás', 'Dec 25 · Relatives Marathon'),
      tv: sp('A TV-ben továbbra is Kevin nevet.', 'A káposzta gőzölög, a kérdések melegednek.', 'Készülj: három nagynéni egy asztalnál.', 'Warm stove, cozy chatter!', 'Cabbage simmers, questions sharpen.', 'Three aunts locked in formation.'),
      ambient: txt('Töltött káposzta illat és kíváncsi pillantások.', 'Stuffed cabbage aroma and curious eyebrows.'),
      itemHotspot: { id: 'sng_pie', x: 56, y: 66, icon: '🥧', label: txt('Kétszemélyes bejgli', 'Double Bejgli Slice'), look: sp('Megosztani valakivel? Persze, magaddal is jó!', 'A legjobb társaság: mákos ÉS diós!', 'Nulla dráma, 100% dió.', 'Good enough to share — or double for yourself!', 'Walnut AND poppy seed: true soulmates.', 'Never texts back late.'), itemId: 'bejgli_pair', itemName: txt('Diós+Mákos duó', 'Walnut+Poppy Duo'), itemDesc: sp('Tökéletes páros!', 'Az igazi szerelem.', 'Legalább a süti hűséges.', 'Perfect match!', 'True romance.', 'Emotionally available.') },
      clueHotspot: { id: 'sng_delay_slip', x: 26, y: 54, icon: '🎫', label: txt('Késésigazolás', 'Delay Slip Gag'), shortcutClueId: 'clue_mav_stamp', look: sp('A kalauz szerencse-pecsétje!', 'Elhárítja a "mikor jön a baba?" kérdést 0,2 másodperc alatt!', '"Sajnos a szerelem is +145 percet késik!"', 'Conductor’s lucky stamp!', 'Instant shield against awkward questions!', '"Sorry, my soulmate is delayed +145 min by MÁV!"'), clueId: 'clue_mav_stamp', unlockHero: 'teen', msg: sp('Zseniális válasz! Mindenki nevetett!', 'Sikeres elhárítás — Tini is tapsolt!', 'K.O.! Egyetlen néni sem tudott mit mondani!', 'Brilliant joke! The whole table cracked up!', 'Interrogation successfully deflected!', 'Absolute knockout comeback!') },
      propHotspot: { id: 'sng_soup', x: 20, y: 40, icon: '🍲', label: txt('Halászlé vs Káposzta', 'Soup vs Cabbage'), look: sp('Micsoda finom falatok!', 'A nagy geopolitikai frontvonal.', 'Ne válassz oldalt — egyél mindkettőből.', 'Cozy traditional dishes!', 'The eternal Hungarian dinner debate.', 'Remain diplomatically full.'), msg: sp('Kettőből egyet? Mindkettőt!', 'Diplomatikus repeta!', 'Sikerült semlegesnek maradni!', 'Both taste amazing!', 'Diplomatic second helping!', 'Switzerland approves.') },
    },
    scene2: {
      id: 'countryside_street', date: txt('Dec 31 · Falusi buli', 'Dec 31 · NYE Village'),
      tv: sp('Már készül a tűzijáték!', 'A lencse fő, a pezsgő hűl.', 'Mindjárt jön az éjféli trombita.', 'Sparklers glow in the snow!', 'Lentils boiling for 2027 wealth.', 'Paper trumpets at the ready.'),
      ambient: txt('Csillogó hó és jókedvű zene.', 'Snowy street and upbeat music.'),
      npcId: 'teen', npcName: txt('Morcos Tini', 'Grumpy Teen'),
      npcLine: sp('Szia! Ugye téged is kérdezgettek a suliról meg a szerelemről?', 'Add kölcsön a vicc-kártyád, én sem bírom a "nősz már?" dumát!', 'Végre valaki, aki nem kérdezi meg, mit csinálok az életemmel.', 'Hey! Did they grill you about love and life plans too?', 'Lend me that comeback card, I need cover!', 'Finally, someone normal at this party.'),
      choiceKindLabel: txt('Oszd meg a bejglid és a vicced!', 'Share bejgli & laugh together!'),
      choiceKindResp: sp('„Te vagy a legmenőbb rokon!”', 'Titkos szövetség a konyhában!', 'Tini mosolyog = csoda!', '"Okay, you’re actually the coolest cousin!"', 'Secret cool-cousin alliance formed!', 'Teen smiled. Call the newspapers.'),
      choiceSarcLabel: txt('Indítsuk a lencse-versenyt!', 'Start a dramatic lentil count!'),
      choiceSarcResp: sp('„Aki többet eszik, nyer!”', 'Vicces káosz!', 'Szilveszteri hagyomány maxon!', '"Winner gets wealth!"', 'Hilarious chaos!', 'Peak NYE tradition!'),
      targetHotspot: { id: 'sng_toast', x: 66, y: 66, icon: '🥂', label: txt('Éjféli koccintás', 'Midnight Toast'), look: sp('Koccints önmagadra és a következő évre!', 'A legszebb randi: jó társaság és nyugalom.', 'Önmagaddal is jár egy pezsgő.', 'Toast to yourself and a bright year!', 'Cheers to freedom, laughter, and zero weird setups.', 'Self-love and extra lentils!'), msg: sp('Boldog Új Évet! Mindenki megölelt!', 'A legjobb szilveszter évek óta!', 'Még a nagynéni is azt mondta: "igazad van!"', 'Happy New Year! Warm hugs all around!', 'Best NYE in years!', 'Even Auntie said "actually, you’re thriving!"') },
    },
    scene3: {
      id: 'alsobejgli_square', date: txt('Jan 1 · Újévi séta', 'Jan 1 · New Year Stroll'),
      tv: sp('Friss reggel, tiszta hó.', 'Újévi fogadalom: több nevetés.', 'A főtér is mosolyog.', 'Crisp New Year morning!', 'Resolution: laugh louder.', 'Fresh start vibes.'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Milyen vidáman zárult az ünnep!', 'Kész a riport!', 'Minden kérdés lepattant!', 'What a joyful finale!', 'Ready for the scorecard!', 'Unbothered champion!'),
      finaleLine: sp('Túlélted az összes kérdést mosolyogva! Zárjuk le?', 'Készen állsz az eredményedre?', 'Jár a koronád!', 'Survived every question with grace! Ready to finish?', 'Ready for your report card?', 'Crown earned!'),
      finaleBtn: txt('Koccintás! (Befejezés)', 'Cheers to me!'),
    },
    unlockHeroIds: ['newlyweds', 'teen'],
    endingHeartTitle: txt('Boldogan, Saját Ritmusban', 'Thriving on Your Own Beat'),
    endingHeartSummary: sp('A kedves humorod mindenkit megnyert, és idén először minden kérdésből jókedvű ölelés lett.', 'A MÁV késésigazolás megmentette a békét — mindenki nevetve ment haza!', 'Szingli: 1, Kíváncsi nagynénik: 0. Tökéletes győzelem.', 'Your warm wit won the entire dinner table and turned interrogations into laughs.', 'The MÁV delay slip saved the day — zero awkwardness!', 'Single: 1. Matchmaking aunts: 0. Flawless victory.'),
    endingHeartEpilogue: sp('Próbáld ki a Tinit vagy az Újdonsült házasokat!', 'Új hősök várnak!', 'Következő szál!', 'Try Teen or Newlyweds next!', 'More stories unlocked!', 'Check the roster!'),
    endingBejgliNote: sp('Te mindig önmagad vagy — imádom!', 'Két szelet bejgli > egy rossz vakrandi.', 'Szép munka!', 'Love your authentic sparkle!', 'Two slices beat a bad blind date.', 'Legend!'),
    endingChaosTitle: txt('Randevú a Ponttyal', 'Date Night With the Carp'),
    endingChaosSummary: sp('Olyan jól sikerült a poén, hogy még januárban is emlegetik!', 'Mindenki sírva nevetett!', 'A legjobb alibi valaha.', 'Everyone laughed so hard they never asked again!', 'Hall of fame comeback!', 'Iconic alibi.'),
  }),

  buildHero({
    id: 'angel', order: 5, town: 'celestial', accentColor: '#7699d4',
    names: {
      realistic: txt('Gábriel (gyakornok)', 'Gabriel Jr. (Intern)'),
      pun: txt('Logisztika Laci', 'Parcel-iel the Intern'),
      role: txt('Jézuska Angyal Gyakornoka', "Jézuska's Angel Intern"),
      english: txt('Sunny the Cloud Intern', 'Sunny the Cloud Intern'),
    },
    tagline: sp(
      'Első karácsonya az Égi Ajándék Logisztikai Osztályon — egy csésze kávéval!',
      '9 millió kívánságlista, nulla működő nyomtató és kávéfoltos glória.',
      'A mennyei Excel épp lefagyott dec 24-én 17:58-kor.'
    , 'First Christmas interning at Celestial Gift Logistics — armed with good vibes!',
      '9 million wishes, zero working printers, slightly coffee-stained halo.',
      'Heavenly ERP just crashed at 5:58 PM on Christmas Eve.'
    ),
    intro: sp(
      'Ellenőrizd a kívánságokat, és nézd meg, milyen kedvesek valójában az emberek Alsóbejgliben!',
      'Felsővezetői audit: miért kér 4 millió ember "békét és zoknit"?',
      'Ha lejár a műszak, végre kipróbálhatod a kürtőskalácsot.'
    , 'Audit the holiday wishes and discover just how secretly warm-hearted humans are!',
      'Celestial audit: why do 4 million wishes say "socks and peace"?',
      'Finish the paperwork and sneak down for one warm chimney cake.'
    ),
    hint: sp('Szedd össze a glória-pecsétet és az égi kávét, aztán nézd meg a főnök irodáját!', 'Felhőiroda (pecsét + kávé nyom) → Irodaház → Zárás!', 'Két kattintás és kész a mennyei jelentés!', 'Grab the stamp, pin the cloud espresso clue, then inspect the Office!', 'Cloud stamp + Espresso clue → Audit humans → Warm report!', 'Stamp, sip, audit, ascend.'),
    stats: { budget: 99000, sanity: 75, harmony: 85, spirit: 90 },
    unlockedByHint: txt('Feloldva a Pénztáros sztorijában', 'Unlocked via Retail Worker'),
    startingItem: { id: 'halo_pad', icon: '📋', name: txt('Audit jegyzetfüzet', 'Audit Clipboard'), desc: sp('Csillogó csillagokkal teli lista.', 'Kávéfoltos, de hivatalos.', '98% pánik, 2% csoda.', 'Full of golden stars!', 'Coffee-stained, yet sacred.', '98% panic, 2% miracles.') },
    scene1: {
      id: 'celestial_logistics', date: txt('Dec 21 · Égi Logisztika', 'Dec 21 · Cloud HQ'),
      tv: sp('Még a felhők között is meleg fény világít.', 'A mennyei TV-n is a Reszkessetek, betörők! megy.', 'Szent Péter már kívülről tudja Kevin csapdáit.', 'Soft golden clouds swirl around the desk!', 'Even Heaven streams Home Alone on repeat.', 'Cloud IT blames the snow for lag.'),
      ambient: txt('Puha felhők, csengőszó és kávéillat.', 'Soft chimes and espresso steam.'),
      itemHotspot: { id: 'ang_stamp', x: 78, y: 58, icon: '⭐', label: txt('Arany pecsét', 'Golden Audit Stamp'), look: sp('Jóváhagyott csodák pecsétje!', 'Több milliárd kedves cselekedetre ütötték már.', 'Csak nehogy összekeverd a "piros zokni" pecséttel.', 'Approved Miracles stamp!', 'Used on billions of tiny kindnesses.', 'Do not confuse with "Extra Socks."'), itemId: 'gold_stamp', itemName: txt('Égi pecsét', 'Golden Stamp'), itemDesc: sp('Csillagfényes pecsét!', 'Hivatalos jóság-bélyegző!', 'Azonnal elfogadják mindenütt.', 'Starlight seal!', 'Official kindness validator!', 'Accepted even at POSTA.') },
      clueHotspot: { id: 'ang_coffee', x: 50, y: 52, icon: '☕', label: txt('Égi kávérecept', 'Cloud Espresso'), look: sp('Egy csipet fahéj és nulla e-mail este 6 után!', 'Ezzel még a Főnök is nyugodtabb lesz.', 'A mennyei szárnyak hivatalos üzemanyaga.', 'One pinch of cinnamon and zero 6 PM emails!', 'Calms even the most stressed office boss.', 'Rocket fuel for overworked interns.'), clueId: 'clue_angel_coffee', unlockHero: 'boss', msg: sp('Égi kávérecept rögzítve a táblán!', 'Piros fonál a Főnökhöz!', 'Kész a tökéletes espresso titok!', 'Cloud espresso clue pinned!', 'Red string linked to Boss!', 'Espresso magic logged!') },
      propHotspot: { id: 'ang_queue', x: 18, y: 42, icon: '🗂️', label: txt('Kívánság-szekrény', 'Wish Cabinets'), look: sp('Tele gyerekrajzokkal és szép levelekkel.', 'Minden második levélben szerepel a "ne repedjen a bejgli".', 'T-Z fiók: "Ne késsen a MÁV." Nehéz ügy!', 'Full of adorable crayon drawings!', 'Half of H-M reads: "Please no cracked bejgli."', 'T-Z drawer: "Make MÁV on time." Escalated to management.'), msg: sp('Milyen aranyos levelek!', 'Jól látszik: az emberek igazából kedvesek.', 'Sok szerencsét a MÁV-val!', 'Such sweet wishes!', 'Humans are surprisingly adorable.', 'MÁV ticket forwarded upstairs.') },
    },
    scene2: {
      id: 'felsobejgli_office', date: txt('Dec 23 · Földi szemle', 'Dec 23 · Field Audit'),
      tv: sp('Lelkes karácsonyi zsongás az irodában.', 'A szinergia-grafikon most épp vidám!', 'Senki nem vette észre a glóriádat — azt hitték, LED-fejpánt.', 'Busy festive office!', 'Nobody noticed your halo — they think it’s trendy.', 'Stealth angel level: 99.'),
      ambient: txt('Nyugodt irodai sürgölődés.', 'Gentle typing and holiday chatter.'),
      npcId: 'boss', npcName: txt('Munkamániás Főnök', 'Workaholic Boss'),
      npcLine: sp('Tetszik az arany fejpántod! Mit írjunk a csapatjelentésbe?', 'Mindenki kapott ajándékot? Még a takarítónéni is?', 'Az a csillogó izé a fejeden nagyon jól mutatna a prezentáción!', 'Love the glowing headband! How are our cheer metrics?', 'Did everyone get a gift — including the night guard?', 'That glowing halo looks super on-brand for Q4!'),
      choiceKindLabel: txt('Dicsérd meg a titkos jóságát!', 'Praise their secret kindness!'),
      choiceKindResp: sp('„Shhh, csak legyen mindenkinek jó!”', 'Megolvadt egy újabb szív!', 'Audit: 11/10 emberiség!', '"Shh… just wanted everyone to smile!"', 'Another heart thawed!', 'Audit score: 11/10 humanity!'),
      choiceSarcLabel: txt('Javasolj egy szabad délutánt!', 'Prescribe an afternoon off!'),
      choiceSarcResp: sp('„Tényleg… hazaengedem őket most!”', 'A legnagyobb csoda idén!', 'Hős vagy, gyakornok!', '"You’re right… everyone go home early!"', 'Biggest miracle of the decade!', 'Legend!'),
      targetHotspot: { id: 'ang_audit', x: 64, y: 66, icon: '📝', label: txt('Audit jelentés', 'Audit Report'), look: sp('„Az emberek kicsit sokat rohannak, de nagyon szeretik egymást.”', 'Meglepetés-eredmény: több a jóság, mint a káosz!', 'Jelentés: „Érdemes meglátogatni őket minden évben.”', '"Humans rush too much, yet love each other fiercely."', 'Surprise verdict: kindness beats chaos 3-to-1.', 'Official recommendation: keep delivering miracles.'), msg: sp('Arany pecsét ráütve! Tökéletes jelentés!', 'Égi HR jóváhagyta!', 'Szuper! Mehetsz kürtőskalácsért!', 'Golden stamp applied! Warmest audit ever!', 'Heavenly HR approved!', 'Approved! Go get that chimney cake!') },
    },
    scene3: {
      id: 'felsobejgli_market', date: txt('Dec 24 · Kürtőskalács jutalom', 'Dec 24 · Chimney Cake Break'),
      tv: sp('Illatos hóesés és boldog arcok!', 'Végre kóstolhatsz fahéjas kürtőskalácsot!', 'Glória elrejtve, cukor a szárnyakon.', 'Sparkling market lights!', 'First official taste of kürtőskalács!', 'Cinnamon sugar on both wings.'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Az égi nyomozás sikeres!', 'Itt az idő az összegzésre!', 'Tökéletes első gyakorlat!', 'Celestial audit complete!', 'Ready for your evaluation?', 'Promotion pending!'),
      finaleLine: sp('Nagyon szép jelentést írtál az emberekről!', 'Lássuk a végső pontszámod!', 'Megőriztél egy szeletet?', 'Such a warm report on humanity!', 'Ready for the scorecard?', 'Save me a wing-crumb!'),
      finaleBtn: txt('Jelentés elküldése! (Befejezés)', 'Submit warm report!'),
    },
    unlockHeroIds: ['boss', 'tree'],
    endingHeartTitle: txt('Eredmény: Mélyen Szeretetre Méltó', 'Verdict: Deeply Worth Saving'),
    endingHeartSummary: sp('A jelentésed szerint az emberek kicsit ügyetlenek, hangosak — de minden apróságban ott a szeretetük.', 'Égi audit befejezve: 100%-os kürtőskalács-bónusszal!', 'Jézuska mosolyogva olvasta végig — még a MÁV-os oldalt is!', 'Your report concludes humans are clumsy, loud, and impossibly full of love.', 'Audit finished with a 100% chimney-cake bonus!', 'Management loved it — even the MÁV footnote!'),
    endingHeartEpilogue: sp('Most már játszhatsz a Főnökkel és a Fenyőfával!', 'Új piros fonalak a Táblán!', 'Csillogó siker!', 'Boss and Sentient Tree await!', 'New clues on the Corkboard!', 'Golden finish!'),
    endingBejgliNote: sp('Köszönöm, hogy észrevettél a polc alján!', 'Remélem, a jelentésbe bekerültem.', 'Glóriát nekem is!', 'Thank you for scanning my barcode gently!', 'Better have mentioned me in the report.', 'Halo please!'),
    endingChaosTitle: txt('Kávéfolt a Kívánságlistán', 'Espresso on the Wish List'),
    endingChaosSummary: sp('Mindenki kapott véletlen egy plusz csomag zoknit — és imádták!', 'Vicces, de aranyos kavarodás!', 'A zokni sosem rossz.', 'Everyone accidentally got bonus cozy socks — huge hit!', 'Chaotic yet wholesome!', 'Zero regrets!'),
  }),

  buildHero({
    id: 'tree', order: 6, town: 'alsobejgli', accentColor: '#2f7a4d',
    names: {
      realistic: txt('Lucfenyő Lukács', 'Luke the Spruce'),
      pun: txt('Tűlevél Tibor', 'Needle-ass Nick'),
      role: txt('Az Érző Karácsonyfa', 'The Sentient Christmas Tree'),
      english: txt('Spruce Banner', 'Spruce Banner'),
    },
    tagline: sp(
      'Büszkén áll a nappaliban, és mindent megtesz, hogy ne szórja le a tűlevelét!',
      'A porszívó esküdt ellensége, Cirmi titkos szakszervezeti társa.',
      'Még mindig fáj a lába a 4,2 cm-es faragás után.'
    , 'Standing proud in the living room, holding every needle tight!',
      'Sworn enemy of the vacuum cleaner; Cirmi’s union partner.',
      'Still recovering emotionally from the handsaw haircut.'
    ),
    intro: sp(
      'Segíts a családnak egy csodás estét varázsolni — és vigyázz a csillaggal a csúcsodon!',
      'Túl kell élned a fűrészt, a macskát és a gyerekek szaloncukor-lopkodását.',
      'Ha valaki megint üres papírt hagy rajtad, elkezdesz tűlevelet hullatni.'
    , 'Help your human family glow bright — and guard that top star!',
      'Survive the saw, the cat, and phantom empty candy wrappers.',
      'One more empty szaloncukor wrapper and I drop 4,000 needles.'
    ),
    hint: sp('Keresd a vízpermetet és Cirmi baráti szőrnyomát a nappaliban!', 'Vízpermet + Cirmi nyom → Beszélgetés Cirmi-vel → Főtéri fény-összegzés!', 'Hívd össze a fa-macska szövetséget!', 'Find the mist bottle, spot Cirmi’s fur trail, and visit the square!', 'Water mist + Cirmi clue → Union treaty → Square finale!', 'Stay hydrated, guard your star.'),
    stats: { budget: 0, sanity: 80, harmony: 76, spirit: 88 },
    unlockedByHint: txt('Feloldva Cirmi sztorijában', 'Unlocked via Cirmi the Cat'),
    startingItem: { id: 'top_star', icon: '⭐', name: txt('Csúcsdísz csillag', 'Golden Top Star'), desc: sp('Kicsit ferdén áll, de ragyog!', 'A büszkeséged.', 'Kicsit súlyos, de megéri.', 'Shines brightly!', 'Your crown jewel.', 'Heavy is the head.') },
    scene1: {
      id: 'panel_living', date: txt('Dec 19 · Nappali őrség', 'Dec 19 · Living Room Guard'),
      tv: sp('A szép fények tükröződnek a gömbjeiden!', 'Kevin már megint szétkapta a díszeket a TV-ben.', 'Szegény tévés fenyő — együttérzek vele.', 'Fairy lights shimmer on your branches!', 'Solidarity with the TV tree.', 'At least you weren’t tied to a roof rack.'),
      ambient: txt('Friss gyantaillat és meleg cserépkályha.', 'Crisp pine sap and stove glow.'),
      itemHotspot: { id: 'tre_water', x: 18, y: 74, icon: '💧', label: txt('Vízpermetező', 'Water Sprayer'), look: sp('Jótékony hidratálás!', 'Az egyetlen, ami meggátolja a korai kopaszodást.', 'Szinte luxus spa!', 'Refreshing mist!', 'Prevents premature needle panic.', 'Pine spa essentials.'), itemId: 'mist_bottle', itemName: txt('Vízpermet', 'Mist Bottle'), itemDesc: sp('Frissítő!', 'Életmentő nedvesség!', 'Tűlevél-biztosítás!', 'Refreshing!', 'Branch hydration!', 'Needle insurance!') },
      clueHotspot: { id: 'tre_fur', x: 60, y: 40, icon: '🐾', label: txt('Cirmi szőrnyoma', 'Cirmi’s Fur Trail'), shortcutClueId: 'clue_cirmi_paw', look: sp('A jó öreg szövetségesünk!', 'Itt hagyta a békés üzenetét.', 'Két órája itt szundikált.', 'Your trusted orange ally!', 'Secret paw-signed treaty.', 'Still warm from her nap.'), clueId: 'clue_cirmi_paw', unlockHero: 'diydad', msg: sp('Szövetség megerősítve!', 'Miau-fenyő paktum kész!', 'A macska nem lök le semmit ma este!', 'Union pact confirmed!', 'Cat-Pine treaty signed!', 'Zero knocked ornaments tonight!') },
      propHotspot: { id: 'tre_candy', x: 38, y: 54, icon: '🍬', label: txt('Üres szaloncukor papír', 'Empty Candy Wrapper'), look: sp('Valaki már megint ügyesen kicsempészte!', 'Művészi csavarás, nulla csoki.', 'A legnagyobb magyar bűntény.', 'Someone expertly slipped the candy out!', 'An origami decoy holding pure air.', 'The oldest heist in Central Europe.'), msg: sp('Kacagva zizegtél egyet!', 'Már csak a csillogás maradt!', 'Legalább a csomagolás csinos!', 'Rustled gently in amusement!', 'Air-flavored nostalgia!', 'Still shiny though!') },
    },
    scene2: {
      id: 'alsobejgli_square', date: txt('Dec 22 · Fenyőfa-találkozó', 'Dec 22 · Pine Reunion'),
      tv: sp('Látszik a hatalmas LED-ház!', 'A tér többi fája irigyli a meleg nappalidat.', 'Felsőbejgli arany fája műanyag. Pff.', 'Your old pals wave in the snow!', 'Every pine envies your cozy flat.', 'Felsőbejgli’s gold tree is fake. Embarrassing.'),
      ambient: txt('Hóropogás és fenyőtánc.', 'Soft snow and pine whispers.'),
      npcId: 'diydad', npcName: txt('DIY Apuka', 'DIY Dad'),
      npcLine: sp('Bocsánat a fűrészért, pajtás! Ígérem, idén sok vizet kapsz!', 'Na nézd, milyen szép egyenesen állsz! Érdemes volt 4,2 cm-re faragni!', 'Elképesztő műalkotás lettél — a szomszéd irigykedik.', 'Sorry about the trim, buddy! I promise extra water all week!', 'Look how razor-straight you turned out!', 'Absolute masterpiece of home carpentry.'),
      choiceKindLabel: txt('Zizegj meg hálából!', 'Rustle kindly in thanks!'),
      choiceKindResp: sp('„Én köszönöm, hogy melegben vagyok!”', 'Apuka elérzékenyült!', 'Béke a fűrész és a fenyő közt!', '"Thanks for the cozy spot!"', 'Dad actually smiled proudly!', 'Historic truce!'),
      choiceSarcLabel: txt('Kérj még egy pohár vizet!', 'Ask for an extra cup of water!'),
      choiceSarcResp: sp('„Azonnal hozom a kannát!”', 'Kényeztetés maxon!', 'Hidratált királyság!', '"On it with the watering can!"', 'VIP treatment!', 'Peak hydration!'),
      targetHotspot: { id: 'tre_rival', x: 82, y: 46, icon: '💡', label: txt('48 000 LED verseny', 'LED Tree Rivalry'), look: sp('Milyen vidám ragyogás!', 'Együtt szebbek a fények!', 'Igazi fa > műanyag arany.', 'So bright and joyful!', 'Natural pine beats gold plastic any day!', 'Authenticity wins!'), msg: sp('Alsóbejgli nyerte a szépségversenyt — szívvel!', 'A természetes illat mindent vitt!', 'Csillogó győzelem!', 'Alsóbejgli wins on heart!', 'Real pine scent wins every time!', 'Undefeated champion!') },
    },
    scene3: {
      id: 'panel_staircase', date: txt('Jan 6 · Vízkereszt után', 'Jan 6 · Cozy Farewell'),
      tv: sp('Már elcsomagolták a díszeket.', 'Jövőre is jövök!', 'Büszkén álltál az utolsó tűlevélig.', 'Ornaments neatly tucked away.', 'See you next December!', 'Zero regrets, proud pine.'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Az év legszebb fenyőfája!', 'Kész az összegzés!', 'Hősi helytállás!', 'Best tree in Alsóbejgli!', 'Time for your report!', 'Standing ovation!'),
      finaleLine: sp('Köszönjük a varázslatos illatodat és a békét!', 'Zárjuk le a fenyő-kalandot?', 'Ügyes voltál, zöld barátom!', 'Thank you for bringing forest magic indoors!', 'Ready to wrap up?', 'Proud of you, buddy!'),
      finaleBtn: txt('Boldog tűlevél-búcsú!', 'Rustle off proudly!'),
    },
    unlockHeroIds: ['diydad', 'ledneighbor'],
    endingHeartTitle: txt('Egy Igazi Csoda Illata', 'Fragrance of a Real Miracle'),
    endingHeartSummary: sp('Tűleveleid Vízkeresztig tartottak, Cirmi dorombolva aludt alattad, és a család minden fotón büszkén ölelt.', 'Megnyerted a porszívó elleni csatát! Döntetlen, de stílusos.', 'Alsóbejgli legmenőbb fája lettél.', 'Held every needle till Epiphany, kept Cirmi warm, and starred in every family photo.', 'Survived the vacuum cleaner with grace and sap!', 'Alsóbejgli’s undefeated forest royalty.'),
    endingHeartEpilogue: sp('Próbáld ki DIY Apukát és a LED-Szomszédot!', 'Új szálak nyíltak!', 'Következő!', 'Try DIY Dad and LED Neighbor!', 'New crossings unlocked!', 'Next hero!'),
    endingBejgliNote: sp('Te is szebb vagy egy kis tökéletlenséggel!', 'Legalább téged nem adnak tovább celofánban.', 'Tiszteletem, fa!', 'Imperfections make us charming!', 'At least nobody regifts you in tape.', 'Respect, pine!'),
    endingChaosTitle: txt('A Nagy Tűlevél-Lavina', 'The Great Needle Avalanche'),
    endingChaosSummary: sp('Még júniusban is találtak egy tűlevelet a zokniban!', 'Vicces emlék!', 'Legendás!', 'They’ll still find needles in June!', 'Classic tradition!', 'Iconic!'),
  }),
];
