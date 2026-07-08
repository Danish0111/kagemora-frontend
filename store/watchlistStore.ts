import { create } from "zustand";
import api from "@/lib/axios";
import { Watchlist } from "@/types";
import toast from "react-hot-toast";

interface WatchlistStore {
  watchlist: Watchlist[];
  watchlistLoading: boolean;
  isRemoving: boolean;
  isAdding: boolean;
  isUpdating: boolean;

  fetchWatchlist:
  () => Promise<void>;

  addToWatchlist: (
    data: {
      animeId: number;
      status: string;
      watchedEpisodes: number;
    }
  ) => Promise<void>;

  updateWatchlist: (
    watchlistId: number,
    data: {
      status: string;
      watchedEpisodes: number;
    }
  ) => Promise<void>;

  deleteWatchlist: (
    watchlistId: number
  ) => Promise<void>;

  getWatchlistAnime: (
    animeId: number
  ) => Watchlist | undefined;
}

export const useWatchlistStore =
  create<WatchlistStore>(
    (set, get) => ({
      watchlist: [],
      watchlistLoading: false,
      isRemoving: false,
      isAdding: false,
      isUpdating: false,

      getWatchlistAnime: (animeId) => {
        return get().watchlist.find(
          (item) => item.animeId === animeId
        );
      },

      fetchWatchlist: async () => {

        set({ watchlistLoading: true });

        try {
          const res =
            await api.get(
              "/watchlists"
            );

          set({
            watchlist:
              res.data.data,
          });
        } catch (error) {
          console.log(error);

        } finally {
          set({ watchlistLoading: false });
        }
      },

      addToWatchlist: async (data) => {

        set({ isAdding: true });

        try {
          const res = await api.post(
            "/watchlists",
            data
          );

          toast.success(res.data.message)
          await get().fetchWatchlist();

        } catch (error) {
          console.log(error);

        } finally {
          set({ isAdding: false });
        }
      },

      updateWatchlist: async (watchlistId, data) => {

        set({ isUpdating: true });

        try {
          const res = await api.put(
            `/watchlists/${watchlistId}`,
            data
          );

          await get()
            .fetchWatchlist();

          toast.success(res.data.message);

        } catch (error) {
          console.log(error);

        } finally {
          set({ isUpdating: false });
        }
      },

      deleteWatchlist: async (watchlistId) => {

        set({ isRemoving: true });

        try {
          const res = await api.delete(
            `/watchlists/${watchlistId}`
          );

          await get()
            .fetchWatchlist();

          toast.success(res.data.message);

        } catch (error) {
          console.log(error);

        } finally {
          set({ isRemoving: false });
        }
      },
    })
  );