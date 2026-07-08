export interface UserProfile {
  id: number;
  username: string;
  email: string;
  bio: string;
  profileImage: string | null;
  createdAt: string;
}

export interface Character {
  id: number;
  name: string;
  image: string;
  role: string;
}

export interface RelatedAnime {
  id: number;
  title: string;
  coverImage: string;
  type: string;
}

export interface Episode {
  title: string;
  thumbnail: string;
  url: string;
  site: string;
}

export interface Anime {
  anilistId: number;
  title: string;
  description: string;
  coverImage: string;
  bannerImage: string;

  episodes: number;
  duration: number;

  averageRating: number;
  popularity: number;

  status: string;
  format: string;
  source: string;

  season: string;
  seasonYear: number;

  genres: string[];

  studios: string;

  trailerSite: string;
  trailerId: string;

  characters: Character[];
  related: RelatedAnime[];

  episodesList: Episode[];
}

export interface Watchlist {
  id: number;
  animeId: number;
  title: string;
  coverImage: string;
  episodes: number;
  averageRating: number;
  status: WatchStatus;
  watchedEpisodes: number;
}

export interface Rating {
  animeId: number;
  animeTitle: string;
  username: string;
  rating: number;
}

export interface RatingSummary {
  animeId: number;
  animeTitle: string;
  averageRating: number;
  totalRatings: number;
}

export interface Review {
  reviewId: number;
  username: string;
  content: string;
  likesCount: number;
  createdAt: string;
  containsSpoilers: boolean
}

export interface WatchlistData {
  animeId: number;
  status: string;
  watchedEpisodes: number;
}

export const WATCH_STATUS = {
  WATCHING: "WATCHING",
  COMPLETED: "COMPLETED",
  PLAN_TO_WATCH: "PLAN_TO_WATCH",
  DROPPED: "DROPPED",
  ON_HOLD: "ON_HOLD",
} as const;

export type WatchStatus =
  typeof WATCH_STATUS[keyof typeof WATCH_STATUS];

export interface WatchlistEntry {
  status: WatchStatus;
  watchedEpisodes: number;
}

export interface UserStats {
  animeWatched: number;
  episodesWatched: number;
  reviews: number;
  ratings: number;
  followers: number;
}

export interface UserReview {
  reviewId: number;
  animeId: number;
  animeTitle: string;
  animeImage: string;
  content: string;
  likesCount: number;
  createdAt: string;
  containsSpoilers: boolean;
}

export interface UserRating {
  animeId: number;
  animeTitle: string;
  coverImage: string;
  rating: number;
  username: string;
}