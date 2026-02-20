"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { STORIES } from "@/lib/stories";

// ─── Types ────────────────────────────────────────────────────────────────────
type MenuId =
  | "apple" | "app" | "file" | "edit" | "view" | "go" | "window" | "help"
  | "battery" | "wifi" | "control";

type MenuItemDef =
  | { type: "sep" }
  | { type: "item"; label: string; shortcut?: string; dim?: boolean; href?: string; action?: () => void };

interface ErrorInfo { title: string; message: string; detail?: string }

// ─── macOS-style error dialog (shakes on open, resists dismissal) ─────────────
function ErrorDialog({ info, onClose }: { info: ErrorInfo; onClose: () => void }) {
  const [shaking, setShaking] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShaking(false), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" onClick={onClose} />
      <div
        className={`relative w-[340px] bg-[#2c2c2e]/98 backdrop-blur-xl
                    border border-[#48484a] rounded-xl shadow-2xl shadow-black/70
                    p-5 flex flex-col gap-3
                    ${shaking ? "animate-shake" : ""}`}
      >
        <div className="flex items-start gap-3">
          <div className="text-3xl mt-0.5 flex-shrink-0">⚠️</div>
          <div>
            <p className="text-white font-semibold text-[14px] leading-snug">{info.title}</p>
            <p className="text-[#aeaeb2] text-[12px] mt-1 leading-relaxed whitespace-pre-line">{info.message}</p>
            {info.detail && (
              <p className="text-[#636366] text-[11px] mt-1.5 font-mono leading-relaxed whitespace-pre-line">
                {info.detail}
              </p>
            )}
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-1 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-4 py-1 rounded-md text-[13px] font-medium bg-[#0a84ff] hover:bg-[#0070e0] text-white transition-colors"
          >
            好
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── About modal ──────────────────────────────────────────────────────────────
function AboutModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative w-[320px] bg-[#1e1e20]/98 backdrop-blur-xl border border-[#48484a] rounded-xl shadow-2xl shadow-black/70 overflow-hidden">
        <div className="h-[100px] flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #1a0a3a 0%, #0a2a4a 100%)" }}>
          <span className="text-6xl drop-shadow-lg">📖</span>
        </div>
        <div className="p-5 flex flex-col items-center gap-1 text-center">
          <p className="text-white font-bold text-[16px]">怪談故事集</p>
          <p className="text-[#8e8e93] text-[12px]">版本 1.0.0（20260220）</p>
          <div className="w-full border-t border-white/10 my-3" />
          <div className="w-full text-left space-y-1.5">
            {[
              ["系統", "macOS 怪談版 14.██"],
              ["CPU", "已遮蔽 ██ 核心"],
              ["記憶體", "████ GB（使用中：全部）"],
              ["磁碟空間", "拒絕存取"],
              ["序號", "███-████-███"],
              ["上次開機", "你不記得了嗎？"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-[12px]">
                <span className="text-[#636366]">{k}</span>
                <span className="text-[#aeaeb2]">{v}</span>
              </div>
            ))}
          </div>
          <div className="w-full border-t border-white/10 my-3" />
          <p className="text-[10px] text-[#636366] leading-relaxed">
            © 2026 怪談工坊<br />
            此軟體受未知協議保護。<br />
            <span className="text-[#ff453a]">你的使用已被記錄。</span>
          </p>
          <button onClick={onClose}
            className="mt-2 px-6 py-1 rounded-md text-[13px] font-medium bg-white/10 hover:bg-white/15 text-white transition-colors">
            好
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Force quit dialog ────────────────────────────────────────────────────────
const FAKE_APPS = [
  { name: "怪談故事集", status: "沒有回應", icon: "📖" },
  { name: "Finder", status: "沒有回應", icon: "📁" },
  { name: "SystemHelper", status: "正在執行", icon: "⚙️" },
  { name: "不知名程式", status: "正在監聽", icon: "👁️" },
  { name: "██████████", status: "無法終止", icon: "🔴" },
];

function ForceQuitDialog({ onClose, showError }: {
  onClose: () => void;
  showError: (title: string, message: string, detail?: string) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [shakingApp, setShakingApp] = useState<string | null>(null);
  const [refused, setRefused] = useState<Set<string>>(new Set());

  const attemptQuit = () => {
    if (!selected) return;
    setShakingApp(selected);
    setTimeout(() => setShakingApp(null), 700);
    setRefused((prev) => new Set(prev).add(selected));
    showError(
      `無法強制結束「${selected}」`,
      "此程式拒絕被終止。它正在做某些重要的事情。",
      "kern return: 0x00000005  KERN_FAILURE\n不允許中止此程序。"
    );
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative w-[380px] bg-[#2c2c2e]/98 backdrop-blur-xl border border-[#48484a] rounded-xl shadow-2xl shadow-black/70 overflow-hidden flex flex-col">
        <div className="flex items-center h-10 px-4 bg-[#252527] border-b border-[#333335]">
          <button onClick={onClose} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e] hover:brightness-110" />
          <div className="flex-1 text-center text-[13px] text-[#98989d] font-medium">強制結束應用程式</div>
          <div className="w-3" />
        </div>
        <div className="p-4">
          <p className="text-[#8e8e93] text-[12px] mb-3">
            如果一個應用程式沒有回應，請選擇其名稱並按一下「強制結束」。
          </p>
          <div className="border border-[#38383a] rounded-lg overflow-hidden mb-3">
            {FAKE_APPS.map((app, i) => {
              const isSelected = selected === app.name;
              const isShaking = shakingApp === app.name;
              const wasRefused = refused.has(app.name);
              return (
                <button key={app.name}
                  onClick={() => setSelected(app.name)}
                  className={`w-full flex items-center gap-3 px-3 py-1.5 text-left transition-colors
                    ${i > 0 ? "border-t border-[#38383a]" : ""}
                    ${isShaking ? "animate-shake" : ""}
                    ${isSelected ? "bg-[#0058d0]" : "hover:bg-white/5"}`}
                >
                  <span className="text-base">{app.icon}</span>
                  <span className={`flex-1 text-[13px] ${isSelected ? "text-white" : "text-[#d1d1d6]"}`}>
                    {app.name}
                  </span>
                  <span className={`text-[11px] flex-shrink-0 ${
                    wasRefused ? "text-[#ff453a]"
                    : app.status === "沒有回應" || app.status === "無法終止" ? "text-[#ff453a]"
                    : app.status === "正在監聽" ? "text-[#ffd60a]"
                    : isSelected ? "text-white/60" : "text-[#636366]"
                  }`}>
                    {wasRefused ? "拒絕終止" : app.status}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={onClose}
              className="px-4 py-1 rounded-md text-[13px] bg-white/10 hover:bg-white/15 text-white transition-colors">
              取消
            </button>
            <button onClick={attemptQuit} disabled={!selected}
              className={`px-4 py-1 rounded-md text-[13px] font-medium text-white transition-colors
                ${selected ? "bg-[#ff453a] hover:bg-[#e03030]" : "bg-[#ff453a]/30 cursor-not-allowed"}`}>
              強制結束
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sleep overlay ─────────────────────────────────────────────────────────────
function SleepOverlay({ onWake }: { onWake: () => void }) {
  const [opacity, setOpacity] = useState(0);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setOpacity(1), 50);
    const t2 = setTimeout(() => setShowHint(true), 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center cursor-pointer"
      style={{ backgroundColor: `rgba(0,0,0,${opacity})`, transition: "background-color 1.5s ease" }}
      onClick={onWake}
    >
      {showHint && (
        <p className="text-white/20 text-[13px] select-none animate-pulse">
          按任意鍵喚醒… 或者繼續睡
        </p>
      )}
    </div>
  );
}

// ─── Goto folder sheet ─────────────────────────────────────────────────────────
function GotoFolderSheet({ onClose, showError }: {
  onClose: () => void;
  showError: (title: string, message: string, detail?: string) => void;
}) {
  const [path, setPath] = useState("");
  const [shaking, setShaking] = useState(false);

  const go = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 600);
    showError(
      "找不到此位置",
      `找不到「${path || "/"}」。\n此資料夾可能已被移動、重新命名或刪除。`,
      "POSIX 錯誤：No such file or directory"
    );
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center pb-[30vh]">
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />
      <div className={`relative w-[420px] bg-[#2c2c2e]/98 backdrop-blur-xl border border-[#48484a]
                    rounded-xl shadow-2xl shadow-black/60 p-5 flex flex-col gap-3
                    ${shaking ? "animate-shake" : ""}`}>
        <p className="text-white text-[13px] font-medium">前往資料夾</p>
        <input autoFocus value={path} onChange={(e) => setPath(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") go(); if (e.key === "Escape") onClose(); }}
          placeholder="輸入資料夾路徑"
          className="w-full bg-[#1c1c1e] border border-[#48484a] rounded-md px-3 py-1.5
                     text-white text-[13px] placeholder-white/30 outline-none focus:border-[#0a84ff]" />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-1 rounded-md text-[13px] bg-white/10 hover:bg-white/15 text-white transition-colors">取消</button>
          <button onClick={go} className="px-4 py-1 rounded-md text-[13px] bg-[#0a84ff] hover:bg-[#0070e0] text-white font-medium transition-colors">前往</button>
        </div>
      </div>
    </div>
  );
}

// ─── Get Info panel ───────────────────────────────────────────────────────────
function InfoSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" onClick={onClose} />
      <div className="relative w-[280px] bg-[#1e1e20]/98 backdrop-blur-xl border border-[#48484a] rounded-xl shadow-2xl shadow-black/70 overflow-hidden">
        <div className="flex items-center h-9 px-3 bg-[#252527] border-b border-[#333335]">
          <button onClick={onClose} className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]" />
          <div className="flex-1 text-center text-[12px] text-[#98989d]">怪談故事集 — 資訊</div>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl">📖</span>
            <div>
              <p className="text-white text-[13px] font-semibold">怪談故事集</p>
              <p className="text-[#636366] text-[11px]">應用程式</p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-2 space-y-1.5">
            {[
              ["大小", "████ GB（不可知）"],
              ["位置", "/████/██████/怪談故事集.app"],
              ["建立日期", "未來某時"],
              ["修改日期", "剛才"],
              ["版本", "1.0.0"],
              ["擁有者", "未知實體"],
              ["讀取／寫入", "只有它能存取你"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col">
                <span className="text-[10px] text-[#636366]">{k}</span>
                <span className="text-[12px] text-[#aeaeb2]">{v}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-2">
            <p className="text-[11px] text-[#ff453a]">⚠️ 此程式已獲得超出預期的系統權限。</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Toast notification ────────────────────────────────────────────────────────
function Toast({ message }: { message: string }) {
  return (
    <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[300] pointer-events-none animate-text-reveal">
      <div className="bg-[#1c1c1e]/95 backdrop-blur-xl border border-[#48484a] rounded-lg px-4 py-2 shadow-xl shadow-black/50">
        <p className="text-white text-[13px] whitespace-nowrap">{message}</p>
      </div>
    </div>
  );
}

// ─── Spotlight overlay ─────────────────────────────────────────────────────────
function Spotlight({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const storyResults = STORIES.filter(
    (s) => query.length > 0 &&
      (s.title.includes(query) || s.subtitle.includes(query) || s.description.includes(query))
  );
  const systemResults = query.length > 0
    ? [
        { label: "垃圾桶", emoji: "🗑️", note: "應用程式" },
        { label: `在 Google 上搜尋「${query}」`, emoji: "🔍", note: "網路" },
      ]
    : [];
  const hasResults = storyResults.length > 0 || systemResults.length > 0;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center pt-[22vh]" onClick={onClose}>
      <div className="w-[640px] select-none" onClick={(e) => e.stopPropagation()}>
        <div className={`flex items-center gap-3 px-4 py-3 bg-[#1c1c1e]/85 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/60 ${hasResults ? "rounded-t-2xl" : "rounded-2xl"}`}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white/50 flex-shrink-0">
            <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="10.5" y1="10.5" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Spotlight 搜尋"
            className="flex-1 bg-transparent text-white text-[18px] placeholder-white/30 outline-none" />
          {query && <button onClick={() => setQuery("")} className="text-white/30 hover:text-white/60 text-sm">✕</button>}
        </div>
        {hasResults && (
          <div className="bg-[#1c1c1e]/90 backdrop-blur-2xl border-x border-b border-white/10 rounded-b-2xl shadow-2xl shadow-black/60 overflow-hidden">
            {storyResults.length > 0 && (
              <>
                <div className="px-4 pt-2 pb-1">
                  <span className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">怪談故事</span>
                </div>
                {storyResults.map((s) => (
                  <Link key={s.id} href={s.href} onClick={onClose}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-[#0058d0] group transition-colors">
                    <span className="text-2xl">{s.icon}</span>
                    <div>
                      <p className="text-sm text-white">{s.title}</p>
                      <p className="text-[11px] text-white/50 group-hover:text-white/70">{s.subtitle} · {s.description.slice(0, 40)}…</p>
                    </div>
                  </Link>
                ))}
              </>
            )}
            {systemResults.length > 0 && (
              <>
                <div className="px-4 pt-2 pb-1 border-t border-white/5">
                  <span className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">系統</span>
                </div>
                {systemResults.map((r) => (
                  <div key={r.label} className="flex items-center gap-3 px-4 py-2 hover:bg-white/5 cursor-default">
                    <span className="text-xl">{r.emoji}</span>
                    <div>
                      <p className="text-sm text-white">{r.label}</p>
                      <p className="text-[11px] text-white/40">{r.note}</p>
                    </div>
                  </div>
                ))}
              </>
            )}
            <div className="h-2" />
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Dropdown menu ─────────────────────────────────────────────────────────────
function DropdownMenu({ items, onClose }: { items: MenuItemDef[]; onClose: () => void }) {
  return (
    <div className="absolute top-full left-0 mt-0.5 min-w-[220px] bg-[#2a2a2c]/95 backdrop-blur-xl border border-[#4a4a4c] rounded-md shadow-xl shadow-black/50 py-1 z-[60]">
      {items.map((item, i) => {
        if (item.type === "sep") return <div key={i} className="my-1 h-px bg-[#4a4a4c]" />;
        const inner = (
          <div className="flex items-center justify-between gap-6">
            <span className={item.dim ? "text-white/40" : "text-white"}>{item.label}</span>
            {item.shortcut && <span className="text-[11px] text-white/40">{item.shortcut}</span>}
          </div>
        );
        if (item.href) {
          return (
            <Link key={i} href={item.href} onClick={onClose}
              className="block px-3 py-0.5 text-[13px] hover:bg-[#0058d0] transition-colors">
              {inner}
            </Link>
          );
        }
        return (
          <button key={i} onClick={() => { item.action?.(); onClose(); }}
            className="w-full text-left px-3 py-0.5 text-[13px] hover:bg-[#0058d0] transition-colors">
            {inner}
          </button>
        );
      })}
    </div>
  );
}

// ─── Right-side popups ─────────────────────────────────────────────────────────
function BatteryPopup({ onClose, chargeOn }: { onClose: () => void; chargeOn: boolean }) {
  return (
    <div className="absolute top-full right-0 mt-0.5 w-[220px] bg-[#2a2a2c]/95 backdrop-blur-xl border border-[#4a4a4c] rounded-md shadow-xl shadow-black/50 p-3 z-[60]">
      <div className="flex items-center gap-3 mb-2">
        <div className="relative flex items-center justify-center" style={{ width: 30, height: 14 }}>
          <svg width="30" height="14" viewBox="0 0 30 14" fill="none">
            <rect x="0.5" y="0.5" width="27" height="13" rx="2" stroke="white" strokeOpacity="0.5" strokeWidth="1"/>
            <rect x="28" y="4" width="2" height="6" rx="1" fill="white" fillOpacity="0.4"/>
            <rect x="2" y="2" width="19" height="10" rx="1"
              fill={chargeOn ? "#30d158" : "#555"}
              style={{ transition: "fill 0.08s" }}
            />
          </svg>
          {chargeOn && (
            <svg width="9" height="13" viewBox="0 0 9 13" fill="none"
              className="absolute"
              style={{ left: 9, top: 1 }}>
              <path d="M6 0.5L1 7H4.5L3 12.5L8 6H4.5L6 0.5Z"
                fill="white" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
        <div>
          <p className="text-white text-[13px] font-semibold">78%</p>
          <p className="text-white/50 text-[11px]">{chargeOn ? "充電中" : "已斷開"}</p>
        </div>
      </div>
      <div className="border-t border-white/10 pt-2 space-y-1">
        {[["電源狀態","充電中"],["循環次數","312"],["最大容量","91%"]].map(([k,v]) => (
          <div key={k} className="flex justify-between text-[11px]">
            <span className="text-white/60">{k}</span>
            <span className="text-white/80">{v}</span>
          </div>
        ))}
      </div>
      <button onClick={onClose} className="mt-2 w-full text-[11px] text-white/40 hover:text-white/60 text-center">電池偏好設定…</button>
    </div>
  );
}

function WifiPopup({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute top-full right-0 mt-0.5 w-[220px] bg-[#2a2a2c]/95 backdrop-blur-xl border border-[#4a4a4c] rounded-md shadow-xl shadow-black/50 p-3 z-[60]">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-[#30d158]" />
        <p className="text-white text-[13px]">已連接</p>
      </div>
      <p className="text-white font-semibold text-[13px] mb-0.5">████████</p>
      <div className="border-t border-white/10 pt-2 space-y-1">
        {[["訊號強度","██ dBm"],["IP 位址","192.168.█.█"],["安全性","WPA3"]].map(([k,v]) => (
          <div key={k} className="flex justify-between text-[11px]">
            <span className="text-white/60">{k}</span>
            <span className="text-white/80">{v}</span>
          </div>
        ))}
        <div className="flex justify-between text-[11px]">
          <span className="text-white/60">其他裝置</span>
          <span className="text-[#ff453a]">偵測到未知裝置</span>
        </div>
      </div>
      <button onClick={onClose} className="mt-2 w-full text-[11px] text-white/40 hover:text-white/60 text-center">網路偏好設定…</button>
    </div>
  );
}

function ControlCenterPopup() {
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(false);
  const [dnd, setDnd] = useState(false);
  const [brightness, setBrightness] = useState(70);
  const [volume, setVolume] = useState(45);

  return (
    <div className="absolute top-full right-0 mt-0.5 w-[260px] bg-[#2a2a2c]/95 backdrop-blur-xl border border-[#4a4a4c] rounded-xl shadow-xl shadow-black/50 p-3 z-[60] space-y-2">
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Wi‑Fi", icon: "📶", state: wifi, toggle: () => setWifi(v => !v) },
          { label: "藍牙",  icon: "🔵", state: bt,   toggle: () => setBt(v => !v) },
          { label: "勿擾",  icon: "🌙", state: dnd,  toggle: () => setDnd(v => !v) },
        ].map((t) => (
          <button key={t.label} onClick={t.toggle}
            className={`flex flex-col items-center gap-1 py-2 rounded-lg transition-colors ${t.state ? "bg-white/20" : "bg-white/5 hover:bg-white/10"}`}>
            <span className="text-lg">{t.icon}</span>
            <span className="text-[10px] text-white/70">{t.label}</span>
          </button>
        ))}
      </div>
      {[
        { label: "亮度", value: brightness, set: setBrightness },
        { label: "音量", value: volume,     set: setVolume },
      ].map(({ label, value, set }) => (
        <div key={label} className="bg-white/5 rounded-lg p-2.5">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] text-white/60">{label}</span>
            <span className="text-[11px] text-white/40 ml-auto">{value}%</span>
          </div>
          <input type="range" min={0} max={100} value={value} onChange={(e) => set(Number(e.target.value))}
            className="w-full accent-white h-1" />
        </div>
      ))}
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function MenuBar() {
  const [time, setTime] = useState("");
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [spotlight, setSpotlight] = useState(false);
  const [errorDialog, setErrorDialog] = useState<ErrorInfo | null>(null);
  const [modal, setModal] = useState<"about" | "forceQuit" | "sleep" | "gotoFolder" | "info" | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [chargeOn, setChargeOn] = useState(true);
  const barRef = useRef<HTMLDivElement>(null);

  // Charging crackle: steady → flicker off/on twice → repeat
  useEffect(() => {
    let t1: ReturnType<typeof setTimeout>,
        t2: ReturnType<typeof setTimeout>,
        t3: ReturnType<typeof setTimeout>,
        t4: ReturnType<typeof setTimeout>;
    const crackle = () => {
      t1 = setTimeout(() => {
        setChargeOn(false);
        t2 = setTimeout(() => {
          setChargeOn(true);
          t3 = setTimeout(() => {
            setChargeOn(false);
            t4 = setTimeout(() => {
              setChargeOn(true);
              crackle();
            }, 130);
          }, 100);
        }, 110);
      }, 1800);
    };
    crackle();
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const days = ["週日","週一","週二","週三","週四","週五","週六"];
      setTime(`${days[now.getDay()]} ${now.getMonth()+1}月${now.getDate()}日 ${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}`);
    };
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === " " && e.metaKey) { e.preventDefault(); setSpotlight(v => !v); setOpenMenu(null); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const toggle = useCallback((id: MenuId) => setOpenMenu(prev => prev === id ? null : id), []);
  const close  = useCallback(() => setOpenMenu(null), []);

  const showError = useCallback((title: string, message: string, detail?: string) => {
    setErrorDialog({ title, message, detail });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }, []);

  const openModal = useCallback((m: typeof modal) => setModal(m), []);

  // ── Menu definitions ────────────────────────────────────────────────────────
  const appleItems: MenuItemDef[] = [
    { type: "item", label: "關於怪談故事集", action: () => openModal("about") },
    { type: "sep" },
    { type: "item", label: "系統設定…",
      action: () => showError("無法開啟「系統設定」",
        "此應用程式已被系統封鎖。\n你在這裡不需要設定任何東西。",
        "Error domain: com.apple.systempreferences\ncode: -10810 (kAMDPermissionError)") },
    { type: "sep" },
    { type: "item", label: "強制結束…", shortcut: "⌥⌘⎋", action: () => openModal("forceQuit") },
    { type: "sep" },
    { type: "item", label: "睡眠", action: () => openModal("sleep") },
    { type: "item", label: "重新啟動…",
      action: () => showError("無法重新啟動",
        "這台電腦沒有重新啟動的方法。\n請繼續。",
        "kern return: 0x00000004  KERN_INVALID_ARGUMENT\nreboot(2) 被拒絕執行") },
    { type: "item", label: "關機…",
      action: () => showError("無法關機",
        "系統拒絕了此請求。\n\n你打算去哪裡？",
        "com.apple.shutdown: EPERM (Operation not permitted)\n此裝置不允許任何電源操作") },
    { type: "sep" },
    { type: "item", label: "登出…", shortcut: "⇧⌘Q",
      action: () => showError("無法登出",
        "你已無法離開此工作階段。\n此狀態是永久性的。",
        "pam_authenticate: PAM_AUTH_ERR\n工作階段：已鎖定（無退出路徑）") },
  ];

  const appItems: MenuItemDef[] = [
    { type: "item", label: "服務",
      action: () => showError("服務", "目前沒有可用的服務。\n或者，服務正在觀察你，但不打算幫忙。") },
    { type: "sep" },
    { type: "item", label: "隱藏怪談故事集", shortcut: "⌘H",
      action: () => showError("無法隱藏",
        "有些東西不想被隱藏。\n\n怪談故事集堅持出現在你面前。") },
    { type: "item", label: "隱藏其他", shortcut: "⌥⌘H",
      action: () => showError("無法隱藏其他視窗",
        "沒有其他視窗可以隱藏。\n只有這個。只有你和它。") },
    { type: "sep" },
    { type: "item", label: "結束怪談故事集", shortcut: "⌘Q",
      action: () => showError("無法結束應用程式",
        "「怪談故事集」拒絕被關閉。\n在你讀完之前，它不打算離開。",
        "SIGTERM ignored\nSIGKILL blocked by process\nExit code: —") },
  ];

  const fileItems: MenuItemDef[] = [
    { type: "item", label: "新增 Finder 視窗", shortcut: "⌘N",
      action: () => showError("找不到 Finder",
        "應用程式 Finder 發生未預期的錯誤，無法開啟新視窗。\n請嘗試重新啟動——但你已經知道那是不可能的。",
        "Error: -10810 (kAMDMuxError)\nFinder.app: Mach-O crash at 0x0000000000000000") },
    { type: "item", label: "新增資料夾", shortcut: "⇧⌘N",
      action: () => showError("無法建立資料夾",
        "在此位置建立資料夾的操作被拒絕。\n你沒有必要的權限。",
        "POSIX error: EACCES (Permission denied)\n目錄擁有者：未知實體") },
    { type: "sep" },
    { type: "item", label: "取得資訊", shortcut: "⌘I", action: () => openModal("info") },
    { type: "sep" },
    { type: "item", label: "關閉視窗", shortcut: "⌘W",
      action: () => showError("無法關閉視窗",
        "此視窗無法被關閉。\n\n請繼續瀏覽。",
        "NSWindowCloseButton: override denied\n視窗模式：強制前景") },
  ];

  const editItems: MenuItemDef[] = [
    { type: "item", label: "全部選取", shortcut: "⌘A",
      action: () => showToast("已選取全部——但你不知道選取了什麼。") },
    { type: "item", label: "拷貝", shortcut: "⌘C",
      action: () => showToast("已拷貝（剪貼板的內容可能和你想的不一樣）") },
    { type: "item", label: "貼上", shortcut: "⌘V",
      action: () => showError("無法貼上",
        "剪貼板中的內容已被修改。\n你拷貝的東西，和你貼上的東西，不是同一樣東西。") },
    { type: "sep" },
    { type: "item", label: "尋找", shortcut: "⌘F",
      action: () => { setSpotlight(true); } },
  ];

  const viewItems: MenuItemDef[] = [
    { type: "item", label: "圖像", shortcut: "⌘1", action: () => showToast("已切換為圖像顯示") },
    { type: "item", label: "列表", shortcut: "⌘2", action: () => showToast("已切換為列表顯示") },
    { type: "sep" },
    { type: "item", label: "整理",
      action: () => showError("無法整理", "項目拒絕被整理。\n有些東西不想被排列整齊。") },
    { type: "item", label: "自動整齊",
      action: () => showToast("自動整齊：系統正在嘗試……失敗。") },
    { type: "sep" },
    { type: "item", label: "隱藏側邊欄", shortcut: "⌥⌘S",
      action: () => showError("無法隱藏側邊欄", "側邊欄拒絕被隱藏。\n它堅持要讓你看到所有標籤。") },
    { type: "item", label: "顯示路徑列", shortcut: "⌥⌘P",
      action: () => showToast("路徑：/████/██████/██████████/…") },
  ];

  const goItems: MenuItemDef[] = [
    ...STORIES.map((s) => ({ type: "item" as const, label: `${s.icon}  ${s.title}`, href: s.href })),
    { type: "sep" },
    { type: "item", label: "垃圾桶", shortcut: "⇧⌘⌦",
      action: () => showError("無法導航至垃圾桶",
        "垃圾桶目前無法存取。\n或者，它不想讓你靠近。",
        "Error -8062: The Trash is not accessible at this time.") },
    { type: "sep" },
    { type: "item", label: "前往資料夾…", shortcut: "⇧⌘G", action: () => openModal("gotoFolder") },
  ];

  const windowItems: MenuItemDef[] = [
    { type: "item", label: "最小化", shortcut: "⌘M",
      action: () => showError("無法最小化",
        "此視窗必須保持可見。\n最小化的請求被忽略了。",
        "NSWindowMiniaturize: EPERM (拒絕)") },
    { type: "item", label: "縮放",
      action: () => showError("縮放失敗", "視窗已是正確的大小。\n它認為你也是。") },
    { type: "sep" },
    { type: "item", label: "全部移至最前面",
      action: () => showError("操作失敗",
        "無法將所有視窗移至最前面。\n只有一個視窗存在。只有一個。") },
    { type: "sep" },
    { type: "item", label: "怪談故事集",
      action: () => showToast("怪談故事集已在最前面。它一直都在。") },
  ];

  const helpItems: MenuItemDef[] = [
    { type: "item", label: "怪談故事集 輔助說明", shortcut: "⌘?",
      action: () => showError("找不到輔助說明",
        "輔助說明檔案已不存在。\n有些東西把它們刪除了。",
        "HelpBook bundle missing\n上次存取：██████████ 2026") },
    { type: "sep" },
    { type: "item", label: "為什麼打開這個？",
      action: () => showError("為什麼？",
        "有些問題，問了之後就沒有辦法不知道答案。\n\n你確定你想知道嗎？") },
    { type: "item", label: "這是安全的嗎？",
      action: () => showError("安全性評估",
        "不。\n\n但是你已經進來了，所以這個問題已經沒有意義。",
        "SecurityAssessment: RISK_LEVEL_UNDETERMINED\n返回路徑：已關閉") },
    { type: "item", label: "如何離開？",
      action: () => showError("無法顯示答案",
        "此說明頁面已被系統管理員移除。",
        "404 Not Found\n路徑 /help/exit 不存在") },
  ];

  const leftMenus: { id: MenuId; label: string; items: MenuItemDef[] }[] = [
    { id: "apple",  label: "",         items: appleItems },
    { id: "app",    label: "怪談故事集", items: appItems },
    { id: "file",   label: "檔案",       items: fileItems },
    { id: "edit",   label: "編輯",       items: editItems },
    { id: "view",   label: "顯示方式",   items: viewItems },
    { id: "go",     label: "前往",       items: goItems },
    { id: "window", label: "視窗",       items: windowItems },
    { id: "help",   label: "輔助說明",   items: helpItems },
  ];

  return (
    <>
      {spotlight     && <Spotlight onClose={() => setSpotlight(false)} />}
      {modal === "sleep"       && <SleepOverlay onWake={() => setModal(null)} />}
      {modal === "about"       && <AboutModal onClose={() => setModal(null)} />}
      {modal === "forceQuit"   && <ForceQuitDialog onClose={() => setModal(null)} showError={showError} />}
      {modal === "gotoFolder"  && <GotoFolderSheet onClose={() => setModal(null)} showError={showError} />}
      {modal === "info"        && <InfoSheet onClose={() => setModal(null)} />}
      {errorDialog && <ErrorDialog info={errorDialog} onClose={() => setErrorDialog(null)} />}
      {toast       && <Toast message={toast} />}

      <div
        ref={barRef}
        className="fixed top-0 inset-x-0 h-7 z-50 flex items-center justify-between px-4
                    bg-black/30 backdrop-blur-xl border-b border-white/5 select-none"
      >
        {/* Left menus */}
        <div className="flex items-center gap-0.5 text-[13px] text-white/90">
          {leftMenus.map(({ id, label, items }) => (
            <div key={id} className="relative">
              <button
                onClick={() => toggle(id)}
                className={`px-2 py-0.5 rounded text-[13px] transition-colors
                  ${id === "apple" ? "text-[15px] font-light" : ""}
                  ${id === "app" ? "font-semibold" : "text-white/80"}
                  ${openMenu === id ? "bg-white/20 text-white" : "hover:bg-white/10"}`}
              >
                {label}
              </button>
              {openMenu === id && <DropdownMenu items={items} onClose={close} />}
            </div>
          ))}
        </div>

        {/* Right status icons */}
        <div className="flex items-center gap-3 text-[12px] text-white/80">
          <div className="relative">
            <button onClick={() => toggle("battery")}
              className={`p-1 rounded transition-colors ${openMenu === "battery" ? "bg-white/20" : "hover:bg-white/10"}`}>
              <span className="relative inline-flex items-center justify-center">
                <svg width="20" height="10" viewBox="0 0 20 10" fill="none"
                  style={{ opacity: chargeOn ? 0.85 : 0.4, transition: "opacity 0.08s" }}>
                  <rect x="0.5" y="0.5" width="17" height="9" rx="1.5" stroke="currentColor" strokeWidth="1"/>
                  <rect x="18" y="3" width="1.5" height="4" rx="0.5" fill="currentColor"/>
                  <rect x="2" y="2" width="12" height="6" rx="0.5"
                    fill={chargeOn ? "#30d158" : "currentColor"}
                    opacity={chargeOn ? 1 : 0.8}
                    style={{ transition: "fill 0.08s" }}
                  />
                </svg>
                {chargeOn && (
                  <svg width="7" height="10" viewBox="0 0 7 10" fill="none"
                    className="absolute pointer-events-none"
                    style={{ left: 5, top: 0 }}>
                    <path d="M4.5 0.5L0.5 5.5H3L2 9.5L6.5 4.5H4L4.5 0.5Z"
                      fill="white" stroke="rgba(0,80,0,0.4)" strokeWidth="0.4" strokeLinejoin="round"/>
                  </svg>
                )}
              </span>
            </button>
            {openMenu === "battery" && <BatteryPopup onClose={close} chargeOn={chargeOn} />}
          </div>

          <div className="relative">
            <button onClick={() => toggle("wifi")}
              className={`p-1 rounded transition-colors ${openMenu === "wifi" ? "bg-white/20" : "hover:bg-white/10"}`}>
              <svg width="14" height="12" viewBox="0 0 14 12" fill="none" className="opacity-70">
                <path d="M7 10.5C7.55 10.5 8 10.05 8 9.5C8 8.95 7.55 8.5 7 8.5C6.45 8.5 6 8.95 6 9.5C6 10.05 6.45 10.5 7 10.5Z" fill="currentColor"/>
                <path d="M4.5 7.5C5.2 6.8 6.05 6.5 7 6.5C7.95 6.5 8.8 6.8 9.5 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                <path d="M2.5 5.5C3.7 4.3 5.25 3.5 7 3.5C8.75 3.5 10.3 4.3 11.5 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                <path d="M0.5 3.5C2.2 1.8 4.5 0.5 7 0.5C9.5 0.5 11.8 1.8 13.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </button>
            {openMenu === "wifi" && <WifiPopup onClose={close} />}
          </div>

          <button onClick={() => { setSpotlight(true); setOpenMenu(null); }}
            className="p-1 rounded transition-colors hover:bg-white/10" title="Spotlight 搜尋 (⌘ Space)">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="opacity-60">
              <circle cx="5.5" cy="5.5" r="4" stroke="currentColor" strokeWidth="1.2"/>
              <line x1="8.5" y1="8.5" x2="12" y2="12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </button>

          <div className="relative">
            <button onClick={() => toggle("control")}
              className={`p-1 rounded transition-colors ${openMenu === "control" ? "bg-white/20" : "hover:bg-white/10"}`}>
              <svg width="14" height="11" viewBox="0 0 14 11" fill="none" className="opacity-60">
                <rect x="1" y="1" width="5" height="3" rx="1.5" stroke="currentColor" strokeWidth="1"/>
                <rect x="8" y="1" width="5" height="3" rx="1.5" stroke="currentColor" strokeWidth="1"/>
                <rect x="1" y="7" width="5" height="3" rx="1.5" stroke="currentColor" strokeWidth="1"/>
                <rect x="8" y="7" width="5" height="3" rx="1.5" stroke="currentColor" strokeWidth="1"/>
              </svg>
            </button>
            {openMenu === "control" && <ControlCenterPopup />}
          </div>

          <Link
            href="/auth"
            title="登入 / 建立帳號"
            className="p-1 rounded transition-colors hover:bg-white/10 flex items-center gap-1"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-70">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </Link>

          <span className="text-[12px] text-white/80 pl-1">{time}</span>
        </div>
      </div>
    </>
  );
}
