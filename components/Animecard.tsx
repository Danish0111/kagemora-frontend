import Link from "next/link";
import { Bookmark, Star } from "lucide-react";

interface AnimeCardProps {
  id: string | number;
  title: string;
  image: string;
  rating?: number;
  type?: string;
  episodes?: number;
  status?: "watching" | "completed" | "plan" | "dropped";

  showBookmark?: boolean;
  inWatchlist?: boolean;
  onBookmarkClick?: () => void;

  size?: "sm" | "md" | "lg";
}

const STATUS_COLORS: Record<string, string> = {
  watching: "bg-purple-600",
  completed: "bg-green-600",
  plan: "bg-blue-600",
  dropped: "bg-red-600",
};

export default function AnimeCard({
  id,
  title,
  image,
  rating,
  type,
  episodes,
  status,
  showBookmark = false,
  inWatchlist = false,
  onBookmarkClick,
  size = "md",
}: AnimeCardProps) {
  const sizeClasses = {
    sm: "w-28",
    md: "w-36",
    lg: "w-44",
  };

  const imgClasses = {
    sm: "h-40",
    md: "h-52",
    lg: "h-64",
  };

  return (
    <Link href={`/anime/${id}`} className={`${sizeClasses[size]} flex-shrink-0 group`}>
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={image}
          alt={title}
          className={`w-full ${imgClasses[size]} object-cover transition-transform duration-300 group-hover:scale-105`}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Bookmark */}
        {showBookmark && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onBookmarkClick?.();
            }}
            className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all
      ${inWatchlist
                ? "bg-purple-600 text-white opacity-100 shadow-lg"
                : "bg-black/60 text-white opacity-0 group-hover:opacity-100 hover:bg-purple-600"
              }`}
          >
            <Bookmark
              size={14}
              className={inWatchlist ? "fill-white" : ""}
            />
          </button>
        )}

        {/* Status badge */}
        {status && (
          <div
            className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white ${STATUS_COLORS[status]}`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </div>
        )}

        {/* Rating */}
        {rating !== undefined && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/70 rounded-full px-2 py-0.5">
            <Star size={10} className="text-yellow-400 fill-yellow-400" />
            <span className="text-white text-[11px] font-semibold">{(rating / 10).toFixed(1)}</span>
          </div>
        )}
      </div>
      <div className="mt-2 px-0.5">
        <p className="text-white text-xs font-medium leading-tight line-clamp-2">{title}</p>
        {(type || episodes) && (
          <p className="text-gray-500 text-[10px] mt-0.5">
            {type}{episodes ? ` · ${episodes} EP` : ""}
          </p>
        )}
      </div>
    </Link>
  );
}