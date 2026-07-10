"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Star, Bookmark, Play, ChevronRight, ThumbsUp, MessageCircle, Loader2, User } from "lucide-react";
import AnimeCard from "@/components/Animecard";
import { useAnimeStore } from "@/store/animeStore";
import { useParams } from "next/navigation";
import WatchlistModal from "@/components/WatchlistModal";
import RateModal from "@/components/RateModal";
import ReviewModal from "@/components/ReviewModal";
import UpdateProgressModal from "@/components/UpdateWatchlistModal";
import { useWatchlistStore } from "@/store/watchlistStore";
import { WatchlistData, WatchlistEntry, WatchStatus } from "@/types";
import TrailerModal from "@/components/TrailerModal";
import { useRatingStore } from "@/store/ratingStore";
import { useAuthStore } from "@/store/authStore";
import UpdateWatchlistModal from "@/components/UpdateWatchlistModal";
import { useReviewStore } from "@/store/reviewStore";
import UpdateReviewModal from "@/components/UpdateReviewModal";
import { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {

  const { id } = await params;

  const res = await fetch(
    `https://kagemora-backend.onrender.com/api/animes/${id}`
  );

  const anime = await res.json();

  return {
    title: anime.data.title,
    description: anime.data.description?.slice(0, 160),
    openGraph: {
      title: anime.data.title,
      description: anime.data.description?.slice(0, 160),
      images: [anime.data.coverImage],
    },
  };
}

const TABS = ["Overview", "Episodes", "Characters", "Reviews", "Recommendations"];

export default function AnimeDetailPage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [inWatchlist, setInWatchlist] = useState(false);
  const [openTrailer, setOpenTrailer] = useState(false);
  const [openWatchlistModal, setOpenWatchlistModal] = useState(false);
  const [openRateModal, setOpenRateModal] = useState(false);
  const [openReviewModal, setOpenReviewModal] = useState(false);
  const [isRated, setIsRated] = useState(false);
  const [openUpdateReviewModal, setOpenUpdateReviewModal] = useState(false);

  const { getAnimeById, selectedAnime, reviews, getReviews, ratingSummary, getRatingSummary, loading } = useAnimeStore();
  const { addToWatchlist, getWatchlistAnime, fetchWatchlist, watchlist, updateWatchlist, deleteWatchlist } = useWatchlistStore();
  const { rateAnime } = useRatingStore();
  const { getRatings, ratings } = useAnimeStore();
  const { addReview, updateReview, deleteReview } = useReviewStore();
  const { user } = useAuthStore();
  const params = useParams();

  const userReview = reviews.find(
    (review) => review.username === user?.username
  );

  const hasReviewed = !!userReview;

  useEffect(() => {
    if (params.id) {
      getAnimeById(Number(params.id));
      getRatingSummary(Number(params.id));
      getReviews(Number(params.id));
    }
  }, [params.id]);

  useEffect(() => {
    fetchWatchlist();
  }, []);

  useEffect(() => {
    const inWatchlist = watchlist.some(
      (item) => item.animeId === selectedAnime?.anilistId
    );

    setInWatchlist(inWatchlist);
  }, [watchlist, selectedAnime]);

  useEffect(() => {
    if (!selectedAnime) return;

    getRatings(selectedAnime.anilistId);
  }, [selectedAnime]);

  useEffect(() => {
    if (!user) return;

    const alreadyRated = ratings.some(
      (item) => item.username === user.username
    );

    setIsRated(alreadyRated);
  }, [ratings, user]);

  if (!selectedAnime || loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="size-8 animate-spin" />
      </div>
    );
  }

  const handleAddToWatchlist = async (data: WatchlistEntry) => {
    try {
      await addToWatchlist({
        animeId: selectedAnime.anilistId,
        status: data.status,
        watchedEpisodes: data.watchedEpisodes,
      });

      setInWatchlist(true);

      setOpenWatchlistModal(false)

    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitRating = async (rating: number) => {
    try {
      await rateAnime({
        animeId: selectedAnime.anilistId,
        rating,
      });

      await getRatings(selectedAnime.anilistId);
      setIsRated(true);

    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveWatchlist = async () => {
    if (!watchlistItem) return;

    await deleteWatchlist(watchlistItem.id);

    setInWatchlist(false);
    setOpenWatchlistModal(false);
  };

  const watchlistItem = watchlist.find(
    item => item.animeId === selectedAnime.anilistId
  );

  const handleUpdateWatchlist = async (data: WatchlistEntry) => {
    if (!watchlistItem) return;

    await updateWatchlist(
      watchlistItem.id,
      {
        status: data.status,
        watchedEpisodes: data.watchedEpisodes,
      }
    );

    setOpenWatchlistModal(false);
  };

  const handleSubmitReview = async (
    data: {
      review: string;
      containsSpoilers: boolean;
    }
  ) => {
    await addReview(
      selectedAnime.anilistId,
      data.review,
      data.containsSpoilers
    );

    await getReviews(selectedAnime.anilistId);
  };

  const handleUpdateReview = async (
    data: {
      review: string;
      containsSpoilers: boolean;
    }
  ) => {
    if (!userReview) return;

    await updateReview(
      userReview.reviewId,
      selectedAnime.anilistId,
      data.review,
      data.containsSpoilers
    );

    await getReviews(selectedAnime.anilistId);

    setOpenUpdateReviewModal(false);
  };

  const handleDeleteReview = async () => {
    if (!userReview) return;

    await deleteReview(userReview.reviewId);

    await getReviews(selectedAnime.anilistId);

    setOpenUpdateReviewModal(false);
  };

  console.log("userReview", userReview);
  console.log("containsSpoilers", userReview?.containsSpoilers);

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-[Poppins,sans-serif]">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={selectedAnime.bannerImage}
          alt=""
          className="w-full h-full object-cover object-top blur-sm scale-110 opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-[#0B0F1A]/60 to-transparent" />
      </div>

      <main className="px-4 md:px-6 max-w-7xl mx-auto -mt-48 relative pb-24 md:pb-10">
        {/* Anime Info Row */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <div className="w-36 md:w-44 rounded-2xl overflow-hidden ring-2 ring-purple-500/30 shadow-2xl shadow-purple-900/30">
              <img src={selectedAnime.coverImage} alt={selectedAnime.title} className="w-full h-full object-cover" />
            </div>
            {/* Play trailer button */}
            <button
              onClick={() => setOpenTrailer(true)}
              disabled={!selectedAnime.trailerId}
              className="mt-3 w-full flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs text-gray-300 transition-colors disabled:opacity-50"
            >
              <Play size={13} className="fill-current" />
              {selectedAnime.trailerId
                ? "Play Trailer"
                : "Trailer Unavailable"}
            </button>
          </div>

          {/* Details */}
          <div className="flex-1 pt-4 md:pt-16">
            <div className="flex flex-wrap gap-2 mb-3">
              {selectedAnime.genres?.map((g) => (
                <span key={g} className="px-2.5 py-0.5 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">
                  {g}
                </span>
              ))}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-2">{selectedAnime.title}</h1>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1.5">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <span className="text-yellow-400 font-bold text-lg">{selectedAnime.averageRating / 10}</span>
                <span className="text-gray-600 text-sm">({ratingSummary?.totalRatings.toLocaleString()})</span>
              </div>
              <span className="text-gray-600 font-bold">·</span>
              <span className="text-gray-400 text-sm">{selectedAnime.seasonYear}</span>
              <span className="text-gray-600 font-bold">·</span>
              <span className="text-gray-400 text-sm">{selectedAnime.format}</span>
              <span className="text-gray-600 font-bold">·</span>
              <span className="text-gray-400 text-sm">{selectedAnime.duration} min/ep</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6 flex-wrap">
              <button
                onClick={() => setOpenWatchlistModal(true)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${inWatchlist
                  ? "bg-purple-600/20 border border-purple-500 text-purple-400"
                  : "bg-white/5 border border-white/10 text-gray-300 hover:border-white/30"
                  }`}
              >
                <Bookmark size={15} className={inWatchlist ? "fill-current" : ""} />
                {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
              </button>

              <button
                onClick={() => setOpenRateModal(true)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${isRated
                  ? "bg-green-600/20 border border-green-500/40 text-green-400 hover:bg-green-600/30"
                  : "bg-white/5 border border-white/10 text-gray-300 hover:border-white/30"
                  }`}
              >
                {isRated ? (
                  <span className="flex items-center gap-2">
                    <Star size={14} className="fill-current" />
                    Rated
                  </span>
                ) : (
                  "Rate"
                )}
              </button>

              {hasReviewed ? (
                <button className="px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 text-blue-400 hover:bg-blue-600/30 transition-all" onClick={() => setOpenUpdateReviewModal(true)}>
                  Edit Review
                </button>
              ) : (

                <button
                  onClick={() => setOpenReviewModal(true)}
                  className="px-5 py-2.5 bg-purple-600 rounded-xl hover:bg-purple-700 transition-all"
                >
                  Write Review
                </button>
              )}
            </div>
          </div>

          {/* Metadata Card */}
          <div className="md:w-56 flex-shrink-0 bg-[#141929] border border-white/5 rounded-2xl p-4 h-fit">
            {[
              ["Status", selectedAnime.status],
              ["Season", `${selectedAnime.season} ${selectedAnime.seasonYear}`],
              ["Studio", selectedAnime.studios],
              ["Source", selectedAnime.source],
              ["Format", selectedAnime.format],
              // ["Rating", selectedAnime.format],
            ].map(([k, v]) => (
              <div key={k} className="mb-3 last:mb-0">
                <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-0.5">{k}</p>
                <p className="text-sm text-gray-300">{v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-white/5 mb-8 overflow-x-auto scrollbar-hide">
          {TABS.map((tab) => (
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
        {activeTab === "Overview" && (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Synopsis</h3>
              <p className="text-gray-300 leading-relaxed">{selectedAnime.description?.replace(/<[^>]*>/g, "")}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Related Anime</h3>
              <div className="flex flex-col gap-3">
                {selectedAnime.related.map((r) => (
                  <div key={r.id} className="flex items-center gap-3 bg-[#141929] rounded-xl p-2 hover:bg-[#1a2235] transition-colors cursor-pointer">
                    <img src={r.coverImage} alt={r.title} className="w-12 h-16 object-cover rounded-lg" />
                    <div>
                      <p className="text-sm text-white font-medium line-clamp-2">{r.title}</p>
                      <p className="text-xs text-gray-600">{r.type}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star size={10} className="text-yellow-400 fill-yellow-400" />
                        {/* <span className="text-xs text-gray-400">{r.rating}</span> */}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "Characters" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {selectedAnime.characters.map((c) => (
              <div key={c.name} className="bg-[#141929] rounded-2xl p-4 text-center hover:bg-[#1a2235] transition-colors">
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-3 ring-2 ring-purple-500/30">
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-sm text-white font-medium">{c.name}</p>
                <p className="text-xs text-gray-600 mt-0.5">{c.role}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Reviews" && (
          <div className="space-y-4 max-w-2xl">
            {reviews.length === 0 ?
              <div className="text-center py-10">
                <p className="text-gray-400">
                  No reviews yet
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  Be the first to review this anime.
                </p>
              </div>

              : reviews.map((r, i) => (
                <div key={i} className="bg-[#141929] border border-white/5 rounded-2xl p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {/* {r.avatar} */}
                      <User className="size-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-white">{r.username}</p>
                        <div className="flex items-center gap-1">
                          <Star size={12} className="text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-bold text-white">10/10</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600">
                        {new Date(r.createdAt).toLocaleString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-3">{r.content}</p>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors">
                      <ThumbsUp size={12} /> Helpful ({r.likesCount})
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors">
                      <MessageCircle size={12} /> Reply
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {activeTab === "Episodes" && (
          <div className="max-w-2xl space-y-2">
            {selectedAnime.episodesList?.map((ep, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-[#141929] border border-white/5 rounded-xl p-4"
              >
                <img
                  src={ep.thumbnail}
                  alt={ep.title}
                  className="w-24 h-14 rounded object-cover"
                />

                <div className="flex-1">
                  <p className="text-sm text-white font-medium">
                    {ep.title}
                  </p>

                  <p className="text-xs text-gray-500">
                    {ep.site}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Recommendations" && (
          <div className="flex gap-4 flex-wrap">
            {selectedAnime.related.map((anime) => (
              <AnimeCard key={anime.id}
                id={anime.id}
                title={anime.title}
                image={anime.coverImage}
                type={anime.type} showBookmark size="lg" />
            ))}
          </div>
        )}
      </main>

      {!inWatchlist && (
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

      {inWatchlist && (
        < UpdateWatchlistModal
          open={openWatchlistModal}
          onClose={() => setOpenWatchlistModal(false)}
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

      <RateModal
        open={openRateModal}
        onClose={() => setOpenRateModal(false)}
        anime={{
          title: selectedAnime.title,
          image: selectedAnime.coverImage,
        }}
        initialRating={
          ratings.find(
            (item) => item.username === user?.username
          )?.rating ?? 0
        }
        onSubmit={handleSubmitRating}
      />

      <ReviewModal
        open={openReviewModal}
        onClose={() => setOpenReviewModal(false)}
        anime={{
          title: selectedAnime.title,
          image: selectedAnime.coverImage,
          type: selectedAnime.format,
        }}
        onSubmit={handleSubmitReview}
      />

      <TrailerModal
        open={openTrailer}
        onClose={() => setOpenTrailer(false)}
        trailerId={selectedAnime.trailerId}
        title={selectedAnime.title}
      />

      <UpdateReviewModal
        open={openUpdateReviewModal}
        onClose={() => setOpenUpdateReviewModal(false)}
        anime={{
          title: selectedAnime.title,
          image: selectedAnime.coverImage,
          type: selectedAnime.format,
        }}
        initialData={{
          review: userReview?.content ?? "",
          containsSpoilers: userReview?.containsSpoilers ?? false,
        }}
        onSubmit={handleUpdateReview}
        onDelete={handleDeleteReview}
      />
    </div>
  );
}