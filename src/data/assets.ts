import type { HeroId, SceneId } from '../types/game';

/**
 * Single manifest for all scene backdrops and character portraits.
 * All 10 scenes and 12/16 hero portraits are hand-painted Style A raster JPGs.
 * The remaining 5 portraits (retail, grumpyuncle, palinkauncle, diydad, bejgli)
 * use cohesive Style A SVGs and can be swapped to .jpg in 1 line each later.
 */
export const SCENE_ASSETS: Record<SceneId, string> = {
  panel_living: '/assets/scenes/panel_living.jpg',
  panel_staircase: '/assets/scenes/panel_staircase.jpg',
  felsobejgli_office: '/assets/scenes/felsobejgli_office.jpg',
  alsobejgli_square: '/assets/scenes/alsobejgli_square.jpg',
  felsobejgli_mall: '/assets/scenes/felsobejgli_mall.jpg',
  felsobejgli_market: '/assets/scenes/felsobejgli_market.jpg',
  mav_travel: '/assets/scenes/mav_travel.jpg',
  countryside_kitchen: '/assets/scenes/countryside_kitchen.jpg',
  countryside_street: '/assets/scenes/countryside_street.jpg',
  celestial_logistics: '/assets/scenes/celestial_logistics.jpg',
};

export const PORTRAIT_ASSETS: Record<HeroId | 'bejgli', string> = {
  manager: '/assets/portraits/manager.jpg',
  parent: '/assets/portraits/parent.jpg',
  single: '/assets/portraits/single.jpg',
  cat: '/assets/portraits/cat.jpg',
  angel: '/assets/portraits/angel.jpg',
  tree: '/assets/portraits/tree.jpg',
  grandma: '/assets/portraits/grandma.jpg',
  teen: '/assets/portraits/teen.jpg',
  boss: '/assets/portraits/boss.jpg',
  student: '/assets/portraits/student.jpg',
  ledneighbor: '/assets/portraits/ledneighbor.jpg',
  newlyweds: '/assets/portraits/newlyweds.jpg',
  retail: '/assets/portraits/retail.svg',
  grumpyuncle: '/assets/portraits/grumpyuncle.svg',
  palinkauncle: '/assets/portraits/palinkauncle.svg',
  diydad: '/assets/portraits/diydad.svg',
  true_ending: '/assets/portraits/bejgli.svg',
  bejgli: '/assets/portraits/bejgli.svg',
};
