"use client";

import { useEffect } from "react";
import Link from "next/link";
import { GameProvider, useGame } from "@/lib/laundromat/game-context";
import NarrativePanel from "@/components/laundromat/narrative-panel";
import Sidebar from "@/components/laundromat/sidebar";

function GameLayout() {
  const { state, goToScene } = useGame();

  useEffect(() => {
    if (state.currentScene === "title" && state.narrativeHistory.length === 0) {
      goToScene("title");
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className={`flex h-screen bg-laundry-bg overflow-hidden ${
        state.shakeScreen ? "screen-shake" : ""
      }`}
    >
      {/* Exit button */}
      <Link
        href="/"
        className="fixed top-3 left-3 z-50 flex items-center gap-1.5 px-3 py-1.5
                   bg-laundry-panel/80 backdrop-blur border border-laundry-border
                   text-laundry-muted text-xs rounded-lg hover:text-laundry-text
                   hover:border-laundry-accent/40 hover:bg-laundry-panel transition-colors"
      >
        ← 返回書架
      </Link>

      <NarrativePanel />
      <Sidebar />
    </div>
  );
}

export default function LaundryStoryPage() {
  return (
    <GameProvider>
      <GameLayout />
    </GameProvider>
  );
}
