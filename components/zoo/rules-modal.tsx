"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/zoo/game-context";
import { RULE_SETS } from "@/lib/zoo/rules";

interface Props {
  onClose: () => void;
}

export default function RulesModal({ onClose }: Props) {
  const { state } = useGame();
  const [activeTab, setActiveTab] = useState<number>(
    state.discoveredRules[0] ?? 1
  );

  const discovered = RULE_SETS.filter((r) =>
    state.discoveredRules.includes(r.id)
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative w-full max-w-2xl max-h-[85vh] bg-zoo-panel border border-zoo-border
                   rounded-lg shadow-2xl flex flex-col overflow-hidden z-10"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-zoo-border">
          <h2 className="text-zoo-text font-narrative text-lg">
            📜 已發現的規則
          </h2>
          <button
            onClick={onClose}
            className="text-zoo-muted hover:text-zoo-text transition-colors text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {discovered.length === 0 ? (
          <div className="flex-1 flex items-center justify-center p-10">
            <p className="text-zoo-muted text-sm">
              你還沒有發現任何規則。探索動物園以找到更多線索。
            </p>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex overflow-x-auto border-b border-zoo-border scrollbar-thin">
              {discovered.map((ruleSet) => (
                <button
                  key={ruleSet.id}
                  onClick={() => setActiveTab(ruleSet.id)}
                  className={`px-4 py-2.5 text-xs whitespace-nowrap border-b-2 transition-colors
                    ${
                      activeTab === ruleSet.id
                        ? "border-zoo-accent text-zoo-accent"
                        : "border-transparent text-zoo-muted hover:text-zoo-text"
                    }`}
                >
                  規則 {ruleSet.id}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
              <AnimatePresence mode="wait">
                {discovered
                  .filter((r) => r.id === activeTab)
                  .map((ruleSet) => (
                    <motion.div
                      key={ruleSet.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="text-zoo-text font-narrative text-base mb-1">
                        {ruleSet.title}
                      </h3>
                      {ruleSet.subtitle && (
                        <p className="text-zoo-muted text-xs mb-3">
                          {ruleSet.subtitle}
                        </p>
                      )}
                      {ruleSet.preamble && (
                        <p className="text-zoo-text/70 text-sm mb-4 leading-relaxed font-narrative italic">
                          {ruleSet.preamble}
                        </p>
                      )}
                      <ol className="space-y-2.5">
                        {ruleSet.rules.map((rule, i) => (
                          <li key={i} className="flex gap-2.5 text-sm">
                            <span className="text-zoo-accent font-mono text-xs mt-0.5 flex-shrink-0">
                              {(i + 1).toString().padStart(2, "0")}
                            </span>
                            <span className="text-zoo-text/80 leading-relaxed">
                              {rule}
                            </span>
                          </li>
                        ))}
                      </ol>
                      {ruleSet.postscript && (
                        <p className="text-zoo-text/60 text-sm mt-4 leading-relaxed font-narrative italic border-t border-zoo-border pt-3">
                          {ruleSet.postscript}
                        </p>
                      )}
                    </motion.div>
                  ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
