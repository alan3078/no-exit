"use client";

import { motion } from "framer-motion";
import { useGame } from "@/lib/laundromat/game-context";

export default function EndingModal() {
  const { state, currentEnding, restart, formatTime } = useGame();

  if (!currentEnding) return null;

  const typeBg: Record<string, string> = {
    good: "border-laundry-safe/40",
    bad: "border-laundry-danger/40",
    neutral: "border-laundry-warning/40",
    secret: "border-indigo-500/40",
  };

  const typeLabel: Record<string, string> = {
    good: "🌅 好結局",
    bad: "💀 壞結局",
    neutral: "🌙 普通結局",
    secret: "👁️ 隱藏結局",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", damping: 20 }}
        className={`relative w-full max-w-lg bg-laundry-panel border-2 ${typeBg[currentEnding.type]}
                    rounded-lg shadow-2xl p-8 z-10`}
      >
        <div className="text-center mb-6">
          <span className="text-laundry-muted text-xs tracking-wider uppercase">
            {typeLabel[currentEnding.type]}
          </span>
        </div>

        <h2 className="text-center text-2xl md:text-3xl font-narrative text-laundry-text mb-6">
          {currentEnding.title}
        </h2>

        <div className="space-y-3 mb-8">
          {currentEnding.text.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.3 }}
              className="text-laundry-text/80 font-narrative text-sm leading-relaxed text-center"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="border-t border-laundry-border pt-4 mb-6 grid grid-cols-2 gap-3"
        >
          <div className="text-center">
            <span className="text-laundry-muted text-xs block">時間</span>
            <span className="text-laundry-text text-sm font-mono">
              {formatTime(state.timeMinutes)}
            </span>
          </div>
          <div className="text-center">
            <span className="text-laundry-muted text-xs block">安全值</span>
            <span
              className={`text-sm font-mono ${
                state.safetyLevel > 50 ? "text-laundry-safe" : "text-laundry-danger"
              }`}
            >
              {state.safetyLevel}%
            </span>
          </div>
          <div className="text-center">
            <span className="text-laundry-muted text-xs block">違規次數</span>
            <span
              className={`text-sm font-mono ${
                state.violations.length === 0
                  ? "text-laundry-safe"
                  : "text-laundry-danger"
              }`}
            >
              {state.violations.length}
            </span>
          </div>
          <div className="text-center">
            <span className="text-laundry-muted text-xs block">發現守則</span>
            <span className="text-laundry-accent text-sm font-mono">
              {state.discoveredRules.length}/6
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center"
        >
          <button
            onClick={restart}
            className="px-8 py-3 bg-laundry-bg border border-laundry-border text-laundry-text
                       hover:bg-laundry-accent/20 hover:border-laundry-accent/50
                       transition-all rounded-md text-sm"
          >
            🔄 重新開始
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
