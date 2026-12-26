import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALL_HEROES,
  getUnlockEdges,
  PLAYABLE_HEROES,
  PLAYABLE_HERO_IDS,
  STARTER_HERO_IDS,
  TRUE_ENDING_HERO,
} from '../data/heroes';
import { PORTRAIT_ASSETS, SCENE_ASSETS } from '../data/assets';
import { CORKBOARD_CLUES, WORLD_LOCATIONS } from '../data/world';
import type { LocalizedSpiceText, PlayableHeroId } from '../types/game';

const ROOT = path.resolve(__dirname, '../..');

function checkSpice(t: LocalizedSpiceText, label: string) {
  for (const lang of ['hu', 'en'] as const) {
    for (const spice of ['cute', 'sarcastic', 'savage'] as const) {
      expect(typeof t[lang][spice], `${label}.${lang}.${spice}`).toBe('string');
      expect(t[lang][spice].trim().length, `${label}.${lang}.${spice} non-empty`).toBeGreaterThan(0);
    }
  }
}

describe('Content & Asset Integrity', () => {
  it('has exactly 16 playable heroes plus 1 True Ending', () => {
    expect(PLAYABLE_HEROES).toHaveLength(16);
    expect(TRUE_ENDING_HERO.id).toBe('true_ending');
    expect(ALL_HEROES).toHaveLength(17);
  });

  it('verifies all 10 scene assets and 17 portrait assets exist on disk', () => {
    for (const [id, relPath] of Object.entries(SCENE_ASSETS)) {
      const full = path.join(ROOT, 'public', relPath);
      expect(fs.existsSync(full), `Missing scene asset for ${id}: ${full}`).toBe(true);
      expect(fs.statSync(full).size, `Empty scene asset for ${id}`).toBeGreaterThan(500);
    }
    for (const [id, relPath] of Object.entries(PORTRAIT_ASSETS)) {
      const full = path.join(ROOT, 'public', relPath);
      expect(fs.existsSync(full), `Missing portrait asset for ${id}: ${full}`).toBe(true);
      expect(fs.statSync(full).size, `Empty portrait asset for ${id}`).toBeGreaterThan(500);
    }
  });

  it('reaches all 16 playable heroes from the 4 starters via crossings/endings', () => {
    const visited = new Set<PlayableHeroId>(STARTER_HERO_IDS);
    const queue: PlayableHeroId[] = [...STARTER_HERO_IDS];
    while (queue.length > 0) {
      const curId = queue.shift()!;
      const hero = PLAYABLE_HEROES.find((h) => h.id === curId)!;
      for (const next of getUnlockEdges(hero)) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
    const missing = PLAYABLE_HERO_IDS.filter((id) => !visited.has(id));
    expect(missing, `Unreachable heroes: ${missing.join(', ')}`).toEqual([]);
  });

  it('validates bilingual x 3 spice strings, scene refs, and dialogue refs for every hero', () => {
    for (const hero of ALL_HEROES) {
      checkSpice(hero.tagline, `${hero.id}.tagline`);
      checkSpice(hero.intro, `${hero.id}.intro`);
      checkSpice(hero.hint, `${hero.id}.hint`);
      expect(hero.scenes[hero.startingSceneId], `${hero.id} missing starting scene`).toBeTruthy();

      for (const [sceneId, scene] of Object.entries(hero.scenes)) {
        if (!scene) continue;
        expect(WORLD_LOCATIONS[sceneId as keyof typeof WORLD_LOCATIONS], `Unknown scene ${sceneId}`).toBeTruthy();
        checkSpice(scene.tvGag, `${hero.id}.${sceneId}.tvGag`);
        for (const hs of scene.hotspots) {
          checkSpice(hs.look, `${hero.id}.${sceneId}.${hs.id}.look`);
          if (hs.dialogueId) {
            expect(hero.dialogues[hs.dialogueId], `Missing dialogue ${hs.dialogueId} in ${hero.id}`).toBeTruthy();
          }
        }
      }

      for (const dlg of Object.values(hero.dialogues)) {
        checkSpice(dlg.text, `${hero.id}.${dlg.id}.text`);
        for (const ch of dlg.choices) {
          checkSpice(ch.response, `${hero.id}.${dlg.id}.${ch.id}.response`);
          if (ch.nextNodeId) {
            expect(hero.dialogues[ch.nextNodeId], `Missing nextNodeId ${ch.nextNodeId} in ${hero.id}`).toBeTruthy();
          }
          if (ch.triggerEndingId) {
            expect(hero.endings.some((e) => e.id === ch.triggerEndingId), `Missing ending ${ch.triggerEndingId}`).toBe(true);
          }
        }
      }

      for (const ending of hero.endings) {
        checkSpice(ending.summary, `${hero.id}.${ending.id}.summary`);
        checkSpice(ending.epilogue, `${hero.id}.${ending.id}.epilogue`);
        checkSpice(ending.bejgliNote, `${hero.id}.${ending.id}.bejgliNote`);
      }
    }
  });

  it('keeps content boundaries clean: no alcohol in #15 Cute mode and no real politician names', () => {
    const palinka = PLAYABLE_HEROES.find((h) => h.id === 'palinkauncle')!;
    const cuteStrings: string[] = [
      palinka.tagline.hu.cute, palinka.tagline.en.cute,
      palinka.intro.hu.cute, palinka.intro.en.cute,
      palinka.hint.hu.cute, palinka.hint.en.cute,
      ...Object.values(palinka.items).flatMap((i) => [i.description.hu.cute, i.description.en.cute]),
      ...Object.values(palinka.dialogues).flatMap((d) => [d.text.hu.cute, d.text.en.cute]),
    ];
    for (const s of cuteStrings) {
      expect(s.toLowerCase()).not.toContain('pálinka');
      expect(s.toLowerCase()).not.toContain('palinka');
    }

    const allText = JSON.stringify(ALL_HEROES);
    for (const banned of ['orbán', 'gyurcsány', 'trump', 'biden', 'putin', 'fidesz', 'magyar péter']) {
      expect(new RegExp(`\\b${banned}\\b`, 'i').test(allText)).toBe(false);
    }

    expect(CORKBOARD_CLUES.length).toBeGreaterThanOrEqual(16);
  });
});
