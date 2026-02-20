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
} from "@/lib/laundromat/types";
import { scenes } from "@/lib/laundromat/scenes";
import {
  saveSnapshot,
  loadSnapshot,
  clearSnapshot,
  pushHistory,
} from "@/lib/save-system";

/* ===== Endings Data ===== */
const ENDINGS: Record<string, Ending> = {
  perfect: {
    id: "perfect",
    title: "🌅 完美遵守",
    type: "good",
    text: [
      "你完整地遵守咗每一條守則。",
      "你嘅衫洗好、暖笠笠。你安全噉離開咗洗衣店。",
      "你永遠唔會知道 4 號機入面究竟係咩。但你仲喺度。呢個就夠好。",
    ],
  },
  safe: {
    id: "safe",
    title: "🌙 尚算安全",
    type: "neutral",
    text: [
      "你離開咗洗衣店。大致上⋯⋯安全。",
      "只不過，接落嚟幾晚，你沖涼嘅時候，總覺得鏡入面嘅自己⋯⋯動作會慢半拍。",
      "可能⋯⋯只係眼花。",
    ],
  },
  uneasy: {
    id: "uneasy",
    title: "😰 不安的歸途",
    type: "neutral",
    text: [
      "你返到屋企。但你嘅狀態⋯⋯唔太好。",
      "你試過去揹面曬衫嘅時候⋯⋯見到一件唔屬於你嘅黑色衫夾喺你啲衫中間。",
      "第二日再望——不見咗。但衫架上留低咗一個冰凍嘅手印。",
    ],
  },
  followed: {
    id: "followed",
    title: "🖤 「它」跟住你返屋企",
    type: "bad",
    text: [
      "你帶走咗黑色絲巾。或者⋯⋯佢帶住你返嚟。",
      "之後嘅每一晚，你都會聽到洗衣機轉動嘅聲。但你屋企冇洗衣機。",
      "鏡入面嘅你⋯⋯開始識得笑。",
      "最後，你嘅鄰居報警嗰日，警察發現你嘅衫全部整齊噉摺喺張床上。",
      "但你⋯⋯唔喺度。",
    ],
  },
  consumed: {
    id: "consumed",
    title: "💀 洗衫愉快",
    type: "bad",
    text: [
      "4 號機幫你完成咗最後一道「清洗」程序。",
      "你成為咗呢間洗衣店嘅⋯⋯一部分。",
      "下一個深夜入嚟嘅客人，可能會喺 4 號機入面見到紅色嘅衣物。",
      "唔使擔心，佢哋有守則嘅。",
    ],
  },
  mirror_trapped: {
    id: "mirror_trapped",
    title: "🪞 鏡中人",
    type: "bad",
    text: [
      "你而家喺鏡入面。",
      "你可以睇到洗衣店嘅一切。日光燈、洗衣機、長凳。",
      "偶爾會有人行過嚟照鏡。你想叫佢，但你嘅聲音⋯⋯出唔到去。",
      "你只可以繼續晾衫。永遠噉晾落去。",
    ],
  },
  abandoned: {
    id: "abandoned",
    title: "👟 唔要啦",
    type: "neutral",
    text: [
      "你拋低啲衫，走咗。",
      "你安全到屋企。但你最鍾意嗰件外套⋯⋯永遠留咗喺洗衣店。",
      "後來你朋友問你點解成日見你著同一款衫。你答唔出。",
      "有時你會掛住嗰件外套。但你唔敢再返去。",
    ],
  },
  truth: {
    id: "truth",
    title: "👁️ 重疊空間",
    type: "secret",
    text: [
      "你讀完成張守則，經歷咗所有嘅怪事。碎片拼湊出一個恐怖嘅真相。",
      "呢間洗衣店建立喺一個「重疊空間」上。深夜嘅時候，兩個世界嘅邊界會變得模糊。",
      "4 號機連接著「另一個地方」。鏡入面住著一個想同你交換嘅「替代品」。",
      "而守則⋯⋯係無數犧牲者留低嘅求生指南。",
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

  if (s.discoveredRules.length >= 6 && !s.flags.truth_available)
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
  if (e.progressTime) s.timeMinutes += e.progressTime;
  if (e.setLocation)  s.location = e.setLocation;

  return s;
}

/* ===== Store ===== */
interface LaundryStore {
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
  _sessionId: number;
}

const _initialSnap = loadSnapshot("laundromat");
const _initialGs: GameState = _initialSnap?.state
  ? { ...(_initialSnap.state as unknown as GameState), isTyping: false, shakeScreen: false }
  : { ...INITIAL_STATE };

export const useLaundryStore = create<LaundryStore>()((set, get) => ({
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
    clearSnapshot("laundromat");
    const fresh = { ...INITIAL_STATE };
    set({ state: fresh, ...deriveAll(fresh), _sessionId: get()._sessionId + 1 });
    setTimeout(() => get().goToScene("title"), 100);
  },

  formatTime: (minutes) => {
    const totalMin = 120 + minutes; // 2:00 AM start
    const h = Math.floor(totalMin / 60) % 24;
    const m = totalMin % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  },
}));

/* ===== Drop-in replacement for old useGame() — no consumer changes needed ===== */
export const useGame = useLaundryStore;

/* ===== Side-effect component (replaces useEffect blocks from old GameProvider) ===== */
function GameEffects() {
  const state = useLaundryStore((s) => s.state);
  const sessionId = useLaundryStore((s) => s._sessionId);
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
        storyId: "laundromat",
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
        storyId: "laundromat",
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
        storyId: "laundromat",
        storyTitle: "深夜自助洗衣店",
        storyIcon: "🌀",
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
