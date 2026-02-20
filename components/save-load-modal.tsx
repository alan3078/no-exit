"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  type StoryId,
  type SaveSnapshot,
  type HistoryEntry,
  loadSnapshot,
  getHistory,
  clearHistory,
  formatRelativeTime,
  formatAbsoluteTime,
  ENDING_TYPE_COLOR,
  ENDING_TYPE_BG,
} from "@/lib/save-system";

// ─── Accent palette per story ─────────────────────────────────────────────────
const ACCENT: Record<StoryId, { ring: string; text: string; dot: string; btn: string }> = {
  zoo: {
    ring:  "border-[#5a8a5a]/50",
    text:  "text-[#5a8a5a]",
    dot:   "bg-[#5a8a5a]",
    btn:   "bg-[#5a8a5a]/20 hover:bg-[#5a8a5a]/30 text-[#c8d8c0] border-[#5a8a5a]/40",
  },
  laundromat: {
    ring:  "border-[#38bdf8]/50",
    text:  "text-[#38bdf8]",
    dot:   "bg-[#38bdf8]",
    btn:   "bg-[#38bdf8]/20 hover:bg-[#38bdf8]/30 text-[#c0d0e8] border-[#38bdf8]/40",
  },
};

// ─── Save card ────────────────────────────────────────────────────────────────
function SaveCard({ snap, accent }: { snap: SaveSnapshot; accent: typeof ACCENT[StoryId] }) {
  const pct = snap.safetyLevel;
  const barColor =
    pct > 60 ? "bg-emerald-500" : pct > 30 ? "bg-amber-500" : "bg-red-500";

  return (
    <div className={`rounded-lg border ${accent.ring} bg-white/[0.03] p-4 space-y-3`}>
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className={`text-xs font-mono font-medium ${accent.text}`}>
            SCENE · {snap.sceneId}
          </p>
          <p className="text-[11px] text-[#8e8e93] mt-0.5">{snap.locationName}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-[10px] text-[#8e8e93]">{formatRelativeTime(snap.savedAt)}</p>
          <p className="text-[9px] text-[#636366] mt-0.5">{formatAbsoluteTime(snap.savedAt)}</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "場景數", value: snap.sceneCount },
          { label: "物品", value: snap.inventoryCount },
          { label: "安全值", value: `${pct}%` },
        ].map(({ label, value }) => (
          <div key={label} className="bg-black/30 rounded px-2 py-1.5 text-center">
            <p className="text-[9px] text-[#636366] uppercase tracking-wider">{label}</p>
            <p className="text-[13px] font-mono text-[#e5e5ea] mt-0.5">{value}</p>
          </div>
        ))}
      </div>

      {/* Safety bar */}
      <div>
        <div className="flex justify-between text-[9px] text-[#636366] mb-1">
          <span>安全值</span><span>{pct}%</span>
        </div>
        <div className="h-1 bg-[#2a2a2c] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`h-full rounded-full ${barColor}`}
          />
        </div>
      </div>

      {/* Inventory */}
      {snap.inventory.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-1">
          {snap.inventory.map((item) => (
            <span
              key={item}
              className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[#aeaeb2]"
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── History item ─────────────────────────────────────────────────────────────
function HistoryItem({ entry }: { entry: HistoryEntry }) {
  const durationMs = entry.endedAt - entry.startedAt;
  const durationMin = Math.round(durationMs / 60_000);

  return (
    <div className={`rounded-lg border px-3 py-2.5 flex items-start gap-3 ${ENDING_TYPE_BG[entry.endingType]}`}>
      <span className="text-xl flex-shrink-0 mt-0.5">{entry.storyIcon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-[#aeaeb2] font-medium truncate">{entry.storyTitle}</span>
          <span className={`text-[9px] font-mono uppercase tracking-wider ${ENDING_TYPE_COLOR[entry.endingType]}`}>
            {entry.endingType}
          </span>
        </div>
        <p className={`text-[12px] font-medium mt-0.5 ${ENDING_TYPE_COLOR[entry.endingType]}`}>
          {entry.endingTitle}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-[9px] text-[#636366]">{entry.sceneCount} 場景</span>
          {durationMin > 0 && (
            <span className="text-[9px] text-[#636366]">{durationMin} 分鐘</span>
          )}
          <span className="text-[9px] text-[#636366]">{formatRelativeTime(entry.endedAt)}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────
interface Props {
  storyId: StoryId;
  onClose: () => void;
  onNewGame: () => void;
}

type Tab = "save" | "history";

export default function SaveLoadModal({ storyId, onClose, onNewGame }: Props) {
  const accent = ACCENT[storyId];
  const [tab, setTab] = useState<Tab>("save");
  const [snap, setSnap] = useState<SaveSnapshot | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [confirmNew, setConfirmNew] = useState(false);
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  // Load from localStorage on open
  useEffect(() => {
    setSnap(loadSnapshot(storyId));
    setHistory(getHistory());
  }, [storyId]);

  // Esc to close
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  const handleNewGame = () => {
    onNewGame();
    onClose();
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
    setConfirmClearHistory(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

        <motion.div
          key="panel"
          initial={{ scale: 0.94, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 8 }}
          transition={{ type: "spring", damping: 26, stiffness: 260 }}
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 w-full max-w-md bg-[#1c1c1e] border border-[#3a3a3c]
                     rounded-xl shadow-2xl shadow-black/70 overflow-hidden flex flex-col max-h-[85vh]"
        >
          {/* ── Title bar ── */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2a2a2c] flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-base">💾</span>
              <h2 className="text-[13px] font-semibold text-[#e5e5ea]">存檔 &amp; 遊玩記錄</h2>
            </div>
            <button
              onClick={onClose}
              className="text-[#636366] hover:text-[#aeaeb2] transition-colors p-1 rounded-md hover:bg-white/5"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* ── Tab bar ── */}
          <div className="flex border-b border-[#2a2a2c] flex-shrink-0">
            {(["save", "history"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 text-[12px] font-medium transition-colors relative ${
                  tab === t ? "text-[#e5e5ea]" : "text-[#636366] hover:text-[#aeaeb2]"
                }`}
              >
                {t === "save" ? "📁 當前存檔" : `📋 遊玩記錄${history.length > 0 ? ` (${history.length})` : ""}`}
                {tab === t && (
                  <motion.div
                    layoutId="tab-underline"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${accent.dot}`}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* ── Content ── */}
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait" initial={false}>
              {tab === "save" ? (
                <motion.div
                  key="save-tab"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.18 }}
                  className="p-5 space-y-4"
                >
                  {snap ? (
                    <>
                      <SaveCard snap={snap} accent={accent} />

                      {/* Auto-save notice */}
                      <p className="text-[9px] text-[#48484a] flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${accent.dot} opacity-70`} />
                        自動存檔已啟用。每隔 0.6 秒自動記錄進度，離開頁面時也會立即儲存。
                      </p>

                      {/* New Game */}
                      {!confirmNew ? (
                        <button
                          onClick={() => setConfirmNew(true)}
                          className="w-full border border-[#3a3a3c] hover:border-red-500/50 
                                     bg-transparent hover:bg-red-500/5 text-[#8e8e93] hover:text-red-400
                                     rounded-lg py-2.5 text-[12px] font-medium transition-all"
                        >
                          🗑 開始新遊戲（清除存檔）
                        </button>
                      ) : (
                        <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-3 space-y-2.5">
                          <p className="text-[11px] text-red-400 text-center">確定要清除存檔並重新開始嗎？</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setConfirmNew(false)}
                              className="flex-1 border border-[#3a3a3c] hover:border-[#545458]
                                         bg-transparent text-[#8e8e93] rounded-md py-2 text-[11px] transition-colors"
                            >
                              取消
                            </button>
                            <button
                              onClick={handleNewGame}
                              className="flex-1 bg-red-500/80 hover:bg-red-600 text-white
                                         rounded-md py-2 text-[11px] font-medium transition-colors"
                            >
                              確定清除
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="py-12 flex flex-col items-center gap-3 text-center">
                      <span className="text-4xl opacity-30">📂</span>
                      <p className="text-[13px] text-[#636366]">尚無存檔</p>
                      <p className="text-[11px] text-[#48484a]">開始遊玩後會自動記錄進度</p>
                    </div>
                  )}
                </motion.div>

              ) : (
                <motion.div
                  key="history-tab"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.18 }}
                  className="p-5"
                >
                  {history.length === 0 ? (
                    <div className="py-12 flex flex-col items-center gap-3 text-center">
                      <span className="text-4xl opacity-30">📋</span>
                      <p className="text-[13px] text-[#636366]">尚無遊玩記錄</p>
                      <p className="text-[11px] text-[#48484a]">完成一個故事結局後會記錄於此</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {history.map((entry) => (
                        <HistoryItem key={entry.id} entry={entry} />
                      ))}

                      {/* Clear history */}
                      <div className="pt-3">
                        {!confirmClearHistory ? (
                          <button
                            onClick={() => setConfirmClearHistory(true)}
                            className="w-full text-[10px] text-[#48484a] hover:text-[#636366]
                                       py-2 transition-colors text-center"
                          >
                            清除所有記錄
                          </button>
                        ) : (
                          <div className="rounded-lg border border-[#3a3a3c] bg-black/30 p-3 space-y-2.5">
                            <p className="text-[11px] text-[#8e8e93] text-center">確定要清除所有遊玩記錄嗎？</p>
                            <div className="flex gap-2">
                              <button
                                onClick={() => setConfirmClearHistory(false)}
                                className="flex-1 border border-[#3a3a3c] bg-transparent text-[#636366]
                                           rounded-md py-1.5 text-[11px] transition-colors hover:border-[#545458]"
                              >
                                取消
                              </button>
                              <button
                                onClick={handleClearHistory}
                                className="flex-1 bg-[#2a2a2c] hover:bg-[#3a3a3c] text-[#8e8e93]
                                           rounded-md py-1.5 text-[11px] transition-colors"
                              >
                                確定清除
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Footer ── */}
          <div className="px-5 py-3 border-t border-[#2a2a2c] flex-shrink-0 flex items-center justify-between">
            <p className="text-[9px] text-[#48484a]">
              存檔儲存於此裝置的 LocalStorage
            </p>
            <button
              onClick={onClose}
              className={`text-[11px] px-3 py-1.5 rounded-md border ${accent.btn} transition-colors`}
            >
              繼續遊玩
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
