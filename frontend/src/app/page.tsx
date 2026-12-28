"use client";

import React, { useState, useEffect } from "react";
import { Game, TwitchItem } from "@/types/twitch";
import {
  getTopGames,
  searchGameById,
  getRecommendations,
} from "@/services/api";
import Sider from "@/components/Sider";

export default function DashboardHomePage() {
  const [topGames, setTopGames] = useState<Game[]>([]);
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [resources, setResources] = useState<Record<string, TwitchItem[]>>({
    streams: [],
    videos: [],
    clips: [],
  });

  // Fetch seed layout data collections on initialization mount
  useEffect(() => {
    getTopGames()
      .then((data) => setTopGames(data))
      .catch((err) => console.error("Taxonomy syncing dropped:", err.message));

    getRecommendations()
      .then((data) => setResources(data))
      .catch((err) =>
        console.error("Recommendation load failed:", err.message),
      );
  }, []);

  const handleGameSelect = (gameId: string): void => {
    setActiveGameId(gameId);
    searchGameById(gameId)
      .then((data) => setResources(data))
      .catch((err) =>
        console.error("Game selection mapping failed:", err.message),
      );
  };

  const handleRecommendationSelect = (): void => {
    setActiveGameId(null);
    getRecommendations()
      .then((data) => setResources(data))
      .catch((err) =>
        console.error("Recommendation override failed:", err.message),
      );
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#0e0e10] text-[#efeff1]">
      {/* Sticky Top Header Shell Block */}
      <header className="flex h-16 w-full items-center justify-between border-b border-[#1f1f23] bg-[#18181b] px-6 shadow-md z-50 select-none">
        <div className="flex items-center gap-2 font-black text-violet-500 text-lg tracking-tighter cursor-pointer">
          🔮 <span>Gamer Studio</span>
        </div>
        <div className="text-xs text-zinc-500 font-semibold">
          Central Controls Box Placeholder...
        </div>
      </header>

      {/* Main Split Layout Workspace Area */}
      <div className="flex flex-1 w-full overflow-hidden">
        {/* Sidebar Shell Placeholder Container */}
        <aside className="hidden md:flex h-full w-[260px] flex-col border-r border-[#1f1f23] bg-[#1f1f23]/40 p-4">
          <span className="text-xs text-zinc-500 font-semibold">
            <Sider
              topGames={topGames}
              activeGameId={activeGameId}
              onGameSelect={handleGameSelect}
              onRecommendationSelect={handleRecommendationSelect}
            />
          </span>
        </aside>

        {/* Core Central Display Output Viewport */}
        <main className="flex-1 h-full p-6 md:p-8 overflow-y-auto bg-[#0e0e10]">
          <div className="mb-6 select-none">
            <h2 className="text-xl font-black tracking-tight text-white">
              Live Broadcast Network
            </h2>
            <p className="text-xs font-medium text-zinc-500 mt-0.5">
              Explore active streams, curated clips, and popular videos in
              real-time.
            </p>
          </div>
          <div className="h-[400px] border border-dashed border-zinc-800 rounded-2xl flex items-center justify-center text-xs font-semibold text-zinc-500 bg-zinc-900/10">
            Dynamic Output Workspace Container...
          </div>
        </main>
      </div>
    </div>
  );
}
