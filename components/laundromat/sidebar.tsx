"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/laundromat/game-context";
import { LOCATION_NAMES, LOCATION_ICONS, VIOLATION_LABELS } from "@/lib/laundromat/types";
import RulesModal from "@/components/laundromat/rules-modal";
import EndingModal from "@/components/laundromat/ending-modal";
import SaveLoadModal from "@/components/save-load-modal";

export default function Sidebar() {
  const { state, formatTime, currentScene, restart } = useGame();
  const [showRules, setShowRules] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const safetyColor =
    state.safetyLevel > 60
      ? "bg-laundry-safe"
      : state.safetyLevel > 30
        ? "bg-laundry-warning"
        : "bg-laundry-danger";

  if (state.currentScene === "title") return null;

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="md:hidden fixed top-3 right-3 z-50 bg-laundry-panel border border-laundry-border
                   text-laundry-text w-10 h-10 rounded-lg flex items-center justify-center
                   hover:bg-laundry-accent/20 transition-colors"
      >
        {collapsed ? "◀" : "▶"}
      </button>

      <AnimatePresence>
        {!collapsed && (
          <motion.aside
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-64 md:w-72 bg-laundry-panel border-l border-laundry-border
                       flex flex-col overflow-y-auto text-laundry-text
                       fixed right-0 top-0 h-full z-40 md:relative md:z-auto"
          >
            {/* Time & Location */}
            <div className="px-4 py-3 border-b border-laundry-border">
              <div className="flex items-center justify-between text-xs">
                <span className="text-laundry-muted">⏰ {formatTime(state.timeMinutes)}</span>
                <span className="text-laundry-muted">
                  {LOCATION_ICONS[state.location]} {LOCATION_NAMES[state.location]}
                </span>
              </div>
            </div>

            {/* Safety bar */}
            <div className="px-4 py-3 border-b border-laundry-border">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-laundry-muted">安全值</span>
                <span className="text-xs font-mono text-laundry-text">
                  {state.safetyLevel}%
                </span>
              </div>
              <div className="h-1.5 bg-laundry-bg rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${safetyColor} rounded-full`}
                  animate={{ width: `${state.safetyLevel}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Inventory */}
            {state.inventory.length > 0 && (
              <div className="px-4 py-3 border-b border-laundry-border">
                <h3 className="text-xs text-laundry-muted mb-2">🎒 物品</h3>
                <ul className="space-y-1">
                  {state.inventory.map((item) => (
                    <li key={item} className="text-xs text-laundry-text/80">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Violations */}
            {state.violations.length > 0 && (
              <div className="px-4 py-3 border-b border-laundry-border bg-laundry-danger/5">
                <h3 className="text-xs text-laundry-danger mb-2">
                  ⚠️ 違規 ({state.violations.length})
                </h3>
                <ul className="space-y-1">
                  {state.violations.map((v) => (
                    <li key={v} className="text-xs text-laundry-danger/80">
                      • {VIOLATION_LABELS[v] ?? v}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Rules button */}
            <div className="px-4 py-3 border-b border-laundry-border space-y-2">
              <button
                onClick={() => setShowRules(true)}
                className="w-full text-center text-xs bg-laundry-bg border border-laundry-border
                           text-laundry-text py-2 rounded hover:bg-laundry-accent/10
                           hover:border-laundry-accent/30 transition-colors"
              >
                📜 查看已發現的守則{" "}
                {state.discoveredRules.length > 0 &&
                  `(${state.discoveredRules.length})`}
              </button>

              <button
                onClick={() => setShowSave(true)}
                className="w-full text-center text-xs bg-laundry-bg border border-laundry-border
                           text-laundry-muted py-2 rounded hover:bg-laundry-accent/10
                           hover:border-laundry-accent/30 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>💾</span>
                <span>存檔&遠玩記錄</span>
              </button>
            </div>

            {/* Discovered rules count */}
            <div className="px-4 py-3">
              <div className="flex flex-wrap gap-1">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <span
                    key={n}
                    className={`w-6 h-6 flex items-center justify-center text-xs rounded
                      ${
                        state.discoveredRules.includes(n)
                          ? "bg-laundry-accent/30 text-laundry-accent border border-laundry-accent/40"
                          : "bg-laundry-bg text-laundry-muted/30 border border-laundry-border"
                      }`}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <p className="text-laundry-muted/40 text-[10px] mt-1.5">
                已發現 {state.discoveredRules.length}/6 條守則
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Modals */}
      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
      {showSave && (
        <SaveLoadModal
          storyId="laundromat"
          onClose={() => setShowSave(false)}
          onNewGame={restart}
        />
      )}
      {state.ending && <EndingModal />}
    </>
  );
}
