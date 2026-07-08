"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Star, ThumbsUp, MessageCircle, Edit3 } from "lucide-react";
import Link from "next/link";

const REVIEW_TABS = ["All Reviews", "My Reviews", "Following"];

const ALL_REVIEWS = [
  {
    id: 1,
    user: "danish",
    avatar: "D",
    avatarColor: "from-purple-500 to-pink-500",
    anime: "Demon Slayer: Infinity Castle",
    animeId: 2,
    animeImage: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
    rating: 10,
    text: "Absolute masterpiece! The animation by ufotable is on another level. The story, the emotions, everything was perfect.",
    helpful: 24,
    comments: 2,
    date: "2 days ago",
    isMine: true,
  },
  {
    id: 2,
    user: "anime_senpai",
    avatar: "A",
    avatarColor: "from-blue-500 to-cyan-500",
    anime: "Demon Slayer: Infinity Castle",
    animeId: 2,
    animeImage: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
    rating: 9,
    text: "The best Demon Slayer movie so far. The final battle was insane! ufotable continues to set the standard for anime animation.",
    helpful: 18,
    comments: 0,
    date: "5 days ago",
    isMine: false,
  },
  {
    id: 3,
    user: "shadow_hashira",
    avatar: "S",
    avatarColor: "from-orange-500 to-red-500",
    anime: "Demon Slayer: Infinity Castle",
    animeId: 2,
    animeImage: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
    rating: 8,
    text: "Great movie, but I felt the pacing could have been a bit better in the middle part. The final act absolutely delivers though.",
    helpful: 9,
    comments: 0,
    date: "1 week ago",
    isMine: false,
  },
  {
    id: 4,
    user: "miku_watcher",
    avatar: "M",
    avatarColor: "from-green-500 to-teal-500",
    anime: "Frieren: Beyond Journey's End",
    animeId: 8,
    animeImage: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg",
    rating: 10,
    text: "A beautifully crafted story about loss, time, and what it means to truly know someone. This series changed how I see anime.",
    helpful: 45,
    comments: 7,
    date: "2 weeks ago",
    isMine: false,
  },
];

const MY_REVIEWS = ALL_REVIEWS.filter((r) => r.isMine);

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState("All Reviews");
  const [helpfulClicked, setHelpfulClicked] = useState<Set<number>>(new Set());

  const toggleHelpful = (id: number) => {
    setHelpfulClicked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const reviews =
    activeTab === "My Reviews" ? MY_REVIEWS : ALL_REVIEWS;

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-[Poppins,sans-serif]">
      <Navbar />

      <main className="pt-20 pb-24 md:pb-10 px-4 md:px-6 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mt-6 mb-6">
          <h1 className="text-2xl font-bold">Reviews</h1>
          <Link
            href="/search"
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <Edit3 size={14} /> Write a Review
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-white/5 mb-6">
          {REVIEW_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? "text-white border-purple-500"
                  : "text-gray-500 border-transparent hover:text-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Reviews */}
        <div className="space-y-4">
          {reviews.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg mb-2">No reviews yet</p>
              <p className="text-gray-700 text-sm">Be the first to share your thoughts!</p>
            </div>
          )}
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-[#141929] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-colors"
            >
              {/* Anime row */}
              <Link href={`/anime/${review.animeId}`} className="flex items-center gap-3 mb-4 group">
                <img src={review.animeImage} alt="" className="w-10 h-14 object-cover rounded-lg" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Review for</p>
                  <p className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                    {review.anime}
                  </p>
                </div>
              </Link>

              {/* Review header */}
              <div className="flex items-start gap-3 mb-3">
                <div
                  className={`w-9 h-9 bg-gradient-to-br ${review.avatarColor} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {review.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">@{review.user}</p>
                    <div className="flex items-center gap-1">
                      {[...Array(10)].map((_, i) => (
                        <Star
                          key={i}
                          size={10}
                          className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-700"}
                        />
                      ))}
                      <span className="text-xs font-bold text-white ml-1">{review.rating}/10</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{review.date}</p>
                </div>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-4">{review.text}</p>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-3 border-t border-white/5">
                <button
                  onClick={() => toggleHelpful(review.id)}
                  className={`flex items-center gap-1.5 text-xs transition-colors ${
                    helpfulClicked.has(review.id) ? "text-purple-400" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <ThumbsUp size={13} className={helpfulClicked.has(review.id) ? "fill-current" : ""} />
                  Helpful ({review.helpful + (helpfulClicked.has(review.id) ? 1 : 0)})
                </button>
                <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors">
                  <MessageCircle size={13} />
                  {review.comments > 0 ? `${review.comments} Comments` : "Comment"}
                </button>
                {review.isMine && (
                  <button className="ml-auto flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 transition-colors">
                    <Edit3 size={13} /> Edit
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}