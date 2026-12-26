import type { HeroId, SceneId } from '../types/game';

/**
 * Single manifest for all scene backdrops and character portraits.
 * Swap any SVG path for a future raster JPG drop-in without touching game code.
 */
export const SCENE_ASSETS: Record<SceneId, string> = {
  panel_living: '/assets/scenes/panel_living.jpg',
  panel_staircase: '/assets/scenes/panel_staircase.jpg',
  felsobejgli_office: '/assets/scenes/felsobejgli_office.jpg',
  alsobejgli_square: '/assets/scenes/alsobejgli_square.svg',
  felsobejgli_mall: '/assets/scenes/felsobejgli_mall.svg',
  felsobejgli_market: '/assets/scenes/felsobejgli_market.svg',
  mav_travel: '/assets/scenes/mav_travel.svg',
  countryside_kitchen: '/assets/scenes/countryside_kitchen.svg',
  countryside_street: '/assets/scenes/countryside_street.svg',
  celestial_logistics: '/assets/scenes/celestial_logistics.svg',
};

export const PORTRAIT_ASSETS: Record<HeroId | 'bejgli', string> = {
  manager: '/assets/portraits/manager.svg',
  parent: '/assets/portraits/parent.svg',
  single: '/assets/portraits/single.svg',
  cat: '/assets/portraits/cat.svg',
  angel: '/assets/portraits/angel.svg',
  tree: '/assets/portraits/tree.svg',
  grandma: '/assets/portraits/grandma.svg',
  teen: '/assets/portraits/teen.svg',
  boss: '/assets/portraits/boss.svg',
  student: '/assets/portraits/student.svg',
  ledneighbor: '/assets/portraits/ledneighbor.svg',
  newlyweds: '/assets/portraits/newlyweds.svg',
  retail: '/assets/portraits/retail.svg',
  grumpyuncle: '/assets/portraits/grumpyuncle.svg',
  palinkauncle: '/assets/portraits/palinkauncle.svg',
  diydad: '/assets/portraits/diydad.svg',
  true_ending: '/assets/portraits/bejgli.svg',
  bejgli: '/assets/portraits/bejgli.svg',
};
