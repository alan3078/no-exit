"use client";

import { useState, useEffect } from "react";

interface TrashItem {
  name: string;
  emoji: string;
  kind: string;
  date: string;
  size: string;
  note?: string;
  preview?: string; // content shown in quick-look panel
}

const trashItems: TrashItem[] = [
  {
    name: "不要讀這個.txt",
    emoji: "📄",
    kind: "純文字文件",
    date: "昨天 03:17",
    size: "0 KB",
    note: "你已經讀了",
    preview: "你真的打開了。\n\n我早就知道你會。\n\n每一個人都會。\n\n───\n你還有機會關掉這個視窗。\n\n\n\n\n\n你沒有關掉。",
  },
  {
    name: "那晚的聲音.mp3",
    emoji: "🎵",
    kind: "音訊檔案",
    date: "2026-01-09 00:00",
    size: "32.7 MB",
    note: "時長 03:47:22",
    preview: "▶ 正在播放...\n\n[0:00:00] 環境音\n[0:03:11] 腳步聲（靠近）\n[0:07:44] 呼吸聲\n[0:12:00] ██████████\n[0:12:01] 沉默\n[1:44:32] 敲門聲（共三下）\n[3:47:21] 「你聽到了嗎？」\n\n──────────────\n⚠ 此檔案無法暫停",
  },
  {
    name: "IMG_0000.jpg",
    emoji: "🖼️",
    kind: "JPEG 影像",
    date: "未知",
    size: "—",
    note: "已損毀，無法預覽",
    preview: "██████████████████\n█                █\n█   [無法顯示]    █\n█                █\n█   右下角有東西  █\n█                █\n██████████████████\n\n元數據：\n  拍攝地點：[你家]\n  拍攝時間：昨晚 02:51\n  相機型號：未知",
  },
  {
    name: "ERROR_██████.log",
    emoji: "🔴",
    kind: "日誌文件",
    date: "2025-11-31 25:62",
    size: "∞",
    note: "存取被拒",
    preview: "[ERR] 進程 0x0000 異常終止\n[ERR] 記憶體位址 0xDEAD 無回應\n[WARN] 使用者 ██████ 嘗試存取受限區域\n[INFO] 已記錄 IP: 你的IP\n[ERR] 時間戳記無效：日曆中不存在此日期\n[ERR] 此錯誤不應存在\n[ERR] 此錯誤不應存在\n[ERR] 此錯誤不應存在\n...\n（共 ∞ 行）",
  },
  {
    name: "system32.exe",
    emoji: "💻",
    kind: "Windows 可執行檔",
    date: "1970-01-01",
    size: "0 bytes",
    note: "為什麼在 Mac 上？",
    preview: "此為 Windows 執行檔，無法在 macOS 上開啟。\n\n…但它剛才在執行。\n\n你關掉它之前，它已經運行了\n\n\n  2,847\n\n分鐘。",
  },
  {
    name: "遺書草稿.doc",
    emoji: "📝",
    kind: "Word 文件",
    date: "上週四 04:03",
    size: "12 KB",
    note: "第 3 稿",
    preview: "親愛的，\n\n如果你看到這封信，代表我已經───\n\n\n[第 2 頁至第 8 頁已刪除]\n\n\n───只有一個人知道真相。\n\n那個人是你。\n\n\n──────────────\n（此為草稿，作者未知）",
  },
  {
    name: ".DS_Store",
    emoji: "👾",
    kind: "系統檔案",
    date: "剛剛",
    size: "4 KB",
    note: undefined,
    preview: "這是系統自動生成的隱藏文件。\n\n你看不到它。\n\n你從來看不到它。\n\n\n那你怎麼在看它？",
  },
  {
    name: "mirror_reflection.png",
    emoji: "🪞",
    kind: "PNG 影像",
    date: "2026-02-14 23:14",
    size: "8.4 MB",
    note: "背景裡有東西",
    preview: "██████████████████████\n█                    █\n█  [你的臉]           █\n█                    █\n█              ????  █\n█                    █\n██████████████████████\n\n這張圖裡有兩個人。\n\n你家裡只有你一個人。",
  },
  {
    name: "她的電話號碼.vcf",
    emoji: "📞",
    kind: "聯絡人",
    date: "三年前",
    size: "1 KB",
    note: "她已去世多年",
    preview: "姓名：██████\n電話：+8█6 ███-███-████\n最後通話：三年前 22:48（時長 0 秒）\n\n────────────────\n你剛才的來電顯示：\n  +886 ███-███-████\n\n你沒有接。",
  },
  {
    name: "回憶/__CORRUPTED__",
    emoji: "📁",
    kind: "資料夾（損毀）",
    date: "無法讀取",
    size: "███ GB",
    note: "包含 ████ 個項目",
    preview: "無法開啟此資料夾。\n\n原因：已刪除。\n\n───\n裡面的東西已經不存在了。\n\n就算不存在，\n你還是記得，\n不是嗎。",
  },
  {
    name: "我從沒刪除這個.keep",
    emoji: "❓",
    kind: "未知格式",
    date: "從未",
    size: "—",
    note: "卻在這裡",
    preview: "這個檔案不是你放進來的。\n\n你沒有刪除過它。\n\n它一直在這裡。\n\n\n\n\n\n\n\n\n\n在你之前，還有別人打開過這個視窗。",
  },
];

export default function DesktopIcons() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<TrashItem | null>(null);
  const [preview, setPreview] = useState<TrashItem | null>(null);
  const [previewText, setPreviewText] = useState("");
  const [emptying, setEmptying] = useState(false);
  const [emptyError, setEmptyError] = useState(false);
  const [items, setItems] = useState(trashItems);

  // Typewriter effect for preview
  useEffect(() => {
    if (!preview?.preview) { setPreviewText(""); return; }
    setPreviewText("");
    let i = 0;
    const full = preview.preview;
    const tick = setInterval(() => {
      i++;
      setPreviewText(full.slice(0, i));
      if (i >= full.length) clearInterval(tick);
    }, 22);
    return () => clearInterval(tick);
  }, [preview]);

  const handleEmpty = () => {
    setEmptying(true);
    setTimeout(() => {
      setItems([]);
      setSelected(null);
      setPreview(null);
      setTimeout(() => {
        // items silently come back
        setItems(trashItems);
        setEmptying(false);
        setEmptyError(true);
      }, 1400);
    }, 800);
  };

  return (
    <>
      {/* Trash bin icon — click does nothing */}
      <div className="fixed bottom-6 right-3 z-40 select-none">
        <div
          className="flex flex-col items-center gap-0.5 p-2 w-20 rounded-lg hover:bg-white/10 transition-colors cursor-default"
          onDoubleClick={() => setOpen(true)}
        >
          {/* SVG trash can with papers */}
          <svg
            width="48" height="56" viewBox="0 0 48 56" fill="none"
            className="drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)]"
          >
            {/* Papers sticking out of the top */}
            {/* Paper 1 – left, slightly tilted */}
            <g transform="rotate(-12, 16, 18)">
              <rect x="10" y="6" width="11" height="15" rx="1.5" fill="#f0ede6" stroke="#c8c2b0" strokeWidth="0.6"/>
              <line x1="12" y1="10" x2="19" y2="10" stroke="#b0a898" strokeWidth="0.8"/>
              <line x1="12" y1="12.5" x2="19" y2="12.5" stroke="#b0a898" strokeWidth="0.8"/>
              <line x1="12" y1="15" x2="17" y2="15" stroke="#b0a898" strokeWidth="0.8"/>
            </g>
            {/* Paper 2 – centre, straight */}
            <rect x="18" y="3" width="12" height="17" rx="1.5" fill="#f5f2eb" stroke="#ccc5b0" strokeWidth="0.6"/>
            <line x1="20.5" y1="7.5" x2="27.5" y2="7.5" stroke="#aaa090" strokeWidth="0.8"/>
            <line x1="20.5" y1="10" x2="27.5" y2="10" stroke="#aaa090" strokeWidth="0.8"/>
            <line x1="20.5" y1="12.5" x2="25" y2="12.5" stroke="#aaa090" strokeWidth="0.8"/>
            <line x1="20.5" y1="15" x2="27.5" y2="15" stroke="#aaa090" strokeWidth="0.8"/>
            {/* Paper 3 – right, tilted */}
            <g transform="rotate(10, 32, 18)">
              <rect x="27" y="7" width="10" height="13" rx="1.5" fill="#eeeae0" stroke="#c5bfad" strokeWidth="0.6"/>
              <line x1="29" y1="11" x2="35" y2="11" stroke="#afa99a" strokeWidth="0.8"/>
              <line x1="29" y1="13.5" x2="35" y2="13.5" stroke="#afa99a" strokeWidth="0.8"/>
            </g>

            {/* Bin body */}
            {/* Outer shell — dark metallic */}
            <path d="M8 20 L10 52 Q10 54 12 54 H36 Q38 54 38 52 L40 20 Z"
              fill="url(#binGrad)" stroke="#555" strokeWidth="0.8"/>
            {/* Vertical ribs */}
            <line x1="18" y1="22" x2="17" y2="52" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2"/>
            <line x1="24" y1="22" x2="24" y2="52" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2"/>
            <line x1="30" y1="22" x2="31" y2="52" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2"/>
            {/* Shine */}
            <path d="M10 22 L11 42 Q15 44 15 42 L13 22 Z" fill="rgba(255,255,255,0.08)"/>

            {/* Lid */}
            <rect x="5" y="17" width="38" height="5" rx="2.5"
              fill="url(#lidGrad)" stroke="#555" strokeWidth="0.8"/>
            {/* Lid handle */}
            <rect x="20" y="14" width="8" height="4" rx="2"
              fill="url(#lidGrad)" stroke="#555" strokeWidth="0.8"/>

            <defs>
              <linearGradient id="binGrad" x1="8" y1="20" x2="40" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4a4a4a"/>
                <stop offset="40%" stopColor="#6a6a6a"/>
                <stop offset="100%" stopColor="#3a3a3a"/>
              </linearGradient>
              <linearGradient id="lidGrad" x1="5" y1="17" x2="43" y2="17" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#505050"/>
                <stop offset="50%" stopColor="#747474"/>
                <stop offset="100%" stopColor="#444444"/>
              </linearGradient>
            </defs>
          </svg>

          <span className="text-[11px] text-white text-center leading-tight px-1 py-0.5 rounded [text-shadow:0_1px_3px_rgba(0,0,0,0.8)]">
            垃圾桶
          </span>
        </div>
      </div>

      {/* Empty error dialog */}
      {emptyError && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setEmptyError(false)} />
          <div className="relative bg-[#2a2a2c]/98 border border-[#4a4a4c] rounded-xl shadow-2xl p-6 w-[320px] text-center animate-shake">
            <p className="text-white text-[15px] font-semibold mb-2">無法清空垃圾桶</p>
            <p className="text-white/60 text-[12px] mb-4">
              這些項目無法被刪除。<br />它們一直都在。
            </p>
            <button
              onClick={() => setEmptyError(false)}
              className="w-full bg-[#0058d0] hover:bg-[#0066f0] text-white text-[13px] py-1.5 rounded-lg transition-colors"
            >
              好
            </button>
          </div>
        </div>
      )}

      {/* Trash modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => { setOpen(false); setPreview(null); }}
          />

          {/* Finder-style window */}
          <div
            className="relative rounded-xl overflow-hidden
                        border border-[#3a3a3c] shadow-2xl shadow-black/70
                        flex bg-[#1e1e1e]/98 backdrop-blur-md"
            style={{ width: preview ? 900 : 680, maxHeight: 520, minHeight: 380 }}
          >
            {/* Left: file list pane */}
            <div className="flex flex-col" style={{ width: preview ? 480 : "100%", minWidth: 480 }}>
              {/* Title bar */}
              <div className="flex items-center h-11 px-4 bg-[#2a2a2c] border-b border-[#3a3a3c] flex-shrink-0 select-none">
                <div className="flex items-center gap-2 mr-4">
                  <button
                    onClick={() => { setOpen(false); setPreview(null); }}
                    className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e] hover:brightness-110"
                  />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29]" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-[#98989d] text-sm font-medium">垃圾桶</span>
                </div>
                <div className="w-20" />
              </div>

              {/* Toolbar */}
              <div className="flex items-center h-9 px-3 bg-[#252527] border-b border-[#333335] gap-3 flex-shrink-0">
                <button
                  onClick={handleEmpty}
                  disabled={emptying}
                  className="text-[11px] text-[#ff5f57] hover:text-red-400 transition-colors px-2 py-1 rounded hover:bg-white/5 disabled:opacity-40"
                >
                  {emptying ? "清空中…" : "清空垃圾桶"}
                </button>
                <div className="flex-1" />
                <span className="text-[11px] text-[#6e6e73]">{items.length} 個項目</span>
              </div>

              {/* Column headers */}
              <div className="flex items-center px-4 py-1.5 bg-[#232325] border-b border-[#2e2e30] flex-shrink-0">
                <span className="text-[11px] text-[#6e6e73] w-[200px]">名稱</span>
                <span className="text-[11px] text-[#6e6e73] w-[130px]">刪除日期</span>
                <span className="text-[11px] text-[#6e6e73] w-[70px]">大小</span>
                <span className="text-[11px] text-[#6e6e73] flex-1">種類</span>
              </div>

              {/* File list */}
              <div className="flex-1 overflow-y-auto">
                {emptying && items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-[#6e6e73] gap-2">
                    <span className="text-2xl">🌀</span>
                    <span className="text-[12px]">正在清空…</span>
                  </div>
                ) : (
                  items.map((item) => {
                    const isSelected = selected?.name === item.name;
                    return (
                      <button
                        key={item.name}
                        onClick={() => setSelected(isSelected ? null : item)}
                        onDoubleClick={() => setPreview(preview?.name === item.name ? null : item)}
                        className={`w-full flex items-center px-4 py-1.5 text-left transition-colors
                          ${isSelected
                            ? "bg-[#0058d0] text-white"
                            : "hover:bg-white/5 text-[#d1d1d6]"
                          }`}
                      >
                        <div className="flex items-center gap-2 w-[200px] min-w-0">
                          <span className="text-base leading-none">{item.emoji}</span>
                          <div className="min-w-0">
                            <span className="text-[12px] block truncate">{item.name}</span>
                            {item.note && (
                              <span className={`text-[10px] block truncate ${isSelected ? "text-white/70" : "text-[#6e6e73]"}`}>
                                {item.note}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-[12px] w-[130px] truncate">{item.date}</span>
                        <span className="text-[12px] w-[70px] truncate">{item.size}</span>
                        <span className="text-[12px] flex-1 truncate">{item.kind}</span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Status bar */}
              <div className="h-6 px-4 bg-[#2a2a2c] border-t border-[#3a3a3c] flex items-center flex-shrink-0">
                <span className="text-[#6e6e73] text-[11px]">
                  {selected
                    ? `已選取：${selected.name}　　双擊預覽`
                    : "這裡的東西，最好不要恢復"}
                </span>
              </div>
            </div>

            {/* Right: preview pane */}
            {preview && (
              <div className="flex flex-col border-l border-[#3a3a3c]" style={{ width: 420 }}>
                {/* Preview header */}
                <div className="flex items-center justify-between h-11 px-4 bg-[#252527] border-b border-[#3a3a3c] flex-shrink-0">
                  <span className="text-[#98989d] text-[12px] truncate flex-1">{preview.name}</span>
                  <button
                    onClick={() => setPreview(null)}
                    className="text-[#6e6e73] hover:text-white text-[16px] ml-2 leading-none"
                  >✕</button>
                </div>

                {/* Preview icon */}
                <div className="flex flex-col items-center py-4 bg-[#1a1a1c] border-b border-[#2e2e30] flex-shrink-0">
                  <span className="text-5xl mb-2">{preview.emoji}</span>
                  <span className="text-[11px] text-[#6e6e73]">{preview.kind}</span>
                </div>

                {/* Preview text */}
                <div className="flex-1 overflow-y-auto p-4 bg-[#1e1e1e]">
                  <pre
                    className="text-[12px] text-[#a0a0a8] font-mono whitespace-pre-wrap leading-relaxed"
                    style={{ fontFamily: "ui-monospace, 'Courier New', monospace" }}
                  >
                    {previewText}
                    {previewText.length < (preview.preview?.length ?? 0) && (
                      <span className="animate-pulse text-white">▊</span>
                    )}
                  </pre>
                </div>

                {/* Preview footer */}
                <div className="h-6 px-4 bg-[#2a2a2c] border-t border-[#3a3a3c] flex items-center flex-shrink-0">
                  <span className="text-[#6e6e73] text-[11px]">快速查看　空格鍵關閉</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
