"use client";

interface Props {
  tags: string[];
  activeTag: string;
  setActiveTag: (tag: string) => void;
  storyCount: number;
}

export default function FinderSidebar({
  tags,
  activeTag,
  setActiveTag,
  storyCount,
}: Props) {
  return (
    <aside
      className="w-48 bg-[#25252799] border-r border-[#3a3a3c] flex flex-col
                  overflow-y-auto py-2 flex-shrink-0 select-none
                  hidden md:flex"
    >
      {/* Favorites section */}
      <div className="px-4 py-1.5">
        <span className="text-[#6e6e73] text-[11px] font-semibold tracking-wider uppercase">
          喜好項目
        </span>
      </div>

      <button
        onClick={() => setActiveTag("全部")}
        className={`flex items-center gap-2.5 px-4 py-1 mx-1.5 rounded-md text-[13px] transition-colors ${
          activeTag === "全部"
            ? "bg-[#0a84ff] text-white"
            : "text-[#e5e5ea] hover:bg-[#3a3a3c]/60"
        }`}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
          <path d="M2 3.5C2 2.67 2.67 2 3.5 2H5L6.5 4H10.5C11.33 4 12 4.67 12 5.5V10.5C12 11.33 11.33 12 10.5 12H3.5C2.67 12 2 11.33 2 10.5V3.5Z"
            stroke="currentColor" strokeWidth="1.2"/>
        </svg>
        全部故事
      </button>

      <button
        className="flex items-center gap-2.5 px-4 py-1 mx-1.5 rounded-md text-[13px]
                   text-[#e5e5ea] hover:bg-[#3a3a3c]/60 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.2"/>
          <path d="M7 4V7.5L9.5 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
        最近開啟
      </button>

      {/* Tags section */}
      <div className="px-4 py-1.5 mt-4">
        <span className="text-[#6e6e73] text-[11px] font-semibold tracking-wider uppercase">
          標籤
        </span>
      </div>

      {tags
        .filter((t) => t !== "全部")
        .map((tag) => {
          const tagColors: Record<string, string> = {
            恐怖: "bg-red-500",
            規則怪談: "bg-orange-400",
            多結局: "bg-purple-500",
            懸疑: "bg-yellow-400",
            都市傳說: "bg-blue-400",
          };

          return (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`flex items-center gap-2.5 px-4 py-1 mx-1.5 rounded-md text-[13px] transition-colors ${
                activeTag === tag
                  ? "bg-[#0a84ff] text-white"
                  : "text-[#e5e5ea] hover:bg-[#3a3a3c]/60"
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${tagColors[tag] ?? "bg-gray-400"} flex-shrink-0`}
              />
              {tag}
            </button>
          );
        })}

      {/* Bottom info */}
      <div className="mt-auto px-4 py-3 border-t border-[#3a3a3c] mx-2">
        <p className="text-[#6e6e73] text-[11px]">
          {storyCount} 個故事
        </p>
      </div>
    </aside>
  );
}
