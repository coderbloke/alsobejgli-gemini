export type Lang = 'hu' | 'en';
export type Spice = 'cute' | 'sarcastic' | 'savage';
export type ControlMode = 'smart' | 'coin' | 'scumm';
export type NamingStyle = 'realistic' | 'pun' | 'role' | 'english';
export type DifficultyPreset = 'relaxed' | 'normal' | 'hard' | 'hungarian';
export type TimeSlot = 'morning' | 'afternoon' | 'evening';

export type Verb =
  | 'LOOK'
  | 'USE'
  | 'TALK'
  | 'PICKUP'
  | 'GIVE'
  | 'PUSH'
  | 'PULL'
  | 'OPEN'
  | 'CLOSE';

export type SceneId =
  | 'panel_living'
  | 'panel_staircase'
  | 'alsobejgli_square'
  | 'felsobejgli_mall'
  | 'felsobejgli_office'
  | 'felsobejgli_market'
  | 'mav_travel'
  | 'countryside_kitchen'
  | 'countryside_street'
  | 'celestial_logistics';

export type HeroId =
  | 'manager'
  | 'parent'
  | 'single'
  | 'cat'
  | 'angel'
  | 'tree'
  | 'grandma'
  | 'teen'
  | 'boss'
  | 'student'
  | 'ledneighbor'
  | 'newlyweds'
  | 'retail'
  | 'grumpyuncle'
  | 'palinkauncle'
  | 'diydad'
  | 'true_ending';

export type PlayableHeroId = Exclude<HeroId, 'true_ending'>;

export interface SpiceText {
  cute: string;
  sarcastic: string;
  savage: string;
}

export interface LocalizedSpiceText {
  hu: SpiceText;
  en: SpiceText;
}

export interface LocalizedText {
  hu: string;
  en: string;
}

export interface NamingEntry {
  realistic: LocalizedText;
  pun: LocalizedText;
  role: LocalizedText;
  english: LocalizedText;
}

export interface MeterDelta {
  budget?: number;
  sanity?: number;
  harmony?: number;
  spirit?: number;
  karma?: number;
  chaos?: number;
  score?: number;
}

export interface ItemDef {
  id: string;
  icon: string;
  name: LocalizedText;
  description: LocalizedSpiceText;
}

export interface CombineRecipe {
  itemA: string;
  itemB: string;
  resultId: string;
  consumeInputs: boolean;
  message: LocalizedSpiceText;
  delta?: MeterDelta;
  unlockClueId?: string;
}

export interface DialogueChoice {
  id: string;
  label: LocalizedText;
  nextNodeId?: string;
  response: LocalizedSpiceText;
  delta?: MeterDelta;
  giveItemId?: string;
  setFlag?: string;
  requiresFlag?: string;
  requiresClueId?: string;
  unlockHeroId?: PlayableHeroId;
  unlockClueId?: string;
  achievementId?: string;
  isKindness?: boolean;
  triggerEndingId?: string;
}

export interface DialogueNode {
  id: string;
  speaker: string; // HeroId | 'bejgli' | 'npc'
  speakerName: LocalizedText;
  portrait?: HeroId | 'bejgli';
  text: LocalizedSpiceText;
  choices: DialogueChoice[];
}

export interface HotspotDef {
  id: string;
  x: number; // % 0..100
  y: number; // % 0..100
  w: number; // %
  h: number; // %
  label: LocalizedText;
  icon: string;
  isCharacter?: boolean;
  portrait?: HeroId | 'bejgli';
  look: LocalizedSpiceText;
  defaultVerb?: Verb;
  pickupItemId?: string;
  pickupOnce?: boolean;
  pickupMessage?: LocalizedSpiceText;
  pickupDelta?: MeterDelta;
  useItemId?: string; // accepts this item with USE/GIVE
  useItemMessage?: LocalizedSpiceText;
  useItemDelta?: MeterDelta;
  useItemSetFlag?: string;
  useItemGiveId?: string;
  useItemConsume?: boolean;
  useItemUnlockClueId?: string;
  useItemUnlockHeroId?: PlayableHeroId;
  useItemTriggerEndingId?: string;
  interactMessage?: LocalizedSpiceText;
  interactDelta?: MeterDelta;
  interactSetFlag?: string;
  interactUnlockClueId?: string;
  interactUnlockHeroId?: PlayableHeroId;
  interactAchievementId?: string;
  interactTriggerEndingId?: string;
  interactSceneId?: SceneId;
  dialogueId?: string;
  requiresFlag?: string;
  hiddenWhenFlag?: string;
  advanceSlot?: boolean;
  /** Shortcut if player already discovered a red-string clue on the Corkboard */
  shortcutClueId?: string;
  shortcutMessage?: LocalizedSpiceText;
  shortcutDelta?: MeterDelta;
  shortcutSetFlag?: string;
}

export interface SceneDef {
  sceneId: SceneId;
  dateLabel: LocalizedText;
  tvGag: LocalizedSpiceText;
  ambientText: LocalizedText;
  hotspots: HotspotDef[];
  exits?: SceneId[];
}

export type EndingKind = 'disaster' | 'survived' | 'heartwarming' | 'secret';

export interface EndingDef {
  id: string;
  kind: EndingKind;
  title: LocalizedText;
  summary: LocalizedSpiceText;
  epilogue: LocalizedSpiceText;
  bejgliNote: LocalizedSpiceText;
  unlockHeroIds: PlayableHeroId[];
  bonusScore: number;
  karmaDelta: number;
  achievementId?: string;
}

export interface ChecklistTask {
  id: string;
  label: LocalizedText;
  doneFlag: string;
}

export interface SoftFailDetour {
  stat: 'budget' | 'sanity' | 'harmony';
  title: LocalizedText;
  text: LocalizedSpiceText;
  recovery: MeterDelta;
}

export interface HeroDef {
  id: HeroId;
  order: number;
  isStarter?: boolean;
  isTrueEnding?: boolean;
  town: 'alsobejgli' | 'felsobejgli' | 'mav' | 'countryside' | 'celestial';
  accentColor: string;
  names: NamingEntry;
  tagline: LocalizedSpiceText;
  intro: LocalizedSpiceText;
  hint: LocalizedSpiceText;
  startingStats: {
    budget: number; // Ft (also displayed in €)
    sanity: number; // 0..100
    harmony: number; // 0..100
    spirit: number; // 0..100
  };
  startingItems: string[];
  startingSceneId: SceneId;
  unlockedByHint: LocalizedText;
  checklist: ChecklistTask[];
  scenes: Partial<Record<SceneId, SceneDef>>;
  items: Record<string, ItemDef>;
  combines: CombineRecipe[];
  dialogues: Record<string, DialogueNode>;
  softFails: SoftFailDetour[];
  endings: EndingDef[];
}

export interface WorldLocationDef {
  id: SceneId;
  region: 'alsobejgli' | 'felsobejgli' | 'mav' | 'countryside' | 'celestial';
  mapX: number; // %
  mapY: number; // %
  name: LocalizedText;
  shortDesc: LocalizedSpiceText;
  ambient: 'hearth' | 'snow' | 'mall' | 'office' | 'market' | 'train' | 'kitchen' | 'nye' | 'celestial';
}

export interface CorkboardClue {
  id: string;
  fromHero: PlayableHeroId;
  toHero: PlayableHeroId;
  title: LocalizedText;
  detail: LocalizedText;
  shortcutBonus: LocalizedText;
  pinX: number; // %
  pinY: number; // %
}

export interface AchievementDef {
  id: string;
  icon: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface CustomDifficulty {
  hints: number; // 0..100 (higher = more generous hints)
  puzzleComplexity: number; // 0..100
  timePressure: number; // 0..100 (0 = relaxed, 100 = brutal action slots)
  meterDrain: number; // 0..100
  npcPickiness: number; // 0..100
  disasterFrequency: number; // 0..100
}

export interface GameSettings {
  lang: Lang;
  spice: Spice;
  controlMode: ControlMode;
  namingStyle: NamingStyle;
  difficulty: DifficultyPreset;
  customDifficulty: CustomDifficulty;
  textSize: 'sm' | 'md' | 'lg';
  textSpeed: 'slow' | 'normal' | 'fast' | 'instant';
  highlightHotspots: boolean;
  reducedMotion: boolean;
  musicVolume: number; // 0..1
  sfxVolume: number; // 0..1
  muted: boolean;
  roboticTts: boolean;
  currency: 'HUF' | 'EUR';
}

export interface ActiveRun {
  heroId: HeroId;
  sceneId: SceneId;
  day: number; // 1..47 (Nov 15 -> Dec 31)
  timeSlot: TimeSlot;
  actionsLeft: number;
  budget: number;
  sanity: number;
  harmony: number;
  spirit: number;
  karma: number;
  chaos: number;
  score: number;
  inventory: string[];
  flags: string[];
  kindnessCount: number;
  softFailCount: number;
  hintsUsed: number;
  activeDialogueId: string | null;
  activeEndingId: string | null;
  logMessage: string | null;
  logSpeaker: HeroId | 'bejgli' | 'system' | null;
  tvAdIndex: number;
}

export interface SavePayload {
  version: number;
  unlockedHeroes: PlayableHeroId[];
  completedHeroes: PlayableHeroId[];
  trueEndingCompleted: boolean;
  heroEndings: Record<string, string>;
  corkboardClues: string[];
  achievements: string[];
  totalScore: number;
  bestSanity: number;
  biggestChaos: number;
  karma: number;
  displayName: string;
  settings: GameSettings;
  activeRun: ActiveRun | null;
  updatedAt: string;
}

export interface LeaderboardEntry {
  ownerId: string;
  isPublic: boolean;
  displayName: string;
  overallScore: number;
  highestSanity: number;
  biggestChaos: number;
  completedCount: number;
  trueEndingUnlocked: boolean;
  karma: number;
  badge: string;
  favoriteHeroId: string;
  spiceLevel: Spice;
  difficulty: DifficultyPreset;
  updatedAt: string;
}
