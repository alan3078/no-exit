"use client";

import { useState, useEffect, useRef } from "react";
import FinderSidebar from "./finder-sidebar";
import FinderToolbar from "./finder-toolbar";
import FinderContent from "./finder-content";
import { STORIES, STORY_TAGS } from "@/lib/stories";

export type ViewMode = "grid" | "list";

// ─── Shaking error dialog ─────────────────────────────────────────────────────
function WindowAlert({
  title,
  message,
  detail,
  onClose,
}: {
  title: string;
  message: string;
  detail?: string;
  onClose: () => void;
}) {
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
            <p className="text-white font-semibold text-[14px] leading-snug">{title}</p>
            <p className="text-[#aeaeb2] text-[12px] mt-1 leading-relaxed whitespace-pre-line">{message}</p>
            {detail && (
              <p className="text-[#636366] text-[11px] mt-1.5 font-mono leading-relaxed whitespace-pre-line">{detail}</p>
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

export default function FinderWindow() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [activeTag, setActiveTag] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");
  const [alert, setAlert] = useState<{ title: string; message: string; detail?: string } | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);
  const [minimizing, setMinimizing] = useState(false);

  // Drag state
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragging = useRef(false);
  const dragStart = useRef({ mx: 0, my: 0, wx: 0, wy: 0 });

  const handleTitleMouseDown = (e: React.MouseEvent) => {
    if (isMaximized) return;
    dragging.current = true;
    dragStart.current = { mx: e.clientX, my: e.clientY, wx: pos.x, wy: pos.y };
    e.preventDefault();
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!dragging.current) return;
      setPos({
        x: dragStart.current.wx + e.clientX - dragStart.current.mx,
        y: dragStart.current.wy + e.clientY - dragStart.current.my,
      });
    };
    const onUp = () => { dragging.current = false; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const filtered = STORIES.filter((s) => {
    const matchTag = activeTag === "全部" || s.tags.includes(activeTag);
    const matchSearch =
      !searchQuery ||
      s.title.includes(searchQuery) ||
      s.subtitle.includes(searchQuery) ||
      s.description.includes(searchQuery);
    return matchTag && matchSearch;
  });

  const handleClose = () =>
    setAlert({
      title: "無法關閉視窗",
      message: "此視窗無法被關閉。\n\n請繼續瀏覽。",
      detail: "NSWindowCloseButton: override denied\n視窗模式：強制前景",
    });

  const handleMinimize = () => {
    setMinimizing(true);
    setTimeout(() => {
      setMinimizing(false);
      setAlert({
        title: "無法最小化",
        message: "此視窗必須保持可見。\n最小化的請求被忽略了。",
        detail: "NSWindowMiniaturize: EPERM（拒絕）",
      });
    }, 400);
  };

  const handleMaximize = () => setIsMaximized((v) => !v);

  return (
    <>
      {alert && (
        <WindowAlert
          title={alert.title}
          message={alert.message}
          detail={alert.detail}
          onClose={() => setAlert(null)}
        />
      )}

    <div
      className={`transition-all duration-300 ease-in-out pointer-events-none
        ${minimizing ? "scale-y-0 opacity-0 origin-bottom" : "scale-y-100 opacity-100"}
        ${isMaximized
          ? "fixed inset-x-0 bottom-0 top-7 z-30 flex flex-col"
          : "w-full h-full flex items-center justify-center p-4 md:p-8 pb-16"
        }`}
    >
      <div
        className={`pointer-events-auto flex flex-col bg-[#1e1e1e]/95 backdrop-blur-md
                    border border-[#3a3a3c] shadow-2xl shadow-black/60
                    ${isMaximized
                      ? "w-full h-full rounded-none"
                      : "w-full max-w-5xl h-[80vh] max-h-[680px] rounded-xl overflow-hidden"
                    }`}
        style={!isMaximized ? { transform: `translate(${pos.x}px, ${pos.y}px)` } : undefined}
      >
        {/* Title bar */}
        <div className="flex items-center h-12 px-4 bg-[#2a2a2c] border-b border-[#3a3a3c] flex-shrink-0 select-none">
          {/* Traffic lights */}
          <div className="flex items-center gap-2 mr-4 group">
            {/* Red – close */}
            <button
              onClick={handleClose}
              className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e] hover:brightness-90 flex items-center justify-center transition-all"
              title="關閉"
            >
              <span className="hidden group-hover:block text-[#900] text-[8px] font-bold leading-none">✕</span>
            </button>
            {/* Yellow – minimize */}
            <button
              onClick={handleMinimize}
              className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123] hover:brightness-90 flex items-center justify-center transition-all"
              title="最小化"
            >
              <span className="hidden group-hover:block text-[#7a5800] text-[8px] font-bold leading-none">−</span>
            </button>
            {/* Green – maximize */}
            <button
              onClick={handleMaximize}
              className={`w-3 h-3 rounded-full border flex items-center justify-center transition-all
                ${isMaximized
                  ? "bg-[#28c840] border-[#1aab29] brightness-75"
                  : "bg-[#28c840] border-[#1aab29] hover:brightness-90"
                }`}
              title={isMaximized ? "還原視窗" : "全螢幕"}
            >
              <span className="hidden group-hover:block text-[#006400] text-[8px] font-bold leading-none">
                {isMaximized ? "⤡" : "⤢"}
              </span>
            </button>
          </div>

          {/* Navigation arrows */}
          <div className="flex items-center gap-1 mr-3">
            <button className="text-[#6e6e73] hover:text-[#98989d] p-1">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M7.5 2L3.5 6L7.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="text-[#6e6e73] hover:text-[#98989d] p-1">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 2L8.5 6L4.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Title – drag handle */}
          <div
            className="flex-1 text-center cursor-grab active:cursor-grabbing"
            onMouseDown={handleTitleMouseDown}
          >
            <span className="text-[#98989d] text-sm font-medium">
              怪談故事集
            </span>
          </div>

          {/* Spacer for symmetry */}
          <div className="w-20" />
        </div>

        {/* Toolbar */}
        <FinderToolbar
          viewMode={viewMode}
          setViewMode={setViewMode}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Body: sidebar + content */}
        <div className="flex flex-1 overflow-hidden">
          <FinderSidebar
            tags={STORY_TAGS}
            activeTag={activeTag}
            setActiveTag={setActiveTag}
            storyCount={STORIES.length}
          />
          <FinderContent stories={filtered} viewMode={viewMode} />
        </div>

        {/* Status bar */}
        <div className="h-6 px-4 bg-[#2a2a2c] border-t border-[#3a3a3c] flex items-center flex-shrink-0">
          <span className="text-[#6e6e73] text-[11px]">
            {filtered.length} 個項目
            {activeTag !== "全部" && `（篩選：${activeTag}）`}
          </span>
        </div>
      </div>
    </div>
    </>
  );
}
