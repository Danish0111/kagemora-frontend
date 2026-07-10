"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Loader2, Search, SlidersHorizontal, X } from "lucide-react";
import AnimeCard from "@/components/Animecard";
import { useAnimeStore } from "@/store/animeStore";
import { useWatchlistStore } from "@/store/watchlistStore";
import { Anime, WatchlistEntry, WatchStatus } from "@/types";
import UpdateWatchlistModal from "@/components/UpdateWatchlistModal";
import WatchlistModal from "@/components/WatchlistModal";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Anime",
  description:
    "Search thousands of anime, discover new series and find detailed information on Kagemora.",
};

const TYPES = ["All", "TV", "Movie", "OVA", "Special"];
const GENRES = ["Action", "Adventure", "Drama", "Fantasy", "Sci-Fi", "Thriller", "Sports", "Slice of Life", "Historical", "Supernatural"];
const SEASONS = ["All Seasons", "Winter 2025", "Spring 2025", "Summer 2025", "Fall 2025"];

const SORT_OPTIONS = [
  "Popularity",
  "Rating",
  "Latest",
  "Title A-Z",
] as const;

type SortOption =
  (typeof SORT_OPTIONS)[number];

const SORT_MAP = {
  Popularity: "POPULARITY_DESC",
  Rating: "SCORE_DESC",
  Latest: "START_DATE_DESC",
  "Title A-Z": "TITLE_ROMAJI",
};

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedSeason, setSelectedSeason] = useState("All Seasons");
  const [showFilters, setShowFilters] = useState(false);
  const {
    watchlist,
    fetchWatchlist,
    getWatchlistAnime,
    addToWatchlist,
    updateWatchlist,
    deleteWatchlist,
  } = useWatchlistStore();
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [openWatchlistModal, setOpenWatchlistModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);

  const watchlistItem =
    selectedAnime
      ? getWatchlistAnime(selectedAnime.anilistId)
      : undefined;

  const [sortBy, setSortBy] =
    useState<SortOption>("Popularity");

  const { searchAnime, animeList, loading, clearSearch, getTrendingAnime, trendingAnime } = useAnimeStore();

  const toggleGenre = (g: string) =>
    setSelectedGenres((prev) => prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]);

  const handleAddToWatchlist = async (data: WatchlistEntry) => {
    if (!selectedAnime) return;

    await addToWatchlist({
      animeId: selectedAnime.anilistId,
      status: data.status,
      watchedEpisodes: data.watchedEpisodes,
    });

    setOpenWatchlistModal(false);
  };

  const handleUpdateWatchlist = async (
    data: WatchlistEntry
  ) => {
    if (!watchlistItem) return;

    await updateWatchlist(
      watchlistItem.id,
      {
        status: data.status,
        watchedEpisodes: data.watchedEpisodes,
      }
    );

    setOpenUpdateModal(false);
  };

  const handleRemoveWatchlist = async () => {
    if (!watchlistItem) return;

    await deleteWatchlist(
      watchlistItem.id
    );

    setOpenUpdateModal(false);
  };

  useEffect(() => {

    const timeout = setTimeout(() => {

      const hasFilters =
        selectedGenres.length > 0 ||
        selectedType !== "All";

      if (query.trim() || hasFilters) {
        searchAnime(
          query,
          SORT_MAP[sortBy],
          selectedType === "All"
            ? undefined
            : selectedType,
          selectedGenres
        );
      } else {
        clearSearch();
      }

    }, 300);

    return () => clearTimeout(timeout);

  }, [
    query,
    selectedGenres,
    selectedType,
    sortBy
  ]);

  useEffect(() => {
    getTrendingAnime();
    fetchWatchlist();
  }, [])

  const hasFilters =
    selectedGenres.length > 0 ||
    selectedType !== "All";

  const isSearching =
    query.trim().length > 0 || hasFilters;

  const displayedAnime =
    isSearching ? animeList : trendingAnime;

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-[Poppins,sans-serif]">
      <Navbar />

      <main className="pt-20 pb-24 md:pb-10 px-4 md:px-6 max-w-7xl mx-auto">
        {/* Search Header */}
        <div className="py-8">
          <div className="flex gap-3 items-center">
            <div className="relative flex-1 max-w-2xl">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search anime..."
                className="w-full bg-[#141929] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-purple-500/50 transition-colors"
              />
              {query && (
                <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2">
                  <X size={14} className="text-gray-500" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-3 rounded-xl border text-sm font-medium flex items-center gap-2 transition-colors ${showFilters ? "bg-purple-600 border-purple-600 text-white" : "bg-[#141929] border-white/5 text-gray-400 hover:border-white/20"
                }`}
            >
              <SlidersHorizontal size={16} />
              Filters
              {selectedGenres.length > 0 && (
                <span className="w-5 h-5 bg-purple-800 rounded-full text-xs flex items-center justify-center">
                  {selectedGenres.length}
                </span>
              )}
            </button>
          </div>

          {/* Filter Row */}
          {showFilters && (
            <div className="mt-4 p-4 bg-[#141929] border border-white/5 rounded-2xl space-y-4">
              {/* Type */}
              <div>
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Type</p>
                <div className="flex gap-2 flex-wrap">
                  {TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedType(t)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedType === t
                        ? "bg-purple-600 text-white"
                        : "bg-white/5 text-gray-400 hover:bg-white/10"
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Genre */}
              <div>
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Genre</p>
                <div className="flex gap-2 flex-wrap">
                  {GENRES.map((g) => (
                    <button
                      key={g}
                      onClick={() => toggleGenre(g)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedGenres.includes(g)
                        ? "bg-purple-600 text-white"
                        : "bg-white/5 text-gray-400 hover:bg-white/10"
                        }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Season & Sort */}
              {/* <div className="flex gap-4 flex-wrap">
                <div>
                  <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Season</p>
                  <select
                    value={selectedSeason}
                    onChange={(e) => setSelectedSeason(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  >
                    {SEASONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Sort By</p>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  >
                    {SORT_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div> */}
            </div>
          )}

          {/* Active Filters */}
          {selectedGenres.length > 0 && (
            <div className="mt-3 flex gap-2 flex-wrap">
              {selectedGenres.map((g) => (
                <span key={g} className="flex items-center gap-1 px-3 py-1 bg-purple-600/20 border border-purple-500/30 rounded-full text-xs text-purple-300">
                  {g}
                  <button onClick={() => toggleGenre(g)}>
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Results */}
        <div>
          <p className="text-sm text-gray-500 mb-6">
            {displayedAnime.length} result{displayedAnime.length !== 1 ? "s" : ""}
            {query ? ` for "${query}"` : ""}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {displayedAnime.map((anime) => (
              <AnimeCard
                key={anime.anilistId}
                id={anime.anilistId}
                title={anime.title}
                image={anime.coverImage}
                rating={anime.averageRating}
                type={anime.format}
                episodes={anime.episodes}
                showBookmark
                inWatchlist={!!getWatchlistAnime(anime.anilistId)}
                onBookmarkClick={() => {
                  setSelectedAnime(anime);

                  if (getWatchlistAnime(anime.anilistId)) {
                    setOpenUpdateModal(true);
                  } else {
                    setOpenWatchlistModal(true);
                  }
                }}
                size="md"
              />
            ))}
            {/* {!isSearching && animeList.length === 0 && displayedAnime.map((anime) => (
              <AnimeCard
                key={anime.anilistId}
                id={anime.anilistId}
                title={anime.title}
                image={anime.coverImage}
                rating={anime.averageRating}
                type={anime.format}
                episodes={anime.episodes}
                showBookmark
                inWatchlist={!!getWatchlistAnime(anime.anilistId)}
                onBookmarkClick={() => {
                  setSelectedAnime(anime);

                  if (getWatchlistAnime(anime.anilistId)) {
                    setOpenUpdateModal(true);
                  } else {
                    setOpenWatchlistModal(true);
                  }
                }}
                size="md"
              />
            ))} */}
          </div>

          {!loading &&
            isSearching &&
            animeList.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-600 text-lg mb-2">
                  No anime found
                </p>
                <p className="text-gray-700 text-sm">
                  Try adjusting your search or filters
                </p>
              </div>
            )}

          {loading && (
            <div className="flex justify-center items-center text-center min-h-80">
              <Loader2 className="size-8 animate-spin" />
            </div>
          )}
        </div>

        {selectedAnime && (
          <WatchlistModal
            open={openWatchlistModal}
            onClose={() => setOpenWatchlistModal(false)}
            anime={{
              id: selectedAnime.anilistId,
              title: selectedAnime.title,
              image: selectedAnime.coverImage,
              totalEpisodes: selectedAnime.episodes,
              type: selectedAnime.format,
            }}
            onSave={handleAddToWatchlist}
          />
        )}

        {selectedAnime && watchlistItem && (
          < UpdateWatchlistModal
            open={openUpdateModal}
            onClose={() => setOpenUpdateModal(false)}
            anime={{
              id: selectedAnime.anilistId,
              title: selectedAnime.title,
              image: selectedAnime.coverImage,
              type: selectedAnime.format,
              totalEpisodes: selectedAnime.episodes,
            }}
            initialData={{
              status: watchlistItem?.status as WatchStatus ?? "PLAN_TO_WATCH",
              watchedEpisodes: watchlistItem?.watchedEpisodes ?? 0,
            }}
            onSave={handleUpdateWatchlist}
            onRemove={handleRemoveWatchlist}
          />
        )}
      </main>
    </div>
  );
}