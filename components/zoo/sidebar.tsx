"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/zoo/game-context";
import { LOCATION_NAMES, LOCATION_ICONS, VIOLATION_LABELS } from "@/lib/zoo/types";
import RulesModal from "@/components/zoo/rules-modal";
import EndingModal from "@/components/zoo/ending-modal";
import ItemModal from "@/components/zoo/item-modal";
import LoreModal from "@/components/zoo/lore-modal";
import SaveLoadModal from "@/components/save-load-modal";

export default function Sidebar() {
  const { state, formatTime, currentScene, restart } = useGame();
  const [showRules, setShowRules] = useState(false);
  const [showLore, setShowLore] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const hasTruthEnding = state.ending === "truth";
  const loreUnlocked = state.discoveredRules.length >= 3 || hasTruthEnding;

  const safetyColor =
    state.safetyLevel > 60
      ? "bg-zoo-safe"
      : state.safetyLevel > 30
        ? "bg-zoo-warning"
        : "bg-zoo-danger";

  const companionLabel: Record<string, string> = {
    together: "🤝 同行中",
    separated: "⚠️ 走散了",
    suspicious: "👁️ 行跡可疑",
    gone: "💀 已失蹤",
  };

  if (state.currentScene === "title") return null;

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="md:hidden fixed top-3 right-3 z-50 bg-zoo-panel border border-zoo-border
                   text-zoo-text w-10 h-10 rounded-lg flex items-center justify-center
                   hover:bg-zoo-accent/20 transition-colors"
        aria-label="開關側邊欄"
      >
        {collapsed ? "☰" : "✕"}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {!collapsed && (
          <motion.aside
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed md:static right-0 top-0 bottom-0 z-40
                       w-72 bg-zoo-panel border-l border-zoo-border
                       flex flex-col overflow-hidden"
          >
            {/* Location */}
            <div className="px-4 py-4 border-b border-zoo-border">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">
                  {LOCATION_ICONS[state.location]}
                </span>
                <span className="text-zoo-text font-sans font-medium text-sm">
                  {LOCATION_NAMES[state.location]}
                </span>
              </div>
              <p className="text-zoo-muted text-xs">
                🕐 {formatTime(state.timeMinutes)}
              </p>
            </div>

            {/* Safety Level */}
            <div className="px-4 py-3 border-b border-zoo-border">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-zoo-muted text-xs">安全值</span>
                <span className="text-zoo-text text-xs font-mono">
                  {state.safetyLevel}%
                </span>
              </div>
              <div className="h-2 bg-zoo-bg rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${safetyColor} rounded-full`}
                  animate={{ width: `${state.safetyLevel}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Companion */}
            <div className="px-4 py-3 border-b border-zoo-border">
              <span className="text-zoo-muted text-xs block mb-1">
                同伴：小明
              </span>
              <span
                className={`text-xs ${
                  state.companion === "together"
                    ? "text-zoo-safe"
                    : state.companion === "suspicious"
                      ? "text-zoo-warning"
                      : "text-zoo-danger"
                }`}
              >
                {companionLabel[state.companion]}
              </span>
            </div>

            {/* Inventory */}
            <div className="px-4 py-3 border-b border-zoo-border flex-shrink-0">
              <span className="text-zoo-muted text-xs block mb-2">
                🎒 物品欄
              </span>
              {state.inventory.length === 0 ? (
                <p className="text-zoo-muted/50 text-xs italic">（空）</p>
              ) : (
                <ul className="space-y-1">
                  {state.inventory.map((item) => (
                    <li key={item}>
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="w-full text-left text-xs flex items-center gap-1.5
                                   text-zoo-text hover:text-zoo-accent
                                   hover:bg-zoo-accent/10 rounded px-1 py-0.5
                                   transition-colors group"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-zoo-accent inline-block flex-shrink-0" />
                        <span className="flex-1">{item}</span>
                        <span className="text-zoo-muted/40 group-hover:text-zoo-muted text-[10px] transition-colors">▸</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Visited Areas */}
            <div className="px-4 py-3 border-b border-zoo-border flex-1 overflow-y-auto scrollbar-thin">
              <span className="text-zoo-muted text-xs block mb-2">
                🗺️ 已探索區域
              </span>
              <div className="flex flex-wrap gap-1.5">
                {state.visitedAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1 text-xs
                               bg-zoo-accent/10 text-zoo-accent border border-zoo-accent/20
                               rounded px-2 py-0.5"
                  >
                    {LOCATION_ICONS[area]}{" "}
                    {LOCATION_NAMES[area]}
                  </span>
                ))}
              </div>
            </div>

            {/* Violations */}
            {state.violations.length > 0 && (
              <div className="px-4 py-3 border-b border-zoo-border">
                <span className="text-zoo-danger text-xs block mb-1.5">
                  ⚠️ 違規記錄
                </span>
                <ul className="space-y-0.5">
                  {state.violations.map((v) => (
                    <li key={v} className="text-zoo-danger/80 text-xs">
                      •{" "}{VIOLATION_LABELS[v] ?? v}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Lost Timer */}
            {state.isLost && state.lostTimerStart !== null && (
              <div className="px-4 py-3 border-b border-zoo-border bg-zoo-danger/10">
                <span className="text-zoo-danger text-xs block font-medium timer-pulse">
                  ⏳ 迷路中！請在一刻鐘內找到飲料店
                </span>
                <span className="text-zoo-danger/80 text-xs">
                  已迷路{" "}
                  {state.timeMinutes - state.lostTimerStart} 分鐘
                </span>
              </div>
            )}

            {/* Rules button */}
            <div className="px-4 py-3 border-b border-zoo-border space-y-2">
              <button
                onClick={() => setShowRules(true)}
                className="w-full text-center text-xs bg-zoo-bg border border-zoo-border
                           text-zoo-text py-2 rounded hover:bg-zoo-accent/10
                           hover:border-zoo-accent/30 transition-colors"
              >
                📜 查看已發現的規則{" "}
                {state.discoveredRules.length > 0 &&
                  `(${state.discoveredRules.length})`}
              </button>

              {loreUnlocked && (
                <button
                  onClick={() => setShowLore(true)}
                  className="w-full text-center text-xs bg-purple-950/40 border border-purple-800/50
                             text-purple-300 py-2 rounded hover:bg-purple-900/40
                             hover:border-purple-600/60 transition-colors"
                >
                  👁 研究者手記{" "}
                  {hasTruthEnding ? "（完整）" : `（${state.discoveredRules.length}/9）`}
                </button>
              )}

              <button
                onClick={() => setShowSave(true)}
                className="w-full text-center text-xs bg-zoo-bg border border-zoo-border
                           text-zoo-muted py-2 rounded hover:bg-zoo-accent/10
                           hover:border-zoo-accent/30 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>💾</span>
                <span>存檔&遠玩記錄</span>
              </button>
            </div>

            {/* Discovered rules count */}
            <div className="px-4 py-3">
              <div className="flex flex-wrap gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <span
                    key={n}
                    className={`w-6 h-6 flex items-center justify-center text-xs rounded
                      ${
                        state.discoveredRules.includes(n)
                          ? "bg-zoo-accent/30 text-zoo-accent border border-zoo-accent/40"
                          : "bg-zoo-bg text-zoo-muted/30 border border-zoo-border"
                      }`}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <p className="text-zoo-muted/40 text-[10px] mt-1.5">
                已發現 {state.discoveredRules.length}/9 套規則
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Modals */}
      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
      {showLore && (
        <LoreModal
          discoveredRules={state.discoveredRules.length}
          hasTruthEnding={hasTruthEnding}
          onClose={() => setShowLore(false)}
        />
      )}
      {showSave && (
        <SaveLoadModal
          storyId="zoo"
          onClose={() => setShowSave(false)}
          onNewGame={restart}
        />
      )}
      {state.ending && <EndingModal />}
      {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
    </>
  );
}
