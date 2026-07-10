"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Star, MoreVertical, ChevronUp, ChevronDown, Loader2 } from "lucide-react";
import Link from "next/link";
import { useWatchlistStore } from "@/store/watchlistStore";
import { Watchlist, WatchlistEntry } from "@/types";
import UpdateWatchlistModal from "@/components/UpdateWatchlistModal";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Watchlist",
  description:
    "Manage your anime watchlist and keep track of your favorite shows.",
};

const TABS = [
  "Watching",
  "Completed",
  "Plan to Watch",
  "Dropped",
  "On Hold",
] as const;

type Tab = typeof TABS[number];

const STATUS_COLORS: Record<string, string> = {
  "Watching": "text-purple-400",
  "Completed": "text-green-400",
  "Plan to Watch": "text-blue-400",
  "Dropped": "text-red-400",
  "On Hold": "text-yellow-400",
};

export default function WatchlistPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Watching");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [selectedAnime, setSelectedAnime] = useState<Watchlist | null>(null);
  const [openModal, setOpenModal] = useState(false);

  const {
    watchlist,
    watchlistLoading,
    fetchWatchlist,
    updateWatchlist,
    deleteWatchlist,
  } = useWatchlistStore();

  const STATUS_MAP = {
    Watching: "WATCHING",
    Completed: "COMPLETED",
    "Plan to Watch": "PLAN_TO_WATCH",
    "On Hold": "ON_HOLD",
    Dropped: "DROPPED",
  } as const;

  const items = watchlist.filter(
    item => item.status === STATUS_MAP[activeTab]
  );

  const handleUpdateWatchlist = async (
    data: WatchlistEntry
  ) => {

    if (!selectedAnime) return;

    await updateWatchlist(
      selectedAnime.id,
      {
        status: data.status,
        watchedEpisodes: data.watchedEpisodes,
      }
    );

    setOpenModal(false);
  };

  const handleRemoveWatchlist = async () => {

    if (!selectedAnime) return;

    await deleteWatchlist(selectedAnime.id);

    setOpenModal(false);
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  useEffect(() => {
    if (selectedAnime) {
      setOpenModal(true);
    }
  }, [selectedAnime]);

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-[Poppins,sans-serif]">
      <Navbar />

      <main className="pt-20 pb-24 md:pb-10 px-4 md:px-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mt-6 mb-6">My Watchlist</h1>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-white/5 mb-6 overflow-x-auto scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${activeTab === tab
                ? `${STATUS_COLORS[tab]} border-current`
                : "text-gray-500 border-transparent hover:text-gray-300"
                }`}
            >
              {tab}
              <span className="ml-1.5 text-xs opacity-60">
                ({
                  watchlist.filter(
                    item => item.status === STATUS_MAP[tab]
                  ).length
                })
              </span>
            </button>
          ))}
        </div>

        {watchlistLoading ? (
          <div className="h-50 flex items-center justify-center">
            <Loader2 className="size-8 animate-spin" />
          </div>
        ) : items.length === 0 && !watchlistLoading ? (
          <div className="text-center py-24">
            <p className="text-gray-600 text-lg mb-2">Nothing here yet</p>
            <p className="text-gray-700 text-sm mb-6">Start exploring and add anime to your {activeTab.toLowerCase()} list</p>
            <Link href="/search" className="px-5 py-2.5 bg-purple-600 rounded-xl text-sm font-medium hover:bg-purple-700 transition-colors">
              Discover Anime
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => {
              const progress = item.episodes > 0 ? (item.watchedEpisodes / item.episodes) * 100 : 0;
              const isCompleted = activeTab === "Completed";

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-[#141929] border border-white/5 rounded-2xl p-4 hover:border-purple-500/20 transition-colors"
                >
                  {/* Poster */}
                  <Link href={`/anime/${item.animeId}`}>
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-14 h-20 object-cover rounded-xl flex-shrink-0 hover:opacity-80 transition-opacity"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/anime/${item.animeId}`}>
                      <p className="text-white font-semibold text-sm line-clamp-1 hover:text-purple-300 transition-colors">
                        {item.title}
                      </p>
                    </Link>
                    {/* <p className="text-gray-600 text-xs mt-0.5">{item.type}</p> */}

                    {/* Progress */}
                    <div className="mt-2 mb-1">
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isCompleted ? "bg-green-500" : "bg-purple-500"}`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                    <p className="text-[10px] text-gray-600">
                      Episode {item.watchedEpisodes} / {item.episodes}
                    </p>
                  </div>

                  {/* Rating */}
                  {item.averageRating / 10 !== undefined && (
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Star size={13} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-semibold text-white">{item.averageRating / 10}</span>
                    </div>
                  )}

                  {/* Status badge */}
                  {isCompleted && (
                    <span className="flex-shrink-0 px-2.5 py-1 bg-green-600/20 border border-green-500/30 rounded-full text-xs text-green-400 font-medium">
                      Completed
                    </span>
                  )}

                  {/* Update / Menu */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!isCompleted && (
                      <button onClick={() => {
                        setSelectedAnime(item);
                      }}
                        className="px-3 py-1.5 bg-purple-600/80 hover:bg-purple-600 rounded-lg text-xs font-medium transition-colors">
                        Update
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {selectedAnime && (
          <UpdateWatchlistModal
            open={openModal}
            onClose={() => setOpenModal(false)}
            anime={{
              id: selectedAnime.id,
              title: selectedAnime.title,
              image: selectedAnime.coverImage,
              totalEpisodes: selectedAnime.episodes,
            }}
            initialData={{
              status: selectedAnime.status,
              watchedEpisodes: selectedAnime.watchedEpisodes,
            }}
            onSave={handleUpdateWatchlist}
            onRemove={handleRemoveWatchlist}
          />
        )}
      </main>
    </div>
  );
}