"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Star, Edit2, Settings, ChevronRight, Loader2 } from "lucide-react";
import Link from "next/link";
import AnimeCard from "@/components/Animecard";
import { useUserStore } from "@/store/userStore";
import { useWatchlistStore } from "@/store/watchlistStore";
import { useRatingStore } from "@/store/ratingStore";
import { useAnimeStore } from "@/store/animeStore";
import { useReviewStore } from "@/store/reviewStore";
import UpdateProfileModal from "@/components/UpdateProfileModal";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import SettingsModal from "@/components/SettingsModal";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Profile",
  description:
    "View your anime profile, ratings, reviews and watchlist.",
};

const PROFILE_TABS = ["Recently Watched", "Reviews", "Ratings", "Watchlist"];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Recently Watched");
  const { profile, stats, getProfile, getStats, profileLoading } = useUserStore();
  const { ratings, getUserRatings, ratingsLoading } = useRatingStore();
  const { reviews, getUserReviews, reviewsLoading } = useReviewStore();
  const { watchlist, fetchWatchlist } = useWatchlistStore();
  const [openProfileModal, setOpenProfileModal] = useState(false);
  const [openSettingsModal, setOpenSettingsModal] = useState(false);

  const router = useRouter();

  const { logout } = useAuthStore();

  const {
    updateUsername,
    updateBio,
    updatingUsername,
    updatingBio,
    changePassword,
    updatingPassword,
  } = useUserStore();

  const loading =
    profileLoading ||
    reviewsLoading ||
    ratingsLoading;

  const STATS = [
    {
      label: "Anime Watched",
      value: stats?.animeWatched ?? 0,
    },
    {
      label: "Episodes Watched",
      value: stats?.episodesWatched ?? 0,
    },
    {
      label: "Reviews",
      value: stats?.reviews ?? 0,
    },
    {
      label: "Ratings",
      value: stats?.ratings ?? 0,
    },
    {
      label: "Followers",
      value: stats?.followers ?? 0,
    },
  ];

  const handleUpdateProfile = async ({
    username,
    bio,
  }: {
    username: string;
    bio: string;
  }) => {
    if (!profile) return;

    const usernameChanged = username !== profile.username;
    const bioChanged = bio !== (profile.bio ?? "");

    if (usernameChanged) {
      await updateUsername(username);

      // Clear auth
      await logout();

      // Redirect to login
      router.replace("/login");

      return;
    }

    if (bioChanged) {
      await updateBio(bio);
    }

    setOpenProfileModal(false);
  };

  useEffect(() => {
    getProfile();
    getStats();
    getUserRatings();
    getUserReviews();
    fetchWatchlist();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F1A]">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <Loader2 className="size-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-[Poppins,sans-serif]">
      <Navbar />

      <main className="pb-24 md:pb-10">
        {/* Profile Hero */}
        <div className="relative">
          {/* Banner */}
          <div className="h-48 md:h-56 overflow-hidden">
            <img
              src="https://cdn.myanimelist.net/images/anime/1887/138759.jpg"
              alt=""
              className="w-full h-full object-cover blur-sm scale-110 opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] to-transparent" />
          </div>

          {/* Profile info */}
          <div className="max-w-4xl mx-auto px-4 md:px-6 relative -mt-20">
            <div className="flex flex-col md:flex-row md:items-end gap-4 mb-6">
              {/* Avatar */}
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 ring-4 ring-[#0B0F1A] flex items-center justify-center text-white text-4xl font-bold flex-shrink-0">
                {profile?.username?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 pb-2">
                <h1 className="text-2xl font-bold text-white">{profile?.username}</h1>
                <p className="text-gray-500 text-sm">@{profile?.username}</p>
                <p className="text-gray-600 text-xs mt-1">{profile?.bio || "No bio yet."}</p>
              </div>
              <div className="flex gap-3 pb-2">
                <button onClick={() => setOpenProfileModal(true)} className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm flex items-center gap-2 transition-colors">
                  <Edit2 size={14} /> Edit Profile
                </button>
                <button
                  onClick={() => setOpenSettingsModal(true)}
                  className="w-9 h-9 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-center transition-colors"
                >
                  <Settings size={15} />
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-6 md:gap-10 mb-8 overflow-x-auto scrollbar-hide py-2">
              {STATS.map(({ label, value }) => (
                <div key={label} className="flex-shrink-0 text-center">
                  <p className="text-xl font-bold text-white">{value}</p>
                  <p className="text-xs text-gray-600 mt-0.5 whitespace-nowrap">{label}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-white/5 mb-6 overflow-x-auto scrollbar-hide">
              {PROFILE_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${activeTab === tab
                    ? "text-white border-purple-500"
                    : "text-gray-500 border-transparent hover:text-gray-300"
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "Recently Watched" && (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
                {watchlist
                  .filter(item => item.status === "WATCHING")
                  .slice(0, 8).map((anime) => (
                    <AnimeCard
                      key={anime.id}
                      id={anime.animeId}
                      title={anime.title}
                      image={anime.coverImage}
                      rating={anime.averageRating}
                      episodes={anime.episodes}
                      size="md"
                    />
                  ))}
              </div>
            )}

            {activeTab === "Reviews" && (
              <div className="space-y-4 max-w-2xl">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-[#141929] border border-white/5 rounded-2xl p-5">
                    <Link href={`/anime/${r.animeId}`} className="flex items-center gap-3 mb-3 group">
                      <img src={r.animeImage} alt="" className="w-10 h-14 object-cover rounded-lg" />
                      <div>
                        <p className="text-xs text-gray-500 mb-0.5">Review for</p>
                        <p className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">{r.animeTitle}</p>
                      </div>
                    </Link>
                    <p className="text-gray-300 text-sm">{r.content}</p>
                    <p className="text-xs text-gray-600 mt-3">
                      {new Date(r.createdAt).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })} · {r.likesCount} found helpful
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "Ratings" && (
              <div className="space-y-3 max-w-2xl">
                {ratings.map((item) => (
                  <Link key={item.animeId} href={`/anime/${item.animeId}`}>
                    <div className="flex items-center gap-4 bg-[#141929] border border-white/5 rounded-2xl p-4 hover:border-purple-500/20 transition-colors">
                      <img src={item.coverImage} alt={item.animeTitle} className="w-12 h-16 object-cover rounded-xl" />
                      <div className="flex-1">
                        <p className="text-white font-medium text-sm">{item.animeTitle}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(10)].map((_, i) => (
                          <Star key={i} size={12} className={i < item.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-700"} />
                        ))}
                        <span className="text-sm font-bold text-white ml-1">{item.rating}/10</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {activeTab === "Watchlist" && (
              <div className="text-center py-10">
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
                  {watchlist
                    .slice(0, 8).map((anime) => (
                      <AnimeCard
                        key={anime.id}
                        id={anime.animeId}
                        title={anime.title}
                        image={anime.coverImage}
                        rating={anime.averageRating}
                        episodes={anime.episodes}
                        size="md"
                      />
                    ))}
                </div>
                <Link href="/watchlist" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors">
                  View full watchlist <ChevronRight size={16} />
                </Link>
              </div>
            )}
          </div>
        </div>

        {profile && (
          <UpdateProfileModal
            open={openProfileModal}
            onClose={() => setOpenProfileModal(false)}
            initialData={{
              username: profile.username,
              bio: profile.bio ?? "",
            }}
            onSubmit={handleUpdateProfile}
            isLoading={
              updatingUsername ||
              updatingBio
            }
          />
        )}

        {profile && (
          <SettingsModal
            open={openSettingsModal}
            onClose={() => setOpenSettingsModal(false)}
            user={{
              username: profile.username,
              email: profile.email,
            }}
            onLogout={async () => {
              await logout();
              setOpenSettingsModal(false);
              router.replace("/login");
            }}
            onChangePassword={async (data) => {

              await changePassword(
                data.currentPassword,
                data.newPassword
              );

              await logout();

              router.replace("/login");

            }}
            isLoading={updatingPassword}
          />
        )}
      </main>
    </div>
  );
}