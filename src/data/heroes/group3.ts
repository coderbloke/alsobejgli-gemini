import type { HeroDef } from '../../types/game';
import { buildHero } from './factory';
import { sp, txt } from './helpers';

export const GROUP_3_HEROES: HeroDef[] = [
  buildHero({
    id: 'grandma', order: 7, town: 'countryside', accentColor: '#9e475b',
    names: {
      realistic: txt('Mészáros Ilonka', 'Ilonka Mészáros'),
      pun: txt('Sodrófa Szupernagyi', 'Rolling-Pin Regina'),
      role: txt('A Nagymama, Aki Mindent Irányít', 'Grandma Who Runs Everything'),
      english: txt('Nana Ilonka', 'Nana Ilonka'),
    },
    tagline: sp(
      'Titokban az ő meleg szíve és fakanala tartja össze az egész falut!',
      'A "nem vagyok éhes" mondatra csak mosolyog, és szed még két merőkanállal.',
      'A bejglije sosem reped. Ha mégis, az a sütő hibája.'
    , 'Quietly running the entire holiday universe with warmth and a wooden spoon!',
      'Hears "I’m full" and interprets it as "bring two more containers."',
      'Her bejgli never cracks. Physics itself apologizes first.'
    ),
    intro: sp(
      'Készítsd el a legendás bejglit, és oszd meg az igazi receptet a Morcos Bácsival!',
      'Három fogás, két üst, egy repedni készülő tészta — és az unokák fél óra múlva érkeznek.',
      'Ideje eldönteni, mi kerül a tálba: halászlé, káposzta, vagy mindkettő kétszer.'
    , 'Bake the legendary bejgli and share its timeless note with Grumpy Uncle!',
      'Two cauldrons, one nervous pastry roll, and hungry grandkids approaching.',
      'Choose wisely: halászlé, stuffed cabbage, or legally mandatory seconds.'
    ),
    hint: sp('Vedd fel a sodrófát a konyhában, nézd meg az első receptet, és menj a lépcsőházba!', 'Konyha (sodrófa + recept) → Panel nappali (Morcos bácsi) → Szilveszteri utca!', 'Az első recept feloldja az Igazi Befejezés titkát!', 'Grab the rolling pin, inspect the 2019 recipe note, and talk to Grumpy Uncle!', 'Rolling pin + Recipe clue → Thaw Uncle → NYE feast!', 'Grandma diplomacy always wins.'),
    stats: { budget: 45000, sanity: 90, harmony: 92, spirit: 95 },
    unlockedByHint: txt('Feloldva Cirmi sztorijában', 'Unlocked via Cirmi the Cat'),
    startingItem: { id: 'wooden_spoon', icon: '🥄', name: txt('Csodafakanál', 'Magic Wooden Spoon'), desc: sp('Minden ételt finomabbá tesz!', 'Egy intés, és mindenki leül enni.', 'Az egész kerület tiszteletben tartja.', 'Adds love to every pot!', 'One wave silences all debates.', 'Feared and adored by every pot.') },
    scene1: {
      id: 'countryside_kitchen', date: txt('Dec 23 · Konyhai Főhadiszállás', 'Dec 23 · Kitchen HQ'),
      tv: sp('Minden jó illatból jut a nappaliba is!', 'A konyha olyan meleg, mint egy ölelés.', 'Kevin még csak teríti az asztalt.', 'Warm aromas fill the village!', 'Cozy enough to thaw a glacier.', 'Better than any five-star restaurant.'),
      ambient: txt('Sparhelt pattogása és mákillat.', 'Wood stove crackle and poppy seeds.'),
      itemHotspot: { id: 'gma_pin', x: 70, y: 58, icon: '🥖', label: txt('Diófa sodrófa', 'Walnut Rolling Pin'), look: sp('Három generáció kedvence!', 'Tökéletes tészta-varázsló.', 'Ezzel a káposzta-vita is megoldható.', 'Passed down three generations!', 'Guaranteed smooth crust.', 'Diplomacy tool in emergencies.'), itemId: 'rolling_pin', itemName: txt('Sodrófa', 'Rolling Pin'), itemDesc: sp('Csodaszép!', 'Tökéletes tészta!', 'Klasszikus erő!', 'Classic!', 'Zero cracks!', 'Timeless!') },
      clueHotspot: { id: 'gma_note', x: 46, y: 56, icon: '📜', label: txt('A 2019-es recept', 'The 2019 Bejgli Note'), shortcutClueId: 'clue_secret_jam', look: sp('„Aki szereti, annak nem reped.”', 'Micsoda titok az Elátkozott Bejgli hátoldalán!', 'Ez a nyom aranyat ér az Igazi Befejezésnél!', '"It only waits to be shared with love."', 'The origin story of the Cursed Bejgli!', 'Key to the 16-hero True Ending!'), clueId: 'clue_bejgli_origin', unlockHero: 'grumpyuncle', msg: sp('Gyönyörű titok rögzítve a táblán!', 'A Morcos Bácsi szívéhez vezető út!', 'Elátkozott Bejgli eredettörténete feljegyezve!', 'Origin note pinned to Secrets Board!', 'Unlocks Grumpy Uncle & True Ending warmth!', 'Legendary lore secured!') },
      propHotspot: { id: 'gma_oven', x: 82, y: 66, icon: '🔥', label: txt('Sütő & bejgli', 'Oven & Bejgli'), look: sp('Pont jókor vetted ki — aranybarna!', 'Egy picit repedt, de annál több a töltelék!', 'A töltelék számít, nem a külső!', 'Golden-brown perfection!', 'Tiny crack just lets the love peek out!', 'More filling = instant forgiveness.'), msg: sp('Micsoda mestermű!', 'Illata elszállt a szomszéd utcáig!', '10/10 nagymama!', 'Golden masterpiece!', 'Scent reached two streets away!', 'Grandma rating: ∞/10!') },
    },
    scene2: {
      id: 'panel_living', date: txt('Dec 24 · Meglepetés dobozok', 'Dec 24 · Surplus Delivery'),
      tv: sp('A nappali is illatozik a kalácstól!', 'Egy újabb nagy doboz töltött káposzta érkezett.', 'A székek már készülnek.', 'Warm cozy living room!', 'Fresh plastic tubs of cabbage inbound.', 'Every tummy will be full.'),
      ambient: txt('Vidám koccintás és fenyőillat.', 'Cozy chatter and pine needles.'),
      npcId: 'grumpyuncle', npcName: txt('Morcos Bácsi', 'Grumpy Uncle'),
      npcLine: sp('Ó, Ilonka néni... nekem nem kell külön doboz!', 'Hát jó, talán egy szelet mákost megkóstolok.', 'Mondtam, hogy ne fáradj... kösz.', 'Oh Ilonka… you didn’t need to pack me a box!', 'Alright fine, maybe one tiny slice of poppy seed.', 'I told you not to fuss… thank you.'),
      choiceKindLabel: txt('Adj neki két dobozt és mosolyogj!', 'Hand him two tubs with a smile!'),
      choiceKindResp: sp('„Tudom, hogy segítettél a szomszédoknak!”', 'A bácsi fülig pirult!', 'Lebukott a legnagyobb jótevő!', '"I know you bought those kids’ mittens!"', 'Uncle blushed crimson!', 'Secret kindness spotted!'),
      choiceSarcLabel: txt('Csak egy „kóstolót” adj (1,5 kg)!', 'Give a "tiny taster" (1.5 kg)!'),
      choiceSarcResp: sp('„Kevés lesz, drágám!”', 'Magyar mértékegység: "egy falat".', 'Elmosolyodott!', '"Barely a snack, dear!"', 'Classic Grandma portioning.', 'He cracked a grin!'),
      targetHotspot: { id: 'gma_spread', x: 52, y: 74, icon: '🥐', label: txt('Ünnepi teríték', 'Feast Table'), look: sp('Minden készen áll a nagy vacsorára!', 'Olyan szép, hogy sírni lehet!', 'Egy falat és elmúlik minden gond.', 'Set with lace and pure love!', 'So pretty it belongs on a postcard.', 'Solves 90% of family debates instantly.'), msg: sp('Boldog csend telepedett az asztalra — mindenki falatozott!', 'A béke szent pillanata!', 'Nagymama ismét megmentette az évet!', 'Happy silence as everyone ate!', 'Absolute peace achieved!', 'Grandma saved Christmas again!') },
    },
    scene3: {
      id: 'countryside_street', date: txt('Dec 31 · Éjféli ölelés', 'Dec 31 · Midnight Hugs'),
      tv: sp('Lencsefőzelék gőzölög a szabad ég alatt!', 'Mindjárt éjfél!', 'Minden unoka sálat vett!', 'Steam rises under fireworks!', 'Countdown begins!', 'Every grandchild wore their scarf!'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Ő már várja, hogy hazatérjen!', 'Minden a recept szerint haladt!', 'Igazi csoda!', 'Waiting to come home!', 'Everything went warmly!', 'Legend status!'),
      finaleLine: sp('Te hoztad el a szeretetet az egész falunak!', 'Kész vagy a zárásra?', 'Öleljük meg egymást!', 'You brought warmth to the entire village!', 'Ready to finish?', 'Group hug time!'),
      finaleBtn: txt('Nagymama mosolya! (Befejezés)', 'Serve with love!'),
    },
    unlockHeroIds: ['grumpyuncle', 'palinkauncle'],
    endingHeartTitle: txt('A Recept, Ami Sosem Reped', 'The Uncrackable Recipe'),
    endingHeartSummary: sp('A káposzta elfogyott, a bejgli tökéletes volt, és mindenki kapott egy nagy doboz szeretetet hazafelé.', 'Bizonyított: Nagymama irányítja az egész szomszédságot.', 'Senki nem indult el éhesen — ez a legfontosabb!', 'Every tub emptied, zero cracks, and everyone left with a jar of love.', 'Scientifically confirmed: Grandma runs the entire map.', 'Nobody left hungry. Mission accomplished.'),
    endingHeartEpilogue: sp('A Morcos Bácsi és Nagybácsi sztorija is vár!', 'Új piros fonal a táblán!', 'Igazi Befejezés közeledik!', 'Grumpy Uncle & Local-Politics Uncle unlocked!', 'Huge lore clue pinned!', 'Closer to True Ending!'),
    endingBejgliNote: sp('Te írtad az első cetlimet... köszönöm!', 'A te kezedben biztonságban vagyok.', 'Végre hazaértem!', 'You wrote my very first note… thank you!', 'Safe in your hands at last.', 'Almost home!'),
    endingChaosTitle: txt('Háromszoros Repeta!', 'Triple Seconds Alert'),
    endingChaosSummary: sp('Mindenki tele hassal gurult ki a kapun nevetve!', 'A derékszíjak kinyíltak, a szívek megteltek!', 'Legendás lakoma!', 'Everyone rolled happily home laughing!', 'Belts loosened, hearts full!', 'Legendary feast!'),
  }),

  buildHero({
    id: 'teen', order: 8, town: 'alsobejgli', accentColor: '#7256a3',
    names: {
      realistic: txt('Kiss Máté', 'Máté Kiss'),
      pun: txt('Fülhallgatós Feri', 'Moody Max'),
      role: txt('A "Karácsonyt Utáló" Tini', 'The Teen Who "Hates Christmas"'),
      english: txt('Matt (Headphones On)', 'Matt (Headphones On)'),
    },
    tagline: sp(
      'Azt mondja, "ciki az ünnep", de titokban ő süti a legjobb mézeskalácsot!',
      'A fejhallgatójában már nem is metál, hanem lo-fi csengők szólnak.',
      'Ha valaki megkérdezi, hogy megy a suli, 40%-os eséllyel szobájába menekül.'
    , 'Claims holidays are "cringe," yet secretly makes the coolest gingerbread!',
      'Pretends to play metal; headphones actually blast cozy lo-fi sleigh bells.',
      'Eyes automatically roll whenever someone mentions "family photo."'
    ),
    intro: sp(
      'Hallgass egy kis jó zenét, segíts a többieknek, és fedezd fel, hogy nem is olyan rossz ez az este!',
      'Készülj: három nagymama akar szelfizni veled. Mentsd meg a vibet!',
      'A "cringe" pulóver sajnos kötelező — tedd menővé.'
    , 'Put on your mixtape, survive family selfies, and discover how cozy it actually feels!',
      'Three grandmas want a selfie. Defend your cool aura with humor!',
      'Mandatory cheesy sweater unlocked. Style it ironically.'
    ),
    hint: sp('Vedd fel a fejhallgató-mixet, és beszélj a Zárókarakterrel a főtéren!', 'Konyha / Utca → Fülhallgató → Szilveszteri zene!', 'A zene összehozza a családot!', 'Grab the mixtape, help set the NYE playlist, and finish strong!', 'Mixtape + Street speakers → Secretly wholesome win!', 'Vibes > cynicism.'),
    stats: { budget: 15000, sanity: 68, harmony: 62, spirit: 55 },
    unlockedByHint: txt('Feloldva a Csóró Egyetemista sztorijában', 'Unlocked via Broke Student'),
    startingItem: { id: 'hoodie', icon: '🧥', name: txt('Sötét kapucnis', 'Cool Dark Hoodie'), desc: sp('Kényelmes és meleg!', 'Igazi "ne szólj hozzám" páncél.', 'Hivatalos tinédzser uniformis.', 'Cozy and warm!', 'Standard "please don’t quiz me on algebra" armor.', 'Peak teen comfort.') },
    scene1: {
      id: 'panel_living', date: txt('Dec 22 · Szobából kimerészkedve', 'Dec 22 · Emerging From Room'),
      tv: sp('„Én csak egy percet nézem a Reszkessetek, betörők!-et…” (2 óráig maradt).', 'Ironic módon nézi Kevin csapdáit. Nem is olyan rossz.', 'Végre nevetett egy picit!', '"I’ll only watch 5 minutes of Home Alone…" (watches whole thing).', 'Watching ironically. Still laughs at every paint can.', 'Smiled during the ending. Exposed!'),
      ambient: txt('Lo-fi zene és fahéj illat.', 'Lo-fi beats and cinnamon.'),
      itemHotspot: { id: 'tn_cable', x: 20, y: 68, icon: '🎛️', label: txt('Aux kábel', 'Aux Cable'), look: sp('Ezzel feljavíthatod a karácsonyi lejátszási listát!', 'Végre lesz más is a pláza-popon kívül!', 'A jó zene mindent megment.', 'Upgrades the whole holiday playlist!', 'Saves everyone from the 47th loop of the same pop song.', 'Audio salvation.'), itemId: 'aux_cable', itemName: txt('Aux kábel', 'Aux Cable'), itemDesc: sp('Zenei varázs!', 'DJ mód aktiválva!', 'Megmentette a bulit!', 'Music magic!', 'DJ mode!', 'Playlist hero!') },
      clueHotspot: { id: 'tn_mix_note', x: 52, y: 38, icon: '🎧', label: txt('Titkos mix-jegyzet', 'Mixtape Note'), shortcutClueId: 'clue_earbuds_mix', look: sp('A diák bátyótól kapott kazetta — tök jó!', 'Már nem is annyira kínos az ünnep.', 'Titkos zenei kapocs.', 'Hand-me-down tape from Bence — actually slaps!', 'Wait… cozy songs actually rule?', 'Secret family music link.'), clueId: 'clue_earbuds_mix', unlockHero: 'ledneighbor', msg: sp('Playlist tipp rögzítve!', 'Bónusz jókedv!', 'DJ Máté készen áll!', 'Playlist clue pinned!', 'Good vibes unlocked!', 'DJ Matt online!') },
      propHotspot: { id: 'tn_sweater', x: 74, y: 58, icon: '🧶', label: txt('Rénszarvas pulcsi', 'Reindeer Sweater'), look: sp('Igazából... tök kényelmes.', 'Csak poénból veszem fel! (De meleg.)', 'Ironikusan viselve menő.', 'Okay honestly… it’s super soft.', 'Wearing it "ironically." Totally warm.', 'Actually slaps with the hoodie.'), msg: sp('Felvetted — mindenki dicsérte!', 'Komolyan cuki!', 'Vibe check: átment!', 'Put it on — huge hit!', 'Actually adorable!', 'Vibe check: passed!') },
    },
    scene2: {
      id: 'countryside_street', date: txt('Dec 31 · Utcai DJ', 'Dec 31 · Street DJ'),
      tv: sp('Mindenki táncol a hóban!', 'Még a LED-szomszéd is bólogat!', 'A legmenőbb szilveszter!', 'Everyone dances in the snow!', 'Even the uncles nod along!', 'Fireworks + good playlist = magic.'),
      ambient: txt('Tiszta téli éj és jó ritmusok.', 'Crisp night and fresh beats.'),
      npcId: 'ledneighbor', npcName: txt('LED-Szomszéd', 'LED Neighbor'),
      npcLine: sp('Szia! Összeköthetjük a zenédet a fényeimmel?', 'Ha beraksz egy jó ritmust, szinkronizálom a 48 000 LED-et!', 'Csináljuk meg Alsóbejgli legnagyobb show-ját!', 'Hey kid! Want to sync your playlist to my 48,000 lights?', 'Drop one banger beat and I’ll light up the whole street!', 'Let’s make Felsőbejgli jealous from space!'),
      choiceKindLabel: txt('Indítsd a közös mixet!', 'Drop the cozy remix!'),
      choiceKindResp: sp('„EZ AZ!!” — az egész utca ujjongott!', 'Fények + zene = zsenialitás!', 'Még a Morcos Bácsi is tapsolt!', '"WOOHOO!" — whole street cheered!', 'Lights + lo-fi beats = perfection!', 'Even Grumpy Uncle clapped!'),
      choiceSarcLabel: txt('Ráadás: techno-csengőszó!', 'Encore: sleigh-bell remix!'),
      choiceSarcResp: sp('„Micsoda őrület!”', 'Történelmi szilveszter!', 'A baglyok is táncoltak!', '"Absolute madness!"', 'Legendary remix!', 'Even the owls grooved!'),
      targetHotspot: { id: 'tn_speaker', x: 52, y: 66, icon: '🔊', label: txt('Utcai hangszóró', 'Street Speaker'), look: sp('Tökéletes hangzás!', 'Összehozta a fiatalokat és az időseket.', 'Mindenki táncol!', 'Crystal-clear winter acoustics!', 'United three generations on one dance floor.', 'Peak holiday truce.'), msg: sp('Hatalmas taps! Máté elmosolyodott: „Oké, ez menő volt.”', 'A tini szíve hivatalosan is megolvadt.', '10/10 vibe!', 'Huge cheer! "Okay fine, that ruled."', 'Officially loves Christmas now (don’t tell).', '10/10 holiday vibes!') },
    },
    scene3: {
      id: 'alsobejgli_square', date: txt('Dec 31 · 23:58', 'Dec 31 · 11:58 PM'),
      tv: sp('Csillogó fények és sok barát.', 'Végül nem is menekültél a szobába.', 'Jövőre is hozod a mixet?', 'Bright lights and smiling friends.', 'Never even hid in your room.', 'Booked as DJ for 2027.'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Titkos rajongó lebukva!', 'Kész a riport?', 'A legmenőbb tini!', 'Secret Christmas fan exposed!', 'Ready for your scorecard?', 'Coolest kid on the block!'),
      finaleLine: sp('Bevallod végre, hogy jó volt?', 'Oké, mondd ki: szereted a karácsonyt!', 'Jövőre is pörgeted a lemezt?', 'Admit it — that was actually fun!', 'Say it: holidays are kinda awesome!', 'Next year’s DJ set confirmed?'),
      finaleBtn: txt('„Oké… tök jó volt!” (Befejezés)', '"Okay… it ruled!" (Finish)'),
    },
    unlockHeroIds: ['ledneighbor', 'tree'],
    endingHeartTitle: txt('Oké, Nem Is Olyan Cringe', 'Okay, Not That Cringe'),
    endingHeartSummary: sp('A saját zenéddel és egy kis melegséggel a legnagyobb ünnepi bulit hoztad össze!', 'A pulcsiban aludtál el — lebuktál, imádod a karácsonyt!', 'Még a szomszédok is elkértek egy másolatot a mixtape-ből.', 'Your remix united the entire street under the fireworks!', 'Fell asleep in the reindeer sweater. Busted!', 'Every aunt requested your playlist.'),
    endingHeartEpilogue: sp('LED-Szomszéd és a Fenyőfa vár!', 'Új szálak feloldva!', 'Következő!', 'LED Neighbor and Tree await!', 'New storylines unlocked!', 'Keep going!'),
    endingBejgliNote: sp('A te zenéd még a celofánomat is feldobta!', 'Nagyon király voltál!', 'Respekt, DJ!', 'Your mixtape shook my foil!', 'Actually iconic!', 'Respect, DJ!'),
    endingChaosTitle: txt('Basszus a Hóembernek', 'Subwoofer Snowman'),
    endingChaosSummary: sp('A basszustól két hókupac táncra perdült!', 'Zajongás? Nem, ünnepi koncert!', 'Nagyon vicces este!', 'The bass drop shook two snowdrifts awake!', 'Instant neighborhood concert!', 'Epic!'),
  }),

  buildHero({
    id: 'boss', order: 9, town: 'felsobejgli', accentColor: '#365475',
    names: {
      realistic: txt('Dr. Kerekes Gábor', 'Gábor Kerekes'),
      pun: txt('Határidő Henrik', 'Synergy Steve'),
      role: txt('A Munkamániás Főnök', 'The Workaholic Boss'),
      english: txt('Greg (Q4 Synergy)', 'Greg (Q4 Synergy)'),
    },
    tagline: sp(
      'Titokban minden kollégának ő veszi a legjobb ajándékot!',
      'Azt hiszi, a "kötelező csapatépítő boldogság" mérhető Excelben.',
      'Még szenteste is becsukná az e-mail fiókot... ha tudná a jelszót.'
    , 'Secretly buys the sweetest gifts for the whole team out of pocket!',
      'Believes team holiday joy is measurable on a Q4 pie chart.',
      'Tried to close his laptop on Dec 24 — accidentally reopened Slack.'
    ),
    intro: sp(
      'Szervezd meg a legjobb céges karácsonyt — és kapcsolj ki végre legalább egyszer!',
      'A csapat kimerült. Mit ér több: még egy PowerPoint, vagy egy őszinte szabadnap?',
      'Egy korty égi espresso és meglátod a csodát.'
    , 'Pull off a genuinely heartwarming office party — and finally log off!',
      'The team is fried. Pick: one more PowerPoint, or an actual half-day off?',
      'One sip of Cloud Espresso and your heart grows three sizes.'
    ),
    hint: sp('Vedd fel a kulcskártyát, nézd meg a blokkot és tedd félre a laptopot!', 'Irodaház (blokk + espresso nyom) → Pláza → Zárás!', 'Engedd haza a csapatot korán!', 'Grab the keycard, check the receipt clue, and gift everyone an early finish!', 'Office receipt + Espresso clue → Early finish miracle!', 'Close the laptop. Seriously.'),
    stats: { budget: 180000, sanity: 60, harmony: 66, spirit: 58 },
    unlockedByHint: txt('Feloldva a Karácsony-Menedzser vagy Angyal sztorijában', 'Unlocked via Manager or Angel'),
    startingItem: { id: 'laptop', icon: '💻', name: txt('Céges laptop', 'Work Laptop'), desc: sp('Ideje lecsukni!', '47 olvasatlan levél.', 'Éjjel is sípol.', 'Time to close it!', '47 unread "quick questions."', 'Haunts your dreams.') },
    scene1: {
      id: 'felsobejgli_office', date: txt('Dec 18 · Céges buli', 'Dec 18 · Office Party'),
      tv: sp('Mindenki nevetve cseréli a Secret Santa csomagokat!', 'Végre valaki kikapcsolta a KPI-vetítőt.', 'Az egyik dián egy hatalmas mikulássapka van.', 'Festive laughter across every desk!', 'Finally paused the Q4 forecast slides.', 'Best office mood all year.'),
      ambient: txt('Csörgő bögrék és jókedvű moraj.', 'Clinking mugs and warm chatter.'),
      itemHotspot: { id: 'bss_bonuses', x: 18, y: 74, icon: '✉️', label: txt('Bónusz borítékok', 'Bonus Envelopes'), look: sp('Jó érzés megjutalmazni a szorgos csapatot!', 'Többet ér, mint egy logózott toll.', 'Igazi szívvel írt kártyák!', 'Heartfelt bonuses for the hardworking crew!', 'Infinitely better than a branded stress ball.', 'Actual gratitude in paper form.'), itemId: 'bonus_env', itemName: txt('Bónuszok', 'Bonuses'), itemDesc: sp('Őszinte köszönet!', 'Mindenki örülni fog!', 'Zseniális húzás!', 'Real thanks!', 'Instant morale!', 'Legend move!') },
      clueHotspot: { id: 'bss_receipt', x: 64, y: 65, icon: '🧾', label: txt('Secret Santa blokk', 'Secret Santa Receipt'), shortcutClueId: 'clue_receipt_secret', look: sp('Titokban mindenki kedvencét összeírtad!', 'A csapat sosem fogja elfelejteni.', 'Lebukott a legnagyobb szívű főnök!', 'You secretly tracked everyone’s favorites!', 'Pure kindness behind the spreadsheet.', 'Caught caring in 4K!'), clueId: 'clue_receipt_secret', unlockHero: 'retail', msg: sp('Bónusz harmónia rögzítve!', 'Mindenki hálás!', 'Titkos jóság elismerve!', 'Harmony clue pinned!', 'Whole team grateful!', 'Secret kindness logged!') },
      propHotspot: { id: 'bss_chart', x: 76, y: 40, icon: '📊', label: txt('Q4 Hangulat tábla', 'Q4 Spirit Chart'), look: sp('A görbe az égbe szökött!', 'Történelmi rekord: senki nem ásított.', 'Most már letörölheted a képletet.', 'Spirit chart went vertical!', 'First meeting with zero yawns.', 'Time to retire the pie chart.'), msg: sp('Felrajzoltál egy nagy mosolygós arcot!', 'Legjobb prezentáció valaha!', '10/10 vezető!', 'Drew a giant smiley face!', 'Best deck of the decade!', 'Peak leadership!') },
    },
    scene2: {
      id: 'felsobejgli_mall', date: txt('Dec 22 · Utolsó vásárlás', 'Dec 22 · Gift Run'),
      tv: sp('Zajlik a nagy ünnepi sürgés-forgás.', 'Beálltál a sorba a többiekkel együtt.', 'Égi kávé segít!', 'Cozy mall glow!', 'Waiting in line just like everyone else.', 'Humbled by Checkout 4.'),
      ambient: txt('Csengők és sok színes csomag.', 'Jingles and rustling ribbons.'),
      npcId: 'retail', npcName: txt('Pénztáros Dóra', 'Retail Worker'),
      npcLine: sp('Üdv! Olyan sok szép ajándékot vesz a csapatának!', 'Várjon, adok hozzá díszszalagot ajándékba!', 'Ön az első főnök ma, aki köszönt!', 'Hello! What thoughtful gifts for your team!', 'Here’s a free gold ribbon on the house!', 'First boss today who said "thank you"!'),
      choiceKindLabel: txt('Adj neki is egy nagy köszönetet és bónuszt!', 'Tip warmly & wish her rest!'),
      choiceKindResp: sp('„Köszönöm szépen, feldobta a napomat!”', 'Mosoly a pult mögött!', 'Valódi ünnepi varázs!', '"Thank you, you made my whole week!"', 'Huge smile behind the counter!', 'Pure holiday magic!'),
      choiceSarcLabel: txt('Kérdezd meg, kell-e egy jó Excel tipp!', 'Offer an ironic Excel tip!'),
      choiceSarcResp: sp('Nevetve mondja: „Inkább még egy kávé!”', 'Igaza van!', 'Kávé > makrók!', 'She laughs: "Just coffee, please!"', 'Fair enough!', 'Coffee > macros!'),
      targetHotspot: { id: 'bss_wrap', x: 50, y: 58, icon: '🎁', label: txt('Közös nagy csomag', 'Team Gift Bundle'), look: sp('Kész minden egyes ajándék!', 'Elfelejtetted megnézni a telefonod — micsoda gyógyulás!', 'A legjobb döntés: hazaengedni mindenkit!', 'Every single gift wrapped with care!', 'Haven’t checked email in 3 hours — miracles happen!', 'Best Q4 metric: rested humans.'), msg: sp('A csapat ujjongott, te pedig végre becsuktad a laptopot!', 'Szinergia helyett valódi béke!', 'Boldog főnök, boldog csapat!', 'Team cheered, laptop officially shut!', 'Real peace beats corporate synergy!', 'Iconic boss moment!') },
    },
    scene3: {
      id: 'panel_living', date: txt('Dec 24 · Otthon, offline', 'Dec 24 · Home & Offline'),
      tv: sp('Végre kikapcsolt telefon és meleg fények!', 'Csak a Reszkessetek, betörők! szól.', 'Micsoda csend!', 'Phone off, warm stove on!', 'Just Home Alone and cozy slippers.', 'Pure bliss.'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Első igazán nyugodt karácsonyod évek óta!', 'Kész az értékelés?', 'Tökéletes Q4!', 'First truly peaceful Christmas in years!', 'Ready for your annual review?', 'Best Q4 ever!'),
      finaleLine: sp('Lezártad a gépet és megnyitottad a szíved! Kész vagy?', 'Kiváló ünnepi teljesítmény!', 'Boldog karácsonyt, főnök!', 'Closed the laptop, opened your heart! Ready?', 'Stellar holiday review!', 'Merry Christmas, boss!'),
      finaleBtn: txt('Ünnep üzemmód! (Befejezés)', 'Set out-of-office!'),
    },
    unlockHeroIds: ['retail', 'parent'],
    endingHeartTitle: txt('Hivatalosan: Offline & Boldog', 'Status: Out-of-Office & Happy'),
    endingHeartSummary: sp('A kollégák imádták a kedves meglepetést, te pedig megtanultad: a legjobb eredmény a nyugodt este.', 'Nincs több e-mail januárig! Történelmi rekord.', 'A legemberibb karácsonyi zárás a cég történetében.', 'Everyone adored the gifts, and you learned the best KPI is a quiet evening.', 'Zero emails till January — historic record!', 'Warmest year-end review in company history.'),
    endingHeartEpilogue: sp('Próbáld ki a többi szomszéd sztoriját!', 'Új szálak nyíltak!', 'Boldog ünnepeket!', 'Explore the rest of Alsóbejgli!', 'More crossings open!', 'Happy holidays!'),
    endingBejgliNote: sp('Köszönöm, hogy nem KPI-ként tekintettél rám.', 'Mindenkinek jutott egy szelet!', 'Nagyon jó fej vagy!', 'Thanks for not measuring my crack in charts.', 'Everyone got a slice!', 'Surprisingly wholesome boss!'),
    endingChaosTitle: txt('Vészhelyzeti Zokni-Mergelés', 'Emergency Sock Merger'),
    endingChaosSummary: sp('Két céges csomag összekeveredett — de mindenki imádta!', 'Tökéletes nevetés!', 'Q4: zseniális!', 'Two Secret Santa boxes got swapped — everyone laughed harder!', 'Best party ever!', 'Hilarious Q4!'),
  }),

  buildHero({
    id: 'ledneighbor', order: 11, town: 'alsobejgli', accentColor: '#2998b8',
    names: {
      realistic: txt('Fényes Zoltán', 'Zoltán Fényes'),
      pun: txt('Lumen Lajos', 'Watt-son Wally'),
      role: txt('A LED-Fanatikus Szomszéd', 'The LED-Fanatic Neighbor'),
      english: txt('Zoltán (48,000 LEDs)', 'Zoltán (48,000 LEDs)'),
    },
    tagline: sp(
      'Mindennap azért dolgozik, hogy a főtér az egész környéket mosolyra derítse!',
      'Alsóbejgli hivatalos bajnoka a Felsőbejgli elleni fény-párbajban.',
      'A műholdképek szerint a háza önálló csillagkép.'
    , 'Dedicated to making the whole town smile with sparkling lights!',
      'Alsóbejgli’s reigning champion in the Great Tree & Light Feud.',
      'Visible from orbit. Technically lowers midnight darkness by 80%.'
    ),
    intro: sp(
      'Állítsd be a legszebb fényjátékot, és bizonyítsd be: a szeretet fényesebb, mint Felsőbejgli arany fája!',
      '48 000 LED és egyetlen kissé fáradt biztosíték. Sok sikert!',
      'Ne nyomd ki az egész utca áramát dec 31-ig!'
    , 'Wire up the ultimate holiday light show without tripping the block breaker!',
      '48,000 LEDs vs. one brave 1982 circuit breaker. Game on!',
      'Prove Alsóbejgli shines brighter than posh Felsőbejgli!'
    ),
    hint: sp('Vedd fel a szigetelőszalagot, nézd meg a biztosítékot és találkozz DIY Apukával!', 'Főtér (szalag + biztosíték nyom) → Lépcsőház (Apuka) → Fényes finálé!', 'Közös erővel biztonságos elosztót építhettek!', 'Grab the tape, check the breaker note, then team up with DIY Dad!', 'Tape + Breaker clue → Dad splitter → Blinding victory!', 'Safe lumens save Christmas!'),
    stats: { budget: 40000, sanity: 76, harmony: 74, spirit: 92 },
    unlockedByHint: txt('Feloldva Cirmi vagy Tini sztorijában', 'Unlocked via Cirmi or Teen'),
    startingItem: { id: 'wattmeter', icon: '⚡', name: txt('Villanyóra-tükör', 'Pocket Wattmeter'), desc: sp('Szépen világít zölddel!', 'Ha piros, gyorsan pislogj!', 'Néha halkan sír.', 'Glowing green!', 'If red, blink slowly!', 'Audibly sighs at dusk.') },
    scene1: {
      id: 'alsobejgli_square', date: txt('Dec 20 · Fénypróba', 'Dec 20 · Lumen Test'),
      tv: sp('Még a hó is szivárványszínben csillog!', 'A szomszéd kutyák napszemüveget kértek.', 'Felsőbejgli polgármestere épp hunyorog.', 'Snowflakes sparkle like diamonds!', 'Even the owls are wearing shades.', 'Felsőbejgli is squinting in envy.'),
      ambient: txt('Halk zúgás és boldog nevetés.', 'Warm hum and cheerful laughter.'),
      itemHotspot: { id: 'led_tape', x: 64, y: 66, icon: '🔌', label: txt('Háromfázisú elosztó', 'Heavy-Duty Splitter'), look: sp('Biztonságos ünnepi elosztó!', 'Minden füzér biztonságban!', 'Egy mérnöki álom.', 'Safe holiday power splitter!', 'Protects the whole street!', 'Engineer approved.'), itemId: 'safe_splitter', itemName: txt('Elosztó', 'Safe Splitter'), itemDesc: sp('Szikramentes!', 'Biztosíték-barát!', 'Mesteri darab!', 'Spark-free!', 'Breaker-friendly!', 'Legendary!') },
      clueHotspot: { id: 'led_breaker_clue', x: 82, y: 48, icon: '💡', label: txt('Biztosíték-cetli', 'Breaker Box Note'), shortcutClueId: 'clue_fuse_hero', look: sp('A 4-es kapcsoló tökéletesen elbírja!', 'Apukával együtt megépítettétek a legendás elosztót.', 'Felsőbejgli reszkessen!', 'Circuit #4 holds steady!', 'Co-engineered with DIY Dad!', 'Felsőbejgli, weep!'), clueId: 'clue_fuse_hero', unlockHero: 'diydad', msg: sp('Háromfázisú csoda rögzítve!', 'Közös siker!', 'Bónusz: fele annyi káosz!', 'Three-phase clue pinned!', 'Safe power logged!', 'Half chaos unlocked!') },
      propHotspot: { id: 'led_santa', x: 86, y: 28, icon: '🎅', label: txt('Felfújható Mikulás', 'Rooftop Inflatable'), look: sp('Vidáman integet a tetőről!', 'Szélben kicsit táncol.', 'Az utca kedvence!', 'Waves cheerfully from the roof!', 'Dances proudly in the breeze.', 'Local mascot.'), msg: sp('Minden gyerek visszainteget!', 'Cuki!', 'Felsőbejgli nem bírja tartani a lépést!', 'Kids wave right back!', 'Adorable!', 'Undefeated mascot!') },
    },
    scene2: {
      id: 'panel_staircase', date: txt('Dec 23 · Közös szerelés', 'Dec 23 · Stairwell Sync'),
      tv: sp('Még a lépcsőházban is csillagok ragyognak.', 'A faliújságra most végre dicséret került.', 'Mindenki várja a gombnyomást!', 'Stars glow softly down the stairwell.', 'Noticeboard actually has a thank-you note!', 'Countdown to switch-on!'),
      ambient: txt('Halk zúgás és izgatott moraj.', 'Gentle hum and neighborhood hype.'),
      npcId: 'diydad', npcName: txt('DIY Apuka', 'DIY Dad'),
      npcLine: sp('Na Zoli, mehet a főpróba?', 'A biztonsági elosztó kész — csak a jószívű gombnyomás hiányzik!', 'Felsőbejgli még nem tudja, mi vár rá!', 'Ready for the grand test, Zoli?', 'Safety splitter wired — ready to shine?', 'Felsőbejgli isn’t ready for this warmth!'),
      choiceKindLabel: txt('Kapcsoljátok fel együtt — mindenkiért!', 'Flip the switch together!'),
      choiceKindResp: sp('„Húúú!!” — csodálatos fényár!', 'Meleg, arany, tökéletes!', 'Minden ablakból taps!', '"WOOOW!" — warm golden glow!', 'Cozy, safe, magnificent!', 'Applause from every balcony!'),
      choiceSarcLabel: txt('Csak 99%-ra tekerd — hagyj esélyt a Holdnak!', 'Set to 99% to spare the Moon!'),
      choiceSarcResp: sp('„Nagylelkű bajnok!”', 'A Hold hálásan biccent.', 'Tökéletes fény!', '"Generous champion!"', 'The Moon sends thanks.', 'Flawless glow!'),
      targetHotspot: { id: 'led_switch', x: 76, y: 58, icon: '✨', label: txt('Főkapcsoló', 'Master Switch'), look: sp('Készen áll a nagy pillanatra!', 'Katt — és indul a varázs!', 'Ne csapja le… ne csapja le…', 'Ready for the magic moment!', 'Click — and sparkle!', 'Hold your breath!'), msg: sp('Gyönyörű! Az egész város egyként mosolygott!', 'Felsőbejgli is átjött megnézni — békét kötöttek!', 'Arany győzelem!', 'Pure wonder! Even Felsőbejgli came to admire!', 'Peace forged in warm lumens!', 'Legendary light show!') },
    },
    scene3: {
      id: 'alsobejgli_square', date: txt('Dec 24 · Fényár', 'Dec 24 · Glow Night'),
      tv: sp('Mindenki a főtéren gyönyörködik!', 'A legbékésebb rivalizálás a világon!', 'Még az űrhajósok is integetnek!', 'Everyone gathered on the snowy square!', 'Warmest rivalry on earth!', 'Astronauts waved back!'),
      finaleLabel: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
      finaleLook: sp('Ő is arany fényben fürdik!', 'Kész a zárás?', '48 000 mosoly!', 'Basking in warm golden glow!', 'Ready for your scorecard?', '48,000 smiles!'),
      finaleLine: sp('Bebizonyítottad: Alsóbejgli fénye a szívekből jön!', 'Kész vagy?', 'Katt!', 'Proved Alsóbejgli shines straight from the heart!', 'Ready to finish?', 'Sparkle!'),
      finaleBtn: txt('Fényeket fel! (Befejezés)', 'Keep shining bright!'),
    },
    unlockHeroIds: ['diydad', 'palinkauncle'],
    endingHeartTitle: txt('Alsóbejgli Csillaga', 'Star of Alsóbejgli'),
    endingHeartSummary: sp('Még Felsőbejgli lakói is átsétáltak csodálni — és együtt ittak meleg teát a főtéren.', 'Nulla lecsapott biztosíték, 48 000 boldog LED!', 'Az igazi győztes a közösség.', 'Even Felsőbejgli’s residents walked over to admire it over warm cocoa.', 'Zero tripped breakers, 48,000 happy bulbs!', 'Community won the feud.'),
    endingHeartEpilogue: sp('DIY Apuka és Nagybácsi sztorija vár!', 'Még több nevetés a Táblán!', 'Következő!', 'DIY Dad and Uncle await!', 'More stories open!', 'Onward!'),
    endingBejgliNote: sp('Végre valaki szépen megvilágította a celofánomat!', 'Nagyon menő vagy!', 'Köszi a fényt!', 'Best lighting my wrapper has ever had!', 'Bright and kind!', 'Thanks, sparky!'),
    endingChaosTitle: txt('Mini Szilveszteri Sötétség', 'Preview Blackout'),
    endingChaosSummary: sp('Két másodpercre elment az áram — és mindenki felkapta a csillagszórót!', 'Pont olyan volt, mint az Igazi Befejezés főpróbája!', 'Imádták!', 'Power blinked for two seconds — everyone cheered and lit sparklers!', 'Foreshadowing at its finest!', 'Cozy chaos!'),
  }),
];
