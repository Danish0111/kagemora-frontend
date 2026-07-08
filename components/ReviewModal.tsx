"use client";

import { useEffect, useState } from "react";
import { X, Star, Check, AlertCircle, Loader2 } from "lucide-react";
import { createPortal } from "react-dom";
import { useReviewStore } from "@/store/reviewStore";

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
  anime: {
    title: string;
    image: string;
    type?: string;
  };
  onSubmit?: (data: {
    review: string;
    containsSpoilers: boolean;
  }) => Promise<void>;
}

const MIN_CHARS = 100;

export default function ReviewModal({
  open,
  onClose,
  anime,
  onSubmit,
}: ReviewModalProps) {
  const [review, setReview] = useState("");
  const [spoilers, setSpoilers] = useState(false);
  const [saved, setSaved] = useState(false);
  const [touched, setTouched] = useState(false);

  const charCount = review.trim().length;
  const remaining = MIN_CHARS - charCount;

  const { isAddingReview } = useReviewStore();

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

  const handleSubmit = async () => {
    setTouched(true);

    try {
      await onSubmit?.({
        review: review.trim(),
        containsSpoilers: spoilers,
      });

      setSaved(true);

      setTimeout(() => {
        setSaved(false);
        onClose();
      }, 900);

    } catch (err) {
      console.error(err);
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

      <div className="relative w-full max-w-lg bg-[#141929] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden font-[Poppins,sans-serif]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <div>
            <h2 className="text-white font-bold text-base">Write a Review</h2>
            <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">{anime.title}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Anime row */}
          <div className="flex items-center gap-3 bg-[#0B0F1A]/60 border border-white/5 rounded-xl p-3">
            <img
              src={anime.image}
              alt={anime.title}
              className="w-10 h-14 object-cover rounded-lg flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold line-clamp-1">{anime.title}</p>
              {anime.type && <p className="text-gray-600 text-xs">{anime.type}</p>}
            </div>
          </div>

          {/* Review text */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-[10px] text-gray-500 uppercase tracking-widest">
                Your Review
              </label>
              <span
                className={`text-[10px] ${charCount >= MIN_CHARS ? "text-green-500" : "text-gray-600"
                  }`}
              >
                {charCount >= MIN_CHARS
                  ? `${charCount} chars ✓`
                  : `${remaining} more chars needed`}
              </span>
            </div>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Incredible movie with breathtaking animation and amazing storytelling. The final battle was worth the wait!"
              rows={5}
              className={`w-full bg-[#0B0F1A] border rounded-xl px-4 py-3 text-white placeholder-gray-700 text-sm resize-none focus:outline-none transition-colors leading-relaxed ${touched && charCount < MIN_CHARS && charCount > 0
                ? "border-red-500/40 focus:border-red-500/60"
                : "border-white/5 focus:border-purple-500/40"
                }`}
            />
            {touched && charCount > 0 && charCount < MIN_CHARS && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle size={11} /> Review must be at least {MIN_CHARS} characters
              </p>
            )}
            {touched && charCount === 0 && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle size={11} /> Please write a review
              </p>
            )}
          </div>

          {/* Spoiler toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSpoilers(!spoilers)}
              className={`w-9 h-5 rounded-full relative transition-colors flex-shrink-0 ${spoilers ? "bg-purple-600" : "bg-white/10"
                }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${spoilers ? "left-[18px]" : "left-0.5"
                  }`}
              />
            </button>
            <p className="text-sm text-gray-400">
              Contains spoilers
              <span className="block text-[10px] text-gray-600 mt-0">
                Your review will have a spoiler warning
              </span>
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm text-gray-400 hover:text-white font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${saved
                ? "bg-green-600 text-white"
                : "bg-purple-600 hover:bg-purple-700 text-white hover:scale-[1.01]"
                } ${touched ? "opacity-70" : ""}`}
            >
              {saved ? <><Check size={15} /> Posted!</> : isAddingReview ? <Loader2 className="size-5 animate-spin" /> : "Post Review"}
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