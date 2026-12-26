import { describe, expect, it } from 'vitest';
import {
  createInitialSave,
  exportSaveCode,
  finishHeroEnding,
  importSaveCode,
  performCombine,
  performHotspotAction,
  setDifficultyPreset,
  startHeroRun,
  travelToScene,
} from '../engine/gameReducer';
import { getHeroById, PLAYABLE_HERO_IDS } from '../data/heroes';

describe('Game Reducer Engine', () => {
  it('combines handsaw + wedge into perfect_wedge for Manager and pins clue', () => {
    let save = createInitialSave('hu');
    save = startHeroRun(save, 'manager');
    const living = getHeroById('manager').scenes.panel_living!;
    const sawSpot = living.hotspots.find((h) => h.id === 'mgr_saw')!;
    const wedgeSpot = living.hotspots.find((h) => h.id === 'mgr_wedge')!;

    save = performHotspotAction(save, sawSpot, 'PICKUP', null).save;
    save = performHotspotAction(save, wedgeSpot, 'PICKUP', null).save;
    expect(save.activeRun!.inventory).toContain('handsaw');
    expect(save.activeRun!.inventory).toContain('wedge');

    const res = performCombine(save, 'handsaw', 'wedge');
    expect(res.sound).toBe('combine');
    expect(res.save.activeRun!.inventory).toContain('perfect_wedge');
    expect(res.save.corkboardClues).toContain('clue_saw_recipe');
  });

  it('triggers soft-fail recovery instead of dead-ending when sanity drops to 0', () => {
    let save = createInitialSave('en');
    save = startHeroRun(save, 'manager');
    save = {
      ...save,
      activeRun: { ...save.activeRun!, sanity: 2 },
    };
    const living = getHeroById('manager').scenes.panel_living!;
    const dummyHotspot = {
      ...living.hotspots[0],
      id: 'test_drain',
      interactDelta: { sanity: -15 },
    };
    const res = performHotspotAction(save, dummyHotspot, 'USE', null);
    expect(res.save.activeRun!.sanity).toBeGreaterThan(0);
    expect(res.save.activeRun!.softFailCount).toBe(1);
    expect(res.toast?.kind).toBe('softfail');
  });

  it('advances time slots in Hard mode and stays relaxed in Relaxed mode', () => {
    let hardSave = setDifficultyPreset(createInitialSave('en'), 'hard');
    hardSave = startHeroRun(hardSave, 'manager');
    expect(hardSave.activeRun!.timeSlot).toBe('morning');
    const first = travelToScene(hardSave, 'felsobejgli_office').save;
    const second = travelToScene(first, 'panel_living').save;
    expect(second.activeRun!.timeSlot).toBe('afternoon');

    let relaxedSave = setDifficultyPreset(createInitialSave('en'), 'relaxed');
    relaxedSave = startHeroRun(relaxedSave, 'manager');
    const r2 = travelToScene(relaxedSave, 'felsobejgli_office').save;
    expect(r2.activeRun!.timeSlot).toBe('morning');
  });

  it('unlocks heroes on ending and supports Base64 export/import roundtrip', () => {
    let save = createInitialSave('hu');
    save = startHeroRun(save, 'manager');
    const res = finishHeroEnding(save, 'mgr_heart');
    expect(res.save.completedHeroes).toContain('manager');
    expect(res.save.unlockedHeroes).toContain('parent');
    expect(res.save.unlockedHeroes).toContain('boss');
    expect(res.save.unlockedHeroes).toContain('diydad');

    const code = exportSaveCode(res.save);
    const restored = importSaveCode(code);
    expect(restored).not.toBeNull();
    expect(restored!.completedHeroes).toContain('manager');
    expect(restored!.unlockedHeroes).toContain('boss');
    expect(restored!.totalScore).toBe(res.save.totalScore);
  });

  it('grants all_16 and true_ending achievements properly', () => {
    let save = createInitialSave('en');
    save = {
      ...save,
      unlockedHeroes: [...PLAYABLE_HERO_IDS],
      completedHeroes: [...PLAYABLE_HERO_IDS],
    };
    save = startHeroRun(save, 'true_ending');
    const res = finishHeroEnding(save, 'true_finale');
    expect(res.save.trueEndingCompleted).toBe(true);
    expect(res.save.achievements).toContain('all_16');
    expect(res.save.achievements).toContain('true_ending');
  });
});
