import type { HeroDef, HeroId, LocalizedSpiceText, LocalizedText, NamingEntry, PlayableHeroId, SceneId } from '../../types/game';
import { defaultSoftFails, sp, txt } from './helpers';

export interface CompactHeroSpec {
  id: PlayableHeroId;
  order: number;
  town: HeroDef['town'];
  accentColor: string;
  names: NamingEntry;
  tagline: LocalizedSpiceText;
  intro: LocalizedSpiceText;
  hint: LocalizedSpiceText;
  stats: { budget: number; sanity: number; harmony: number; spirit: number };
  unlockedByHint: LocalizedText;
  startingItem: { id: string; icon: string; name: LocalizedText; desc: LocalizedSpiceText };
  scene1: {
    id: SceneId;
    date: LocalizedText;
    tv: LocalizedSpiceText;
    ambient: LocalizedText;
    itemHotspot: { id: string; x: number; y: number; icon: string; label: LocalizedText; look: LocalizedSpiceText; itemId: string; itemName: LocalizedText; itemDesc: LocalizedSpiceText };
    clueHotspot: { id: string; x: number; y: number; icon: string; label: LocalizedText; look: LocalizedSpiceText; clueId: string; unlockHero?: PlayableHeroId; msg: LocalizedSpiceText; shortcutClueId?: string };
    propHotspot: { id: string; x: number; y: number; icon: string; label: LocalizedText; look: LocalizedSpiceText; msg: LocalizedSpiceText };
  };
  scene2: {
    id: SceneId;
    date: LocalizedText;
    tv: LocalizedSpiceText;
    ambient: LocalizedText;
    npcId: HeroId | 'bejgli';
    npcName: LocalizedText;
    npcLine: LocalizedSpiceText;
    choiceKindLabel: LocalizedText;
    choiceKindResp: LocalizedSpiceText;
    choiceSarcLabel: LocalizedText;
    choiceSarcResp: LocalizedSpiceText;
    targetHotspot: { id: string; x: number; y: number; icon: string; label: LocalizedText; look: LocalizedSpiceText; msg: LocalizedSpiceText; unlockHero?: PlayableHeroId };
  };
  scene3: {
    id: SceneId;
    date: LocalizedText;
    tv: LocalizedSpiceText;
    ambient?: LocalizedText;
    finaleLabel: LocalizedText;
    finaleLook: LocalizedSpiceText;
    finaleLine: LocalizedSpiceText;
    finaleBtn: LocalizedText;
  };
  unlockHeroIds: PlayableHeroId[];
  endingHeartTitle: LocalizedText;
  endingHeartSummary: LocalizedSpiceText;
  endingHeartEpilogue: LocalizedSpiceText;
  endingBejgliNote: LocalizedSpiceText;
  endingChaosTitle: LocalizedText;
  endingChaosSummary: LocalizedSpiceText;
}

export function buildHero(s: CompactHeroSpec): HeroDef {
  const fItem = `${s.id}_got_item`;
  const fClue = `${s.id}_clue_done`;
  const fNpc = `${s.id}_npc_done`;
  const fTarget = `${s.id}_target_done`;
  const baseName = s.names.role;

  return {
    id: s.id,
    order: s.order,
    town: s.town,
    accentColor: s.accentColor,
    names: s.names,
    tagline: s.tagline,
    intro: s.intro,
    hint: s.hint,
    startingStats: s.stats,
    startingItems: [s.startingItem.id],
    startingSceneId: s.scene1.id,
    unlockedByHint: s.unlockedByHint,
    checklist: [
      { id: `${s.id}_chk1`, label: s.scene1.itemHotspot.label, doneFlag: fItem },
      { id: `${s.id}_chk2`, label: s.scene1.clueHotspot.label, doneFlag: fClue },
      { id: `${s.id}_chk3`, label: s.scene2.targetHotspot.label, doneFlag: fTarget },
    ],
    items: {
      [s.startingItem.id]: {
        id: s.startingItem.id, icon: s.startingItem.icon, name: s.startingItem.name, description: s.startingItem.desc,
      },
      [s.scene1.itemHotspot.itemId]: {
        id: s.scene1.itemHotspot.itemId, icon: s.scene1.itemHotspot.icon, name: s.scene1.itemHotspot.itemName, description: s.scene1.itemHotspot.itemDesc,
      },
      [`${s.id}_bundle`]: {
        id: `${s.id}_bundle`, icon: '✨',
        name: txt('Ünnepi megoldás', 'Holiday Solution'),
        description: sp('Két nagyszerű ötlet összerakva!', 'A zsenialitás és a ragasztószalag gyermeke.', 'Törvényes önvédelem decemberben.', 'Two bright ideas combined!', 'Half genius, half gift tape.', 'Legal self-defense in December.'),
      },
    },
    combines: [
      {
        itemA: s.startingItem.id,
        itemB: s.scene1.itemHotspot.itemId,
        resultId: `${s.id}_bundle`,
        consumeInputs: true,
        message: sp('Szuper kombináció! Készen állsz a megoldásra!', 'Összeraktad! Még a Bejgli is tapsolna, ha lenne keze.', 'Zseniális húzás — ezt még Felsőbejgliben is megirigyelnék.', 'Awesome combo! Ready to shine!', 'Combined! Even the Bejgli would clap if it had hands.', 'Brilliant move — Felsőbejgli could never.'),
        delta: { spirit: 12, score: 150 },
      },
    ],
    scenes: {
      [s.scene1.id]: {
        sceneId: s.scene1.id,
        dateLabel: s.scene1.date,
        tvGag: s.scene1.tv,
        ambientText: s.scene1.ambient,
        exits: [s.scene2.id, s.scene3.id],
        hotspots: [
          {
            id: s.scene1.itemHotspot.id, x: s.scene1.itemHotspot.x, y: s.scene1.itemHotspot.y, w: 14, h: 16,
            icon: s.scene1.itemHotspot.icon, label: s.scene1.itemHotspot.label, defaultVerb: 'PICKUP',
            pickupItemId: s.scene1.itemHotspot.itemId, pickupOnce: true, hiddenWhenFlag: fItem,
            look: s.scene1.itemHotspot.look,
            pickupMessage: sp('Megszerezted! Próbáld kombinálni a kezdőtárgyaddal!', 'Zsebre téve! Kombináld bátran a másik tárgyaddal!', 'Zsákmány bezsebelve. Használd, mielőtt valaki lenyúlja.', 'Picked it up! Try combining it with your starter item!', 'Pocketed! Combine it with your starting item for magic.', 'Loot secured. Deploy before a relative borrows it permanently.'),
            interactSetFlag: fItem, interactDelta: { spirit: 8, score: 120 },
          },
          {
            id: s.scene1.clueHotspot.id, x: s.scene1.clueHotspot.x, y: s.scene1.clueHotspot.y, w: 16, h: 20,
            icon: s.scene1.clueHotspot.icon, label: s.scene1.clueHotspot.label, defaultVerb: 'LOOK',
            look: s.scene1.clueHotspot.look,
            interactSetFlag: fClue, interactUnlockClueId: s.scene1.clueHotspot.clueId,
            interactUnlockHeroId: s.scene1.clueHotspot.unlockHero,
            interactDelta: { karma: 6, spirit: 10, score: 200 },
            interactMessage: s.scene1.clueHotspot.msg,
            shortcutClueId: s.scene1.clueHotspot.shortcutClueId,
            shortcutSetFlag: fClue,
            shortcutDelta: { sanity: 15, harmony: 15, score: 220 },
            shortcutMessage: sp('A Titkok Táblája segített — extra bónusz!', 'A piros fonal lerövidítette a káoszt (+15 nyugalom)!', 'Kijátszottad a rendszert a táblával. Respect!', 'Your Corkboard clue unlocked a breezy shortcut!', 'Red string skipped half the hassle (+15 Sanity)!', 'Speedran holiday drama using Corkboard wisdom!'),
          },
          {
            id: s.scene1.propHotspot.id, x: s.scene1.propHotspot.x, y: s.scene1.propHotspot.y, w: 14, h: 18,
            icon: s.scene1.propHotspot.icon, label: s.scene1.propHotspot.label, defaultVerb: 'LOOK',
            look: s.scene1.propHotspot.look, interactMessage: s.scene1.propHotspot.msg,
            interactDelta: { sanity: 5, chaos: 5 },
          },
        ],
      },
      [s.scene2.id]: {
        sceneId: s.scene2.id,
        dateLabel: s.scene2.date,
        tvGag: s.scene2.tv,
        ambientText: s.scene2.ambient,
        exits: [s.scene1.id, s.scene3.id],
        hotspots: [
          {
            id: `${s.id}_npc_spot`, x: 34, y: 52, w: 18, h: 28,
            icon: '💬', label: s.scene2.npcName, isCharacter: true, portrait: s.scene2.npcId,
            dialogueId: `${s.id}_dlg_npc`,
            look: sp('Egy fontos szomszéd — érdemes beszélgetni vele!', 'Szóba áll veled. Támogatást vár.', 'Légy kedves, vagy légy vicces. Mindkettő működik.', 'A key neighbor worth talking to!', 'Ready for festive banter and tiny crises.', 'Be sweet or be sarcastic — both earn points.'),
          },
          {
            id: s.scene2.targetHotspot.id, x: s.scene2.targetHotspot.x, y: s.scene2.targetHotspot.y, w: 18, h: 22,
            icon: s.scene2.targetHotspot.icon, label: s.scene2.targetHotspot.label, defaultVerb: 'USE',
            look: s.scene2.targetHotspot.look,
            useItemId: `${s.id}_bundle`, useItemConsume: false, useItemSetFlag: fTarget,
            useItemUnlockHeroId: s.scene2.targetHotspot.unlockHero,
            useItemDelta: { harmony: 16, spirit: 18, karma: 10, score: 260 },
            useItemMessage: s.scene2.targetHotspot.msg,
            interactSetFlag: fTarget,
            interactUnlockHeroId: s.scene2.targetHotspot.unlockHero,
            interactDelta: { harmony: 10, spirit: 10, score: 170 },
            interactMessage: s.scene2.targetHotspot.msg,
          },
        ],
      },
      [s.scene3.id]: {
        sceneId: s.scene3.id,
        dateLabel: s.scene3.date,
        tvGag: s.scene3.tv,
        ambientText: s.scene3.ambient ?? txt('Ünnepi melegség és hulló hó.', 'Festive warmth and gentle snow.'),
        exits: [s.scene1.id, s.scene2.id],
        hotspots: [
          {
            id: `${s.id}_finale_spot`, x: 52, y: 58, w: 22, h: 28,
            icon: '🎄', label: s.scene3.finaleLabel, isCharacter: true, portrait: 'bejgli',
            dialogueId: `${s.id}_dlg_fin`, look: s.scene3.finaleLook,
          },
        ],
      },
    },
    dialogues: {
      [`${s.id}_dlg_npc`]: {
        id: `${s.id}_dlg_npc`, speaker: s.scene2.npcId, portrait: s.scene2.npcId,
        speakerName: s.scene2.npcName, text: s.scene2.npcLine,
        choices: [
          {
            id: `${s.id}_ck`, label: s.scene2.choiceKindLabel, isKindness: true, setFlag: fNpc,
            delta: { karma: 14, harmony: 12, spirit: 10, score: 200 }, response: s.scene2.choiceKindResp,
          },
          {
            id: `${s.id}_cs`, label: s.scene2.choiceSarcLabel, setFlag: fNpc,
            delta: { sanity: 10, chaos: 12, score: 140 }, response: s.scene2.choiceSarcResp,
          },
        ],
      },
      [`${s.id}_dlg_fin`]: {
        id: `${s.id}_dlg_fin`, speaker: 'bejgli', portrait: 'bejgli',
        speakerName: txt('Az Elátkozott Bejgli', 'The Cursed Bejgli'),
        text: s.scene3.finaleLine,
        choices: [
          {
            id: `${s.id}_fin_h`, label: s.scene3.finaleBtn,
            triggerEndingId: `${s.id}_heart`, delta: { karma: 10 },
            response: sp('Boldog karácsonyt!', 'Szép volt!', 'Túlélve!', 'Merry Christmas!', 'Nicely done!', 'Survived!'),
          },
          {
            id: `${s.id}_fin_c`, label: txt('Káosz-zárás viccből!', 'Chaos ending for fun!'),
            triggerEndingId: `${s.id}_chaos`, delta: { chaos: 30, karma: -4 },
            response: sp('Hopplá — vicces lett!', 'Ez igen káoszos lett!', 'Történelmi káosz!', 'Oops — hilariously chaotic!', 'Peak holiday chaos!', 'Glorious disaster!'),
          },
        ],
      },
    },
    softFails: defaultSoftFails(baseName.hu, baseName.en),
    endings: [
      {
        id: `${s.id}_heart`, kind: 'heartwarming',
        title: s.endingHeartTitle, summary: s.endingHeartSummary, epilogue: s.endingHeartEpilogue,
        bejgliNote: s.endingBejgliNote, unlockHeroIds: s.unlockHeroIds,
        bonusScore: 600, karmaDelta: 14, achievementId: 'first_hero',
      },
      {
        id: `${s.id}_chaos`, kind: 'disaster',
        title: s.endingChaosTitle, summary: s.endingChaosSummary,
        epilogue: sp('Szerencsére mindenki sokat nevetett — próbáld ki a többieket is!', 'A káoszból mindig a legjobb családi sztorik születnek!', 'Legendás baleset. A szomszédok örökké emlegetik.', 'Everyone laughed so hard it turned cozy anyway!', 'Chaos creates the best family stories!', 'Legendary holiday blooper.'),
        bejgliNote: sp('Azért még mindig szeretlek!', 'Ezt ne írd bele a családi csoportba.', 'Király káosz, 10/10.', 'Still cheering for you!', 'Maybe delete the group-chat video.', 'Elite chaos. 10/10.'),
        unlockHeroIds: s.unlockHeroIds, bonusScore: 420, karmaDelta: -6, achievementId: 'first_hero',
      },
    ],
  };
}
