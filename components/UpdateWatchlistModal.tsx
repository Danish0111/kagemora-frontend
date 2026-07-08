"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  X, Minus, Plus, Check, Star, Calendar,
  Tv, ChevronDown,
  Loader2,
} from "lucide-react";

import { WatchlistEntry, WatchStatus } from "@/types";
import { useWatchlistStore } from "@/store/watchlistStore";

interface UpdateWatchlistModalProps {
  open: boolean;
  onClose: () => void;
  anime: {
    id: number;
    title: string;
    image: string;
    type?: string;
    totalEpisodes?: number;
  };
  initialData?: Partial<WatchlistEntry>;
  onSave?: (data: WatchlistEntry) => Promise<void>;
  onRemove?: () => Promise<void>;
}


// ─── constants ────────────────────────────────────────────────────────────────

const STATUSES: {
  value: WatchStatus;
  label: string;
  color: string;
  bg: string;
  dot: string;
}[] = [
    {
      value: "WATCHING",
      label: "Watching",
      color: "text-purple-400",
      bg: "bg-purple-600",
      dot: "bg-purple-400",
    },
    {
      value: "COMPLETED",
      label: "Completed",
      color: "text-green-400",
      bg: "bg-green-600",
      dot: "bg-green-400",
    },
    {
      value: "PLAN_TO_WATCH",
      label: "Plan to Watch",
      color: "text-blue-400",
      bg: "bg-blue-600",
      dot: "bg-blue-400",
    },
    {
      value: "ON_HOLD",
      label: "On Hold",
      color: "text-yellow-400",
      bg: "bg-yellow-600",
      dot: "bg-yellow-400",
    },
    {
      value: "DROPPED",
      label: "Dropped",
      color: "text-red-400",
      bg: "bg-red-600",
      dot: "bg-red-400",
    },
  ];

// ─── component ────────────────────────────────────────────────────────────────

export default function UpdateWatchlistModal({
  open,
  onClose,
  anime,
  initialData,
  onSave,
  onRemove,
}: UpdateWatchlistModalProps) {
  const [status, setStatus] = useState<WatchStatus>(initialData?.status ?? "PLAN_TO_WATCH");
  const [episodes, setEpisodes] = useState(initialData?.watchedEpisodes ?? 0);
  const [hoverScore, setHoverScore] = useState(0);
  const [statusOpen, setStatusOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);

  const { isUpdating, isRemoving } = useWatchlistStore();

  const total = anime.totalEpisodes ?? 0;
  const isMovie = anime.type === "Movie";
  const progress =
    total > 0
      ? Math.min(
        100,
        Math.round((episodes / total) * 100)
      )
      : 0;
  const activeStatus = STATUSES.find((s) => s.value === status) ?? STATUSES[0];

  console.log(status);

  const clampEp = (v: number) => Math.max(0, Math.min(total || 99999, v));

  // body scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // esc to close
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    setStatus(initialData?.status ?? "PLAN_TO_WATCH");
    setEpisodes(initialData?.watchedEpisodes ?? 0);
    setConfirmRemove(false);
    setSaved(false);
  }, [open]);

  // useEffect(() => {
  //   if (status === "COMPLETED" && total > 0) setEpisodes(total);
  //   if (status === "PLAN_TO_WATCH" || status === "DROPPED" || status === "ON_HOLD" || status === "WATCHING") setEpisodes(0);
  // }, [status, total]);

  const handleStatusChange = (newStatus: WatchStatus) => {
    setStatus(newStatus);

    switch (newStatus) {
      case "COMPLETED":
        if (total > 0) {
          setEpisodes(total);
        }
        break;

      case "PLAN_TO_WATCH":
        setEpisodes(0);
        break;

      case "WATCHING":
      case "ON_HOLD":
      case "DROPPED":
        // keep existing progress
        break;
    }
  };

  const updateEpisodes = (next: number) => {
    next = clampEp(next);

    setEpisodes(next);

    if (total > 0) {
      if (next === total) {
        setStatus("COMPLETED");
      } else if (next > 0 && status === "PLAN_TO_WATCH") {
        setStatus("WATCHING");
      } else if (
        status === "COMPLETED" &&
        next < total
      ) {
        setStatus("WATCHING");
      }
    }
  };

  const hasChanges =
    status !== initialData?.status ||
    episodes !== initialData?.watchedEpisodes;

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
      }, 850);

    } catch (err) {
      console.error(err);
    }
  };

  if (!open) return null;

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* sheet */}
      <div className="relative w-full sm:max-w-lg bg-[#141929] border border-white/10 rounded-t-3xl sm:rounded-2xl shadow-2xl shadow-black/70 overflow-hidden font-[Poppins,sans-serif]">

        {/* ── drag handle (mobile) ── */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1 bg-white/10 rounded-full" />
        </div>

        {/* ── header ── */}
        <div className="flex items-center gap-4 px-5 pt-4 pb-4 border-b border-white/5">
          <img
            src={anime.image}
            alt={anime.title}
            className="w-12 h-16 object-cover rounded-xl flex-shrink-0 shadow-lg ring-1 ring-white/10"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-0.5">
              Edit List Entry
            </p>
            <h2 className="text-white font-bold text-sm leading-snug line-clamp-2">
              {anime.title}
            </h2>
            <div className="flex items-center gap-2 mt-1.5">
              {anime.type && (
                <span className="text-[10px] text-gray-600 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full">
                  {anime.type}
                </span>
              )}
              {total > 0 && (
                <span className="text-[10px] text-gray-600 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Tv size={9} /> {total} EP
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-500 hover:text-white transition-colors self-start flex-shrink-0"
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">

          {/* ── STATUS ── */}
          <div>
            <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2.5">
              Status
            </label>
            <div className="relative">
              <button
                onClick={() => setStatusOpen(!statusOpen)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all ${activeStatus.bg}/10 border-current/20`}
                style={{ color: "inherit" }}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${activeStatus.dot}`} />
                  <span className={`text-sm font-semibold ${activeStatus.color}`}>
                    {activeStatus.label}
                  </span>
                </div>
                <ChevronDown
                  size={14}
                  className={`text-gray-500 transition-transform ${statusOpen ? "rotate-180" : ""}`}
                />
              </button>

              {statusOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-[#1a2235] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-10">
                  {STATUSES.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => { handleStatusChange(s.value); setStatusOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left ${status === s.value ? "bg-white/5" : ""
                        }`}
                    >
                      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s.dot}`} />
                      <span className={`text-sm font-medium ${s.color}`}>{s.label}</span>
                      {status === s.value && (
                        <Check size={12} className={`ml-auto ${s.color}`} />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── EPISODES ── */}
          {!isMovie && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Episodes Watched
                </label>
                {total > 0 && (
                  <span className={`text-[10px] font-semibold ${progress === 100 ? "text-green-400" : "text-gray-600"
                    }`}>
                    {progress === 100 ? "Completed ✓" : `${progress}%`}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateEpisodes(episodes - 1)}
                  disabled={episodes <= 0}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-gray-300 transition-colors disabled:opacity-20 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <Minus size={15} />
                </button>

                <div className="flex-1 flex items-center justify-center bg-[#0B0F1A]/60 border border-white/5 rounded-xl h-10 gap-1.5">
                  <input
                    type="number"
                    min={0}
                    max={total || undefined}
                    value={episodes}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!isNaN(v)) updateEpisodes(v);
                    }}
                    className="w-14 bg-transparent text-white text-lg font-bold text-center focus:outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  {total > 0 && (
                    <span className="text-gray-600 text-sm">/ {total}</span>
                  )}
                </div>

                <button
                  onClick={() => updateEpisodes(episodes + 1)}
                  disabled={total > 0 && episodes >= total}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-gray-300 transition-colors disabled:opacity-20 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <Plus size={15} />
                </button>
              </div>

              {total > 0 && (
                <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${progress === 100
                      ? "bg-gradient-to-r from-green-500 to-green-400"
                      : "bg-gradient-to-r from-purple-600 to-purple-400"
                      }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>
          )}

          {/* ── DATES ── */}
          {/* <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                Start Date
              </label>
              <div className="relative">
                <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-[#0B0F1A]/60 border border-white/5 rounded-xl pl-8 pr-3 py-2.5 text-white text-xs focus:outline-none focus:border-purple-500/40 transition-colors [color-scheme:dark]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                Finish Date
              </label>
              <div className="relative">
                <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                <input
                  type="date"
                  value={finishDate}
                  onChange={(e) => setFinishDate(e.target.value)}
                  className="w-full bg-[#0B0F1A]/60 border border-white/5 rounded-xl pl-8 pr-3 py-2.5 text-white text-xs focus:outline-none focus:border-purple-500/40 transition-colors [color-scheme:dark]"
                />
              </div>
            </div>
          </div> */}

          {/* ── ACTIONS ── */}
          <div className="pt-1 space-y-2">
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm text-gray-400 hover:text-white font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={!hasChanges || isUpdating}
                onClick={handleSave}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${saved
                  ? "bg-green-600 text-white scale-[0.98]"
                  : "bg-purple-600 hover:bg-purple-700 text-white hover:scale-[1.01]"
                  }`}
              >
                {saved ? <><Check size={15} /> Saved!</> : isUpdating ? <Loader2 className="size-5 animate-spin" /> : "Update Entry"}
              </button>
            </div>

            {/* Remove from list */}
            {onRemove && (
              confirmRemove ? (
                <div className="flex items-center gap-2 bg-red-900/20 border border-red-500/20 rounded-xl p-3">
                  <p className="text-red-400 text-xs flex-1">Remove from your list?</p>
                  <button
                    onClick={async () => {
                      await onRemove?.();
                      onClose();
                    }}
                    disabled={isRemoving}
                    className="px-3 py-1.5 bg-red-600 hover:bg-red-700 rounded-lg text-xs text-white font-medium transition-colors"
                  >
                    {isRemoving ? <Loader2 className="size-4 animate-spin w-11" /> : "Remove"}
                  </button>
                  <button
                    onClick={() => setConfirmRemove(false)}
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs text-gray-400 transition-colors"
                  >
                    Keep
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmRemove(true)}
                  className="w-full py-2 text-xs text-red-500/60 hover:text-red-400 transition-colors"
                >
                  Remove from list
                </button>
              )
            )}
          </div>

        </div>
      </div>
    </div>
  );

  return typeof window !== "undefined"
    ? createPortal(modal, document.body)
    : null;
}