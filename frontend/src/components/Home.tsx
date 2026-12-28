"use client";

import React, { useState } from "react";
import { TwitchItem } from "@/types/twitch";
import { addFavoriteItem, deleteFavoriteItem } from "@/services/api";
import ResourceCard from "./ResourceCard";

interface HomeProps {
  resources: Record<string, TwitchItem[]>;
  loggedIn: boolean;
  favoriteItems: Record<string, TwitchItem[]>;
  onFavoriteChange: () => void;
}

export default function Home({
  resources,
  loggedIn,
  favoriteItems,
  onFavoriteChange,
}: HomeProps) {
  // 1. Establish state tracking for our custom handcrafted neon tabs
  const [activeTab, setActiveTab] = useState<"streams" | "videos" | "clips">(
    "streams",
  );

  // 2. Extract specific arrays safely out of our master props data repository
  const { streams = [], videos = [], clips = [] } = resources;

  // 3. Helper: Utility to replace dynamic resolution wildcards with premium full-HD web dimensions
  const formatThumbnailUrl = (url: string) => {
    return url
      .replace("%{height}", "248")
      .replace("%{width}", "440")
      .replace("{height}", "248")
      .replace("{width}", "440");
  };

  // 4. Core Business Handler: Asynchronously pipe user favorites updates straight to the cloud API
  const handleToggleFavorite = (item: TwitchItem, isAlreadyFav: boolean) => {
    const apiAction = isAlreadyFav
      ? deleteFavoriteItem(item)
      : addFavoriteItem(item);

    apiAction
      .then(() => {
        // Fire parent lift callback to trigger background collection synchronization re-fetch
        onFavoriteChange();
      })
      .catch((err) => {
        console.error("Cloud database syncing dropped:", err.message);
        alert(`Favorite synchronization failed: ${err.message}`);
      });
  };

  // Flatten all current category favorites inside a single array to optimize speed matching
  const userFavIds = new Set(
    [
      ...(favoriteItems.streams || []),
      ...(favoriteItems.videos || []),
      ...(favoriteItems.clips || []),
    ].map((fav) => fav.twitch_id),
  );

  // 5. Build a local helper mapping active tabs to their corresponding data arrays
  const getActiveData = () => {
    if (activeTab === "videos") return videos;
    if (activeTab === "clips") return clips;
    return streams;
  };

  const currentList = getActiveData();

  return (
    <div className="w-full flex flex-col select-none">
      {/* Handcrafted Cyberpunk Navigation Tabs Switcher Bar */}
      <div className="flex items-center gap-2 border-b border-[#1f1f23] mb-6 pb-2">
        {(["streams", "videos", "clips"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-xs font-black capitalize transition-all duration-200 cursor-pointer ${
              activeTab === tab
                ? "bg-violet-600 text-white shadow-md shadow-violet-600/20"
                : "text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 100% Mobile-first Responsive Stream Grid Cascade */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {currentList.map((item) => {
          const isFav = userFavIds.has(item.twitch_id);

          return (
            <ResourceCard
              key={item.twitch_id}
              item={item}
              loggedIn={loggedIn}
              isFav={isFav}
              handleToggleFavorite={handleToggleFavorite}
            />
          );
        })}
      </div>

      {/* Conditional Empty Fallback Interface Block Display */}
      {currentList.length === 0 && (
        <div className="text-center py-20 bg-[#18181b]/30 rounded-2xl border border-dashed border-zinc-900">
          <p className="text-sm font-bold text-zinc-600">
            No active {activeTab} materials currently compiled for this channel.
            🛸
          </p>
        </div>
      )}
    </div>
  );
}
