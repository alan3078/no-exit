"use client";

import { ViewMode } from "./finder-window";

interface Props {
  viewMode: ViewMode;
  setViewMode: (v: ViewMode) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export default function FinderToolbar({
  viewMode,
  setViewMode,
  searchQuery,
  setSearchQuery,
}: Props) {
  return (
    <div className="flex items-center h-10 px-3 bg-[#252527] border-b border-[#3a3a3c] gap-2 flex-shrink-0">
      {/* View toggles */}
      <div className="flex items-center bg-[#1e1e1e] rounded-md border border-[#3a3a3c] overflow-hidden">
        <button
          onClick={() => setViewMode("grid")}
          className={`px-2.5 py-1 text-xs transition-colors ${
            viewMode === "grid"
              ? "bg-[#3a3a3c] text-[#e5e5ea]"
              : "text-[#6e6e73] hover:text-[#98989d]"
          }`}
          title="圖示"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
        </button>
        <button
          onClick={() => setViewMode("list")}
          className={`px-2.5 py-1 text-xs transition-colors ${
            viewMode === "list"
              ? "bg-[#3a3a3c] text-[#e5e5ea]"
              : "text-[#6e6e73] hover:text-[#98989d]"
          }`}
          title="列表"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <line x1="1" y1="3" x2="13" y2="3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            <line x1="1" y1="7" x2="13" y2="7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            <line x1="1" y1="11" x2="13" y2="11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="flex-1" />

      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#6e6e73]"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.2"/>
          <line x1="7.5" y1="7.5" x2="10.5" y2="10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="搜尋"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-44 h-7 pl-7 pr-3 text-xs bg-[#1e1e1e] border border-[#3a3a3c]
                     rounded-md text-[#e5e5ea] placeholder:text-[#6e6e73]
                     focus:outline-none focus:border-[#0a84ff] focus:ring-1 focus:ring-[#0a84ff]/30
                     transition-colors"
        />
      </div>
    </div>
  );
}
