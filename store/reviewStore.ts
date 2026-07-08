import { create } from "zustand";
import api from "@/lib/axios";
import toast from "react-hot-toast";
import { UserReview } from "@/types";

interface ReviewStore {
  isAddingReview: boolean;
  isDeletingReview: boolean;
  isUpdatingReview: boolean;
  reviews: UserReview[];
  reviewsLoading: boolean;

  addReview: (
    animeId: number,
    content: string,
    containsSpoilers: boolean
  ) => Promise<void>;

  updateReview: (
    reviewId: number,
    animeId: number,
    content: string,
    containsSpoilers: boolean
  ) => Promise<void>;

  deleteReview: (
    reviewId: number
  ) => Promise<void>;

  getUserReviews: () => Promise<void>;
}

export const useReviewStore = create<ReviewStore>((set) => ({
  isAddingReview: false,
  isDeletingReview: false,
  isUpdatingReview: false,
  reviews: [],
  reviewsLoading: false,

  getUserReviews: async () => {

    set({reviewsLoading: true});
    try {
      const res = await api.get(
        "/user/reviews/me"
      );

      set({
        reviews: res.data.data,
      });
    } catch (error) {
      console.log(error);
    } finally {
      set({reviewsLoading: false});
    }

  },

  addReview: async (animeId, content, containsSpoilers) => {

    set({ isAddingReview: true });

    try {
      const res = await api.post(
        "/reviews",
        {
          animeId,
          content,
          containsSpoilers
        }
      );

      toast.success(res.data.message);

    } catch (error) {
      console.log(error);
    } finally {
      set({ isAddingReview: false });
    }
  },

  updateReview: async (reviewId, animeId, content, containsSpoilers) => {

    set({ isUpdatingReview: true });

    try {
      const res = await api.put(
        `/reviews/${reviewId}`,
        {
          animeId,
          content,
          containsSpoilers
        }
      );

      toast.success(res.data.message);

    } catch (error) {
      console.log(error);
    } finally {
      set({ isUpdatingReview: false });
    }
  },

  deleteReview: async (reviewId) => {

    set({ isDeletingReview: true });

    try {
      const res = await api.delete(
        `/reviews/${reviewId}`
      );

      toast.success(res.data.message);

    } catch (error) {
      console.log(error);
    } finally {
      set({ isDeletingReview: false });
    }
  },
}));