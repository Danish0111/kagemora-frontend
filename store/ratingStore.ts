import { create } from "zustand";
import api from "@/lib/axios";
import toast from "react-hot-toast";
import { UserRating } from "@/types";

interface RatingStore {
  isRating: boolean,
  ratings: UserRating[];
  ratingsLoading: boolean;

  getUserRatings: () => Promise<void>;

  rateAnime: (
    data: {
      animeId: number,
      rating: number
    }
  ) => Promise<void>;

  deleteRating: (
    animeId: number
  ) => Promise<void>;
}

export const useRatingStore =
  create<RatingStore>((set) => ({
    isRating: false,
    ratings: [],
    ratingsLoading: false,

    getUserRatings: async () => {

      set({ ratingsLoading: true });
      try {
        const res = await api.get(
          "/user/ratings/me"
        );

        set({
          ratings: res.data.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        set({ ratingsLoading: false });
      }

    },

    rateAnime: async (data) => {

      set({ isRating: true });

      try {
        const res = await api.post("/ratings", data);

        toast.success(res.data.message);

        set({ isRating: false });

      } catch (error) {
        console.log(error);
      }
    },

    deleteRating: async (
      animeId
    ) => {
      await api.delete(
        `/ratings/${animeId}`
      );
    },
  }));