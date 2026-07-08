"use client";

import { useEffect, useState } from "react";
import { X, Minus, Plus, Check, Loader2 } from "lucide-react";
import { createPortal } from "react-dom";
import { useWatchlistStore } from "@/store/watchlistStore";
import { WatchlistEntry } from "@/types";

export type WatchStatus = "WATCHING" | "COMPLETED" | "PLAN_TO_WATCH" | "DROPPED" | "ON_HOLD";

interface WatchlistModalProps {
  open: boolean;
  onClose: () => void;
  anime: {
    id: number;
    title: string;
    image: string;
    totalEpisodes?: number;
    type?: string;
  };
  onSave?: (data: WatchlistEntry) => Promise<void>;
  initialData?: Partial<WatchlistEntry>;
}

const STATUSES: WatchStatus[] = [
  "WATCHING",
  "COMPLETED",
  "PLAN_TO_WATCH",
  "DROPPED",
  "ON_HOLD",
];


const STATUS_STYLES: Record<WatchStatus, { pill: string; active: string }> = {
  WATCHING: { pill: "border-purple-500/40 text-purple-400", active: "bg-purple-600 border-purple-600 text-white" },
  COMPLETED: { pill: "border-green-500/40 text-green-400", active: "bg-green-600 border-green-600 text-white" },
  PLAN_TO_WATCH: { pill: "border-blue-500/40 text-blue-400", active: "bg-blue-600 border-blue-600 text-white" },
  DROPPED: { pill: "border-red-500/40 text-red-400", active: "bg-red-600 border-red-600 text-white" },
  ON_HOLD: { pill: "border-yellow-500/40 text-yellow-400", active: "bg-yellow-600 border-yellow-600 text-white" },
};

export default function WatchlistModal({
  open,
  onClose,
  anime,
  onSave,
  initialData,
}: WatchlistModalProps) {
  const [status, setStatus] = useState<WatchStatus>(initialData?.status ?? "PLAN_TO_WATCH");
  const [episodes, setEpisodes] = useState(initialData?.watchedEpisodes ?? 0);
  const [saved, setSaved] = useState(false);

  const { isAdding } = useWatchlistStore();

  const total = anime.totalEpisodes ?? 0;
  const isMovie = anime.type === "Movie";
  const progress = total > 0 ? Math.round((episodes / total) * 100) : 0;

  // Auto-complete episodes when status = Completed
  // useEffect(() => {
  //   if (status === "COMPLETED" && total > 0) setEpisodes(total);
  //   if (status === "PLAN_TO_WATCH" || status === "DROPPED" || status === "ON_HOLD" || status === "WATCHING") setEpisodes(0);
  // }, [status, total]);

  const handleEpisodes = (delta: number) => {
    setEpisodes((prev) => Math.max(0, Math.min(total || 9999, prev + delta)));
  };

  const handleStatusChange = (newStatus: WatchStatus) => {
    setStatus(newStatus);

    switch (newStatus) {
      case "COMPLETED":
        setEpisodes(total);
        break;

      case "PLAN_TO_WATCH":
        setEpisodes(0);
        break;

      case "WATCHING":
      case "ON_HOLD":
      case "DROPPED":
        break;
    }
  };

  const handleSave = async () => {
    try {
      await onSave?.({
        status,
        watchedEpisodes: episodes,
      });

      setSaved(true);

      setTimeout(() => {
        setSaved(false);
        onClose();
      }, 800);

    } catch (err) {
      console.error(err);
    }
  };

  // Lock body scroll
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    if (open) {
      setStatus(initialData?.status ?? "PLAN_TO_WATCH");
      setEpisodes(initialData?.watchedEpisodes ?? 0);
      setSaved(false);
    }
  }, [open, initialData]);

  if (!open) return null;

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Add ${anime.title} to Watchlist`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-[#141929] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden font-[Poppins,sans-serif] animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center gap-4 p-5 border-b border-white/5">
          <img
            src={anime.image}
            alt={anime.title}
            className="w-14 h-20 object-cover rounded-xl flex-shrink-0 shadow-lg"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-purple-400 font-semibold uppercase tracking-widest mb-1">
              Add to Watchlist
            </p>
            <h2 className="text-white font-bold text-base leading-snug line-clamp-2">
              {anime.title}
            </h2>
            {anime.type && (
              <span className="inline-block mt-1.5 text-[10px] text-gray-500 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full">
                {anime.type}{total > 0 ? ` · ${total} EP` : ""}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors self-start"
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Status */}
          <div>
            <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2.5">
              Status
            </label>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((s) => {
                const isActive = status === s;
                const styles = STATUS_STYLES[s];
                return (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${isActive ? styles.active : `bg-transparent ${styles.pill} hover:bg-white/5`
                      }`}
                  >
                    {s.split("_").join(" ")}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Episodes Watched */}
          {!isMovie && (
            <div>
              <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-3">
                Episodes Watched
                {total > 0 && (
                  <span className="ml-2 normal-case text-gray-600 font-normal">
                    out of {total}
                  </span>
                )}
              </label>

              {/* Counter row */}
              <div className="flex items-center gap-3 bg-[#0B0F1A]/60 border border-white/5 rounded-xl p-4">
                <button
                  onClick={() => handleEpisodes(-1)}
                  disabled={episodes <= 0}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-gray-300 transition-colors disabled:opacity-25 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <Minus size={14} />
                </button>

                <div className="flex-1 flex items-center justify-center gap-2">
                  <input
                    type="number"
                    min={0}
                    max={total || undefined}
                    value={episodes}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!isNaN(val)) {
                        setEpisodes(Math.max(0, Math.min(total || 9999, val)));
                      }
                    }}
                    className="w-16 bg-transparent text-white text-2xl font-bold text-center focus:outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  {total > 0 && (
                    <span className="text-gray-600 text-sm">/ {total}</span>
                  )}
                </div>

                <button
                  onClick={() => handleEpisodes(1)}
                  disabled={total > 0 && episodes >= total}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-gray-300 transition-colors disabled:opacity-25 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Progress bar */}
              {total > 0 && (
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-gray-600">
                      {progress === 100 ? "Finished! 🎉" : `${progress}% watched`}
                    </span>
                    {episodes > 0 && episodes < total && (
                      <span className="text-[10px] text-gray-700">
                        {total - episodes} ep{total - episodes !== 1 ? "s" : ""} left
                      </span>
                    )}
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${progress === 100
                        ? "bg-gradient-to-r from-green-500 to-green-400"
                        : "bg-gradient-to-r from-purple-600 to-purple-400"
                        }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm text-gray-400 hover:text-white font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${saved
                ? "bg-green-600 text-white scale-[0.98]"
                : "bg-purple-600 hover:bg-purple-700 text-white hover:scale-[1.01]"
                }`}
            >
              {saved ? (
                <>
                  <Check size={15} /> Saved!
                </>
              ) : (
                isAdding ? <Loader2 className="size-5 animate-spin" /> : "Save to Watchlist"
              )}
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