"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { STORIES, StoryMeta } from "@/lib/stories";

// ─── iOS status bar ───────────────────────────────────────────────────────────
function StatusBar() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(`${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}`);
    };
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 select-none flex-shrink-0">
      <span className="text-white font-semibold text-[15px] tracking-tight">{time}</span>
      <div className="flex items-center gap-1.5">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0"    y="7"   width="3" height="5"   rx="0.5" fill="white" />
          <rect x="4.5"  y="5"   width="3" height="7"   rx="0.5" fill="white" />
          <rect x="9"    y="2.5" width="3" height="9.5" rx="0.5" fill="white" />
          <rect x="13.5" y="0"   width="3" height="12"  rx="0.5" fill="white" opacity="0.35" />
        </svg>
        <svg width="15" height="12" viewBox="0 0 15 12" fill="none">
          <path d="M7.5 9.5C8.05 9.5 8.5 9.95 8.5 10.5S8.05 11.5 7.5 11.5 6.5 11.05 6.5 10.5 6.95 9.5 7.5 9.5Z" fill="white"/>
          <path d="M4.8 7C5.8 6 6.6 5.5 7.5 5.5S9.2 6 10.2 7"     stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
          <path d="M2.3 4.5C3.8 3 5.5 2 7.5 2S11.2 3 12.7 4.5"     stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
          <path d="M0 2C2 0.5 4.6 0 7.5 0S13 0.5 15 2"             stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity="0.4"/>
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="white" strokeOpacity="0.35" strokeWidth="1"/>
          <rect x="23"  y="3.5" width="1.5" height="5" rx="0.75" fill="white" fillOpacity="0.4"/>
          <rect x="2"   y="2"   width="16" height="8"  rx="2"    fill="white"/>
        </svg>
      </div>
    </div>
  );
}

// ─── Single app icon – iOS liquid glass style ────────────────────────────────
function AppIcon({ emoji, label, glassColor, href, onClick, size = 60 }: {
  emoji: string; label: string; glassColor: string;
  href?: string; onClick?: () => void; size?: number;
}) {
  const r = Math.round(size * 0.22);
  const fs = Math.round(size * 0.46);
  const inner = (
    <div className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform duration-100 cursor-pointer">
      {/* Glass icon shell */}
      <div
        className="relative overflow-hidden"
        style={{
          width: size,
          height: size,
          borderRadius: r,
          backgroundColor: glassColor,
          backdropFilter: "blur(24px) saturate(1.8)",
          WebkitBackdropFilter: "blur(24px) saturate(1.8)",
          border: "1px solid rgba(255,255,255,0.28)",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -1px 0 rgba(0,0,0,0.12)",
        }}
      >
        {/* Top specular shine */}
        <div
          className="absolute inset-x-0 top-0 pointer-events-none"
          style={{
            height: "55%",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 70%, transparent 100%)",
          }}
        />
        {/* Bottom depth shadow */}
        <div
          className="absolute inset-x-0 bottom-0 pointer-events-none"
          style={{
            height: "35%",
            background: "linear-gradient(0deg, rgba(0,0,0,0.18) 0%, transparent 100%)",
          }}
        />
        {/* Emoji */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ fontSize: fs }}>
          {emoji}
        </div>
      </div>
      <span
        className="text-white text-[11px] font-medium tracking-tight drop-shadow-md text-center leading-tight"
        style={{ maxWidth: size + 8 }}
      >
        {label}
      </span>
    </div>
  );
  if (href) return <Link href={href}>{inner}</Link>;
  return <button onClick={onClick} className="appearance-none">{inner}</button>;
}

// ─── Story glass tints ───────────────────────────────────────────────────────
const STORY_GRADIENTS: Record<string, string> = {
  zoo:        "rgba(20,100,30,0.42)",
  laundromat: "rgba(0,60,130,0.42)",
};

function FolderIcon({ name, stories, onClick, size = 60 }: {
  name: string; stories: StoryMeta[]; onClick: () => void; size?: number;
}) {
  const preview = stories.slice(0, 4);
  const r = Math.round(size * 0.22);
  const cellR = Math.round(size * 0.09);
  return (
    <button onClick={onClick} className="appearance-none flex flex-col items-center gap-1.5 active:scale-90 transition-transform duration-100">
      <div
        className="relative overflow-hidden"
        style={{
          width: size, height: size, borderRadius: r,
          backgroundColor: "rgba(255,255,255,0.16)",
          backdropFilter: "blur(24px) saturate(1.6)",
          WebkitBackdropFilter: "blur(24px) saturate(1.6)",
          border: "1px solid rgba(255,255,255,0.28)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.45)",
        }}
      >
        {/* Top shine */}
        <div className="absolute inset-x-0 top-0 pointer-events-none"
          style={{ height: "50%", background: "linear-gradient(180deg,rgba(255,255,255,0.28) 0%,transparent 100%)" }} />
        {/* Mini app grid */}
        <div
          className="absolute inset-0 grid grid-cols-2"
          style={{ padding: size * 0.12, gap: size * 0.07 }}
        >
          {preview.map((s) => (
            <div key={s.id}
              className="flex items-center justify-center"
              style={{
                borderRadius: cellR,
                backgroundColor: STORY_GRADIENTS[s.id] ?? "rgba(255,255,255,0.12)",
                backdropFilter: "blur(8px)",
                fontSize: size * 0.19,
                border: "0.5px solid rgba(255,255,255,0.2)",
              }}
            >
              {s.icon}
            </div>
          ))}
          {Array.from({ length: Math.max(0, 4 - preview.length) }).map((_, i) => (
            <div key={i} style={{ borderRadius: cellR, backgroundColor: "rgba(255,255,255,0.06)" }} />
          ))}
        </div>
      </div>
      <span className="text-white text-[11px] font-medium tracking-tight drop-shadow-md text-center leading-tight"
        style={{ maxWidth: size + 8 }}>
        {name}
      </span>
    </button>
  );
}

// ─── iOS Folder popup ─────────────────────────────────────────────────────────
function FolderPopup({ name, stories, onClose }: {
  name: string; stories: StoryMeta[]; onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center"
      style={{ backdropFilter: "blur(28px)", background: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div
        className="w-[88vw] max-w-sm rounded-3xl px-5 pt-5 pb-6 flex flex-col items-center gap-4"
        style={{ background: "rgba(255,255,255,0.14)", backdropFilter: "blur(40px)", border: "1px solid rgba(255,255,255,0.2)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Folder name */}
        <p className="text-white font-semibold text-[15px] tracking-tight">{name}</p>

        {/* Story entries */}
        <div className="w-full flex flex-col gap-3">
          {stories.map((s) => (
            <Link key={s.id} href={s.href} onClick={onClose}
              className="flex items-center gap-3.5 bg-white/10 active:bg-white/20 rounded-2xl p-3.5 transition-colors">
              <div
                className="relative overflow-hidden w-12 h-12 rounded-[12px] flex items-center justify-center text-2xl flex-shrink-0"
                style={{
                  backgroundColor: STORY_GRADIENTS[s.id],
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.4)",
                }}
              >
                <div className="absolute inset-x-0 top-0 h-1/2 pointer-events-none"
                  style={{ background: "linear-gradient(180deg,rgba(255,255,255,0.25) 0%,transparent 100%)" }} />
                <span className="relative z-10">{s.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-[14px] leading-tight">{s.title}</p>
                <p className="text-white/50 text-[12px] mt-0.5">{s.subtitle}</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {s.tags.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] text-white/40 bg-white/10 rounded-full px-1.5 py-0.5">{t}</span>
                  ))}
                </div>
              </div>
              <svg width="7" height="11" viewBox="0 0 7 11" fill="none" className="flex-shrink-0">
                <path d="M1 1L6 5.5L1 10" stroke="white" strokeOpacity="0.35" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          ))}
        </div>

        {/* Dismiss hint */}
        <p className="text-white/25 text-[12px] mt-1">點擊外部關閉</p>
      </div>
    </div>
  );
}

// ─── iOS alert ────────────────────────────────────────────────────────────────
function IOSAlert({ title, message, onClose }: { title: string; message: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="w-[270px] bg-[#1c1c1e]/95 backdrop-blur-2xl rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}>
        <div className="px-4 pt-5 pb-4 text-center">
          <p className="text-white font-semibold text-[17px] mb-1.5">{title}</p>
          <p className="text-[#ebebf5]/60 text-[13px] leading-relaxed whitespace-pre-line">{message}</p>
        </div>
        <div className="border-t border-white/10">
          <button onClick={onClose} className="w-full py-2.5 text-[#0a84ff] text-[17px] font-semibold">好</button>
        </div>
      </div>
    </div>
  );
}

// ─── iOS Spotlight ────────────────────────────────────────────────────────────
function IOSSpotlight({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 100); }, []);

  const results = STORIES.filter((s) =>
    query.length > 0 && (s.title.includes(query) || s.subtitle.includes(query) || s.description.includes(query))
  );

  return (
    <div className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-md flex flex-col pt-16 px-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 bg-white/15 rounded-xl px-3 py-2 mb-4">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-white/60 flex-shrink-0">
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="9.5" y1="9.5" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋" className="flex-1 bg-transparent text-white text-[16px] placeholder-white/50 outline-none" />
          {query && (
            <button onClick={() => setQuery("")}>
              <div className="w-4 h-4 rounded-full bg-white/30 flex items-center justify-center text-[10px] text-white/60">✕</div>
            </button>
          )}
          <button onClick={onClose} className="text-[#0a84ff] text-[15px] ml-1">取消</button>
        </div>
        {results.length > 0 && (
          <div className="bg-[#1c1c1e]/90 backdrop-blur-xl rounded-2xl overflow-hidden">
            {results.map((s, i) => (
              <Link key={s.id} href={s.href} onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 active:bg-white/10 ${i > 0 ? "border-t border-white/10" : ""}`}>
                <div className="relative w-10 h-10 rounded-[10px] flex items-center justify-center text-xl flex-shrink-0 overflow-hidden"
                  style={{
                    backgroundColor: STORY_GRADIENTS[s.id],
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35)",
                  }}>
                  <div className="absolute inset-x-0 top-0 h-1/2 pointer-events-none"
                    style={{ background: "linear-gradient(180deg,rgba(255,255,255,0.22) 0%,transparent 100%)" }} />
                  <span className="relative z-10">{s.icon}</span>
                </div>
                <div>
                  <p className="text-white text-[14px] font-medium">{s.title}</p>
                  <p className="text-white/50 text-[12px]">{s.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── App data ─────────────────────────────────────────────────────────────────
const SYSTEM_APPS = [
  { id: "camera",   label: "相機",   emoji: "📷", glassColor: "rgba(90,90,110,0.40)"  },
  { id: "photos",   label: "照片",   emoji: "🖼️", glassColor: "rgba(30,110,60,0.40)"  },
  { id: "messages", label: "訊息",   emoji: "💬", glassColor: "rgba(20,140,60,0.40)"  },
  { id: "phone",    label: "電話",   emoji: "📞", glassColor: "rgba(15,130,55,0.40)"  },
  { id: "safari",   label: "Safari", emoji: "🧭", glassColor: "rgba(0,80,200,0.40)"   },
  { id: "maps",     label: "地圖",   emoji: "🗺️", glassColor: "rgba(25,120,40,0.40)"  },
  { id: "music",    label: "音樂",   emoji: "🎵", glassColor: "rgba(160,20,20,0.40)"  },
  { id: "clock",    label: "時鐘",   emoji: "🕐", glassColor: "rgba(50,50,65,0.40)"   },
];

const FAKE_ALERT: Record<string, { title: string; message: string }> = {
  camera:   { title: "無法開啟相機",  message: "鏡頭裡有什麼東西……\n請先確認你想看見它。" },
  photos:   { title: "相簿為空",      message: "相片已不存在。\n或者，它們從未被拍過。" },
  messages: { title: "沒有未讀訊息",  message: "「已讀」。\n你不記得讀過。" },
  phone:    { title: "無訊號",        message: "你打給誰？\n\n沒有任何號碼可以撥通這裡。" },
  safari:   { title: "找不到伺服器",  message: "此網路位址無法連線。\n你或許就在那個位址裡面。" },
  maps:     { title: "位置未知",      message: "GPS 訊號遺失。\n系統無法確定你在哪裡。\n\n你也不確定。" },
  music:    { title: "無法播放",      message: "這首歌的版權屬於某個\n你最好不要去查的實體。" },
  clock:    { title: "時間異常",      message: "此裝置偵測到時間不一致。\n\n現在是什麼時候，無法確定。" },
  settings: { title: "設定已被停用",  message: "此裝置的設定功能已被限制。\n你無法在這裡更改任何東西。" },
};

// ─── Main component ───────────────────────────────────────────────────────────
export default function MobileIOS() {
  const [alert, setAlert]           = useState<{ title: string; message: string } | null>(null);
  const [spotlight, setSpotlight]   = useState(false);
  const [folderOpen, setFolderOpen] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden select-none flex flex-col">

      {/* Wallpaper */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(160deg,#0a0a2e 0%,#1a0a3a 25%,#0d1b3e 50%,#0a2a4a 75%,#051a38 100%)" }} />
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-30 animate-blob1"
          style={{ background: "radial-gradient(circle,#6b21a8 0%,transparent 70%)", top: "-5%", left: "-15%" }} />
        <div className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-25 animate-blob2"
          style={{ background: "radial-gradient(circle,#0d9488 0%,transparent 70%)", top: "40%", right: "-10%" }} />
        <div className="absolute w-[350px] h-[350px] rounded-full blur-[90px] opacity-20 animate-blob3"
          style={{ background: "radial-gradient(circle,#2563eb 0%,transparent 70%)", bottom: "10%", left: "20%" }} />
      </div>

      {/* Status bar */}
      <div className="relative z-10"><StatusBar /></div>

      {/* Search pill */}
      <div className="relative z-10 px-4 mt-1 flex-shrink-0">
        <button onClick={() => setSpotlight(true)}
          className="w-full flex items-center gap-2.5 bg-white/12 backdrop-blur-sm rounded-xl px-3.5 py-2 text-white/50 text-[15px]">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="9.5" y1="9.5" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          搜尋
        </button>
      </div>

      {/* App grid */}
      <div className="relative z-10 flex-1 overflow-hidden px-5 mt-6">
        <div className="grid grid-cols-4 gap-x-1 gap-y-6">
          {SYSTEM_APPS.map((app) => (
            <div key={app.id} className="flex justify-center">
              <AppIcon
                emoji={app.emoji} label={app.label} glassColor={app.glassColor}
                onClick={() => { const a = FAKE_ALERT[app.id]; if (a) setAlert(a); }}
              />
            </div>
          ))}

          {/* 怪談故事集 folder */}
          <div className="flex justify-center">
            <FolderIcon name="怪談故事集" stories={STORIES} onClick={() => setFolderOpen(true)} />
          </div>
        </div>
      </div>

      {/* Dock */}
      <div className="relative z-10 px-5 pb-6 flex-shrink-0">
        <div className="bg-white/15 backdrop-blur-2xl rounded-[28px] px-5 py-3 flex items-center justify-around
                        border border-white/15 shadow-2xl shadow-black/30">
          <AppIcon emoji="📷" label="相機"   glassColor="rgba(90,90,110,0.40)" size={54}
            onClick={() => setAlert(FAKE_ALERT["camera"]!)} />
          <AppIcon emoji="🧭" label="Safari" glassColor="rgba(0,80,200,0.40)"  size={54}
            onClick={() => setAlert(FAKE_ALERT["safari"]!)} />
          <FolderIcon name="怪談" stories={STORIES} onClick={() => setFolderOpen(true)} size={54} />
          <AppIcon emoji="💬" label="訊息"   glassColor="rgba(20,140,60,0.40)" size={54}
            onClick={() => setAlert(FAKE_ALERT["messages"]!)} />
          <AppIcon emoji="⚙️" label="設定"   glassColor="rgba(50,50,65,0.40)"  size={54}
            onClick={() => setAlert(FAKE_ALERT["settings"]!)} />
        </div>
      </div>

      {/* Home indicator */}
      <div className="relative z-10 flex justify-center pb-2 flex-shrink-0">
        <div className="w-32 h-1 bg-white/30 rounded-full" />
      </div>

      {/* Overlays */}
      {folderOpen && <FolderPopup name="怪談故事集" stories={STORIES} onClose={() => setFolderOpen(false)} />}
      {spotlight   && <IOSSpotlight onClose={() => setSpotlight(false)} />}
      {alert       && <IOSAlert title={alert.title} message={alert.message} onClose={() => setAlert(null)} />}
    </div>
  );
}
