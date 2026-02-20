/* ===== Core Game Types ===== */

export type Location =
  | "entrance"
  | "hub"
  | "rabbit"
  | "ape"
  | "elephant"
  | "drink_shop"
  | "gift_shop"
  | "lion"
  | "aquarium"
  | "path"
  | "office"
  | "lost";

export type Atmosphere = "normal" | "eerie" | "danger" | "terror";

export type ChoiceStyle = "normal" | "danger" | "safe" | "warning";

export interface Choice {
  text: string;
  nextScene: string;
  style?: ChoiceStyle;
  /** Only show if condition returns true */
  condition?: (state: GameState) => boolean;
  /** State effects applied when chosen */
  effects?: Partial<ChoiceEffects>;
}

export interface ChoiceEffects {
  addItems: string[];
  removeItems: string[];
  setFlags: Record<string, boolean>;
  adjustSafety: number;
  addViolation: string;
  setCompanion: CompanionStatus;
  progressTime: number;
  visitArea: Location;
  setLost: boolean;
  setLocation: Location;
}

export type CompanionStatus =
  | "together"
  | "separated"
  | "suspicious"
  | "gone";

export interface GameState {
  currentScene: string;
  location: Location;
  inventory: string[];
  companion: CompanionStatus;
  companionSeparations: number;
  safetyLevel: number; // 0–100
  violations: string[];
  visitedAreas: Location[];
  flags: Record<string, boolean>;
  timeMinutes: number; // minutes since entering zoo
  isLost: boolean;
  lostTimerStart: number | null; // timeMinutes when lost started
  discoveredRules: number[]; // which rule sets (1-9) discovered
  narrativeHistory: string[]; // past scene IDs
  isTyping: boolean;
  shakeScreen: boolean;
  ending: string | null;
}

export interface Scene {
  id: string;
  location: Location;
  atmosphere: Atmosphere;
  narratives: string[]; // paragraphs
  choices: Choice[];
  /** Called when entering scene, can modify state */
  onEnter?: (state: GameState) => Partial<GameState>;
  /** Location icon for the bar */
  locationIcon?: string;
  /** Override location display name */
  locationName?: string;
}

export interface RuleSet {
  id: number;
  title: string;
  subtitle?: string;
  preamble?: string;
  rules: string[];
  postscript?: string;
}

export interface Ending {
  id: string;
  title: string;
  type: "good" | "bad" | "neutral" | "secret";
  text: string[];
}

export const INITIAL_STATE: GameState = {
  currentScene: "title",
  location: "entrance",
  inventory: [],
  companion: "together",
  companionSeparations: 0,
  safetyLevel: 100,
  violations: [],
  visitedAreas: [],
  flags: {},
  timeMinutes: 0,
  isLost: false,
  lostTimerStart: null,
  discoveredRules: [],
  narrativeHistory: [],
  isTyping: false,
  shakeScreen: false,
  ending: null,
};

export const LOCATION_NAMES: Record<Location, string> = {
  entrance: "動物園入口",
  hub: "園區廣場",
  rabbit: "兔子園區",
  ape: "猿類園區",
  elephant: "大象園區",
  drink_shop: "飲料店",
  gift_shop: "禮品店",
  lion: "獅子園區",
  aquarium: "海洋館",
  path: "園區步道",
  office: "園長辦公室",
  lost: "未知位置",
};

export const LOCATION_ICONS: Record<Location, string> = {
  entrance: "🏛️",
  hub: "🌳",
  rabbit: "🐰",
  ape: "🐵",
  elephant: "🐘",
  drink_shop: "🥤",
  gift_shop: "🎁",
  lion: "🦁",
  aquarium: "🐋",
  path: "🚶",
  office: "🏢",
  lost: "❓",
};

export const VIOLATION_LABELS: Record<string, string> = {
  rule1_approach_rabbit: "守則一·靠近逃跑的兔子",
  rule2_right_street: "守則二·選擇猿類園右側街道",
  rule4_rabbit_blood: "守則四·購買兔子血飲料",
  rule5_shade: "守則五·獨自停留於兔子園樹蔭",
  rule7_entered_aquarium: "守則七·進入了海洋館",
  rule8_feed_rabbit: "守則八·投餵兔子",
  rule9_ignore_laughter: "守則九·聽見笑聲後未離開",
  rule10_listened_to_black: "守則十·聽從黑衣工作人員指示",
  rule11_left_with_five: "守則十一·五頭白獅子時擅自離開",
  rule12_rabbit_toy: "守則十二·成人購買兔子周邊",
  rule13_earring: "守則十三·進入兔耳飾者後的大象園",
  wore_black_uniform: "穿上了黑色工作服",
};
