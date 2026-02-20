"use client";

import { useEffect } from "react";
import Link from "next/link";
import { GameProvider, useGame } from "@/lib/zoo/game-context";
import NarrativePanel from "@/components/zoo/narrative-panel";
import Sidebar from "@/components/zoo/sidebar";

function GameLayout() {
  const { state, goToScene } = useGame();

  // Initialize game on mount
  useEffect(() => {
    if (state.currentScene === "title" && state.narrativeHistory.length === 0) {
      goToScene("title");
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className={`flex h-screen bg-zoo-bg overflow-hidden ${
        state.shakeScreen ? "screen-shake" : ""
      }`}
    >
      {/* Exit button */}
      <Link
        href="/"
        className="fixed top-3 left-3 z-50 flex items-center gap-1.5 px-3 py-1.5
                   bg-zoo-panel/80 backdrop-blur border border-zoo-border
                   text-zoo-muted text-xs rounded-lg hover:text-zoo-text
                   hover:border-zoo-accent/40 hover:bg-zoo-panel transition-colors"
      >
        ← 返回書架
      </Link>

      {/* Main narrative area */}
      <NarrativePanel />

      {/* Right sidebar */}
      <Sidebar />
    </div>
  );
}

export default function ZooStoryPage() {
  return (
    <GameProvider>
      <GameLayout />
    </GameProvider>
  );
}
