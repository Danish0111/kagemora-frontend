"use client";

import { useEffect, useState } from "react";
import { X, Star, Check, Loader2 } from "lucide-react";
import { createPortal } from "react-dom";
import { useRatingStore } from "@/store/ratingStore";

interface RateModalProps {
  open: boolean;
  onClose: () => void;
  anime: {
    title: string;
    image: string;
  };
  initialRating?: number;
  onSubmit?: (rating: number) => Promise<void>;
}

const RATING_LABELS: Record<number, { label: string; color: string }> = {
  1: { label: "Appalling", color: "text-red-500" },
  2: { label: "Horrible", color: "text-red-400" },
  3: { label: "Very Bad", color: "text-orange-500" },
  4: { label: "Bad", color: "text-orange-400" },
  5: { label: "Average", color: "text-yellow-500" },
  6: { label: "Fine", color: "text-yellow-400" },
  7: { label: "Good", color: "text-lime-400" },
  8: { label: "Very Good", color: "text-green-400" },
  9: { label: "Great", color: "text-emerald-400" },
  10: { label: "Masterpiece", color: "text-purple-400" },
};

export default function RateModal({
  open,
  onClose,
  anime,
  initialRating = 0,
  onSubmit,
}: RateModalProps) {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);
  const [saved, setSaved] = useState(false);

  const { isRating } = useRatingStore();

  const displayRating = hoverRating || rating;

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    setRating(initialRating);
  }, [initialRating, open]);

  const handleSubmit = async () => {
    if (!rating) return;
    try {
      await onSubmit?.(rating);

      setSaved(true);

      setTimeout(() => {
        setSaved(false);
        onClose();
      }, 800);

    } catch (error) {
      console.error(error);
    }
  };

  if (!open) return null;

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-sm bg-[#141929] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden font-[Poppins,sans-serif]">
        {/* Header */}
        <div className="flex items-start gap-4 p-5 border-b border-white/5">
          <img
            src={anime.image}
            alt={anime.title}
            className="w-14 h-20 object-cover rounded-xl flex-shrink-0 shadow-lg"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-yellow-400 font-semibold uppercase tracking-widest mb-1">
              Rate Anime
            </p>
            <h2 className="text-white font-bold text-sm leading-snug line-clamp-3">
              {anime.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <X size={13} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Stars */}
          <div className="text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3">
              Your Rating
            </p>
            <div className="flex justify-center gap-1 mb-2">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((s) => (
                <button
                  key={s}
                  onMouseEnter={() => setHoverRating(s)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(rating === s ? 0 : s)}
                  className="transition-transform hover:scale-125"
                >
                  <Star
                    size={26}
                    className={`transition-all ${s <= displayRating
                        ? "text-yellow-400 fill-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.5)]"
                        : "text-white/10"
                      }`}
                  />
                </button>
              ))}
            </div>

            {/* Rating display */}
            <div className="h-8 flex items-center justify-center">
              {displayRating > 0 ? (
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">{displayRating}</span>
                  <span className="text-gray-600 text-sm">/ 10</span>
                  <span className={`ml-2 text-sm font-medium ${RATING_LABELS[displayRating]?.color}`}>
                    — {RATING_LABELS[displayRating]?.label}
                  </span>
                </div>
              ) : (
                <span className="text-gray-700 text-sm">Select a rating</span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm text-gray-400 hover:text-white font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!rating}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed ${saved
                  ? "bg-green-600 text-white"
                  : "bg-yellow-500 hover:bg-yellow-400 text-black hover:scale-[1.01]"
                }`}
            >
              {saved ? <><Check size={15} /> Rated!</> : isRating ? <Loader2 className="size-5 animate-spin" /> : "Submit Rating"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof window !== "undefined"
    ? createPortal(modal, document.body)
    : null;
}