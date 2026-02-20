"use client";

import { Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, Eye, BookOpen } from "lucide-react";
import { LORE_FRAGMENTS, LORE_TIERS, type LoreFragment } from "@/lib/zoo/lore";

interface LoreModalProps {
  discoveredRules: number;
  hasTruthEnding: boolean;
  onClose: () => void;
}

function tierIcon(tier: number) {
  if (tier === 1) return "◈";
  if (tier === 2) return "◉";
  if (tier === 3) return "◆";
  return "★";
}

function tierColor(tier: number) {
  if (tier === 1) return "text-zinc-400";
  if (tier === 2) return "text-amber-400";
  if (tier === 3) return "text-red-400";
  return "text-purple-400";
}

function tierBg(tier: number) {
  if (tier === 1) return "bg-zinc-800/60 border-zinc-700/50";
  if (tier === 2) return "bg-amber-950/30 border-amber-800/40";
  if (tier === 3) return "bg-red-950/30 border-red-800/40";
  return "bg-purple-950/40 border-purple-700/50";
}

export default function LoreModal({ discoveredRules, hasTruthEnding, onClose }: LoreModalProps) {
  /** Effective rule count for unlock checks (truth ending = max) */
  const effectiveRules = hasTruthEnding ? 99 : discoveredRules;

  function isUnlocked(tier: 1 | 2 | 3 | 4) {
    if (tier === 4) return hasTruthEnding || effectiveRules >= 9;
    return effectiveRules >= LORE_TIERS[tier].rulesNeeded;
  }

  /** Group fragments by tier */
  const byTier: Record<number, LoreFragment[]> = { 1: [], 2: [], 3: [], 4: [] };
  LORE_FRAGMENTS.forEach((f) => byTier[f.tier].push(f));

  const totalFragments = LORE_FRAGMENTS.length;
  const unlockedFragments = LORE_FRAGMENTS.filter((f) => isUnlocked(f.tier)).length;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-lg max-h-[85vh] mx-4 bg-zinc-900 border border-zinc-700 rounded-lg shadow-2xl overflow-hidden flex flex-col"
          initial={{ scale: 0.92, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, y: 20, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-700/60 bg-zinc-900/90 shrink-0">
            <BookOpen size={16} className="text-purple-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold tracking-wide text-zinc-100">研究者手記</h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                已解鎖 {unlockedFragments} / {totalFragments} 個線索
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-zinc-700/60 text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-zinc-800 shrink-0">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-600 to-purple-400"
              initial={{ width: 0 }}
              animate={{ width: `${(unlockedFragments / totalFragments) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>

          {/* Content */}
          <div className="overflow-y-auto flex-1 px-5 py-4 space-y-6 scrollbar-thin scrollbar-thumb-zinc-700">
            {([1, 2, 3, 4] as const).map((tier) => {
              const tierInfo = LORE_TIERS[tier];
              const unlocked = isUnlocked(tier);
              const fragments = byTier[tier];

              return (
                <section key={tier}>
                  {/* Tier header */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-bold tracking-widest ${tierColor(tier)}`}>
                      {tierIcon(tier)} {tierInfo.label.toUpperCase()}
                    </span>
                    <div className="flex-1 h-px bg-zinc-700/50" />
                    {!unlocked && (
                      <span className="flex items-center gap-1 text-[10px] text-zinc-600">
                        <Lock size={9} />
                        需發現第{tierInfo.rulesNeeded}條規則
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    {fragments.map((fragment) => (
                      <Fragment key={fragment.id}>
                        {unlocked ? (
                          <motion.div
                            className={`rounded border px-4 py-3 ${tierBg(tier)}`}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className={`flex items-center gap-1.5 mb-2 ${tierColor(tier)}`}>
                              <Eye size={11} />
                              <span className="text-[11px] font-semibold tracking-wide">
                                {fragment.title}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-line">
                              {fragment.content}
                            </p>
                          </motion.div>
                        ) : (
                          <div className="rounded border border-zinc-800/50 px-4 py-3 bg-zinc-900/40">
                            <div className="flex items-center gap-1.5 mb-2 text-zinc-700">
                              <Lock size={11} />
                              <span className="text-[11px] font-semibold tracking-wide select-none">
                                ██████████
                              </span>
                            </div>
                            <div className="space-y-1">
                              {[...Array(3)].map((_, i) => (
                                <div
                                  key={i}
                                  className="h-2.5 rounded bg-zinc-800/60 select-none"
                                  style={{ width: `${70 + (i % 3) * 10}%` }}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </Fragment>
                    ))}
                  </div>
                </section>
              );
            })}

            {/* Footer note */}
            <p className="text-[10px] text-zinc-600 text-center pb-2">
              繼續探索，發現更多隱藏的規則，解鎖真相
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
