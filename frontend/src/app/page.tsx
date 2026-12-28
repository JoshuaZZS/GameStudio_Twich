"use client";

import React, { useState, useEffect } from "react";
import { Game, TwitchItem } from "@/types/twitch";
import {
  getTopGames,
  searchGameById,
  getRecommendations,
  getFavoriteItem,
} from "@/services/api";
import Sider from "@/components/Sider";
import CustomSearch from "@/components/CustomSearch";
import Home from "@/components/Home";

export default function DashboardHomePage() {
  // 1. Centralized Global Telemetry States
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [topGames, setTopGames] = useState<Game[]>([]);
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  // Master display repository holding currently filtered streaming data grids
  const [resources, setResources] = useState<Record<string, TwitchItem[]>>({
    streams: [],
    videos: [],
    clips: [],
  });

  // Logged-in user's custom favorite collection ledger synced back from the cloud database
  const [favoriteItems, setFavoriteItems] = useState<
    Record<string, TwitchItem[]>
  >({
    streams: [],
    videos: [],
    clips: [],
  });

  // 2. Fetch Global Taxonomy Seeds & Default Recommendations on Initial Mount
  useEffect(() => {
    getTopGames()
      .then((data) => setTopGames(data))
      .catch((err) =>
        console.error("Initial taxonomy pull failed:", err.message),
      );

    getRecommendations()
      .then((data) => setResources(data))
      .catch((err) =>
        console.error("Recommendation fallback load failed:", err.message),
      );
  }, []);

  // 3. Core Business Synchronizers
  const handleGameSelect = (gameId: string): void => {
    setActiveGameId(gameId);
    searchGameById(gameId)
      .then((data) => setResources(data))
      .catch((err) =>
        console.error("Game selection stream mapping failed:", err.message),
      );
  };

  const handleRecommendationSelect = (): void => {
    setActiveGameId(null); // Reset highlighted tabs back to recommendation mode
    getRecommendations()
      .then((data) => setResources(data))
      .catch((err) =>
        console.error("Recommendation tracking sync dropped:", err.message),
      );
  };

  const handleSearchSuccess = (
    searchResults: Record<string, TwitchItem[]>,
  ): void => {
    setActiveGameId(null); // Clear side focus highlights since we are viewing text query feeds
    setResources(searchResults);
  };

  // Triggers self-cleansing data re-fetch from cloud logs whenever a star is clicked
  const handleFavoriteRefresh = (): void => {
    if (!loggedIn) return;
    getFavoriteItem()
      .then((data) => setFavoriteItems(data))
      .catch((err) =>
        console.error(
          "Failed to re-fetch synced cloud favorites:",
          err.message,
        ),
      );
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#0e0e10] text-[#efeff1]">
      {/* Modern Sticky Navigation Header Bar (Locked to 64px) */}
      <header className="flex h-16 w-full items-center justify-between border-b border-[#1f1f23] bg-[#18181b] px-6 shadow-md z-50 select-none shrink-0">
        <div
          onClick={handleRecommendationSelect}
          className="flex items-center gap-2 font-black text-violet-500 text-lg tracking-tighter cursor-pointer"
        >
          🔮 <span>Gamer Studio</span>
        </div>

        {/* Integrated Central Instant Command Input Box */}
        <CustomSearch onSuccess={handleSearchSuccess} />

        <div className="flex items-center gap-3">
          {/* Temporary placeholder button - Refactored next lesson into full glassmorphism dialogs */}
          <button
            onClick={() => setLoggedIn(!loggedIn)}
            className={`rounded-xl px-4 py-2 text-xs font-bold shadow-md transition-all duration-150 cursor-pointer ${
              loggedIn
                ? "bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700"
                : "bg-violet-600 text-white shadow-violet-600/10 hover:bg-violet-700"
            }`}
          >
            {loggedIn ? "Simulate Sign Out" : "Sign In"}
          </button>
        </div>
      </header>

      {/* Main Framework Interactive Workspace Area */}
      <div className="flex flex-1 w-full overflow-hidden">
        {/* Dynamic Category Sidebar Component */}
        <Sider
          topGames={topGames}
          activeGameId={activeGameId}
          onGameSelect={handleGameSelect}
          onRecommendationSelect={handleRecommendationSelect}
        />

        {/* Core Content Window Canvas Viewport Layer */}
        <main className="flex-1 h-full p-6 md:p-8 overflow-y-auto bg-[#0e0e10]">
          <div className="mb-6 select-none">
            <h2 className="text-xl font-black tracking-tight text-white">
              Live Broadcast Network
            </h2>
            <p className="text-xs font-medium text-zinc-500 mt-0.5">
              Explore active streams, curated clips, and popular videos below.
            </p>
          </div>

          {/* Mounted Custom Operational Display Grid Switching Panel */}
          <Home
            resources={resources}
            loggedIn={loggedIn}
            favoriteItems={favoriteItems}
            onFavoriteChange={handleFavoriteRefresh}
          />
        </main>
      </div>
    </div>
  );
}
