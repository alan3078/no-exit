"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { StoryMeta } from "@/lib/stories";
import { type StoryId, loadSnapshot, formatRelativeTime } from "@/lib/save-system";
import { ViewMode } from "./finder-window";

interface Props {
  stories: StoryMeta[];
  viewMode: ViewMode;
}

export default function FinderContent({ stories, viewMode }: Props) {
  if (stories.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-[#6e6e73] text-sm">找不到符合的故事</p>
      </div>
    );
  }

  if (viewMode === "grid") {
    return (
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {stories.map((story, i) => (
            <GridItem key={story.id} story={story} index={i} />
          ))}

          {/* Placeholder "coming soon" item */}
          <div className="flex flex-col items-center gap-2 p-4 rounded-lg opacity-40">
            <div
              className="w-20 h-20 rounded-lg bg-[#2a2a2c] border border-dashed border-[#3a3a3c]
                          flex items-center justify-center text-2xl text-[#6e6e73]"
            >
              +
            </div>
            <span className="text-[11px] text-[#6e6e73] text-center leading-tight">
              敬請期待...
            </span>
          </div>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className="flex-1 overflow-y-auto">
      {/* List header */}
      <div className="flex items-center h-7 px-4 bg-[#252527] border-b border-[#3a3a3c] text-[11px] text-[#6e6e73] font-medium sticky top-0 z-10">
        <span className="flex-1">名稱</span>
        <span className="w-28 text-right">修改日期</span>
        <span className="w-20 text-right">大小</span>
        <span className="w-24 text-right">標籤</span>
      </div>

      {stories.map((story, i) => (
        <ListItem key={story.id} story={story} index={i} />
      ))}
    </div>
  );
}

function GridItem({ story, index }: { story: StoryMeta; index: number }) {
  const [hasSave, setHasSave] = useState(false);
  const [savedAgo, setSavedAgo] = useState("");

  useEffect(() => {
    const snap = loadSnapshot(story.id as StoryId);
    if (snap) {
      setHasSave(true);
      setSavedAgo(formatRelativeTime(snap.savedAt));
    }
  }, [story.id]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
    >
      <Link
        href={story.href}
        className="flex flex-col items-center gap-2 p-4 rounded-lg
                   hover:bg-[#3a3a3c]/40 transition-colors cursor-pointer
                   group"
      >
        {/* Folder/file icon */}
        <div className="relative">
          <div
            className="w-20 h-20 rounded-lg bg-gradient-to-b from-[#3a3a3c] to-[#2a2a2c]
                        border border-[#4a4a4c] shadow-lg shadow-black/30
                        flex items-center justify-center text-3xl
                        group-hover:border-[#0a84ff]/50 group-hover:shadow-[#0a84ff]/10
                        transition-all duration-200"
          >
            {story.icon}
          </div>
          {/* Tiny tag dots */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
            {story.tags.slice(0, 3).map((tag, i) => {
              const dotColors: Record<string, string> = {
                恐怖: "bg-red-500",
                規則怪談: "bg-orange-400",
                多結局: "bg-purple-500",
                懸疑: "bg-yellow-400",
                都市傳說: "bg-blue-400",
              };
              return (
                <span
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full ${dotColors[tag] ?? "bg-gray-400"}`}
                />
              );
            })}
          </div>
          {/* Continue badge */}
          {hasSave && (
            <div className="absolute -top-1.5 -right-1.5 bg-[#0a84ff] text-white
                            text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow
                            border border-[#005bbf] leading-none">
              CONTINUE
            </div>
          )}
        </div>

        {/* Name */}
        <div className="text-center max-w-[100px]">
          <p
            className="text-[12px] text-[#e5e5ea] leading-tight truncate
                        group-hover:text-[#0a84ff] transition-colors"
          >
            {story.title}
          </p>
          <p className="text-[10px] text-[#6e6e73] leading-tight mt-0.5">
            {story.subtitle}
          </p>
          {hasSave && (
            <p className="text-[9px] text-[#0a84ff]/70 mt-0.5">{savedAgo}繼續</p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

function ListItem({ story, index }: { story: StoryMeta; index: number }) {
  const tagColors: Record<string, string> = {
    恐怖: "text-red-400",
    規則怪談: "text-orange-300",
    多結局: "text-purple-400",
    懸疑: "text-yellow-300",
    都市傳說: "text-blue-300",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.04, duration: 0.2 }}
    >
      <Link
        href={story.href}
        className="flex items-center h-9 px-4 text-[13px] border-b border-[#2a2a2c]
                   hover:bg-[#3a3a3c]/40 transition-colors group cursor-pointer"
      >
        {/* Name */}
        <div className="flex-1 flex items-center gap-2.5 min-w-0">
          <span className="text-lg flex-shrink-0">{story.icon}</span>
          <span className="text-[#e5e5ea] truncate group-hover:text-[#0a84ff] transition-colors">
            {story.title}
          </span>
          <span className="text-[#6e6e73] text-[11px] truncate flex-shrink-0">
            — {story.subtitle}
          </span>
        </div>

        {/* Date */}
        <span className="w-28 text-right text-[#6e6e73] text-[12px] flex-shrink-0">
          {story.date}
        </span>

        {/* Size */}
        <span className="w-20 text-right text-[#6e6e73] text-[12px] flex-shrink-0">
          {story.size}
        </span>

        {/* Tags */}
        <span className="w-24 text-right flex-shrink-0 flex justify-end gap-1">
          {story.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className={`text-[10px] ${tagColors[tag] ?? "text-gray-400"}`}
            >
              {tag}
            </span>
          ))}
        </span>
      </Link>
    </motion.div>
  );
}
