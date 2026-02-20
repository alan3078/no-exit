"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { create } from "zustand";
import {
  GameState,
  INITIAL_STATE,
  Choice,
  Scene,
  Ending,
  LOCATION_NAMES,
} from "@/lib/zoo/types";
import { scenes } from "@/lib/zoo/scenes";
import {
  saveSnapshot,
  loadSnapshot,
  clearSnapshot,
  pushHistory,
} from "@/lib/save-system";

/* ===== Endings Data ===== */
const ENDINGS: Record<string, Ending> = {
  safe: {
    id: "safe",
    title: "🌅 安全離開",
    type: "good",
    text: [
      "你完整地遵守了遊客守則，安全離開了動物園。",
      "也許你永遠也不會知道這座動物園裡究竟藏著什麼秘密。但這樣也好。",
      "有些真相，不知道比知道更好。",
    ],
  },
  normal: {
    id: "normal",
    title: "🌙 不安的離去",
    type: "neutral",
    text: [
      "你離開了動物園，但似乎留下了什麼。",
      "接下來的日子裡，你偶爾會在夢裡看到紅色的眼睛和白色的身影。",
      "也許……你應該更仔細地閱讀那份遊客守則的。",
    ],
  },
  rescued: {
    id: "rescued",
    title: "🦁 獅子的庇護",
    type: "good",
    text: [
      "白獅子守護了你。穿藍色工作服的員工拯救了你。",
      "即使在最詭異的地方，也有善意的存在願意保護無辜的人類。",
      "記住四頭白獅子。它們是這座動物園裡最真實的守護者。",
    ],
  },
  consumed: {
    id: "consumed",
    title: "💀 回收",
    type: "bad",
    text: [
      "你跟著不該跟的人走了。你相信了不該相信的話。",
      "「它」帶走了你。沒有人知道你去了哪裡。",
      "動物園裡又多了一個——用什麼詞呢？——「展品」。",
    ],
  },
  aquarium_stay: {
    id: "aquarium_stay",
    title: "🪼 水母的安寧",
    type: "neutral",
    text: [
      "你在水母的微光中找到了暫時的平靜。",
      "海洋館獨立運營。外面沒有動物園。",
      "——真的嗎？天亮之後，你推開門。門外是……",
    ],
  },
  truth: {
    id: "truth",
    title: "👁️ 真相的碎片",
    type: "secret",
    text: [
      "你讀遍了所有的規則。每一套都矛盾重重，但拼接在一起，一個模糊的輪廓漸漸浮現。",
      "「它」的存在。白獅子的守護。水母的沉默。大象的溺亡。兔子的笑聲。",
      "你不知道自己是否更接近了真相，還是只是更接近了更大的謊言。",
      "但至少——你還記得自己是人類。",
    ],
  },
};

/* ===== Derived helpers ===== */
function deriveAll(gs: GameState) {
  const scene = scenes[gs.currentScene] || null;
  return {
    currentScene: scene,
    currentEnding: gs.ending ? (ENDINGS[gs.ending] ?? null) : null,
    availableChoices: scene
      ? scene.choices.filter((c) => !c.condition || c.condition(gs))
      : [] as Choice[],
  };
}

/* ===== Scene transition (was GO_TO_SCENE reducer case) ===== */
function applyGoToScene(state: GameState, sceneId: string): GameState {
  const scene = scenes[sceneId];
  if (!scene) return state;

  let s: GameState = {
    ...state,
    currentScene: sceneId,
    location: scene.location,
    narrativeHistory: [...state.narrativeHistory, sceneId],
    isTyping: true,
  };

  if (scene.onEnter) s = { ...s, ...scene.onEnter(s) };

  if (!s.flags.saw_aquarium && s.violations.length >= 2 && s.timeMinutes > 30 && scene.location === "path" && Math.random() < 0.3)
    return { ...s, currentScene: "aquarium_appear", location: "path" };

  if (s.companionSeparations >= 2 && s.companion === "together" && !s.flags.companion_suspicion_shown && scene.location === "hub" && sceneId === "hub")
    return { ...s, currentScene: "companion_suspicious", flags: { ...s.flags, companion_suspicion_shown: true } };

  if (!s.flags.saw_ticket_seller && s.timeMinutes > 15 && scene.location === "path" && Math.random() < 0.25)
    return { ...s, currentScene: "path_ticket_seller", flags: { ...s.flags, saw_ticket_seller: true } };

  if (s.discoveredRules.length >= 4 && !s.flags.truth_available)
    s = { ...s, flags: { ...s.flags, truth_available: true } };

  return s;
}

/* ===== Choice effects (was APPLY_CHOICE reducer case) ===== */
function applyChoiceEffects(state: GameState, choice: Choice): GameState {
  if (!choice.effects) return state;
  const e = choice.effects;
  let s = { ...state };

  if (e.addItems)    s.inventory = Array.from(new Set([...s.inventory, ...e.addItems]));
  if (e.removeItems) s.inventory = s.inventory.filter((i) => !e.removeItems!.includes(i));
  if (e.setFlags)    s.flags = { ...s.flags, ...e.setFlags };
  if (e.adjustSafety !== undefined)
    s.safetyLevel = Math.max(0, Math.min(100, s.safetyLevel + e.adjustSafety));
  if (e.addViolation && !s.violations.includes(e.addViolation))
    s.violations = [...s.violations, e.addViolation];
  if (e.setCompanion)  s.companion = e.setCompanion;
  if (e.progressTime) s.timeMinutes += e.progressTime;
  if (e.visitArea && !s.visitedAreas.includes(e.visitArea))
    s.visitedAreas = [...s.visitedAreas, e.visitArea];
  if (e.setLost !== undefined) {
    s.isLost = e.setLost;
    s.lostTimerStart = e.setLost ? s.timeMinutes : null;
  }
  if (e.setLocation) s.location = e.setLocation;

  return s;
}

/* ===== Store ===== */
interface ZooStore {
  // Matches old GameContextType exactly — all consumers unchanged
  state: GameState;
  currentScene: Scene | null;
  currentEnding: Ending | null;
  availableChoices: Choice[];
  goToScene: (sceneId: string) => void;
  makeChoice: (choice: Choice) => void;
  setTyping: (isTyping: boolean) => void;
  restart: () => void;
  formatTime: (minutes: number) => string;
  _sessionId: number; // bumped on restart so GameEffects can reset refs
}

const _initialSnap = loadSnapshot("zoo");
const _initialGs: GameState = _initialSnap?.state
  ? { ...(_initialSnap.state as unknown as GameState), isTyping: false, shakeScreen: false }
  : { ...INITIAL_STATE };

export const useZooStore = create<ZooStore>()((set, get) => ({
  state: _initialGs,
  ...deriveAll(_initialGs),
  _sessionId: 0,

  goToScene: (sceneId) => {
    const gs = applyGoToScene(get().state, sceneId);
    set({ state: gs, ...deriveAll(gs) });
  },

  makeChoice: (choice) => {
    const afterEffects = applyChoiceEffects(get().state, choice);
    if (choice.style === "danger") {
      const withShake = { ...afterEffects, shakeScreen: true };
      set({ state: withShake, ...deriveAll(withShake) });
      setTimeout(() => set((s) => ({ state: { ...s.state, shakeScreen: false } })), 600);
    } else {
      set({ state: afterEffects, ...deriveAll(afterEffects) });
    }
    setTimeout(() => get().goToScene(choice.nextScene), 100);
  },

  setTyping: (isTyping) =>
    set((s) => ({ state: { ...s.state, isTyping } })),

  restart: () => {
    clearSnapshot("zoo");
    const fresh = { ...INITIAL_STATE };
    set({ state: fresh, ...deriveAll(fresh), _sessionId: get()._sessionId + 1 });
    setTimeout(() => get().goToScene("title"), 100);
  },

  formatTime: (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${String(9 + h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  },
}));

/* ===== Drop-in replacement for old useGame() — no consumer changes needed ===== */
export const useGame = useZooStore;

/* ===== Side-effect component (replaces useEffect blocks from old GameProvider) ===== */
function GameEffects() {
  const state = useZooStore((s) => s.state);
  const sessionId = useZooStore((s) => s._sessionId);
  const sessionStartRef = useRef<number>(Date.now());
  const recordedEndingRef = useRef<string | null>(null);

  useEffect(() => {
    sessionStartRef.current = Date.now();
    recordedEndingRef.current = null;
  }, [sessionId]);

  // Auto-save (debounced 600 ms)
  useEffect(() => {
    if (state.currentScene === "title" && state.narrativeHistory.length === 0) return;
    const id = setTimeout(() => {
      saveSnapshot({
        storyId: "zoo",
        savedAt: Date.now(),
        state: state as unknown as Record<string, unknown>,
        sceneId: state.currentScene,
        locationName: LOCATION_NAMES[state.location] ?? state.location,
        sceneCount: state.narrativeHistory.length,
        inventoryCount: state.inventory.length,
        inventory: [...state.inventory],
        safetyLevel: state.safetyLevel,
      });
    }, 600);
    return () => clearTimeout(id);
  }, [state]);

  // Immediate save on page leave
  useEffect(() => {
    const handle = () => {
      if (state.currentScene === "title" && state.narrativeHistory.length === 0) return;
      saveSnapshot({
        storyId: "zoo",
        savedAt: Date.now(),
        state: state as unknown as Record<string, unknown>,
        sceneId: state.currentScene,
        locationName: LOCATION_NAMES[state.location] ?? state.location,
        sceneCount: state.narrativeHistory.length,
        inventoryCount: state.inventory.length,
        inventory: [...state.inventory],
        safetyLevel: state.safetyLevel,
      });
    };
    window.addEventListener("beforeunload", handle);
    return () => window.removeEventListener("beforeunload", handle);
  }, [state]);

  // Push history entry when ending is reached
  useEffect(() => {
    if (!state.ending) return;
    if (recordedEndingRef.current === state.ending) return;
    recordedEndingRef.current = state.ending;
    const ending = ENDINGS[state.ending];
    if (ending) {
      pushHistory({
        storyId: "zoo",
        storyTitle: "■■市動物園",
        storyIcon: "🦁",
        startedAt: sessionStartRef.current,
        endedAt: Date.now(),
        endingId: ending.id,
        endingTitle: ending.title,
        endingType: ending.type,
        sceneCount: state.narrativeHistory.length,
        inventory: [...state.inventory],
      });
    }
  }, [state.ending]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

/* ===== GameProvider — backward-compatible wrapper ===== */
export function GameProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <GameEffects />
      {children}
    </>
  );
}
