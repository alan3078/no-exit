"use client";

import { useMemo } from "react";
import Link from "next/link";
import { STORIES } from "@/lib/stories";

interface DockApp {
  id: string;
  label: string;
  emoji: string;
  href?: string;
  active?: boolean;
}

export default function Dock() {
  const apps: DockApp[] = useMemo(
    () => [
      { id: "finder", label: "Finder", emoji: "📁", active: true },
      { id: "safari", label: "Safari", emoji: "🧭" },
      { id: "messages", label: "訊息", emoji: "💬" },
      { id: "music", label: "音樂", emoji: "🎵" },
      { id: "photos", label: "照片", emoji: "🖼️" },
      { id: "settings", label: "設定", emoji: "⚙️" },
      ...STORIES.map((s) => ({
        id: s.id,
        label: s.title,
        emoji: s.icon,
        href: s.href,
      })),
    ],
    []
  );

  return (
    <div className="fixed bottom-2 inset-x-0 z-40 flex justify-center pointer-events-none">
      <div
        className="pointer-events-auto flex items-end gap-1 px-3 py-1.5
                    bg-white/10 backdrop-blur-2xl border border-white/20
                    rounded-2xl shadow-xl shadow-black/30"
      >
        {apps.map((app, i) => {
          const isBeforeSeparator = i === 5; // after Settings, before stories
          return (
            <div key={app.id} className="flex items-end">
              {isBeforeSeparator && (
                <div className="w-px h-8 bg-white/20 mx-1.5 self-center" />
              )}
              <DockItem app={app} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DockItem({ app }: { app: DockApp }) {
  const content = (
    <div className="flex flex-col items-center group cursor-default">
      {/* Tooltip */}
      <div
        className="absolute -top-8 px-2.5 py-1 bg-[#2a2a2c]/95 backdrop-blur-sm
                    border border-[#4a4a4c] rounded-md shadow-lg
                    opacity-0 group-hover:opacity-100 transition-opacity
                    pointer-events-none whitespace-nowrap"
      >
        <span className="text-[11px] text-white">{app.label}</span>
        {/* tooltip arrow */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-[#2a2a2c] border-r border-b border-[#4a4a4c] rotate-45" />
      </div>

      <div
        className="relative w-12 h-12 flex items-center justify-center text-3xl
                    rounded-xl bg-gradient-to-b from-white/10 to-white/5
                    border border-white/10 shadow-md
                    group-hover:scale-110 group-hover:-translate-y-1
                    transition-all duration-150 ease-out"
      >
        {app.emoji}
      </div>

      {/* Active indicator dot */}
      {app.active && (
        <div className="w-1 h-1 rounded-full bg-white/70 mt-0.5" />
      )}
    </div>
  );

  if (app.href) {
    return (
      <Link href={app.href} className="relative px-0.5">
        {content}
      </Link>
    );
  }

  return (
    <button className="relative px-0.5">
      {content}
    </button>
  );
}
