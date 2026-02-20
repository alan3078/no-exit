/* ===== 深夜自助洗衣店 — Core Game Types ===== */

export type Location =
  | "entrance"
  | "main_floor"
  | "machine_row"
  | "dryer_area"
  | "mirror_end"
  | "bench"
  | "outside"
  | "unknown";

export type Atmosphere = "normal" | "eerie" | "danger" | "terror";

export type ChoiceStyle = "normal" | "danger" | "safe" | "warning";

export interface Choice {
  text: string;
  nextScene: string;
  style?: ChoiceStyle;
  condition?: (state: GameState) => boolean;
  effects?: Partial<ChoiceEffects>;
}

export interface ChoiceEffects {
  addItems: string[];
  removeItems: string[];
  setFlags: Record<string, boolean>;
  adjustSafety: number;
  addViolation: string;
  progressTime: number;
  setLocation: Location;
}

export interface GameState {
  currentScene: string;
  location: Location;
  inventory: string[];
  safetyLevel: number; // 0–100
  violations: string[];
  flags: Record<string, boolean>;
  timeMinutes: number; // minutes since 2:00 AM
  discoveredRules: number[]; // which rules (1–6) discovered
  narrativeHistory: string[];
  isTyping: boolean;
  shakeScreen: boolean;
  ending: string | null;
}

export interface Scene {
  id: string;
  location: Location;
  atmosphere: Atmosphere;
  narratives: string[];
  choices: Choice[];
  onEnter?: (state: GameState) => Partial<GameState>;
  locationIcon?: string;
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
  safetyLevel: 100,
  violations: [],
  flags: {},
  timeMinutes: 0, // 0 = 2:00 AM
  discoveredRules: [],
  narrativeHistory: [],
  isTyping: false,
  shakeScreen: false,
  ending: null,
};

export const LOCATION_NAMES: Record<Location, string> = {
  entrance: "洗衣店入口",
  main_floor: "洗衣店大廳",
  machine_row: "洗衣機區",
  dryer_area: "烘乾機區",
  mirror_end: "盡頭走廊",
  bench: "等待長凳",
  outside: "店外街道",
  unknown: "未知位置",
};

export const LOCATION_ICONS: Record<Location, string> = {
  entrance: "🚪",
  main_floor: "🏪",
  machine_row: "🌀",
  dryer_area: "🔥",
  mirror_end: "🪞",
  bench: "🪑",
  outside: "🌙",
  unknown: "❓",
};

export const VIOLATION_LABELS: Record<string, string> = {
  spoke_to_staff: "回應了穿制服的「店員」",
  stayed_for_machine4: "4號機運轉時留在店內",
  ignored_mirror: "忽視了鏡中的異象",
  removed_earphones: "聽到聲音後取下耳機",
  took_cold_clothes: "帶走冰凍的衣物",
  took_scarf: "帶走黑色絲巾",
  opened_machine4: "打開了4號洗衣機",
  touched_mirror: "觸摸了鏡子",
};
