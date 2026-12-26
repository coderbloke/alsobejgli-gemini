import type { HeroDef } from '../../types/game';
import { defaultSoftFails, sp, txt } from './helpers';

export const GROUP_1_HEROES: HeroDef[] = [
  // #1: CHRISTMAS MANAGER (STARTER) -> unlocks parent, boss, diydad
  {
    id: 'manager',
    order: 1,
    isStarter: true,
    town: 'alsobejgli',
    accentColor: '#e08b3e',
    names: {
      realistic: txt('Szabó Anna', 'Anna Szabó'),
      pun: txt('Projekt Beáta', 'Beatrice Deadline'),
      role: txt('A Karácsony-Menedzser', 'The Christmas Manager'),
      english: txt('Hannah Planner', 'Hannah Planner'),
    },
    tagline: sp(
      'Első alkalommal szervezi meg az egész család ünnepét — lelkes táblázatokkal!',
      'Harmincas, aki azt hitte, egy Excel-tábla legyőzi a magyar karácsonyt.',
      'Kávén, öntapadós cetlin és halk sikolyon él november 15. óta.',
      'Hosting the entire family holiday for the very first time — with color-coded charm!',
      'A 30-something who foolishly believed a spreadsheet could defeat a Hungarian Christmas.',
      'Surviving on espresso, sticky notes, and silent bathroom screaming since Nov 15.'
    ),
    intro: sp(
      'Ma kezdődik a nagy ünnepi szervezés! Állítsd egyenesbe a fát, szerezz ajándékot, és gondoskodj a fürdőkádban lakó vendégről!',
      'Gratulálunk, te lettél a "Default Karácsony-Szervező". A fa dől, a főnök Secret Santát akar, a ponty meg gyanúsan néz.',
      'Mindenki azt mondta: "úgysem kell nagy felhajtás", majd 18 fővel és 4 diétával jelentkeztek be. Indul a szívás — bocs, ünnep.',
      'Your first time coordinating the whole family Christmas! Straighten the tree, wrap the gifts, and look after your cheerful bathtub carp.',
      'Congrats, you have been promoted to Default Holiday Manager. The tree leans, the office wants Secret Santa, and the carp owns the bathroom.',
      'Everyone promised "let’s keep it chill this year," then RSVPed with 18 opinions and zero groceries. Begin the festive panic.'
    ),
    hint: sp(
      'Nézd meg a fát és a fürdőszoba ajtaját, aztán vedd fel a fűrészt és az éket!',
      'A nappaliban vedd fel a fűrészt + faéket, kombináld őket, majd irány az Irodaház és a Főtér!',
      'Fűrész + Ék = Egyenes fa. Szerezz szaloncukrot a főtéren, és nézd meg a blokkot az irodában a bónusz nyomért!',
      'Grab the handsaw and wooden wedge in the living room, combine them for the tree, then visit the Office and Town Square!',
      'Combine Saw + Wedge on the crooked tree. Check the office copier receipt to unlock a spicy neighborhood clue!',
      'Stop staring at the cracked bejgli. Combine Saw + Wedge, rescue the carp’s dignity, and expose the Secret Santa scam.'
    ),
    startingStats: { budget: 65000, sanity: 82, harmony: 75, spirit: 68 },
    startingItems: ['spreadsheet'],
    startingSceneId: 'panel_living',
    unlockedByHint: txt('Kezdettől elérhető', 'Unlocked from the start'),
    checklist: [
      { id: 'm_tree', label: txt('Egyenesítsd ki a karácsonyfát', 'Straighten the leaning tree'), doneFlag: 'mgr_tree_fixed' },
      { id: 'm_carp', label: txt('Barátkozz meg a kádas ponttyal', 'Make peace with the bathtub carp'), doneFlag: 'mgr_carp_safe' },
      { id: 'm_office', label: txt('Tégy rendet az irodai Secret Santán', 'Fix the office Secret Santa crisis'), doneFlag: 'mgr_office_done' },
      { id: 'm_square', label: txt('Szerezz bejglit a főtéren / döntsd el a zárást', 'Finish prep at Alsóbejgli Square'), doneFlag: 'mgr_square_done' },
    ],
    items: {
      spreadsheet: {
        id: 'spreadsheet', icon: '📊',
        name: txt('Ünnepi Excel-tábla', 'Holiday Excel Printout'),
        description: sp(
          'Szépen kiszínezett lista, mindenki kedvencével!',
          '47 fül, köztük a "Bejgli_repedes_valoszinuseg_v9_FINAL".',
          'Már 14%-kal csökkentette a barátaid számát, de milyen szép betűtípus!',
          'A lovingly color-coded list with everyone’s favorite treats!',
          '47 tabs, including "Carp_Logistics_FINAL_v9_REAL.xlsx".',
          'Scientifically proven to turn cozy traditions into a consulting deck.'
        ),
      },
      handsaw: {
        id: 'handsaw', icon: '🪚',
        name: txt('Rozsdás fűrész', 'Trusted Handsaw'),
        description: sp(
          'Apuka régi fűrésze — a fa faragásához tökéletes!',
          'Az egyetlen eszköz, amit évente egyszer, december 24-én keresünk 40 percig.',
          'Fűrészeld bele az ünnepbe a lelked — vigyázz a szőnyegre!',
          'Dad’s reliable saw — just the thing for a snug tree stand!',
          'Found only once a year, after 40 minutes of blaming whoever moved the toolbox.',
          'The official musical instrument of Central European Christmas Eve.'
        ),
      },
      wedge: {
        id: 'wedge', icon: '🪵',
        name: txt('Faék', 'Wooden Wedge'),
        description: sp(
          'Kicsi ék, ami stabilan tartja a szép fenyőt.',
          'Ősi magyar mérnöki technológia: "még egy ütés és jó lesz".',
          'Kettővel több ilyen, és a fa már csak 12 fokban dől a kanapé felé.',
          'A sturdy wooden shim to keep the pine standing tall.',
          'Ancient Hungarian civil engineering: "one more tap and it’s basically laser-level."',
          'Pairs dangerously well with confidence and zero carpentry training.'
        ),
      },
      perfect_wedge: {
        id: 'perfect_wedge', icon: '📐',
        name: txt('4,2 cm-es szuperék', '4.2 cm Master Wedge'),
        description: sp(
          'Gyönyörűen lefaragott ék — a fa imádni fogja!',
          'Mérnöki remekmű, amire még DIY Apuka is könnybe lábadna.',
          'Ha ezt eladnád Felsőbejgliben, 18 000 Ft lenne "kézműves rusztikus faként".',
          'Precision-trimmed wedge — the tree will stand proud till New Year’s!',
          'A masterpiece that would make DIY Dad weep softly into his mustache.',
          'In Felsőbejgli Mall they would slap a bow on this and charge €45.'
        ),
      },
      gold_socks: {
        id: 'gold_socks', icon: '🧦',
        name: txt('Csillogó arany zokni', 'Glitter Gold Socks'),
        description: sp(
          'Puha, meleg és nagyon ünnepi ajándék!',
          'A Secret Santa örök klasszikusa — senki nem utálja, senki nem kéri.',
          'A munkahelyi szeretet hivatalos pénzneme.',
          'Warm, sparkling, and unmistakably festive!',
          'The universal currency of awkward Secret Santa exchanges.',
          'Says "I respect you exactly 3,000 Forints’ worth."'
        ),
      },
      warm_tea: {
        id: 'warm_tea', icon: '🍵',
        name: txt('Fahéjas termosz', 'Spiced Tea Thermos'),
        description: sp(
          'Forró, illatos tea — bárkinek jókedvet ad!',
          'A nyugalom folyékony formája egy piros termoszban.',
          'Egy korty, és nem válaszolsz csípősen a családi csoportchatben.',
          'Steaming cinnamon tea that brightens any chilly afternoon!',
          'Liquid patience sealed in a retro red thermos.',
          'Prevents at least three unnecessary replies in the family group chat.'
        ),
      },
    },
    combines: [
      {
        itemA: 'handsaw', itemB: 'wedge', resultId: 'perfect_wedge', consumeInputs: true,
        message: sp(
          'Ügyes faragás! Kész a tökéletes 4,2 cm-es ék a fához!',
          'Kiszórtad a fél szőnyegre a forgácsot, de megszületett a 4,2 cm-es csodaék!',
          'Forgács mindenhol, macska felháborodva — de az ék olyan precíz, hogy NASA-engedélyt érdemel!',
          'Clean carving! You shaped the exact 4.2 cm master wedge for the tree stand!',
          'Sawdust now owns the rug forever, yet behold: the legendary 4.2 cm wedge!',
          'Zero safety goggles, maximum sawdust, 10/10 structural confidence.'
        ),
        delta: { spirit: 8, score: 120, chaos: 10 },
        unlockClueId: 'clue_saw_recipe',
      },
    ],
    scenes: {
      panel_living: {
        sceneId: 'panel_living',
        dateLabel: txt('Nov 28 · Nappali káosz', 'Nov 28 · Living Room Prep'),
        tvGag: sp(
          'A TV-ben a Reszkessetek, betörők! megy — Kevin épp díszíti a fát.',
          'A háttérben ismét Kevin küzd a betörőkkel. Senki nem merte elkapcsolni.',
          'A TV akkor is a Reszkessetek, betörők!-et adja, ha kihúzod a konnektorból.',
          'Home Alone plays cheerfully on TV — Kevin is decorating the tree!',
          'Home Alone is on again. Nobody in Hungary remembers how to change the channel.',
          'Statistically, Kevin has now broken more ankles than icy sidewalks.'
        ),
        ambientText: txt('Meleg cserépkályha és tűlevél illat.', 'Warm tiled stove and pine needles.'),
        exits: ['felsobejgli_office', 'alsobejgli_square', 'panel_staircase'],
        hotspots: [
          {
            id: 'mgr_tree', x: 34, y: 46, w: 18, h: 32, icon: '🎄', label: txt('Ferde fenyőfa', 'Leaning Pine Tree'),
            defaultVerb: 'USE',
            look: sp(
              'Kicsit balra dől, de gyönyörűen illatos! Egy kis ék kiegyenesítené.',
              '42 fokos szögben készül menekülni a nappaliból. Fűrész + ék segítene.',
              'A Pisai ferde torony sírva kérne tőle tanácsot.',
              'Leaning a little left, smelling wonderfully like forest! A wedge will fix it.',
              'Currently angled at 42 degrees toward freedom. Needs Saw + Wedge.',
              'The Leaning Tower of Pisa is filing a copyright claim.'
            ),
            useItemId: 'perfect_wedge', useItemConsume: true,
            useItemSetFlag: 'mgr_tree_fixed', useItemUnlockHeroId: 'diydad',
            useItemUnlockClueId: 'clue_saw_recipe',
            useItemDelta: { spirit: 18, sanity: 10, score: 250, karma: 6 },
            useItemMessage: sp(
              'Patt! A fa tökéletesen egyenesen áll! DIY Apuka biztosan büszke lenne!',
              'Egy koppintás, nulla összeomlás! A fa egyenes — a szomszédok megdöbbentek.',
              'Történelmi pillanat! A fa egyenes. A forgács viszont júliusig itt marad.',
              'Click! The pine stands razor-straight! DIY Dad would be proud (and unlocked!).',
              'One tap, zero disasters! The tree is straight — neighbors whisper in awe.',
              'Miracle achieved: vertical pine. Downside: your rug is now 30% lumber.'
            ),
            shortcutClueId: 'clue_saw_recipe', shortcutSetFlag: 'mgr_tree_fixed',
            shortcutDelta: { spirit: 15, sanity: 15, score: 200 },
            shortcutMessage: sp(
              'A piros fonalas vázlat alapján elsőre kiegyenesítetted a fát!',
              'A parafatábla vázlata megmentette a derekadat — 3 másodperc alatt kész!',
              'Cheater? Nem, "projektoptimalizálás". A fa egyenes!'
            , 'Using your Corkboard sketch, you nailed the angle on the very first try!',
              'Corkboard wisdom saved your lower back — straight in 3 seconds!',
              'Call it cheating, I call it peak project management. Tree: vertical!'),
            interactAchievementId: 'tree_straight',
          },
          {
            id: 'mgr_saw', x: 35, y: 74, w: 9, h: 12, icon: '🪚', label: txt('Fűrész', 'Handsaw'),
            defaultVerb: 'PICKUP', pickupItemId: 'handsaw', pickupOnce: true,
            hiddenWhenFlag: 'got_mgr_saw',
            look: sp('Egy klasszikus családi fűrész.', 'A régi jó fűrész, amihez még nincs biztosításod.', 'Az évi egyszer használt relikvia.', 'A trusty classic handsaw.', 'Used once every December, feared all year.', 'The ceremonial weapon of tree-stand diplomacy.'),
            pickupMessage: sp('Felvetted a fűrészt!', 'Fűrész a zsebedben. Biztonságos!', 'Megszerezted a fűrészt. Próbáld meg nem használni a lábadon.', 'Picked up the handsaw!', 'Handsaw pocketed. Completely normal.', 'Saw acquired. Zero insurance implied.'),
            interactSetFlag: 'got_mgr_saw',
          },
          {
            id: 'mgr_wedge', x: 46, y: 70, w: 8, h: 10, icon: '🪵', label: txt('Faék', 'Wooden Wedge'),
            defaultVerb: 'PICKUP', pickupItemId: 'wedge', pickupOnce: true,
            hiddenWhenFlag: 'got_mgr_wedge',
            look: sp('Egy aranyos kis fadarab éknek.', 'Fűrészeld méretre, és mehet a talpba!', 'Egy szilánkos reménydarab.', 'A handy wooden wedge.', 'Combine with the saw for engineering glory.', 'Tiny chunk of wood carrying the whole holiday’s balance.'),
            pickupMessage: sp('Felvetted a faéket! Kombináld a fűrésszel!', 'Ék elrakva! Keresd a fűrészt is!', 'Ék megszerezve! Combine: Fűrész + Ék.', 'Picked up the wedge! Try combining it with the saw!', 'Wedge pocketed! Pair it with the saw.', 'Wedge secured. Time to play carpenter.'),
            interactSetFlag: 'got_mgr_wedge',
          },
          {
            id: 'mgr_carp', x: 87, y: 60, w: 12, h: 24, icon: '🐟', label: txt('Fürdőkádas ponty', 'Bathtub Carp'),
            isCharacter: true, dialogueId: 'dlg_mgr_carp',
            look: sp(
              'A kis ponty vidáman buborékol a kádban. Megígértük, hogy biztonságban lesz!',
              'Báró Ponty elfoglalta a fürdőszobát. Bérleti díjat még nem fizetett.',
              'A ponty pontosan tudja, hogy te sem akarsz még hajat mosni.',
              'The cheerful carp is blowing gentle bubbles in the tub — a safe holiday guest!',
              'Lord Carp has annexed the bathroom. Has not paid a single forint of rent.',
              'That fish just locked eyes with you and whispered "tomorrow, we shower at your mom’s."'
            ),
          },
          {
            id: 'mgr_uncle_npc', x: 64, y: 50, w: 12, h: 28, icon: '🧓', label: txt('Morcos rokon', 'Grumpy Relative'),
            isCharacter: true, portrait: 'grumpyuncle', dialogueId: 'dlg_mgr_uncle',
            look: sp(
              'Kicsit komoran ül a kályha mellett, de meleg teára biztosan elmosolyodik.',
              'Csendben méri fel a fenyő dőlésszögét és a bejgli repedésének mélységét.',
              'Már három perce nem kritizált semmit — aggasztó.',
              'Sitting quietly by the tiled stove; a warm chat might brighten him right up!',
              'Silently grading your tree angle and bejgli crack on an Olympic scale.',
              'Has not sighed in ninety seconds. Check if he’s plotting something wholesome.'
            ),
          },
        ],
      },
      felsobejgli_office: {
        sceneId: 'felsobejgli_office',
        dateLabel: txt('Dec 6 · Irodai Secret Santa', 'Dec 6 · Office Secret Santa'),
        tvGag: sp('A céges monitoron is hópelyhek és egy mini Reszkessetek, betörők! klip megy.', 'A prezentáció közepén valaki megnyitotta a Reszkessetek, betörők! mémgyűjteményt.', 'A HR letiltott minden karácsonyi dalt kivéve azt az egyet.', 'Cute snowflakes screensaver on every monitor!', 'Someone snuck Home Alone clips into the Q4 deck.', 'HR insists mandatory joy begins at 15:00 sharp.'),
        ambientText: txt('Nyomtatózúgás és száraz pogácsa illat.', 'Printer hum and slightly dry pogácsa.'),
        exits: ['panel_living', 'alsobejgli_square'],
        hotspots: [
          {
            id: 'mgr_ss_box', x: 18, y: 74, w: 16, h: 18, icon: '🎁', label: txt('Secret Santa doboz', 'Secret Santa Box'),
            defaultVerb: 'OPEN',
            look: sp('Színes ajándékdobozok — egy arany zokni hiányzik valakinek!', 'Egy doboz tele bögrékkel és azonosítatlan gyertyákkal.', '80%-ban továbbadott tusfürdő szett 2022-ből.', 'Colorful gift box — looks like someone needs the glitter socks!', 'A box of panic-bought mugs and regifted candles.', '80% scented candles nobody remembers buying.'),
            pickupItemId: 'gold_socks', pickupOnce: true, hiddenWhenFlag: 'got_mgr_socks',
            pickupMessage: sp('Találtál egy pár csillogó arany zoknit a csomagban!', 'Megszerezted a Secret Santa jolly jokert: arany zokni!', 'Arany zokni! Ezzel még egy sárkányt is lekenyerezel.', 'Found shiny gold glitter socks inside!', 'Looted the ultimate Secret Santa wildcard: glitter socks!', 'Glitter socks acquired. Corporate diplomacy unlocked.'),
            interactSetFlag: 'got_mgr_socks',
          },
          {
            id: 'mgr_receipt', x: 64, y: 65, w: 10, h: 14, icon: '🧾', label: txt('Elrejtett blokk', 'Hidden Receipt'),
            defaultVerb: 'LOOK',
            look: sp('A fénymásolónál egy blokk: a főnök titokban fizette az ajándékokat!', 'A főnök saját zsebből vett arany zoknit mindenkinek — cuki!', 'Várjunk csak... a főnöknek van szíve?! Ez felkerül a Titkok Táblájára!', 'A receipt shows the boss secretly paid for everyone’s gifts out of pocket!', 'Plot twist: the workaholic boss bought those glitter socks personally.', 'Breaking scandal: the boss is secretly a massive softie. Pinned to Corkboard!'),
            interactSetFlag: 'mgr_saw_receipt',
            interactUnlockClueId: 'clue_receipt_secret',
            interactUnlockHeroId: 'boss',
            interactDelta: { spirit: 12, karma: 8, score: 180 },
            interactMessage: sp('Nyom rögzítve a Titkok Tábláján! A Főnök története feloldva!', 'Piros fonál berakva! Most már a Főnök bőrébe is bújhatsz!', 'Titok kiderítve: Főnök feloldva + bónusz harmónia!', 'Clue pinned to the Secrets Board! The Workaholic Boss is now unlocked!', 'Red string added! You unlocked the Workaholic Boss storyline!', 'Exposed their secret kindness! Boss hero unlocked + Corkboard clue!'),
          },
          {
            id: 'mgr_boss_desk', x: 76, y: 44, w: 16, h: 24, icon: '🧑‍💼', label: txt('Főnök / Pódium', 'Boss Podium'),
            isCharacter: true, portrait: 'boss', dialogueId: 'dlg_mgr_boss',
            look: sp('Q4 Ünnepi Hangulat grafikont rajzolgat.', 'Excel-táblán méri a "családiasság" megtérülését.', 'Szerinte a fahéj "szinergikus aroma".', 'Drawing a cheerful Q4 Holiday Spirit chart!', 'Measuring team joy in pie charts.', 'Believes cinnamon is a "synergistic Q4 deliverable."'),
          },
        ],
      },
      panel_staircase: {
        sceneId: 'panel_staircase',
        dateLabel: txt('Dec 12 · Lépcsőház', 'Dec 12 · Panel Staircase'),
        tvGag: sp('A lift mellett halk karácsonyi zene szól.', 'Valaki cetlit írt: "Aki elviszi a muskátlit, annak nem lesz havazás."', 'Faliújság dráma: "A 3. emeletről valaki túl hangosan csomagol!"', 'Gentle bells echo near the vintage elevator.', 'Noticeboard says: "Stop wrapping gifts loudly after 9 PM!"', 'Peak panel-block thriller: who moved the doormat by 4 cm?'),
        ambientText: txt('Visszhangos lépcsők és fűtéscső-kopogás.', 'Echoing stairs and radiator clanks.'),
        exits: ['panel_living', 'alsobejgli_square'],
        hotspots: [
          {
            id: 'mgr_mat_key', x: 82, y: 74, w: 12, h: 14, icon: '🔑', label: txt('Lábtörlő', 'Doormat'),
            defaultVerb: 'LOOK',
            look: sp('A csizma mögött egy pótkulcs csillog! Micsoda praktikus ötlet!', 'Aha! A 14-es lakás pótkulcsa! Ez jól jön majd a kimerült szülőnek.', 'Ha betörő lennék, imádnám ezt a lépcsőházat.', 'A spare key hides behind the left boot — super handy!', 'Found Flat 14’s spare key! The Exhausted Parent will love this clue.', 'Peak security: taped behind a boot since 1998. Clued & unlocked!'),
            interactSetFlag: 'mgr_found_key',
            interactUnlockClueId: 'clue_spare_key',
            interactUnlockHeroId: 'parent',
            interactDelta: { karma: 5, score: 150 },
            interactMessage: sp('Megtaláltad a pótkulcs titkát! A Kimerült Szülő feloldva!', 'Piros fonál a táblán! Feloldva: A Kimerült Szülő!', 'Kulcs-titok rögzítve! Kimerült Szülő feloldva!', 'Spare key clue pinned! Exhausted Parent hero unlocked!', 'Red string connected! Exhausted Parent unlocked!', 'Key logged on the board! Unlocked: Exhausted Parent.'),
          },
          {
            id: 'mgr_thermos_spot', x: 18, y: 50, w: 10, h: 14, icon: '🍵', label: txt('Ablakpárkány tea', 'Window Thermos'),
            defaultVerb: 'PICKUP', pickupItemId: 'warm_tea', pickupOnce: true, hiddenWhenFlag: 'got_mgr_tea',
            look: sp('Egy meleg fahéjas teát hagytak itt a szomszédok.', 'Valaki kedves volt — ritualisztikusan megmenti a délutánod.', 'Ingyen tea egy panelben? Ez csoda.', 'Neighbors left a fresh thermos of cinnamon tea.', 'Someone chose kindness today. Drink up.', 'Free spiced tea in a panel block. Miracles exist.'),
            pickupMessage: sp('Felvetted a fahéjas termoszt!', 'Termosz bezsebelve!', 'Szuper! Ez majd megnyugtatja a rokonokat.', 'Picked up the spiced tea thermos!', 'Thermos acquired!', 'Warmth obtained. Great for family peace.'),
            interactSetFlag: 'got_mgr_tea',
          },
        ],
      },
      alsobejgli_square: {
        sceneId: 'alsobejgli_square',
        dateLabel: txt('Dec 24 · Alsóbejgli főtér', 'Dec 24 · Alsóbejgli Square'),
        tvGag: sp('A kocsma kirakatában vidáman villog a TV — igen, ugyanaz a film.', 'A Arany Bejgli pub ablakából kiszűrődik Kevin sikolya.', 'A falu főterén két kutya is tudja már a Reszkessetek, betörők! szövegét.', 'Kevin’s antics shine warmly from the pub window!', 'You can hear Home Alone echoing out of the Arany Bejgli Pub.', 'Even the stray pigeon has memorized Joe Pesci’s lines.'),
        ambientText: txt('Ropogó hó, fenyőillat és vakító szomszéd LED-ek.', 'Crunching snow, pine scent, and blinding LEDs.'),
        exits: ['panel_living', 'felsobejgli_office', 'panel_staircase'],
        hotspots: [
          {
            id: 'mgr_bejgli_finish', x: 46, y: 58, w: 18, h: 22, icon: '🥐', label: txt('Elátkozott Bejgli (Zárás)', 'Cursed Bejgli (Finale)'),
            isCharacter: true, portrait: 'bejgli', dialogueId: 'dlg_mgr_finale',
            look: sp('Itt az idő összegezni az első karácsonyi menedzselést!', 'A Bejgli ítéletre vár — kész vagy lezárni ezt a fejezetet?', '2019 óta várja, hogy valaki legalább megkérdezze, hogy van.', 'Time to wrap up your first holiday hosting season!', 'The Bejgli awaits your final decision. Ready for the ending?', 'Been waiting since 2019 to judge your spreadsheet.'),
          },
          {
            id: 'mgr_led_glare', x: 84, y: 46, w: 15, h: 28, icon: '💡', label: txt('48 000 LED ház', '48,000 LED House'),
            defaultVerb: 'LOOK',
            look: sp('Milyen ragyogó ünnepi pompa!', 'Látod? Innen nappali világosság van éjjel is!', 'A Nemzetközi Űrállomás épp lekapcsoltatni próbálja.', 'So delightfully bright and festive!', 'No flashlights needed within three kilometers.', 'NASA just called to complain about glare.'),
            interactDelta: { spirit: 5, chaos: 5 },
          },
        ],
      },
    },
    dialogues: {
      dlg_mgr_carp: {
        id: 'dlg_mgr_carp', speaker: 'npc', speakerName: txt('Fürdőkádas ponty', 'Bathtub Carp'),
        text: sp(
          'Blubb! Szia! Örülök, hogy meleg a víz. Megígéred, hogy ünnep után visszavisztek a tóba?',
          'Blubb. Nem akarok beavatkozni, de ez a kád jobb, mint a pesti albérletem.',
          'Blubb. Ha a bácsikámról szóló receptet említed, eldugítom a lefolyót.'
        , 'Blub! Cozy tub! Promise to release me gently into the lake after Christmas?',
          'Blub. Nice acoustics in here. Way better than my last landlord.',
          'Blub. Mention soup once and I am flooding the hallway.'
        ),
        choices: [
          {
            id: 'c_carp_kind', label: txt('Megígérem! Biztonságban leszel, barátom!', 'Promise! You’re a safe guest, buddy!'),
            isKindness: true, setFlag: 'mgr_carp_safe', unlockClueId: 'clue_carp_peace',
            achievementId: 'carp_friend',
            delta: { karma: 15, harmony: 10, spirit: 12, score: 220 },
            response: sp('Boldog buborékok! A ponty-békeszerződés felkerült a táblára!', 'A ponty biccentett. +15 karma, és a lefolyó is tiszta marad!', 'Megköttetett a szent szövetség! A hal elenged téged zuhanyozni.', 'Happy bubbles! Carp Peace Treaty pinned to your Secrets Board!', 'The carp gives you a dignified fin salute. +15 karma!', 'Peace in our time. The bathroom is temporarily yours again.'),
          },
          {
            id: 'c_carp_tea', label: txt('Kérsz egy kis meleg teát? (Viccből)', 'Offer a polite drop of cinnamon tea'),
            setFlag: 'mgr_carp_safe', delta: { karma: 8, sanity: 6, score: 120 },
            response: sp('Köszöni szépen, de marad a tiszta víznél!', 'Stílusos házigazda vagy — a ponty nagyra értékeli.', 'A hal elutasította, de legalább nem néz többé gyilkosan.', 'It politely declines, sticking to crisp tap water!', 'Great host energy. The carp approves.', 'Declined politely, zero judgment. Victory.'),
          },
        ],
      },
      dlg_mgr_uncle: {
        id: 'dlg_mgr_uncle', speaker: 'grumpyuncle', portrait: 'grumpyuncle',
        speakerName: txt('Morcos rokon', 'Grumpy Relative'),
        text: sp(
          'Hát szép kis fenyő... egy kicsit balra dől, de a szív számít.',
          'Amikor én voltam harminc, a fa egyenesen állt, és nem kellett hozzá Excel.',
          'Ne nézz úgy, fiam. Adj egy teát, és megmutatom, hol rontottad el.'
        , 'Nice pine… leans a hair left, though it’s the heart that counts.',
          'Back in my day trees stood upright without a 47-tab spreadsheet.',
          'Hand over some tea and I’ll politely critique your entire existence.'
        ),
        choices: [
          {
            id: 'c_unc_tea', label: txt('Adj neki a fahéjas termoszból!', 'Share the cinnamon thermos!'),
            requiresFlag: 'got_mgr_tea', isKindness: true,
            delta: { harmony: 18, spirit: 12, karma: 12, score: 200 },
            response: sp('Mosolyogva kortyol: "Köszönöm, nagyon jól esett!"', 'Megolvadt a bajusz: "Nem is rossz... talán mégis jó lesz ez."', 'A mogorva arckifejezés 20%-kal megenyhült. Történelmi áttörés!', 'He smiles softly: "Thank you, this hits the spot!"', 'The mustache thaws: "Alright… maybe you know what you’re doing."', 'Grumpiness dropped by 20%. Frame this moment.'),
          },
          {
            id: 'c_unc_talk', label: txt('Kérdezz a fenyőfaragásról', 'Ask for tree-carving wisdom'),
            delta: { harmony: 5, sanity: 5, score: 80 },
            response: sp('„4,2 cm, sem több, sem kevesebb!” — mondta büszkén.', '„Használj éket! És ne a lábadnál fűrészelj.”', '„Fűrész + faék. Az élet nem bonyolultabb ennél.”', '"4.2 cm wedge, no more, no less!" he beams.', '"Use a wedge! Keep your toes outside the blade zone."', '"Saw plus wedge. Honestly, civilization peaked there."'),
          },
        ],
      },
      dlg_mgr_boss: {
        id: 'dlg_mgr_boss', speaker: 'boss', portrait: 'boss',
        speakerName: txt('Munkamániás Főnök', 'Workaholic Boss'),
        text: sp(
          'Jó látni téged! Elhoztad a Secret Santa ajándékot?',
          'Szuper, szinergikus ünnepi hangulatot szeretnék látni Q4 végéig!',
          'Hol a csillogó zokni? A részvényesek figyelik a mosolyodat.'
        , 'Glad you made it! Ready for our festive Secret Santa exchange?',
          'I need peak holiday synergy mapped out before 4 PM!',
          'Where are those glitter socks? Morale metrics are bleeding!'
        ),
        choices: [
          {
            id: 'c_boss_socks', label: txt('Add át a csillogó arany zoknit!', 'Give the glitter gold socks!'),
            requiresFlag: 'got_mgr_socks', setFlag: 'mgr_office_done', nextNodeId: 'dlg_mgr_boss_2',
            unlockHeroId: 'boss', delta: { harmony: 15, spirit: 15, karma: 10, score: 250 },
            response: sp('Nagyon boldog! "Ez életem legszebb karácsonyi zoknija!" (Főnök feloldva!)', 'A főnök elérzékenyült. "A bónuszt is megnézem!" (Főnök feloldva!)', 'Egy könnycsepp gördült le a KPI-táblára. (Főnök feloldva!)', 'Beaming! "The finest festive socks in Q4!" (Boss unlocked!)', 'Surprisingly moved. "Wait… I actually love these." (Boss unlocked!)', 'One single tear landed on the KPI chart. (Boss unlocked!)'),
          },
          {
            id: 'c_boss_sheet', label: txt('Mutasd meg az Excel-tábládat', 'Show your holiday spreadsheet'),
            setFlag: 'mgr_office_done', nextNodeId: 'dlg_mgr_boss_2',
            delta: { budget: 12000, sanity: -8, score: 140 },
            response: sp('Lelkesen bólogat és ad egy kis céges bónuszt!', '"Imádom a formázást! Nesze egy kis ünnepi támogatás!"', '"Kinevezlek Ünnepi Alelnöknek! Fizetésemelés: egy bögre."', 'So impressed they chip in a festive bonus!', '"Gorgeous conditional formatting! Here’s a little bonus!"', '"You’re now VP of Festive Chaos. Bonus: one biscuit."'),
          },
        ],
      },
      dlg_mgr_boss_2: {
        id: 'dlg_mgr_boss_2', speaker: 'boss', portrait: 'boss',
        speakerName: txt('Munkamániás Főnök', 'Workaholic Boss'),
        text: sp(
          'Halkan mondom… nézd meg a fénymásoló melletti blokkot is. És idén kapcsolj ki időben, jó?',
          'Negyedéves parancs: dec 24-én délután 2-től szigorúan tilos az e-mail!',
          'Ígérem, én sem nyitom ki a Slack-et januárig… na jó, csak kétszer… jó, egyszer sem!'
        , 'Between us… check the receipt by the copier. And actually log off on time this year, okay?',
          'Executive order: zero work emails after 2 PM on Christmas Eve!',
          'I solemnly swear not to touch Slack till January… fine, lock my laptop in the trunk.'
        ),
        choices: [
          {
            id: 'c_boss_2_warm', isKindness: true, label: txt('„Köszönöm! Boldog pihenést Önnek is!”', '"Thank you! Have a truly restful holiday!"'),
            delta: { karma: 10, sanity: 12, harmony: 8, score: 120 },
            response: sp('Visszamosolyog — máris nyugodtabb az iroda!', 'Két megkönnyebbült sóhaj a nyomtató mellett.', 'Emberség-bónusz: +12 nyugalom!', 'Warm genuine smile — the whole office exhales!', 'Two relieved sighs beside the printer.', 'Humanity unlocked: +12 Sanity!'),
          },
        ],
      },
      dlg_mgr_finale: {
        id: 'dlg_mgr_finale', speaker: 'bejgli', portrait: 'bejgli',
        speakerName: txt('Az Elátkozott Bejgli', 'The Cursed Bejgli'),
        text: sp(
          'Mindent ilyen szépen megszerveztél! Kész vagy megnézni az első karácsonyi eredményedet?',
          'Na, első bálozó menedzser — lezárjuk a szezont, vagy még bóklászol?',
          'Lássuk, túlélt-e a lelkesedésed egy teljes decembert!'
        , 'You did so wonderfully! Ready to see how your first Christmas turned out?',
          'Alright rookie manager — ready to lock in your holiday scorecard?',
          'Moment of truth! Did your spreadsheet defeat December, or did December eat you?'
        ),
        choices: [
          { id: 'c_fin_heart', label: txt('Összegezzük szeretettel! (Befejezés)', 'Finish with warmth!'), setFlag: 'mgr_square_done', triggerEndingId: 'mgr_heart', delta: { karma: 10 }, response: sp('Boldog karácsonyt!', 'Szép volt!', 'Respect!', 'Merry Christmas!', 'Nicely survived!', 'Respect!') },
          { id: 'c_fin_stay', label: txt('Még körülnézek egy picit', 'Keep exploring first'), response: sp('Persze, itt várlak!', 'Siess, még elolvad a hó.', 'Ne halogasd, mint a csomagolást dec 23-án.', 'Take your time!', 'Sure, hurry before the snow melts.', 'Classic procrastination.') },
        ],
      },
    },
    softFails: defaultSoftFails('A Karácsony-Menedzser', 'The Christmas Manager'),
    endings: [
      {
        id: 'mgr_heart', kind: 'heartwarming',
        title: txt('A Tökéletlenül Tökéletes Szenteste', 'Imperfectly Perfect Christmas Eve'),
        summary: sp(
          'A fa talán nem volt reklámba illő, de mindenki nevetett, a ponty békésen úszkált, és a család először érezte: nem a táblázat számít.',
          'Fűrészpor a szőnyegen, Excel a fiókban, és egy váratlanul őszinte ölelés a vacsora végén. Túlélted!',
          'Az idegrendszered 12%-on járt, de a szomszédok egyöntetűen megszavazták: ez volt az évtized legjobb estéje.'
        , 'The pine leaned a hair, there was sawdust on the rug, yet everyone laughed — proving spreadsheets never beat warmth.',
          'Sawdust everywhere, Excel forgotten, and a genuinely sweet hug after dinner. You actually survived!',
          'Your nerves are at 12%, yet somehow everyone agrees this was the best Christmas in a decade.'
        ),
        epilogue: sp('Nyisd meg a Főnök, a Kimerült Szülő vagy DIY Apuka sztoriját!', 'Feloldva a következő három szál — nézz rá a Titkok Táblájára!', 'Gratulálunk, még két sztori és kinyílik a káosz!', 'Try the newly unlocked Boss, Parent, or DIY Dad stories next!', 'New neighborhood crossings unlocked — check your Secrets Board!', 'Next stop: more heroes, more red string, zero regrets.'),
        bejgliNote: sp('Köszönöm, hogy nem adtál tovább még! <3', 'Na jó, idén majdnem megkedveltem a celofánt.', 'Egész jó voltál. Nem adlak át a szomszédnak... még.', 'Thanks for being so kind this year! <3', 'Okay fine, I almost enjoyed being in your living room.', 'Not bad, human. You may keep my cellophane intact.'),
        unlockHeroIds: ['parent', 'boss', 'diydad'], bonusScore: 600, karmaDelta: 15, achievementId: 'first_hero',
      },
      {
        id: 'mgr_survived', kind: 'survived',
        title: txt('Túléltük Valahogy', 'Somehow We Survived'),
        summary: sp('Minden rendben ment!', 'Egy picit káoszos, de a süti elfogyott.', 'Senki nem menekült ki az ablakon. Győzelem.', 'Everything worked out nicely!', 'Slightly chaotic, zero casualties, plenty of pastry.', 'Nobody jumped out the window. Officially a win.'),
        epilogue: sp('További karakterek várnak!', 'Próbáld ki a többieket!', 'Új hősök nyíltak meg!', 'More neighborhood stories await!', 'Try the newly unlocked heroes!', 'More heroes unlocked!'),
        bejgliNote: sp('Szép munka!', 'Jövőre is itt leszek.', 'Elbújok a hűtő mögé.', 'Great job!', 'See you next December.', 'Hiding behind the fridge until January.'),
        unlockHeroIds: ['parent', 'boss'], bonusScore: 350, karmaDelta: 4, achievementId: 'first_hero',
      },
    ],
  },

  // #4: CIRMI, THE JUDGMENTAL FAMILY CAT (STARTER) -> unlocks tree, grandma, ledneighbor
  {
    id: 'cat',
    order: 4,
    isStarter: true,
    town: 'alsobejgli',
    accentColor: '#e08938',
    names: {
      realistic: txt('Cirmi', 'Cirmi'),
      pun: txt('Doromboló Diktátor', 'Purr-sident Judgment'),
      role: txt('Az Ítélkező Családi Macska', 'The Judgmental Family Cat'),
      english: txt('Whiskers the Critic', 'Whiskers the Critic'),
    },
    tagline: sp(
      'Puha bundájú kis főnök, aki titokban imádja a meleg ablakpárkányt és a díszeidet.',
      'Hivatalosan utálja a karácsonyfát. Gyakorlatilag minden este benne alszik.',
      'Még mindig nem bocsátotta meg, hogy nincs külön szaloncukor tonhalas ízben.',
      'Fluffy household boss who secretly adores the warm tree lights.',
      'Officially hates the Christmas tree. Unofficially naps inside it every night.',
      'Still furious they do not manufacture tuna-flavored szaloncukor.'
    ),
    intro: sp(
      'Miau! Nézd meg a könyvespolcot, látogasd meg a Nagymama konyháját és a szomszéd fényeit — mindenkinek segítesz egy kicsit!',
      'Küldetésed: ülj minden frissen becsomagolt ajándékra, barátkozz a fenyővel, és nézz lenézően a LED-es házra.',
      'Az emberek azt hiszik, ők irányítanak. Micsoda bájos tévedés. Lökd le a gömböt, és induljon a műsor.',
      'Meow! Inspect the bookshelf, sneak into Grandma’s kitchen, and inspect the blinding LED neighbor.',
      'Mission: sit on freshly wrapped gifts, unionize with the pine tree, and judge 48,000 LEDs.',
      'Humans think they run Christmas. Adorable. Knock one ornament gently and establish dominance.'
    ),
    hint: sp(
      'Nézd meg a könyvespolcon a lekvárt, beszélgess a fenyőfával, majd ugorj át a Nagymama konyhájába!',
      'Polc (lekvár nyom) → Fenyőfa beszélgetés → Főtér (biztosíték cetli) → Zárás a konyhában!',
      'Gyűjtsd össze a három piros fonalat, és máris három új hőst oldasz fel. Miau.',
      'Check the bookshelf for Grandma’s plum jam clue, talk to the pine tree, and check the LED breaker note on the square!',
      'Bookshelf (jam clue) → Tree union meeting → Square (LED breaker note) → Finish in Grandma’s kitchen!',
      'Three clues, three unlocked humans. Go forth and shed orange fur on everything velvet.'
    ),
    startingStats: { budget: 4000, sanity: 95, harmony: 65, spirit: 72 },
    startingItems: ['jingle_bell'],
    startingSceneId: 'panel_living',
    unlockedByHint: txt('Kezdettől elérhető', 'Unlocked from the start'),
    checklist: [
      { id: 'c_tree', label: txt('Beszélgess a Fenyőfával', 'Hold a meeting with the Pine Tree'), doneFlag: 'cat_tree_met' },
      { id: 'c_jam', label: txt('Szimatold ki Nagymama lekvárját', 'Sniff out Grandma’s secret jam'), doneFlag: 'cat_jam_found' },
      { id: 'c_led', label: txt('Ellenőrizd a LED-ház biztosítékát', 'Inspect the LED house breaker'), doneFlag: 'cat_led_checked' },
    ],
    items: {
      jingle_bell: {
        id: 'jingle_bell', icon: '🔔',
        name: txt('Csengős nyakörv-dísz', 'Tiny Collar Bell'),
        description: sp('Kedvesen csilingel minden ugrásnál.', 'Az emberek azt hiszik, jelzi, hol vagy. Ó, a naivitás.', 'Hangtompításra alkalmatlan, zsarolásra kiváló.', 'Chimes sweetly on every leap.', 'Humans believe this alerts them to your crimes.', 'A decoy. You move in absolute silence anyway.'),
      },
      ribbon_bow: {
        id: 'ribbon_bow', icon: '🎀',
        name: txt('Piros csomagolószalag', 'Shiny Red Ribbon'),
        description: sp('A világ legjobb játéka!', 'Tökéletes csapda az unokaöccsnek és önmagadnak.', '90%-kal jobb, mint a 15 000 Ft-os játék egér.', 'The greatest toy ever invented!', 'Irresistible both to cats and chaotic toddlers.', 'Costs 50 Ft. Beats every luxury pet bed ever sold.'),
      },
    },
    combines: [],
    scenes: {
      panel_living: {
        sceneId: 'panel_living',
        dateLabel: txt('Dec 10 · Cirmi birodalma', 'Dec 10 · Cirmi’s Kingdom'),
        tvGag: sp('A kis egér a TV-ben gyanúsan hasonlít a kárpitra.', 'A Reszkessetek, betörők! alatt dorombolni a leghatékonyabb taktika.', 'Kevin épp pókkal ijesztget. Gyenge amatőr — mutass neki igazi macska-nézést.', 'Cozy movie glow warms the bookshelf!', 'Purring loudly during Home Alone maximizes treat intake.', 'Kevin uses spiders? Amateur. Watch a real glare.'),
        ambientText: txt('Meleg könyvespolc, ideális megfigyelőhely.', 'Warm bookshelf — prime judgment perch.'),
        exits: ['countryside_kitchen', 'alsobejgli_square'],
        hotspots: [
          {
            id: 'cat_tree_talk', x: 34, y: 45, w: 18, h: 32, icon: '🌲', label: txt('Érző Fenyőfa', 'Sentient Pine Tree'),
            isCharacter: true, portrait: 'tree', dialogueId: 'dlg_cat_tree',
            look: sp('Illatos zöld barát, csillogó gömbökkel!', 'A fenyőfa is utálja a porszívót. Szövetséges.', 'Egyetlen mancs-legyintés és az egész nappali táncol.', 'A fragrant green friend with tempting shiny baubles!', 'Also hates the vacuum cleaner. Instant ally.', 'One gentle paw tap away from absolute theatrical glory.'),
          },
          {
            id: 'cat_jam_jar', x: 58, y: 36, w: 12, h: 16, icon: '🫙', label: txt('Titkos lekvár', 'Secret Jam Jar'),
            defaultVerb: 'LOOK',
            look: sp('Nagymama díjnyertes 2021-es szilvalekvárja! Micsoda illat!', 'Aha! Ezért volt olyan finom a tavalyi bejgli!', 'Nem ehető (sajnos nincs benne hal), de Nagymama imádni fogja!', 'Grandma’s award-winning 2021 plum jam jar!', 'The true secret behind non-cracking bejgli!', 'Zero tuna content, 100% blackmail leverage for Grandma.'),
            interactSetFlag: 'cat_jam_found', interactUnlockClueId: 'clue_secret_jam', interactUnlockHeroId: 'grandma',
            interactDelta: { spirit: 12, karma: 6, score: 200 },
            interactMessage: sp('Megtaláltad a lekvár-nyomot! Nagymama története feloldva!', 'Piros fonál rögzítve! Feloldva: Nagymama!', 'Miau! Nagymama feloldva + bónusz bejgli-varázs!', 'Clue pinned! Grandma hero unlocked!', 'Red string added! Grandma unlocked!', 'Meow. Grandma unlocked with non-crack bonus!'),
          },
          {
            id: 'cat_ribbon', x: 18, y: 66, w: 14, h: 16, icon: '🎀', label: txt('Fényfüzér & szalag', 'Lights & Ribbon'),
            defaultVerb: 'PICKUP', pickupItemId: 'ribbon_bow', pickupOnce: true, hiddenWhenFlag: 'got_cat_ribbon',
            look: sp('Micsoda fényes, csábító szalag!', 'Egy piros szalag. Ellenállni lehetetlen.', 'Az egyetlen igazi ajándék ezen a kontinensen.', 'Ooooh, shiny dangling ribbon!', 'Resistance is statistically impossible.', 'The only gift worth unwrapping.'),
            pickupMessage: sp('Vidáman elkapta! Felvetted a piros szalagot!', 'Zsákmány megszerezve!', 'Elkaptad! A fa fellélegzett.', 'Snagged the shiny ribbon!', 'Trophy claimed!', 'Secured. The armchair survives another day.'),
            interactSetFlag: 'got_cat_ribbon',
          },
        ],
      },
      alsobejgli_square: {
        sceneId: 'alsobejgli_square',
        dateLabel: txt('Dec 18 · Főtéri őrjárat', 'Dec 18 · Square Patrol'),
        tvGag: sp('A szomszéd ablakból szép fények szűrődnek ki.', 'A LED-szomszéd háza miatt még a baglyok is napszemüveget viselnek.', 'Ez már nem dekoráció, ez repülőtéri kifutópálya.', 'Twinkling square lights look magical!', 'Local owls now wear tiny sunglasses.', 'This house legally counts as a lighthouse.'),
        ambientText: txt('Hóropogás és enyhe ózon-illat.', 'Crunching snow and faint LED hum.'),
        exits: ['panel_living', 'countryside_kitchen'],
        hotspots: [
          {
            id: 'cat_breaker', x: 82, y: 48, w: 16, h: 28, icon: '⚡', label: txt('LED biztosítékdoboz', 'LED Breaker Box'),
            defaultVerb: 'LOOK',
            look: sp('Egy kis cetli a dobozon: "4-es áramkör = 48 000 LED."', 'Ne nyomd meg a piros gombot! (Vagy de...)', 'Micsoda hatalom egyetlen bársonyos mancs alatt.', 'A sticky note reads: "Circuit #4 = 48,000 LEDs."', 'Do NOT press the red switch. (You are a cat, so obviously inspect it.)', 'Unlimited cosmic power beneath one velvety paw.'),
            interactSetFlag: 'cat_led_checked', interactUnlockClueId: 'clue_breaker_code', interactUnlockHeroId: 'ledneighbor',
            interactDelta: { chaos: 15, spirit: 10, score: 210 },
            interactMessage: sp('Megjegyezted a cetlit! A LED-szomszéd feloldva!', 'Piros fonál rögzítve! Feloldva: A LED-fanatikus Szomszéd!', 'Miau! LED-szomszéd feloldva — békésen hagytad az áramot!', 'Breaker note pinned! LED Neighbor unlocked!', 'Red string added! LED Neighbor unlocked!', 'Left the grid intact out of sheer mercy. LED Neighbor unlocked!'),
          },
          {
            id: 'cat_led_dude', x: 64, y: 58, w: 12, h: 20, icon: '💡', label: txt('LED-Szomszéd', 'LED Neighbor'),
            isCharacter: true, portrait: 'ledneighbor', dialogueId: 'dlg_cat_led',
            look: sp('Csillogó szemmel nézi a házát!', 'Egyetlen ember, aki képes elhomályosítani a Holdat.', 'Felsőbejgli retteg ettől az embertől.', 'Beaming proudly at his sparkling house!', 'The only citizen capable of outshining the Moon.', 'Felsőbejgli’s mayor wakes up in cold sweats over this man.'),
          },
        ],
      },
      countryside_kitchen: {
        sceneId: 'countryside_kitchen',
        dateLabel: txt('Dec 24 · Nagymama konyhája', 'Dec 24 · Grandma’s Kitchen'),
        tvGag: sp('Meleg konyha, finom illatok és boldog kacagás.', 'Itt senki nem távozhat éhesen — még egy macska sem.', 'Ha azt mondod "tele vagyok", kapsz még két szeletet.', 'Cozy kitchen scents fill the air!', 'Leaving here hungry is technically illegal.', 'Say "I’m full" and receive two extra slices instantly.'),
        ambientText: txt('Sparhelt melege és fahéj illat.', 'Wood stove warmth and cinnamon.'),
        exits: ['panel_living', 'alsobejgli_square'],
        hotspots: [
          {
            id: 'cat_grandma_fin', x: 50, y: 55, w: 20, h: 26, icon: '👵', label: txt('Nagymama (Zárás)', 'Grandma (Finale)'),
            isCharacter: true, portrait: 'grandma', dialogueId: 'dlg_cat_finale',
            look: sp('Nagymama mosolyogva nyújtja a legszebb meleg takarót!', 'Az egész univerzum főhadiszállása egy fakanálban.', 'Adj neki egy dorombolást, és tiéd az egész konyha.', 'Grandma holds the coziest blanket in Central Europe!', 'Commander-in-chief of the entire neighborhood.', 'One purr buys you unlimited warm stove rights.'),
          },
        ],
      },
    },
    dialogues: {
      dlg_cat_tree: {
        id: 'dlg_cat_tree', speaker: 'tree', portrait: 'tree', speakerName: txt('Érző Fenyőfa', 'Sentient Pine Tree'),
        text: sp(
          'Szia Cirmi! Köszönöm, hogy nem lökted le a csúcsdíszt! Nagyon tetszik a bundád.',
          'Miau-szió! Ha ígéred, hogy nem rágod a kábelt, elárulom, hova rejtették a szaloncukrot.',
          'Hallod, bundás főnök: álljunk össze, és buktassuk meg a porszívót!'
        , 'Hi Cirmi! Thanks for leaving my top star alone! Lovely coat.',
          'Hey fuzzball: spare my tinsel and I’ll leak the fondant candy coordinates.',
          'Listen up, orange boss: let’s form a union against the vacuum cleaner.'
        ),
        choices: [
          {
            id: 'c_tree_ally', label: txt('Dorombolj egy kedveset (Szövetség!)', 'Purr politely (Form alliance!)'),
            isKindness: true, setFlag: 'cat_tree_met', nextNodeId: 'dlg_cat_tree_2',
            unlockClueId: 'clue_cirmi_paw', unlockHeroId: 'tree',
            delta: { harmony: 15, spirit: 15, karma: 12, score: 250 },
            response: sp('Boldog tűlevél-zizegés! Az Érző Fenyőfa feloldva!', 'Közös szövetség megkötve! Feloldva: Az Érző Fenyőfa!', 'A fenyő és a macska egyesült. Feloldva: Fenyőfa!', 'Happy pine-needle rustle! Sentient Tree unlocked!', 'Treaty signed in sap and fur! Sentient Tree unlocked!', 'Unstoppable alliance formed. Sentient Tree unlocked!'),
          },
          {
            id: 'c_tree_rib', label: txt('Ajándékozz neki egy piros szalagot!', 'Gift the shiny red ribbon!'),
            requiresFlag: 'got_cat_ribbon', setFlag: 'cat_tree_met', nextNodeId: 'dlg_cat_tree_2',
            unlockHeroId: 'tree', isKindness: true,
            delta: { spirit: 22, karma: 16, score: 300 },
            response: sp('A fa elérzékenyül: „Milyen szép új dísz!”', 'Egy kis szalag, óriási béke!', 'Az év legaranyosabb békekötése.', 'The tree blushes: "My favorite ornament ever!"', 'A tiny bow forged eternal peace.', 'Honestly adorable. +16 karma!'),
          },
        ],
      },
      dlg_cat_tree_2: {
        id: 'dlg_cat_tree_2', speaker: 'tree', portrait: 'tree', speakerName: txt('Érző Fenyőfa', 'Sentient Pine Tree'),
        text: sp(
          'Ha elfáradsz, gyere nyugodtan szundikálni a meleg alsó ágaim közé!',
          'Megállapodtunk: én tartom a fényeket, te pedig távol tartod a porszívót.',
          'Mancsot rá, főnök — dec 25-től hivatalosan miénk a nappali.'
        , 'Whenever you want a cozy nap, my lower branches are wide open!',
          'Deal sealed: I guard the lights, you intimidate the vacuum cleaner.',
          'Paw shake, boss — we officially own this living room through Epiphany.'
        ),
        choices: [
          {
            id: 'c_tree_2_purr', isKindness: true, label: txt('Lassú pislogás (Örök barátság)', 'Slow blink (Eternal pact)'),
            delta: { karma: 8, harmony: 10, spirit: 10, score: 120 },
            response: sp('Boldog miau és fenyőillat!', 'Tökéletes együttműködés!', 'Legendás szövetség!', 'Cozy purr and fresh pine scent!', 'Iconic union!', 'Legendary alliance!'),
          },
        ],
      },
      dlg_cat_led: {
        id: 'dlg_cat_led', speaker: 'ledneighbor', portrait: 'ledneighbor', speakerName: txt('LED-Szomszéd', 'LED Neighbor'),
        text: sp(
          'Hoppá, kis cica! Mit szólsz a karácsonyi csillagaimhoz?',
          'Felsőbejgli arany fája? Amatőrök! Nekem 48 000 kék-arany LED-em van!',
          'Ne rágd meg a hosszabbítót, cica — különben visszatér a középkor!'
        , 'Oh hello, kitty! What do you think of my twinkly display?',
          'Felsőbejgli’s gold tree? Cute. I have 48,000 synced lumens!',
          'Step away from the extension cord, orange demon, or we revert to candles.'
        ),
        choices: [
          {
            id: 'c_led_blink', label: txt('Pislogj lassan elismerésképp', 'Slow-blink in approval'),
            isKindness: true, unlockHeroId: 'ledneighbor', delta: { spirit: 12, karma: 8, score: 180 },
            response: sp('Örül, mint egy kisgyerek! „Köszönöm, Cirmi!” (LED-Szomszéd feloldva!)', 'Végre valaki értékeli a művészetét! (LED-Szomszéd feloldva!)', 'A szomszéd sírva öleli a biztosítéktáblát. Feloldva!', 'Beaming like a kid! "Thank you, Cirmi!" (LED Neighbor unlocked!)', 'Finally, a true art critic! (LED Neighbor unlocked!)', 'He is emotionally weeping over his wattmeter. Unlocked!'),
          },
        ],
      },
      dlg_cat_finale: {
        id: 'dlg_cat_finale', speaker: 'grandma', portrait: 'grandma', speakerName: txt('Nagymama', 'Grandma'),
        text: sp(
          'Na gyere ide, kis Cirmi! Itt egy meleg sarok a kályha mellett!',
          'Te voltál ma a legrendesebb — persze csak miután leszálltál a függönyről.',
          'Szép bundás diktátorom, zárjuk le ezt a karácsonyt egy nagy öleléssel!'
        , 'Come here, sweet Cirmi! Saved the warmest spot by the stove for you!',
          'You were an angel today — mostly after leaving the curtains alone.',
          'Time to wrap up this glorious holiday reign with a nap.'
        ),
        choices: [
          { id: 'c_cat_end', label: txt('Gömbölyödj össze a melegben! (Befejezés)', 'Curl up by the warm stove! (Finish)'), triggerEndingId: 'cat_heart', delta: { karma: 10 }, response: sp('Dorrr...!', 'Dorombolás maxon!', 'Miau.', 'Purrrrr…!', 'Maximum purr engine!', 'Meow.') },
        ],
      },
    },
    softFails: defaultSoftFails('Cirmi', 'Cirmi'),
    endings: [
      {
        id: 'cat_heart', kind: 'heartwarming',
        title: txt('A Legmelegebb Ablakpárkány', 'Warmest Perch in Alsóbejgli'),
        summary: sp(
          'Cirmi a kályha mellett aludt el, a fa egyetlen gömbje sem tört el, és mindenki kapott egy kedves dorombolást.',
          'A macska győzött, a fenyő megbocsátott, és valahogy ez lett a legbékésebb szenteste.',
          'Átvetted a nappali feletti teljes irányítást. A ponty tapsol. Történelmi győzelem.'
        , 'Cirmi napped beside the glowing stove, zero ornaments broke, and everyone got a gentle purr.',
          'The cat won, the tree forgave, and somehow peace descended over Flat 14.',
          'Absolute feline sovereignty achieved. Even the bathtub carp respects you.'
        ),
        epilogue: sp('Most már kipróbálhatod Nagymamát, a Fenyőfát és a LED-Szomszédot!', 'Három új szál nyílt meg!', 'Miau — új hősök várnak!', 'Grandma, Sentient Tree, and LED Neighbor are now unlocked!', 'Three hilarious new storylines unlocked!', 'Meow. Three new humans await.'),
        bejgliNote: sp('Jó kis dorombolás volt!', 'Azért ne karmold meg a celofánt.', 'Tiszteletem, főnök.', 'Lovely purring!', 'Just keep claws off my cellophane.', 'My respects, boss.'),
        unlockHeroIds: ['tree', 'grandma', 'ledneighbor'], bonusScore: 620, karmaDelta: 14, achievementId: 'first_hero',
      },
    ],
  },

  // #10: BROKE STUDENT (STARTER) — SHOWCASES MÁV TRAIN & HIGHWAY -> unlocks single, teen, newlyweds
  {
    id: 'student',
    order: 10,
    isStarter: true,
    town: 'mav',
    accentColor: '#4fa387',
    names: {
      realistic: txt('Kovács Bence', 'Bence Kovács'),
      pun: txt('Üres Zseb Balázs', 'Broke-mas Kevin'),
      role: txt('A Csóró Egyetemista', 'The Broke Student'),
      english: txt('Benny (30€ Budget)', 'Benny (30€ Budget)'),
    },
    tagline: sp(
      'Mindössze 30 eurós költségvetéssel utazik haza — és rengeteg szívvel!',
      'A MÁV +145 perces késése az egyetlen dolog, ami nála is lassabban halad a vizsgaidőszakban.',
      'A szalámis szendvics 2 órás, a fűtés 48 fokos, a bankszámla sírva röhög.'
    , 'Heading home on a cheerful €30 budget — powered by creativity and love!',
      'Traveling home via MÁV with €30 and a dream (+145 minutes delay included free).',
      'Sauna-grade train radiator, suspicious salami sandwich, and €30 against inflation.'
    ),
    intro: sp(
      'Indul a téli vonatozás! Keresd meg a kalauz pecsétjét, szerezz egy jó zenelistát, és juss haza időben a faluba!',
      'Költségvetés: 12 000 Ft (~30€). A kijelző szerint a vonat "hamarosan" indul. Sok sikert!',
      'Választás: 2900 Ft-os forralt bor, vagy az egész januári albérlet. Irány a MÁV!'
    , 'Time to travel home! Grab a lucky conductor stamp, share a warm mixtape, and make it to the village.',
      'Budget: 12,000 Ft (~€30). Departure board says "soon" in bright crimson. Good luck!',
      'Option A: One cup of fancy market wine. Option B: Eating in January. Board the train!'
    ),
    hint: sp(
      'A vonaton vedd fel a szendvicset és a fülhallgatót, majd irány a Vásár és a Falu!',
      'A MÁV fülkében szedd össze a kalauz pecsétjét + kazettás mixet, aztán nézd meg a sárga villamost a vásáron!',
      'Mentsd meg a 30 euródat: NE vedd meg a 3400 Ft-os kürtőskalácsot (vagy mégis? vicces lesz!).'
    , 'Pick up the salami sandwich & mixtape on the train, get the conductor stamp, then check the Tram 42 market stop!',
      'Train compartment (stamp + mixtape) → Market (Tram 42 timing) → Arrive at Village!',
      'Guard your €30 with your life. Also, poke the 48°C heater for comedic glory.'
    ),
    startingStats: { budget: 12000, sanity: 76, harmony: 80, spirit: 70 },
    startingItems: ['student_id'],
    startingSceneId: 'mav_travel',
    unlockedByHint: txt('Kezdettől elérhető', 'Unlocked from the start'),
    checklist: [
      { id: 's_stamp', label: txt('Szerezz késésigazoló pecsétet', 'Get the official delay stamp'), doneFlag: 'stu_stamp_done' },
      { id: 's_mix', label: txt('Állítsd össze a téli mixtape-et', 'Grab the secret winter mixtape'), doneFlag: 'stu_mix_done' },
      { id: 's_tram', label: txt('Találd meg a 17:12-es villamost', 'Check the secret Tram 42 timing'), doneFlag: 'stu_tram_done' },
    ],
    items: {
      student_id: {
        id: 'student_id', icon: '🪪',
        name: txt('Diákigazolvány', 'Student ID Card'),
        description: sp('50% kedvezmény a hazaútra!', 'Az egyetlen pajzsod a teljes áras vonatjegy ellen.', 'Lejár márciusban — élvezd, míg lehet!', '50% train discount superpower!', 'Your sole shield against full-price ticket math.', 'Treasure it before adulthood hits.'),
      },
      sandwich: {
        id: 'sandwich', icon: '🥪',
        name: txt('Szalámis szendvics', 'Classic Travel Sandwich'),
        description: sp('Alufóliában — pontosan olyan, mint gyerekkorodban!', 'Utazás nélkül szinte nem is szabad megenni.', 'A fülke hivatalos parfümje: Pick szalámi és paprika.', 'Wrapped in foil — pure Hungarian train nostalgia!', 'Illegal to eat anywhere except a moving train.', 'Perfumes the entire carriage with pure heritage.'),
      },
      mixtape: {
        id: 'mixtape', icon: '🎧',
        name: txt('Titkos téli mixtape', 'Secret Winter Mixtape'),
        description: sp('Lo-fi csengők és kedves gitárdalok.', 'Még a legmorcosabb tininek is megenyhül tőle a szíve.', '100%-ban Reszkessetek, betörők!-mentes lejátszási lista!', 'Cozy lo-fi sleigh bells and warm guitar tunes.', 'Guaranteed to soften even the grumpiest teen.', 'Zero mall pop. Pure headphone therapy.'),
      },
    },
    combines: [],
    scenes: {
      mav_travel: {
        sceneId: 'mav_travel',
        dateLabel: txt('Dec 22 · MÁV +145 perc', 'Dec 22 · MÁV +145 min Delay'),
        tvGag: sp('A telefonodon vicces téli mémeket nézel a vonatablaknál.', 'A kijelző pirosan izzik: +145 perc. A kalauz szerint "ez csak bemelegítés".', 'A fűtés olyan erős, hogy az ablakon kívüli hó rögtön forralt hó lesz.', 'Snow falls gracefully past the frosted window!', 'Board glows +145 min. Conductor calls it "good pacing."', 'Outside: -8°C. Inside: legally a Finnish sauna.'),
        ambientText: txt('Kattogó sínek és 48°C-os ablakalatti radiátor.', 'Rhythmic tracks and a 48°C radiator.'),
        exits: ['felsobejgli_market', 'countryside_street'],
        hotspots: [
          {
            id: 'stu_board', x: 56, y: 38, w: 22, h: 16, icon: '🚆', label: txt('Késésjelző tábla', 'Delay Board'),
            defaultVerb: 'LOOK',
            look: sp('A vonat egy kicsit késik, de legalább biztonságban odaér!', '+145 perc. De van wifi? Nincs. Van humor? Rengeteg!', 'A piros szám minden percben nő, akár a főbérlő igényei.', 'Slightly delayed — plenty of time for sandwich bonding!', '+145 minutes. No Wi-Fi, infinite character building.', 'The number rises faster than chimney-cake prices.'),
            interactSetFlag: 'stu_stamp_done', interactUnlockClueId: 'clue_mav_stamp', interactUnlockHeroId: 'single',
            interactAchievementId: 'mav_survivor',
            interactDelta: { sanity: 8, karma: 6, score: 210 },
            interactMessage: sp('Megszerezted a kalauz szerencse-pecsétjét! Feloldva: Az Egyedülálló Hős!', 'Hivatalos késésigazolás eltéve — minden kíváncsi nagynéni ellen véd!', 'MÁV legenda plecsni megszerezve! Egyedülálló Hős feloldva!', 'Lucky delay stamp acquired! Single Hero unlocked!', 'Official slip deflects all awkward aunt questions!', 'MÁV Veteran unlocked! Single Hero unlocked!'),
          },
          {
            id: 'stu_sandwich', x: 48, y: 70, w: 12, h: 12, icon: '🥪', label: txt('Szendvics', 'Salami Sandwich'),
            defaultVerb: 'PICKUP', pickupItemId: 'sandwich', pickupOnce: true, hiddenWhenFlag: 'got_stu_sand',
            look: sp('Finom alufóliás uzsonna!', 'Két harapás, és máris a gyerekkorodban vagy.', 'Törvényes önvédelem a +145 perc ellen.', 'Classic foil-wrapped travel fuel!', 'Two bites straight back to childhood.', 'Standard-issue train survival ration.'),
            pickupMessage: sp('Elraktad a szendvicset!', 'Szendvics zsebben — csörög a fólia!', 'Megszerezve! Illata már 3 kocsival előrébb jár.', 'Sandwich pocketed!', 'Foil crinkle echoes proudly.', 'Acquired. Three carriages can already smell it.'),
            interactSetFlag: 'got_stu_sand',
          },
          {
            id: 'stu_bag_mix', x: 82, y: 34, w: 14, h: 12, icon: '🎧', label: txt('Csomagtartó táska', 'Luggage Rack'),
            defaultVerb: 'PICKUP', pickupItemId: 'mixtape', pickupOnce: true, hiddenWhenFlag: 'got_stu_mix',
            look: sp('A táskádban lapul a legjobb téli mixtape!', 'Biztonságba helyezett kazetta a téli unalom ellen.', 'Még a szomszéd bácsi fülét is megóvja a popslágerektől.', 'Your cozy winter mixtape sits right up top!', 'Emergency anti-boredom audio weapon.', 'Guaranteed refuge from repetitive mall jingles.'),
            pickupMessage: sp('Mixtape elővéve! Tini feloldva a táblán!', 'Piros fonál rögzítve! A Tini imádni fogja!', 'Mixtape megszerezve! Feloldva: Tini!', 'Mixtape grabbed! Teen hero clue pinned & unlocked!', 'Red string added! Teen unlocked!', 'Teen unlocked! Vibes restored.'),
            interactSetFlag: 'stu_mix_done', interactUnlockClueId: 'clue_earbuds_mix', interactUnlockHeroId: 'teen',
            interactDelta: { spirit: 14, score: 180 },
          },
          {
            id: 'stu_heater', x: 18, y: 48, w: 12, h: 20, icon: '🔥', label: txt('48°C Fűtés', '48°C Heater'),
            defaultVerb: 'USE',
            look: sp('Kellemesen meleg a vonat!', 'Egy kis trópusi nyaralás decemberben.', 'Elég meleg ahhoz, hogy lángost süss rajta.', 'Toasty warm compartment!', 'Complimentary tropical sauna in December.', 'Hot enough to bake a whole tray of pogácsa.'),
            interactDelta: { sanity: -6, spirit: 6, chaos: 12 },
            interactMessage: sp('Levetted a sálad — kellemes meleg!', 'Térfogatot vesztett a tüdőd, de száraz a cipőd.', 'Egy pillanatra láttad a sivatagot az ablakon át.', 'Cozy scarf-off weather!', 'Slightly toasted, boots completely dry.', 'Briefly hallucinated palm trees in Szolnok.'),
          },
        ],
      },
      felsobejgli_market: {
        sceneId: 'felsobejgli_market',
        dateLabel: txt('Dec 23 · Felsőbejgli Vásár', 'Dec 23 · Fancy Market'),
        tvGag: sp('A vásárban minden fahéjillatú és csillogó!', 'Forralt bor 2900 Ft. Szerencsére a szendvicsed ingyen volt.', 'Ha ránézel a kürtőskalácsra, a bankkártyád automatikusan elsírja magát.', 'Cinnamon scents float across the cobblestones!', 'Mulled wine costs more than your weekly pasta budget.', 'Your debit card flinched just looking at the pastry stall.'),
        ambientText: txt('Villamoscsilingelés és kürtőskalács illat.', 'Tram bell and cinnamon chimney cake.'),
        exits: ['mav_travel', 'countryside_street'],
        hotspots: [
          {
            id: 'stu_tram', x: 48, y: 66, w: 22, h: 22, icon: '🚊', label: txt('42-es sárga villamos', 'Tram 42'),
            defaultVerb: 'LOOK',
            look: sp('A 17:12-es gyorsvillamos 9 perc alatt átér Alsóból Felsőbe!', 'Titkos járat — az Újdonsült házasok megmentője!', 'A MÁV esküdt ellensége: pontos.', 'The secret 17:12 express crosses towns in 9 minutes flat!', 'A lifesaver for newlyweds juggling two dinners!', 'MÁV’s mortal enemy: punctuality.'),
            interactSetFlag: 'stu_tram_done', interactUnlockClueId: 'clue_two_clocks', interactUnlockHeroId: 'newlyweds',
            interactDelta: { spirit: 12, score: 220 },
            interactMessage: sp('Villamos menetrend elmentve! Újdonsült házasok feloldva!', 'Piros fonál berakva! Feloldva: Újdonsült házasok!', 'Sárga villamos-titok rögzítve! Feloldva!', 'Tram 42 secret pinned! Newlyweds unlocked!', 'Red string added! Newlyweds unlocked!', 'Express shortcut logged! Newlyweds unlocked!'),
          },
          {
            id: 'stu_cake', x: 80, y: 54, w: 16, h: 22, icon: '🧁', label: txt('Kürtőskalács stand', 'Chimney Cake Stall'),
            defaultVerb: 'USE',
            look: sp('Isteni fahéjas illat — 3400 Ft.', 'Kicsit drága a 30 eurós kerethez!', 'Gyönyörű, de az árától megőszülne a pénztárcád.', 'Heavenly cinnamon chimney cake — 3,400 Ft (~€8.50).', 'A dramatic percentage of a €30 budget!', 'Costs one entire week of instant noodles.'),
            interactDelta: { budget: -3400, spirit: 20, sanity: 10, chaos: 8 },
            interactMessage: sp('Megosztottad egy kisfiúval — édes volt!', 'Megvetted! Drága, de legalább meleg!', 'Pénzügyi öngyilkosság, érzelmi főnyeremény.', 'Sweet, crispy, and pure joy!', 'Expensive? Yes. Delicious? Unreasonably.', 'Financial ruin, emotional masterpiece.'),
          },
        ],
      },
      countryside_street: {
        sceneId: 'countryside_street',
        dateLabel: txt('Dec 24 · Hazaérkezés!', 'Dec 24 · Home at Last!'),
        tvGag: sp('A falusi utcán minden ablak melegen világít.', 'Már csak 3 óra és indul a "mikor házasodsz meg?" vetélkedő.', 'A tűzijáték-teszt még csak délután négykor kezdődik.', 'Every porch glows warm in the snowy twilight!', 'Just enough time to brace for family questions.', 'Someone is already testing confetti horns.'),
        ambientText: txt('Tiszta téli levegő és távoli kacagás.', 'Crisp winter air and distant laughter.'),
        exits: ['mav_travel', 'felsobejgli_market'],
        hotspots: [
          {
            id: 'stu_home_fin', x: 50, y: 60, w: 20, h: 24, icon: '🏡', label: txt('Családi hazaérkezés (Zárás)', 'Family Welcome (Finale)'),
            isCharacter: true, portrait: 'single', dialogueId: 'dlg_stu_finale',
            look: sp('Otthon vagy! A legdrágább ajándék úgyis a jelenléted.', 'Végre! Túlélted a MÁV-ot és a plázát!', 'Beértél 30 euró alatt. Nobel-békedíj gyanús.', 'You made it home! Presence beats expensive presents.', 'Survived MÁV and the market on €30!', 'Arrived under budget. Literally mythical.'),
          },
        ],
      },
    },
    dialogues: {
      dlg_stu_finale: {
        id: 'dlg_stu_finale', speaker: 'single', portrait: 'single', speakerName: txt('Családi fogadtatás', 'Family Welcome'),
        text: sp(
          'Hazaértél! Nem kell drága ajándék — a mosolyod és a téli mixtape a legszebb!',
          'Megjöttél végre! Késik a MÁV? Akkor pont jókor a leveshez.',
          'Éhes vagy? Persze hogy az vagy, még akkor is, ha megetted a szendvicsed.'
        , 'You’re home! No fancy gifts needed — your mixtape and smile mean everything!',
          'Finally made it! MÁV delayed? Perfect timing for soup.',
          'Are you hungry? Trick question — here are three bowls.'
        ),
        choices: [
          { id: 'c_stu_fin', label: txt('Öleld meg a családot! (Befejezés)', 'Hug everyone & finish!'), triggerEndingId: 'stu_heart', delta: { karma: 10 }, response: sp('Boldog ünnepeket!', 'Végre itthon!', 'Készülj a második tányérra!', 'Happy holidays!', 'Home sweet home!', 'Prepare for seconds!') },
        ],
      },
    },
    softFails: defaultSoftFails('Bence', 'Benny'),
    endings: [
      {
        id: 'stu_heart', kind: 'heartwarming',
        title: txt('A Leggazdagabb 30 Euró', 'The Richest €30 Christmas'),
        summary: sp(
          'Üres pénztárca, de tele szív: a család sírva nevetett a vonatos sztorikon, és senkinek nem hiányzott a drága csomagolás.',
          'MÁV: +145 perc. Humor: +1000%. Költségvetés: még maradt egy kávéra!',
          'Bebizonyítottad, hogy nem kell hitel a boldogsághoz — csak egy szalámis szendvics és jó időzítés.'
        , 'Light wallet, overflowing heart: everyone laughed all night at your MÁV tales.',
          'MÁV: +145 min. Humor: +1000%. Budget: still enough for espresso!',
          'Proof that Christmas runs on stories and foil-wrapped sandwiches, not debt.'
        ),
        epilogue: sp('Feloldva: Egyedülálló, Tini és Újdonsült házasok!', 'Három új szereplő lépett be a történetbe!', 'Új piros fonalak a Táblán!', 'Single, Teen, and Newlyweds stories are now unlocked!', 'Three fresh crossings unlocked!', 'Check the Corkboard for new clues!'),
        bejgliNote: sp('Az én szívem is melegebb lett!', 'A vonaton legalább nem esett le a fóliám.', 'Szép volt, diák!', 'Warmed my pastry heart!', 'At least my cellophane stayed intact on the train.', 'Solid hustle, kid!'),
        unlockHeroIds: ['single', 'teen', 'newlyweds'], bonusScore: 610, karmaDelta: 12, achievementId: 'first_hero',
      },
    ],
  },

  // #13: RETAIL WORKER (STARTER) -> unlocks angel, grumpyuncle, palinkauncle
  {
    id: 'retail',
    order: 13,
    isStarter: true,
    town: 'felsobejgli',
    accentColor: '#c9493f',
    names: {
      realistic: txt('Tóth Dóra', 'Dóra Tóth'),
      pun: txt('Pittyenő Petra', 'Beep-Beep Bella'),
      role: txt('A Pénztáros a Roham Másik Oldalán', 'The Retail Worker'),
      english: txt('Dora Checkout', 'Dora Checkout'),
    },
    tagline: sp(
      'Mindig kedves mosollyal segít a kapkodó vásárlóknak a pult túloldalán!',
      'Napi nyolc óra ugyanolyan csengőhang — és még mindig nem ájult el.',
      'A "megnéznéd a raktárban?" mondattól már reflexből megrándul a szemhéja.'
    , 'Helping last-minute shoppers with a warm smile from behind the counter!',
      'Surviving 8 hours a day of the exact same 3 holiday songs on loop.',
      'If one more customer asks "do you have it in the back," she ascends to heaven.'
    ),
    intro: sp(
      'A Pláza tele van! Nézd meg a különös csomagolást a pultnál, figyeld a kesztyű-vásárlást, és találkozz az égi vendéggel!',
      'December 23, 18:45. A kassza hibát jelez, a vásárlók pánikolnak — te viszont minden titkot látsz.',
      'Valaki visszahozta a 2019-es bejglit blokk nélkül. Derítsd ki, honnan jött!'
    , 'The mall is bustling! Inspect the mysterious barcode, spot the secret mitten order, and meet a very polite angel.',
      'Dec 23, 6:45 PM. Checkout 4 is beeping again — and you see all the neighborhood’s secrets.',
      'Someone tried to return a 2019 bejgli without a receipt. Investigate this crime.'
    ),
    hint: sp(
      'A Plázában nézd meg a csomagolópultot (fényes vonalkód) és a 4-es kasszát (kesztyű rendelés)!',
      'Pláza vonalkód → Kesztyű rendelés → Főtér jegyzőkönyv → Beszélgetés az Angyallal!',
      'Három nyom = három feloldott karakter (Angyal, Morcos Bácsi, Pálinka-Bácsi)!'
    , 'Check the gift-wrap kiosk barcode and Checkout 4 mitten order, then check the 1984 tram ledger on the Square!',
      'Mall barcode → Mitten order → Town Square tram ledger → Wrap up with the Angel!',
      'Unlock the entire uncle department + celestial logistics in one shift.'
    ),
    startingStats: { budget: 48000, sanity: 70, harmony: 82, spirit: 66 },
    startingItems: ['scanner'],
    startingSceneId: 'felsobejgli_mall',
    unlockedByHint: txt('Kezdettől elérhető', 'Unlocked from the start'),
    checklist: [
      { id: 'r_tag', label: txt('Olvasd le a fényes vonalkódot', 'Scan the glowing celestial barcode'), doneFlag: 'ret_tag_done' },
      { id: 'r_mit', label: txt('Fedezd fel a kesztyű-rendelést', 'Inspect the anonymous mitten order'), doneFlag: 'ret_mit_done' },
      { id: 'r_tram', label: txt('Találd meg az 1984-es jegyzőkönyvet', 'Find the 1984 tree ledger'), doneFlag: 'ret_tram_done' },
    ],
    items: {
      scanner: {
        id: 'scanner', icon: '🔫',
        name: txt('Vonalkód-leolvasó', 'Price Scanner'),
        description: sp('Pitty! Mindent leolvas pillanatok alatt.', 'Pitty-pitty-pitty. Még álmodban is hallod.', 'Képes leolvasni az emberiség türelmét is: 0 Ft.', 'Beep! Scans festive bargains in a blink.', 'You still hear its beep in your sleep.', 'Reads your customer’s patience level: error 404.'),
      },
      extra_tape: {
        id: 'extra_tape', icon: '🧻',
        name: txt('Végtelen ragasztószalag', 'Emergency Gift Tape'),
        description: sp('Minden szakadt masni megmentője!', 'Ezzel ragasztották meg a bejglit is 2022-ben.', 'Tartósabb, mint a legtöbb újévi fogadalom.', 'Saves any torn wrapping paper!', 'The exact tape keeping the Cursed Bejgli sealed.', 'Stronger than most New Year’s resolutions.'),
      },
    },
    combines: [],
    scenes: {
      felsobejgli_mall: {
        sceneId: 'felsobejgli_mall',
        dateLabel: txt('Dec 23 · Felsőbejgli Pláza', 'Dec 23 · Mall Rush Finale'),
        tvGag: sp('A pláza hatalmas tévéjén is hópelyhek és Kevin nevetése látszik.', 'A "Last Christmas" 19. alkalommal szól ma. Az arany fenyő is szenved.', 'Békés zene? Dehogy, ez már pszichológiai állóképességi teszt.', 'Giant gold tree gleams over cheerful shoppers!', 'Last Christmas has played 19 times since noon.', 'Even the velvet ropes are begging for silence.'),
        ambientText: txt('Csengőhang, pittyegő kassza és susogó zacskók.', 'Sleigh bells, beeping registers, rustling bags.'),
        exits: ['alsobejgli_square', 'celestial_logistics'],
        hotspots: [
          {
            id: 'ret_barcode', x: 18, y: 62, w: 18, h: 20, icon: '✨', label: txt('Fényes vonalkód', 'Glowing Barcode'),
            defaultVerb: 'USE',
            look: sp('Egy arany csillag fénylik a csomagolópulton!', 'A leolvasó azt írta ki: "Égi Logisztika — nem eladó!"', 'A 2019-es bejgli alatt egy mennyei garanciacímke világít!', 'A golden star barcode shimmers on the gift-wrap kiosk!', 'Your scanner reads: "Celestial Logistics — Priceless."', 'Hidden beneath 2019 tape: a literal heavenly shipping label.'),
            interactSetFlag: 'ret_tag_done', interactUnlockClueId: 'clue_celestial_tag', interactUnlockHeroId: 'angel',
            interactDelta: { spirit: 15, karma: 8, score: 220 },
            interactMessage: sp('Égi nyom rögzítve! Angyal Gyakornok feloldva!', 'Piros fonál rögzítve! Feloldva: Angyal Gyakornok!', 'Pitty! Angyal Gyakornok feloldva!', 'Celestial clue pinned! Angel Intern unlocked!', 'Red string added! Angel Intern unlocked!', 'Beep! Angel Intern unlocked!'),
          },
          {
            id: 'ret_mittens', x: 80, y: 66, w: 18, h: 20, icon: '🧤', label: txt('4-es kassza rendelés', 'Checkout 4 Order'),
            defaultVerb: 'LOOK',
            look: sp('A Morcos Bácsi titokban három pár meleg kesztyűt vett a gyerekeknek!', 'Aki mindig morgolódik... névtelenül fizetett a szomszédoknak!', 'Lebukott a legnagyobb titkos jótevő a lakótelepen!', 'Grumpy Uncle anonymously bought warm mittens for three neighborhood kids!', 'Plot twist of the century: the grumpiest man on the block is a secret Santa!', 'Caught red-handed doing aggressive kindness.'),
            interactSetFlag: 'ret_mit_done', interactUnlockClueId: 'clue_wool_mittens', interactUnlockHeroId: 'grumpyuncle',
            interactDelta: { harmony: 16, spirit: 16, karma: 14, score: 260 },
            interactMessage: sp('Milyen megható! Morcos Bácsi feloldva!', 'Hatalmas titok a táblán! Feloldva: Morcos Bácsi!', 'Titkos jóság leleplezve! Morcos Bácsi feloldva!', 'How heartwarming! Grumpy Uncle unlocked!', 'Huge secret pinned! Grumpy Uncle unlocked!', 'Exposed his soft heart! Grumpy Uncle unlocked!'),
          },
          {
            id: 'ret_tape', x: 50, y: 58, w: 14, h: 14, icon: '🧻', label: txt('Ragasztószalag', 'Gift Tape'),
            defaultVerb: 'PICKUP', pickupItemId: 'extra_tape', pickupOnce: true, hiddenWhenFlag: 'got_ret_tape',
            look: sp('Mindig kell egy tartalék tekercs!', 'Az egész ünnep ragasztószalagon lóg.', 'Ha ez elfogy, összeomlik a nyugati civilizáció.', 'Always keep a backup roll!', 'Holds 70% of all presents together.', 'If this runs out, society ends.'),
            pickupMessage: sp('Elraktad a ragasztószalagot!', 'Tartalék szalag megszerezve!', 'Ragasztó-biztonság maxon.', 'Grabbed the extra gift tape!', 'Tape secured!', 'Emergency adhesive acquired.'),
            interactSetFlag: 'got_ret_tape',
          },
        ],
      },
      alsobejgli_square: {
        sceneId: 'alsobejgli_square',
        dateLabel: txt('Dec 24 · Műszak után', 'Dec 24 · After Shift'),
        tvGag: sp('Végre csend és csillogó hóesés!', 'Vége a műszaknak — a füled még mindig pittyeg, de szabad vagy!', 'Egyedül a kocsma és a 48 000 LED maradt ébren.', 'Quiet falling snow after a long shift!', 'Clocked out! Your ears still softly beep.', 'Only the pub and the LED fortress remain awake.'),
        ambientText: txt('Nyugodt havazás és meleg pub-fény.', 'Peaceful snow and warm pub light.'),
        exits: ['felsobejgli_mall', 'celestial_logistics'],
        hotspots: [
          {
            id: 'ret_ledger', x: 40, y: 58, w: 14, h: 20, icon: '📜', label: txt('1984-es jegyzőkönyv', '1984 Tram Ledger'),
            defaultVerb: 'LOOK',
            look: sp('Ebben az áll, hogy Alsóbejgli fája 12 cm-rel magasabb volt 1984-ben!', 'A helyi politika Szent Grálja — a bácsi örülni fog!', 'Ha ezt elviszed a kocsmába, két órás beszédet kapsz a 42-es villamosról!', 'Official proof Alsóbejgli’s pine was 12 cm taller back in 1984!', 'The Holy Grail of fake local politics! Uncle will flip.', 'Instant 45-minute speech unlocked on Tram 42 budget rules.'),
            interactSetFlag: 'ret_tram_done', interactUnlockClueId: 'clue_tram_charter', interactUnlockHeroId: 'palinkauncle',
            interactDelta: { spirit: 12, score: 210 },
            interactMessage: sp('Jegyzőkönyv elmentve! A Nagybácsi sztorija feloldva!', 'Piros fonál rögzítve! Feloldva: Pálinka & Politika Bácsi!', 'Helyi história megszerezve! Bácsi feloldva!', '1984 ledger pinned! Local-Politics Uncle unlocked!', 'Red string added! Uncle unlocked!', 'Ammo secured! Politics Uncle unlocked!'),
          },
        ],
      },
      celestial_logistics: {
        sceneId: 'celestial_logistics',
        dateLabel: txt('Dec 24 23:00 · Égi látogatás', 'Dec 24 23:00 · Cloud Visit'),
        tvGag: sp('A felhőirodában is melegen világít egy csillagos lámpa.', 'Még Jézuska raktárában is van egy eltévedt "Last Christmas" CD.', 'A mennyei nyomtató is elakadt. Legalább igazságos a világ.', 'Warm cloud glow and sparkling wishes!', 'Even Heaven has a jammed printer on Dec 24.', 'Celestial ERP says "try turning it off and praying."'),
        ambientText: txt('Puha felhők és arany csilingelés.', 'Soft clouds and golden chimes.'),
        exits: ['felsobejgli_mall', 'alsobejgli_square'],
        hotspots: [
          {
            id: 'ret_angel_fin', x: 50, y: 54, w: 20, h: 26, icon: '😇', label: txt('Angyal Gyakornok (Zárás)', 'Angel Intern (Finale)'),
            isCharacter: true, portrait: 'angel', dialogueId: 'dlg_ret_finale',
            look: sp('Egy nagyon kedves, kicsit kávés szárnyú gyakornok mosolyog rád!', 'Köszöni, hogy kibírtad a 4-es kasszát!', 'Adna egy arany glóriát, de sajnos csak "köszönet-matricája" van.', 'A very polite angel intern with coffee-stained wings!', 'Thanks you for surviving Checkout 4!', 'Would give you a golden halo, only has sticker coupons.'),
          },
        ],
      },
    },
    dialogues: {
      dlg_ret_finale: {
        id: 'dlg_ret_finale', speaker: 'angel', portrait: 'angel', speakerName: txt('Angyal Gyakornok', 'Angel Intern'),
        text: sp(
          'Köszönöm a türelmedet és minden mosolyodat! Megérdemelsz egy nyugodt ünnepet!',
          'Beírtam a jelentésbe: "A kasszás hősileg megvédte a várost a káosztól."',
          'Égi audit: 10/10 türelem. Ezt nem sokan kapják meg!'
        , 'Thank you for every warm smile during the rush! You earned a cozy Christmas!',
          'Logged in my audit: "Held Checkout 4 against total chaos with grace."',
          'Celestial rating: 10/10 patience. Practically sainthood.'
        ),
        choices: [
          { id: 'c_ret_fin', label: txt('Pihenj egyet! (Befejezés)', 'Clock out & celebrate! (Finish)'), triggerEndingId: 'ret_heart', delta: { karma: 14 }, response: sp('Boldog karácsonyt!', 'Végre csend!', 'Hős vagy!', 'Merry Christmas!', 'Blessed silence!', 'Absolute legend!') },
        ],
      },
    },
    softFails: defaultSoftFails('Dóra', 'Dora'),
    endings: [
      {
        id: 'ret_heart', kind: 'heartwarming',
        title: txt('A Csendes Hősök Éjszakája', 'Night of the Unsung Hero'),
        summary: sp(
          'Amikor bezárt a pláza, a legnagyobb csoda a jóságod volt: mindenki mosolyogva tért haza.',
          'Leállt a kassza, elhallgatott a zene, és egyetlen kedves szó többet ért minden akciónál.',
          'Túlélted a rohamot, lebuktattad a Morcos Bácsi jóságát, és még egy angyalt is megmosolyogtattál!'
        , 'When the mall closed at last, your kindness was the quiet miracle that sent everyone home smiling.',
          'Register off, music silent — proving one kind word beats every 70% sale.',
          'Survived the rush, exposed Grumpy Uncle’s secret mittens, and impressed an actual angel!'
        ),
        epilogue: sp('Feloldva: Angyal Gyakornok, Morcos Bácsi és Nagybácsi!', 'Három új szál nyílt meg!', 'Nézd meg a Titkok Tábláját!', 'Angel Intern, Grumpy Uncle, and Local-Politics Uncle unlocked!', 'Three new storylines await!', 'Check the Corkboard!'),
        bejgliNote: sp('Végre valaki, aki jól bánt velem a kasszánál!', 'Becsülöm, hogy nem szúrtad ki a fóliám.', 'Örök hálám, pittyenős barátom.', 'Thank you for treating my barcode gently!', 'Respect for not ripping my cellophane.', 'Forever grateful, Checkout Hero.'),
        unlockHeroIds: ['angel', 'grumpyuncle', 'palinkauncle'], bonusScore: 640, karmaDelta: 16, achievementId: 'first_hero',
      },
    ],
  },
];
