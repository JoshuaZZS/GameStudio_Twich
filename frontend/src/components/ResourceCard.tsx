"use client";

import { TwitchItem } from "@/types/twitch";

const formatThumbnailUrl = (url: string) => {
  return url
    .replace("%{height}", "248")
    .replace("%{width}", "440")
    .replace("{height}", "248")
    .replace("{width}", "440");
};

interface ResourceCardProps {
  item: TwitchItem;
  loggedIn: boolean;
  isFav: boolean;
  handleToggleFavorite: (item: TwitchItem, isAlreadyFav: boolean) => void;
}

export default function ResourceCard({
  item,
  loggedIn,
  isFav,
  handleToggleFavorite,
}: ResourceCardProps) {
  return (
    <div
      key={item.twitch_id}
      className="group bg-[#18181b] rounded-2xl border border-zinc-900/60 overflow-hidden shadow-md hover:border-zinc-800 transition-all duration-200 flex flex-col h-full"
    >
      {/* Card Multimedia Frame Wrapper */}
      <div className="relative w-full aspect-video bg-zinc-950 overflow-hidden">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full h-full"
        >
          <img
            src={formatThumbnailUrl(item.thumbnail_url)}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300 bg-zinc-900"
          />
        </a>

        {/* Conditional Floating Favorite Star Anchor Link (Unlocked only if loggedIn is true) */}
        {loggedIn && (
          <button
            onClick={() => handleToggleFavorite(item, isFav)}
            title={isFav ? "Remove from my favorites" : "Save to my favorites"}
            className={`absolute top-3 right-3 h-8 w-8 rounded-xl flex items-center justify-center text-sm shadow-md backdrop-blur-md transition-all duration-150 cursor-pointer active:scale-90 z-10 ${
              isFav
                ? "bg-violet-600 text-white"
                : "bg-black/40 text-zinc-400 hover:bg-black/60 hover:text-amber-400 border border-white/5"
            }`}
          >
            ★
          </button>
        )}
      </div>

      {/* Dynamic Metadata Text Blocks */}
      <div className="p-4 flex flex-col flex-grow justify-between min-w-0">
        <div className="min-w-0">
          <h4 className="font-bold text-sm text-white truncate group-hover:text-violet-400 transition duration-150">
            {item.title}
          </h4>
          <p className="text-xs font-semibold text-zinc-500 mt-1 truncate">
            👤 {item.broadcaster_name}
          </p>
        </div>

        {/* Micro Streaming Type Tag */}
        <div className="mt-3 flex items-center">
          <span
            className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider ${
              item.item_type === "STREAM"
                ? "bg-rose-500/10 text-rose-400 border border-rose-500/10"
                : item.item_type === "VIDEO"
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/10"
                  : "bg-amber-500/10 text-amber-400 border border-amber-500/10"
            }`}
          >
            {item.item_type}
          </span>
        </div>
      </div>
    </div>
  );
}
