"use client";

import React, { useState } from "react";
import { TwitchItem } from "@/types/twitch";
import { addFavoriteItem, deleteFavoriteItem } from "@/services/api";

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

  return <></>;
}
