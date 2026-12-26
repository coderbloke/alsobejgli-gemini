import type { HeroDef, HeroId, PlayableHeroId } from '../../types/game';
import { GROUP_1_HEROES } from './group1';
import { GROUP_2_HEROES } from './group2';
import { GROUP_3_HEROES } from './group3';
import { GROUP_4_HEROES } from './group4';
import { TRUE_ENDING_HERO } from './trueEnding';

export const PLAYABLE_HEROES: HeroDef[] = [
  ...GROUP_1_HEROES,
  ...GROUP_2_HEROES,
  ...GROUP_3_HEROES,
  ...GROUP_4_HEROES,
].sort((a, b) => a.order - b.order);

export const ALL_HEROES: HeroDef[] = [...PLAYABLE_HEROES, TRUE_ENDING_HERO];

export const HERO_MAP: Record<HeroId, HeroDef> = ALL_HEROES.reduce((acc, h) => {
  acc[h.id] = h;
  return acc;
}, {} as Record<HeroId, HeroDef>);

export const PLAYABLE_HERO_IDS: PlayableHeroId[] = PLAYABLE_HEROES.map((h) => h.id as PlayableHeroId);

export const STARTER_HERO_IDS: PlayableHeroId[] = ['manager', 'cat', 'student', 'retail'];

export { TRUE_ENDING_HERO };

export function getHeroById(id: HeroId): HeroDef {
  return HERO_MAP[id];
}

export function getUnlockEdges(hero: HeroDef): PlayableHeroId[] {
  const targets = new Set<PlayableHeroId>();
  hero.endings.forEach((e) => e.unlockHeroIds.forEach((u) => targets.add(u)));
  Object.values(hero.scenes).forEach((s) => {
    s?.hotspots.forEach((h) => {
      if (h.interactUnlockHeroId) targets.add(h.interactUnlockHeroId);
      if (h.useItemUnlockHeroId) targets.add(h.useItemUnlockHeroId);
    });
  });
  Object.values(hero.dialogues).forEach((d) => {
    d.choices.forEach((c) => {
      if (c.unlockHeroId) targets.add(c.unlockHeroId);
    });
  });
  return Array.from(targets);
}
