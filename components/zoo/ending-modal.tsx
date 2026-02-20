"use client";

import { motion } from "framer-motion";
import { useGame } from "@/lib/zoo/game-context";

export default function EndingModal() {
  const { state, currentEnding, restart, formatTime } = useGame();

  if (!currentEnding) return null;

  const typeBg: Record<string, string> = {
    good: "border-zoo-safe/40",
    bad: "border-zoo-danger/40",
    neutral: "border-zoo-warning/40",
    secret: "border-purple-500/40",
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
        className={`relative w-full max-w-lg bg-zoo-panel border-2 ${typeBg[currentEnding.type]}
                    rounded-lg shadow-2xl p-8 z-10`}
      >
        {/* Type badge */}
        <div className="text-center mb-6">
          <span className="text-zoo-muted text-xs tracking-wider uppercase">
            {typeLabel[currentEnding.type]}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-center text-2xl md:text-3xl font-narrative text-zoo-text mb-6">
          {currentEnding.title}
        </h2>

        {/* Text */}
        <div className="space-y-3 mb-8">
          {currentEnding.text.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.3 }}
              className="text-zoo-text/80 font-narrative text-sm leading-relaxed text-center"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="border-t border-zoo-border pt-4 mb-6 grid grid-cols-2 gap-3"
        >
          <div className="text-center">
            <span className="text-zoo-muted text-xs block">遊覽時間</span>
            <span className="text-zoo-text text-sm font-mono">
              {formatTime(state.timeMinutes)}
            </span>
          </div>
          <div className="text-center">
            <span className="text-zoo-muted text-xs block">安全值</span>
            <span
              className={`text-sm font-mono ${
                state.safetyLevel > 50 ? "text-zoo-safe" : "text-zoo-danger"
              }`}
            >
              {state.safetyLevel}%
            </span>
          </div>
          <div className="text-center">
            <span className="text-zoo-muted text-xs block">探索區域</span>
            <span className="text-zoo-text text-sm font-mono">
              {state.visitedAreas.length}
            </span>
          </div>
          <div className="text-center">
            <span className="text-zoo-muted text-xs block">違規次數</span>
            <span
              className={`text-sm font-mono ${
                state.violations.length === 0
                  ? "text-zoo-safe"
                  : "text-zoo-danger"
              }`}
            >
              {state.violations.length}
            </span>
          </div>
          <div className="text-center col-span-2">
            <span className="text-zoo-muted text-xs block">發現規則</span>
            <span className="text-zoo-accent text-sm font-mono">
              {state.discoveredRules.length}/9
            </span>
          </div>
        </motion.div>

        {/* Restart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center"
        >
          <button
            onClick={restart}
            className="px-8 py-3 bg-zoo-bg border border-zoo-border text-zoo-text
                       hover:bg-zoo-accent/20 hover:border-zoo-accent/50
                       transition-all rounded-md text-sm"
          >
            🔄 重新開始
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
