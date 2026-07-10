"use client";

import AnimeCard from "@/components/Animecard";
import Navbar from "@/components/Navbar";
import { useAnimeStore } from "@/store/animeStore";
import { useAuthStore } from "@/store/authStore";
import { useWatchlistStore } from "@/store/watchlistStore";
import { Anime, WatchlistEntry, WatchStatus } from "@/types";
import { Star, ChevronRight, Play, Clock, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import WatchlistModal from "./WatchlistModal";
import UpdateWatchlistModal from "./UpdateWatchlistModal";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track, Rate & Discover Anime",
  description:
    "Track your anime, rate your favorites, discover trending anime and build your watchlist on Kagemora.",
};

export default function HomePage() {

    const router = useRouter();
    const { isAuthenticated, authLoading } = useAuthStore();
    const { loading, getTrendingAnime, trendingAnime, getPopularAnime, popularAnime, getTopRatedAnime, topRatedAnime } = useAnimeStore();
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
        if (
            !authLoading &&
            !isAuthenticated
        ) {
            router.replace("/login");
        }
    }, [authLoading, isAuthenticated]);

    const [pageLoading, setPageLoading] = useState(true);

    useEffect(() => {
        async function load() {
            setPageLoading(true);

            await Promise.all([
                getTrendingAnime(),
                getPopularAnime(),
                getTopRatedAnime(),
                fetchWatchlist(),
            ]);

            setPageLoading(false);
        }

        load();
    }, []);

    const watchlistItem =
        selectedAnime
            ? getWatchlistAnime(selectedAnime.anilistId)
            : undefined;

    return (
        <div className="min-h-screen bg-[#0B0F1A] text-white font-[Poppins,sans-serif]">
            <Navbar />

            {pageLoading ?
                <div className="h-screen h-screen flex items-center justify-center">
                    <Loader2 className="size-8 animate-spin" />
                </div>
                : <main className="pt-20 pb-24 md:pb-10 px-4 md:px-6 max-w-7xl mx-auto">
                    {/* Continue Watching */}
                    <section className="mb-12">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Continue Watching</h2>
                            <Link href="/watchlist" className="text-purple-400 text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                View All <ChevronRight size={14} />
                            </Link>
                        </div>
                        {watchlist.length === 0 ? (
                            <div className="bg-[#141929] border border-white/5 rounded-2xl p-10 text-center">
                                <p className="text-white text-lg font-semibold">
                                    Nothing to continue yet
                                </p>

                                <p className="text-gray-500 text-sm mt-2 mb-6">
                                    Add anime to your watchlist and track your progress here.
                                </p>

                                <Link
                                    href="/search"
                                    className="inline-flex items-center px-5 py-2.5 bg-purple-600 hover:bg-purple-700 rounded-xl text-sm font-medium transition-colors"
                                >
                                    Discover Anime
                                </Link>
                            </div>
                        ) :
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                                {watchlist.map((item) => (
                                    <div key={item.animeId} className="flex-shrink-0 w-56 bg-[#141929] rounded-2xl overflow-hidden group hover:ring-1 hover:ring-purple-500/50 transition-all cursor-pointer">
                                        <div className="relative h-40 overflow-hidden">
                                            <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#141929] to-transparent" />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <div className="w-12 h-12 bg-purple-600/90 rounded-full flex items-center justify-center">
                                                    <Play size={18} className="fill-white text-white ml-0.5" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-3">
                                            <p className="text-white text-xs font-semibold line-clamp-1 mb-0.5">{item.title}</p>
                                            <p className="text-gray-500 text-[10px] mb-2 flex items-center gap-1">
                                                <Clock size={10} /> Episode {item.watchedEpisodes} / {item.episodes}
                                            </p>
                                            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-purple-500 rounded-full"
                                                    style={{
                                                        width: `${item.episodes > 0
                                                            ? (item.watchedEpisodes / item.episodes) * 100
                                                            : 0
                                                            }%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>}
                    </section>

                    {/* Popular This Season */}
                    <section className="mb-12">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Popular This Season</h2>
                            <Link href="/search?filter=season" className="text-purple-400 text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                View All <ChevronRight size={14} />
                            </Link>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                            {popularAnime.slice(0, 8).map((anime) => (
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
                        </div>
                    </section>

                    {/* Trending Now */}
                    <section className="mb-12">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Trending Now</h2>
                            <Link href="/search?filter=trending" className="text-purple-400 text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                View All <ChevronRight size={14} />
                            </Link>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                            {trendingAnime.slice(0, 8).map((anime) => (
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
                        </div>
                    </section>

                    {/* Top Rated */}
                    <section className="mb-12">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Top Rated Anime</h2>
                            <Link href="/search?filter=top" className="text-purple-400 text-sm flex items-center gap-1 hover:gap-2 transition-all">
                                View All <ChevronRight size={14} />
                            </Link>
                        </div>
                        <div className="flex gap-5 overflow-x-auto pb-2 scrollbar-none">
                            {topRatedAnime.slice(0, 7).map((anime, i) => (
                                <Link key={anime.anilistId} href={`/anime/${anime.anilistId}`} className="flex-shrink-0 w-44 group">
                                    <div className="relative h-64 rounded-xl overflow-hidden mb-2">
                                        <img src={anime.coverImage} alt={anime.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                        {/* Rank overlay */}
                                        <div className="absolute top-2 left-2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                            {i + 1}
                                        </div>
                                        <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/70 rounded-full px-2 py-0.5">
                                            <Star size={10} className="text-yellow-400 fill-yellow-400" />
                                            <span className="text-white text-[11px] font-semibold">{anime.averageRating / 10}</span>
                                        </div>
                                    </div>
                                    <p className="text-white text-xs font-medium line-clamp-2">{anime.title}</p>
                                    <p className="text-gray-500 text-[10px] mt-0.5">{anime.format} · {anime.episodes} EP</p>
                                </Link>
                            ))}
                        </div>
                    </section>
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
            }
        </div>
    );
}