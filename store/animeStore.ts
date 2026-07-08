import { create } from "zustand";
import api from "@/lib/axios";
import {
  Anime,
  Review,
  Rating,
  RatingSummary,
} from "@/types";

interface AnimeStore {
  animeList: Anime[];
  selectedAnime: Anime | null;

  reviews: Review[];
  ratings: Rating[];

  ratingSummary:
  RatingSummary | null;

  trendingAnime: Anime[];

  popularAnime: Anime[];

  topRatedAnime: Anime[];

  searchAnime: (
    query?: string,
    sort?: string,
    format?: string,
    genres?: string[]
  ) => Promise<void>;

  getTrendingAnime: () => Promise<void>;

  getPopularAnime: () => Promise<void>;

  getTopRatedAnime: () => Promise<void>;

  getAnimeById: (
    animeId: number
  ) => Promise<void>;

  getReviews: (
    animeId: number
  ) => Promise<void>;

  getRatings: (
    animeId: number
  ) => Promise<void>;

  getRatingSummary: (
    animeId: number
  ) => Promise<void>;

  loading: boolean;

  clearSearch: () => void;

}

let searchController: AbortController | null = null;

export const useAnimeStore =
  create<AnimeStore>((set) => ({
    animeList: [],
    selectedAnime: null,

    reviews: [],
    ratings: [],

    ratingSummary: null,

    loading: false,

    trendingAnime: [],
    popularAnime: [],
    topRatedAnime: [],

    clearSearch: () =>
      set({
        animeList: []
      }),

    searchAnime: async (query, sort, format, genres) => {

      // Cancel previous request
      if (searchController) {
        searchController.abort();
      }

      searchController = new AbortController();

      try {
        set({ loading: true });

        const params =
          new URLSearchParams();

        if (query)
          params.append("q", query);

        if (genres)
          genres?.forEach((genre) => {
            params.append("genres", genre);
          });

        if (format)
          params.append("format", format);

        if (sort)
          params.append("sort", sort);

        const res =
          await api.get(
            `/animes/search?${params.toString()}`
          );

        set({
          animeList: res.data.data,
        });

      } finally {
        set({ loading: false });
      }
    },

    getTrendingAnime: async () => {

      set({ loading: true });

      try {
        const res = await api.get(
          "/animes/search?sort=TRENDING_DESC"
        );

        set({
          trendingAnime:
            res.data.data
        });

        console.log("TRENDING RESPONSE");
        console.log(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        set({ loading: false });
      }
    },

    getPopularAnime: async () => {

      set({ loading: true });
      try {
        const res = await api.get(
          "/animes/search?sort=POPULARITY_DESC"
        );

        set({
          popularAnime:
            res.data.data
        });

      } catch (error) {
        console.log(error);
      } finally {
        set({ loading: false });
      }
    },

    getTopRatedAnime: async () => {

      try {
        const res = await api.get(
          "/animes/search?sort=SCORE_DESC"
        );

        set({
          topRatedAnime:
            res.data.data
        });
      } catch (error) {
        console.log(error);
      }
    },

    getAnimeById: async (animeId) => {

      set({ loading: true });

      try {
        const res =
          await api.get(
            `/animes/${animeId}`
          );

        set({
          selectedAnime:
            res.data.data,
        });

      } catch (error) {
        console.log(error);
      } finally {
        set({ loading: false });
      }
    },

    getReviews: async (
      animeId
    ) => {
      const res =
        await api.get(
          `/animes/${animeId}/reviews`
        );

      set({
        reviews:
          res.data.data,
      });
    },

    getRatings: async (
      animeId
    ) => {
      const res =
        await api.get(
          `/animes/${animeId}/ratings`
        );

      set({
        ratings:
          res.data.data,
      });
    },

    getRatingSummary:
      async (animeId) => {
        const res =
          await api.get(
            `/animes/${animeId}/ratings/summary`
          );

        set({
          ratingSummary:
            res.data.data,
        });
      },
  }));