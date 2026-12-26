import type {
  ActiveRun,
  DifficultyPreset,
  GameSettings,
  HeroId,
  HotspotDef,
  MeterDelta,
  PlayableHeroId,
  SavePayload,
  SceneId,
  TimeSlot,
  Verb,
} from '../types/game';
import {
  DIFFICULTY_PRESETS,
  getKarmaBadge,
  pickText,
  SEASONAL_MINI_EVENTS,
  STARTER_HERO_IDS,
  VERB_FALLBACK_LINES,
} from '../data/localization';
import { getHeroById, PLAYABLE_HERO_IDS } from '../data/heroes';

export const SAVE_STORAGE_KEY = 'alsobejgli_save_v1';

export const DEFAULT_SETTINGS: GameSettings = {
  lang: 'hu',
  spice: 'sarcastic',
  controlMode: 'smart',
  namingStyle: 'role',
  difficulty: 'normal',
  customDifficulty: { ...DIFFICULTY_PRESETS.normal.custom },
  textSize: 'md',
  textSpeed: 'normal',
  highlightHotspots: true,
  reducedMotion: false,
  musicVolume: 0.35,
  sfxVolume: 0.65,
  muted: false,
  roboticTts: false,
  currency: 'HUF',
};

export function createInitialSave(lang: 'hu' | 'en' = 'hu'): SavePayload {
  return {
    version: 1,
    unlockedHeroes: [...STARTER_HERO_IDS] as PlayableHeroId[],
    completedHeroes: [],
    trueEndingCompleted: false,
    heroEndings: {},
    corkboardClues: [],
    achievements: [],
    totalScore: 0,
    bestSanity: 0,
    biggestChaos: 0,
    karma: 0,
    displayName: lang === 'hu' ? 'Alsóbejgli Túlélő' : 'Alsóbejgli Survivor',
    settings: { ...DEFAULT_SETTINGS, lang, currency: lang === 'hu' ? 'HUF' : 'EUR' },
    activeRun: null,
    updatedAt: new Date().toISOString(),
  };
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function applyDelta(
  run: ActiveRun,
  delta: MeterDelta | undefined,
  settings: GameSettings
): ActiveRun {
  if (!delta) return run;
  const drainScale = 0.5 + settings.customDifficulty.meterDrain / 100; // 0.5 .. 1.5
  const scaleNeg = (n: number) => (n < 0 ? Math.round(n * drainScale) : n);
  return {
    ...run,
    budget: run.budget + scaleNeg(delta.budget ?? 0),
    sanity: clamp(run.sanity + scaleNeg(delta.sanity ?? 0), 0, 100),
    harmony: clamp(run.harmony + scaleNeg(delta.harmony ?? 0), 0, 100),
    spirit: clamp(run.spirit + scaleNeg(delta.spirit ?? 0), 0, 100),
    karma: clamp(run.karma + (delta.karma ?? 0), -100, 100),
    chaos: clamp(run.chaos + (delta.chaos ?? 0), 0, 9999),
    score: Math.max(0, run.score + (delta.score ?? 0)),
  };
}

export function advanceTime(run: ActiveRun, settings: GameSettings): ActiveRun {
  if (settings.customDifficulty.timePressure < 20) {
    return { ...run, tvAdIndex: (run.tvAdIndex + 1) % 4 };
  }
  const slots: TimeSlot[] = ['morning', 'afternoon', 'evening'];
  const idx = slots.indexOf(run.timeSlot);
  const actionsLeft = run.actionsLeft - 1;
  if (actionsLeft > 0) {
    return { ...run, actionsLeft, tvAdIndex: (run.tvAdIndex + 1) % 4 };
  }
  const nextIdx = (idx + 1) % 3;
  const nextDay = nextIdx === 0 ? Math.min(47, run.day + 1) : run.day;
  const drain = settings.customDifficulty.timePressure >= 75 ? 3 : 1;
  return {
    ...run,
    day: nextDay,
    timeSlot: slots[nextIdx],
    actionsLeft: settings.customDifficulty.timePressure >= 75 ? 2 : 3,
    sanity: clamp(run.sanity - drain, 0, 100),
    tvAdIndex: (run.tvAdIndex + 1) % 4,
  };
}

export function checkSoftFail(
  run: ActiveRun,
  settings: GameSettings
): { run: ActiveRun; triggeredTitle: string | null; triggeredText: string | null } {
  const hero = getHeroById(run.heroId);
  const triggers: Array<'budget' | 'sanity' | 'harmony'> = [];
  if (run.budget <= 0 && hero.startingStats.budget > 0) triggers.push('budget');
  if (run.sanity <= 0) triggers.push('sanity');
  if (run.harmony <= 0) triggers.push('harmony');
  if (triggers.length === 0) return { run, triggeredTitle: null, triggeredText: null };

  const stat = triggers[0];
  const detour = hero.softFails.find((s) => s.stat === stat) || hero.softFails[0];
  const recovered = applyDelta(run, detour.recovery, {
    ...settings,
    customDifficulty: { ...settings.customDifficulty, meterDrain: 0 },
  });
  return {
    run: {
      ...recovered,
      softFailCount: run.softFailCount + 1,
      logSpeaker: 'bejgli',
      logMessage: `${detour.title[settings.lang]} — ${pickText(detour.text, settings.lang, settings.spice)}`,
    },
    triggeredTitle: detour.title[settings.lang],
    triggeredText: pickText(detour.text, settings.lang, settings.spice),
  };
}

export function startHeroRun(save: SavePayload, heroId: HeroId): SavePayload {
  const hero = getHeroById(heroId);
  const run: ActiveRun = {
    heroId,
    sceneId: hero.startingSceneId,
    day: hero.isTrueEnding ? 47 : Math.max(1, Math.min(40, hero.order * 2)),
    timeSlot: 'morning',
    actionsLeft: save.settings.customDifficulty.timePressure >= 75 ? 2 : 3,
    budget: hero.startingStats.budget,
    sanity: hero.startingStats.sanity,
    harmony: hero.startingStats.harmony,
    spirit: hero.startingStats.spirit,
    karma: 0,
    chaos: 0,
    score: 0,
    inventory: [...hero.startingItems],
    flags: [],
    kindnessCount: 0,
    softFailCount: 0,
    hintsUsed: 0,
    activeDialogueId: null,
    activeEndingId: null,
    logSpeaker: 'bejgli',
    logMessage: pickText(hero.intro, save.settings.lang, save.settings.spice),
    tvAdIndex: 0,
  };
  return { ...save, activeRun: run, updatedAt: new Date().toISOString() };
}

function addUnique<T>(list: T[], item: T | undefined): T[] {
  if (!item || list.includes(item)) return list;
  return [...list, item];
}

function grantAchievements(save: SavePayload): SavePayload {
  let ach = [...save.achievements];
  if (save.completedHeroes.length >= 1) ach = addUnique(ach, 'first_hero');
  if (save.corkboardClues.length >= 5) ach = addUnique(ach, 'bejgli_whisperer');
  if (STARTER_HERO_IDS.every((id) => save.completedHeroes.includes(id as PlayableHeroId))) {
    ach = addUnique(ach, 'four_starters');
  }
  if (PLAYABLE_HERO_IDS.every((id) => save.completedHeroes.includes(id))) {
    ach = addUnique(ach, 'all_16');
  }
  if (save.trueEndingCompleted) ach = addUnique(ach, 'true_ending');
  if (save.activeRun && save.activeRun.softFailCount >= 1) ach = addUnique(ach, 'chaos_gremlin');
  if (save.activeRun && save.activeRun.kindnessCount >= 1) ach = addUnique(ach, 'kind_soul');
  return { ...save, achievements: ach };
}

export interface ActionResult {
  save: SavePayload;
  toast?: { kind: 'unlock' | 'clue' | 'softfail' | 'achievement' | 'info'; text: string };
  sound: 'click' | 'pickup' | 'combine' | 'success' | 'funny' | 'fanfare' | 'door';
}

export function performCombine(save: SavePayload, itemA: string, itemB: string): ActionResult {
  const run = save.activeRun;
  if (!run || itemA === itemB) return { save, sound: 'click' };
  const hero = getHeroById(run.heroId);
  const recipe = hero.combines.find(
    (r) =>
      (r.itemA === itemA && r.itemB === itemB) ||
      (r.itemA === itemB && r.itemB === itemA)
  );
  if (!recipe) {
    const msg =
      save.settings.lang === 'hu'
        ? save.settings.spice === 'cute'
          ? 'Ez a két dolog most nem passzol össze, de jó ötlet!'
          : 'Ezeket még a DIY Apuka sem tudná összeragasztani.'
        : save.settings.spice === 'cute'
          ? 'Those two don’t quite combine — great curiosity though!'
          : 'Not even duct tape and prayers could combine those two.';
    return {
      save: {
        ...save,
        activeRun: { ...run, logSpeaker: 'bejgli', logMessage: msg },
      },
      sound: 'funny',
    };
  }
  let inv = [...run.inventory];
  if (recipe.consumeInputs) {
    inv = inv.filter((id) => id !== recipe.itemA && id !== recipe.itemB);
  }
  inv = addUnique(inv, recipe.resultId);
  let nextRun = applyDelta(
    {
      ...run,
      inventory: inv,
      logSpeaker: run.heroId,
      logMessage: pickText(recipe.message, save.settings.lang, save.settings.spice),
    },
    recipe.delta,
    save.settings
  );
  let nextSave: SavePayload = {
    ...save,
    corkboardClues: addUnique(save.corkboardClues, recipe.unlockClueId),
    activeRun: nextRun,
    updatedAt: new Date().toISOString(),
  };
  nextSave = grantAchievements(nextSave);
  return {
    save: nextSave,
    sound: 'combine',
    toast: recipe.unlockClueId
      ? {
          kind: 'clue',
          text:
            save.settings.lang === 'hu'
              ? 'Új piros fonal került a Titkok Táblájára!'
              : 'New red-string clue pinned to the Secrets Board!',
        }
      : undefined,
  };
}

export function performHotspotAction(
  save: SavePayload,
  hotspot: HotspotDef,
  verb: Verb,
  selectedItemId: string | null
): ActionResult {
  const run = save.activeRun;
  if (!run) return { save, sound: 'click' };
  const hero = getHeroById(run.heroId);
  const { lang, spice } = save.settings;

  // 1. Corkboard shortcut!
  if (
    hotspot.shortcutClueId &&
    save.corkboardClues.includes(hotspot.shortcutClueId) &&
    hotspot.shortcutSetFlag &&
    !run.flags.includes(hotspot.shortcutSetFlag) &&
    verb !== 'LOOK'
  ) {
    let nextRun = applyDelta(
      {
        ...run,
        flags: addUnique(run.flags, hotspot.shortcutSetFlag),
        logSpeaker: 'bejgli',
        logMessage: hotspot.shortcutMessage
          ? pickText(hotspot.shortcutMessage, lang, spice)
          : hotspot.label[lang],
      },
      hotspot.shortcutDelta,
      save.settings
    );
    const unlocked = hotspot.useItemUnlockHeroId ?? hotspot.interactUnlockHeroId;
    let nextSave: SavePayload = {
      ...save,
      unlockedHeroes: addUnique(save.unlockedHeroes, unlocked),
      activeRun: nextRun,
      updatedAt: new Date().toISOString(),
    };
    nextSave = grantAchievements(nextSave);
    return {
      save: nextSave,
      sound: 'success',
      toast: { kind: 'clue', text: lang === 'hu' ? 'Titkok Táblája rövidítés aktiválva!' : 'Secrets Board shortcut activated!' },
    };
  }

  const alreadyDone = Boolean(hotspot.interactSetFlag && run.flags.includes(hotspot.interactSetFlag));
  const isClueInspect = Boolean(
    (hotspot.interactUnlockClueId || hotspot.interactUnlockHeroId) &&
      !alreadyDone &&
      !hotspot.dialogueId &&
      !hotspot.pickupItemId &&
      !hotspot.interactTriggerEndingId &&
      !hotspot.interactSceneId
  );

  // 2. LOOK verb always gives witty commentary (no slot cost!), except first inspection of clue hotspots
  if (verb === 'LOOK' && !isClueInspect) {
    return {
      save: {
        ...save,
        activeRun: {
          ...run,
          logSpeaker: hotspot.portrait ?? run.heroId,
          logMessage: pickText(hotspot.look, lang, spice),
        },
        updatedAt: new Date().toISOString(),
      },
      sound: 'click',
    };
  }

  // 3. Using/Giving a selected item onto the hotspot
  if (selectedItemId && (verb === 'USE' || verb === 'GIVE')) {
    if (hotspot.useItemId === selectedItemId) {
      let inv = hotspot.useItemConsume
        ? run.inventory.filter((i) => i !== selectedItemId)
        : [...run.inventory];
      inv = addUnique(inv, hotspot.useItemGiveId);
      let nextRun = applyDelta(
        {
          ...run,
          inventory: inv,
          flags: addUnique(run.flags, hotspot.useItemSetFlag),
          logSpeaker: run.heroId,
          logMessage: hotspot.useItemMessage
            ? pickText(hotspot.useItemMessage, lang, spice)
            : pickText(hotspot.look, lang, spice),
        },
        hotspot.useItemDelta,
        save.settings
      );
      nextRun = advanceTime(nextRun, save.settings);
      const sf = checkSoftFail(nextRun, save.settings);
      nextRun = sf.run;
      let nextSave: SavePayload = {
        ...save,
        unlockedHeroes: addUnique(save.unlockedHeroes, hotspot.useItemUnlockHeroId),
        corkboardClues: addUnique(save.corkboardClues, hotspot.useItemUnlockClueId),
        achievements: addUnique(save.achievements, hotspot.interactAchievementId),
        activeRun: nextRun,
        updatedAt: new Date().toISOString(),
      };
      if (hotspot.useItemTriggerEndingId) {
        return finishHeroEnding(nextSave, hotspot.useItemTriggerEndingId);
      }
      nextSave = grantAchievements(nextSave);
      return {
        save: nextSave,
        sound: sf.triggeredTitle ? 'funny' : 'success',
        toast: sf.triggeredTitle
          ? { kind: 'softfail', text: sf.triggeredTitle }
          : hotspot.useItemUnlockHeroId
            ? { kind: 'unlock', text: lang === 'hu' ? 'Új karakter feloldva!' : 'New hero unlocked!' }
            : hotspot.useItemUnlockClueId
              ? { kind: 'clue', text: lang === 'hu' ? 'Új piros fonal a táblán!' : 'New red-string clue!' }
              : undefined,
      };
    } else {
      const msg =
        lang === 'hu'
          ? spice === 'cute'
            ? `Ez a tárgy most nem működik itt (${hotspot.label.hu}), próbálj mást!`
            : `Hm, ez nem illett ide (${hotspot.label.hu}) — de vicces lett volna!`
          : spice === 'cute'
            ? `That item doesn’t fit on ${hotspot.label.en} yet — try another idea!`
            : `Nope, you can’t solve ${hotspot.label.en} with that. Points for confidence though.`;
      return {
        save: {
          ...save,
          activeRun: { ...run, logSpeaker: 'bejgli', logMessage: msg },
        },
        sound: 'funny',
      };
    }
  }

  const hasPuzzleHandler = Boolean(
    hotspot.interactSetFlag ||
      hotspot.interactUnlockClueId ||
      hotspot.interactUnlockHeroId ||
      hotspot.interactTriggerEndingId ||
      hotspot.interactSceneId
  );

  // 3b. Classic LucasArts verb humor for explicit PUSH/PULL/OPEN/CLOSE/GIVE on non-matching or already-solved hotspots
  if (verb === 'GIVE' && !selectedItemId) {
    return {
      save: {
        ...save,
        activeRun: {
          ...run,
          logSpeaker: 'bejgli',
          logMessage: pickText(VERB_FALLBACK_LINES.GIVE, lang, spice),
        },
      },
      sound: 'funny',
    };
  }
  if (
    (verb === 'PUSH' || verb === 'PULL' || verb === 'OPEN' || verb === 'CLOSE') &&
    hotspot.defaultVerb !== verb &&
    (!hasPuzzleHandler || alreadyDone || Boolean(hotspot.dialogueId))
  ) {
    return {
      save: {
        ...save,
        activeRun: {
          ...run,
          logSpeaker: 'bejgli',
          logMessage: pickText(VERB_FALLBACK_LINES[verb], lang, spice),
        },
      },
      sound: 'funny',
    };
  }

  // 4. Dialogue character
  if (hotspot.dialogueId && hero.dialogues[hotspot.dialogueId]) {
    return {
      save: {
        ...save,
        activeRun: { ...run, activeDialogueId: hotspot.dialogueId },
        updatedAt: new Date().toISOString(),
      },
      sound: 'click',
    };
  }

  // 5. Pickup item
  if (hotspot.pickupItemId && (!hotspot.pickupOnce || !run.inventory.includes(hotspot.pickupItemId))) {
    let nextRun = applyDelta(
      {
        ...run,
        inventory: addUnique(run.inventory, hotspot.pickupItemId),
        flags: addUnique(run.flags, hotspot.interactSetFlag),
        logSpeaker: run.heroId,
        logMessage: hotspot.pickupMessage
          ? pickText(hotspot.pickupMessage, lang, spice)
          : pickText(hotspot.look, lang, spice),
      },
      hotspot.pickupDelta ?? hotspot.interactDelta,
      save.settings
    );
    let nextSave: SavePayload = {
      ...save,
      unlockedHeroes: addUnique(save.unlockedHeroes, hotspot.interactUnlockHeroId),
      corkboardClues: addUnique(save.corkboardClues, hotspot.interactUnlockClueId),
      activeRun: nextRun,
      updatedAt: new Date().toISOString(),
    };
    nextSave = grantAchievements(nextSave);
    return {
      save: nextSave,
      sound: 'pickup',
      toast: hotspot.interactUnlockHeroId
        ? { kind: 'unlock', text: lang === 'hu' ? 'Új karakter feloldva!' : 'New hero unlocked!' }
        : hotspot.interactUnlockClueId
          ? { kind: 'clue', text: lang === 'hu' ? 'Új piros fonal a táblán!' : 'New red-string clue!' }
          : undefined,
    };
  }

  // 5b. Classic TALK on non-character prop
  if (verb === 'TALK' && !hotspot.dialogueId) {
    return {
      save: {
        ...save,
        activeRun: {
          ...run,
          logSpeaker: run.heroId,
          logMessage: pickText(VERB_FALLBACK_LINES.TALK_PROP, lang, spice),
        },
      },
      sound: 'funny',
    };
  }

  // 5c. Prevent re-triggering rewards on already completed interactSetFlag hotspots
  if (alreadyDone && !hotspot.interactSceneId && !hotspot.interactTriggerEndingId) {
    return {
      save: {
        ...save,
        activeRun: {
          ...run,
          logSpeaker: hotspot.portrait ?? run.heroId,
          logMessage: pickText(hotspot.look, lang, spice),
        },
      },
      sound: 'click',
    };
  }

  // 6. Standard interaction (also triggers clues/unlocks/flags/soft-fails)
  let nextRun = applyDelta(
    {
      ...run,
      flags: addUnique(run.flags, hotspot.interactSetFlag),
      logSpeaker: run.heroId,
      logMessage: hotspot.interactMessage
        ? pickText(hotspot.interactMessage, lang, spice)
        : pickText(hotspot.look, lang, spice),
    },
    hotspot.interactDelta,
    save.settings
  );
  if (hotspot.interactSceneId && hero.scenes[hotspot.interactSceneId]) {
    nextRun = { ...nextRun, sceneId: hotspot.interactSceneId };
  }
  nextRun = advanceTime(nextRun, save.settings);
  const sf = checkSoftFail(nextRun, save.settings);
  nextRun = sf.run;

  let nextSave: SavePayload = {
    ...save,
    unlockedHeroes: addUnique(save.unlockedHeroes, hotspot.interactUnlockHeroId),
    corkboardClues: addUnique(save.corkboardClues, hotspot.interactUnlockClueId),
    achievements: addUnique(save.achievements, hotspot.interactAchievementId),
    activeRun: nextRun,
    updatedAt: new Date().toISOString(),
  };
  if (hotspot.interactTriggerEndingId) {
    return finishHeroEnding(nextSave, hotspot.interactTriggerEndingId);
  }
  nextSave = grantAchievements(nextSave);
  return {
    save: nextSave,
    sound: sf.triggeredTitle ? 'funny' : hotspot.interactUnlockClueId || hotspot.interactUnlockHeroId ? 'success' : 'click',
    toast: sf.triggeredTitle
      ? { kind: 'softfail', text: sf.triggeredTitle }
      : hotspot.interactUnlockHeroId
        ? { kind: 'unlock', text: lang === 'hu' ? 'Új karakter feloldva!' : 'New hero unlocked!' }
        : hotspot.interactUnlockClueId
          ? { kind: 'clue', text: lang === 'hu' ? 'Új piros fonal a táblán!' : 'New red-string clue!' }
          : undefined,
  };
}

export function chooseDialogueOption(save: SavePayload, choiceId: string): ActionResult {
  const run = save.activeRun;
  if (!run || !run.activeDialogueId) return { save, sound: 'click' };
  const hero = getHeroById(run.heroId);
  const dlg = hero.dialogues[run.activeDialogueId];
  const choice = dlg?.choices.find((c) => c.id === choiceId);
  if (!choice) return { save, sound: 'click' };

  let nextRun = applyDelta(
    {
      ...run,
      inventory: addUnique(run.inventory, choice.giveItemId),
      flags: addUnique(run.flags, choice.setFlag),
      kindnessCount: run.kindnessCount + (choice.isKindness ? 1 : 0),
      activeDialogueId: choice.nextNodeId ?? null,
      logSpeaker: dlg.portrait ?? run.heroId,
      logMessage: pickText(choice.response, save.settings.lang, save.settings.spice),
    },
    choice.delta,
    save.settings
  );
  const sf = checkSoftFail(nextRun, save.settings);
  nextRun = sf.run;

  let nextSave: SavePayload = {
    ...save,
    unlockedHeroes: addUnique(save.unlockedHeroes, choice.unlockHeroId),
    corkboardClues: addUnique(save.corkboardClues, choice.unlockClueId),
    achievements: addUnique(save.achievements, choice.achievementId),
    activeRun: nextRun,
    updatedAt: new Date().toISOString(),
  };
  if (choice.triggerEndingId) {
    return finishHeroEnding(nextSave, choice.triggerEndingId);
  }
  nextSave = grantAchievements(nextSave);
  return {
    save: nextSave,
    sound: sf.triggeredTitle ? 'funny' : choice.isKindness ? 'success' : 'click',
    toast: sf.triggeredTitle
      ? { kind: 'softfail', text: sf.triggeredTitle }
      : choice.unlockHeroId
        ? { kind: 'unlock', text: save.settings.lang === 'hu' ? 'Új karakter feloldva!' : 'New hero unlocked!' }
        : choice.unlockClueId
          ? { kind: 'clue', text: save.settings.lang === 'hu' ? 'Új piros fonal a táblán!' : 'New red-string clue!' }
          : undefined,
  };
}

export function finishHeroEnding(save: SavePayload, endingId: string): ActionResult {
  const run = save.activeRun;
  if (!run) return { save, sound: 'click' };
  const hero = getHeroById(run.heroId);
  const ending = hero.endings.find((e) => e.id === endingId) ?? hero.endings[0];

  const finalScore = Math.max(0, run.score + ending.bonusScore + Math.round(run.spirit * 3) + Math.round(run.harmony * 2));
  const finalKarma = clamp(save.karma + run.karma + ending.karmaDelta, -100, 100);
  const isTrue = hero.id === 'true_ending';

  let unlocked = [...save.unlockedHeroes];
  ending.unlockHeroIds.forEach((id) => {
    unlocked = addUnique(unlocked, id);
  });

  const completed = isTrue
    ? save.completedHeroes
    : addUnique(save.completedHeroes, hero.id as PlayableHeroId);

  let nextSave: SavePayload = {
    ...save,
    unlockedHeroes: unlocked,
    completedHeroes: completed,
    trueEndingCompleted: save.trueEndingCompleted || isTrue,
    heroEndings: { ...save.heroEndings, [hero.id]: ending.id },
    achievements: addUnique(save.achievements, ending.achievementId),
    totalScore: save.totalScore + finalScore,
    bestSanity: Math.max(save.bestSanity, Math.round(run.sanity)),
    biggestChaos: Math.max(save.biggestChaos, Math.round(run.chaos)),
    karma: finalKarma,
    activeRun: {
      ...run,
      score: finalScore,
      activeDialogueId: null,
      activeEndingId: ending.id,
      logSpeaker: 'bejgli',
      logMessage: pickText(ending.bejgliNote, save.settings.lang, save.settings.spice),
    },
    updatedAt: new Date().toISOString(),
  };
  nextSave = grantAchievements(nextSave);
  return {
    save: nextSave,
    sound: 'fanfare',
    toast: {
      kind: 'achievement',
      text: ending.title[save.settings.lang],
    },
  };
}

export function travelToScene(save: SavePayload, sceneId: SceneId, randomRoll?: number): ActionResult {
  const run = save.activeRun;
  if (!run) return { save, sound: 'click' };
  const hero = getHeroById(run.heroId);
  if (!hero.scenes[sceneId]) return { save, sound: 'click' };
  let nextRun = advanceTime({ ...run, sceneId, activeDialogueId: null }, save.settings);
  let toast: ActionResult['toast'];
  let sound: ActionResult['sound'] = 'door';

  const roll = randomRoll ?? Math.random();
  if (save.settings.customDifficulty.disasterFrequency >= 60 && roll < 0.22) {
    const evtIdx = Math.floor(((randomRoll ?? Math.random()) * SEASONAL_MINI_EVENTS.length)) % SEASONAL_MINI_EVENTS.length;
    const evt = SEASONAL_MINI_EVENTS[Math.max(0, evtIdx)];
    const msg = pickText(evt.text, save.settings.lang, save.settings.spice);
    nextRun = applyDelta({ ...nextRun, logSpeaker: 'bejgli', logMessage: msg }, evt.delta, save.settings);
    const sf = checkSoftFail(nextRun, save.settings);
    nextRun = sf.run;
    toast = { kind: sf.triggeredTitle ? 'softfail' : 'info', text: msg.slice(0, 72) + (msg.length > 72 ? '…' : '') };
    sound = 'funny';
  }
  return {
    save: { ...save, activeRun: nextRun, updatedAt: new Date().toISOString() },
    sound,
    toast,
  };
}

export function setDifficultyPreset(save: SavePayload, preset: DifficultyPreset): SavePayload {
  return {
    ...save,
    settings: {
      ...save.settings,
      difficulty: preset,
      customDifficulty: { ...DIFFICULTY_PRESETS[preset].custom },
    },
    updatedAt: new Date().toISOString(),
  };
}

export function loadLocalSave(): SavePayload {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return createInitialSave('hu');
    return parseSaveJson(raw) ?? createInitialSave('hu');
  } catch {
    return createInitialSave('hu');
  }
}

export function persistLocalSave(save: SavePayload): void {
  try {
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
  } catch {
    // ignore storage quota errors
  }
}

export function parseSaveJson(raw: string): SavePayload | null {
  try {
    const parsed = JSON.parse(raw) as Partial<SavePayload>;
    if (!parsed || typeof parsed !== 'object') return null;
    const base = createInitialSave(parsed.settings?.lang ?? 'hu');
    const unlocked = Array.isArray(parsed.unlockedHeroes)
      ? Array.from(new Set([...STARTER_HERO_IDS, ...parsed.unlockedHeroes.filter((h) => PLAYABLE_HERO_IDS.includes(h as PlayableHeroId))]))
      : base.unlockedHeroes;
    const completed = Array.isArray(parsed.completedHeroes)
      ? parsed.completedHeroes.filter((h) => PLAYABLE_HERO_IDS.includes(h as PlayableHeroId))
      : base.completedHeroes;
    return {
      ...base,
      ...parsed,
      unlockedHeroes: unlocked as PlayableHeroId[],
      completedHeroes: completed as PlayableHeroId[],
      corkboardClues: Array.isArray(parsed.corkboardClues) ? parsed.corkboardClues : [],
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      heroEndings: parsed.heroEndings && typeof parsed.heroEndings === 'object' ? parsed.heroEndings : {},
      settings: {
        ...base.settings,
        ...(parsed.settings ?? {}),
        customDifficulty: {
          ...base.settings.customDifficulty,
          ...(parsed.settings?.customDifficulty ?? {}),
        },
      },
      activeRun: parsed.activeRun ?? null,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function exportSaveCode(save: SavePayload): string {
  const json = JSON.stringify(save);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

export function importSaveCode(code: string): SavePayload | null {
  try {
    const bin = atob(code.trim());
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    return parseSaveJson(json);
  } catch {
    return null;
  }
}

export function buildLeaderboardSnapshot(save: SavePayload, ownerId: string) {
  const badge = getKarmaBadge(save.karma, 'en');
  const favoriteHeroId = save.activeRun?.heroId && save.activeRun.heroId !== 'true_ending'
    ? save.activeRun.heroId
    : (save.completedHeroes[0] ?? 'manager');
  return {
    ownerId,
    isPublic: true,
    displayName: (save.displayName || 'Alsóbejgli Survivor').slice(0, 48),
    overallScore: clamp(Math.round(save.totalScore), 0, 100000),
    highestSanity: clamp(Math.round(save.bestSanity), 0, 100),
    biggestChaos: clamp(Math.round(save.biggestChaos), 0, 10000),
    completedCount: clamp(save.completedHeroes.length, 0, 16),
    trueEndingUnlocked: Boolean(save.trueEndingCompleted),
    karma: clamp(Math.round(save.karma), -100, 100),
    badge: badge.id.slice(0, 40),
    favoriteHeroId: favoriteHeroId.slice(0, 32),
    spiceLevel: save.settings.spice,
    difficulty: save.settings.difficulty,
    updatedAt: new Date().toISOString(),
  };
}
