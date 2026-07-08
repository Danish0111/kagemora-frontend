import { create } from "zustand";
import api from "@/lib/axios";
import { UserProfile, UserStats } from "@/types";
import toast from "react-hot-toast";

interface UserStore {
  profile: UserProfile | null;
  stats: UserStats | null;
  profileLoading: boolean,
  updatingUsername: boolean,
  updatingBio: boolean,
  updatingPassword: boolean,

  getProfile: () => Promise<void>;
  getStats: () => Promise<void>;

  updateUsername: (username: string) => Promise<void>;
  updateBio: (bio: string) => Promise<void>;
  changePassword:  (currentPassword: string, newPassword: string) => Promise<void>;
}


export const useUserStore =
  create<UserStore>((set) => ({
    profile: null,
    stats: null,
    profileLoading: false,
    updatingUsername: false,
    updatingBio: false,
    updatingPassword: false,

    getStats: async () => {

      set({ profileLoading: true });
      try {
        const res = await api.get("/user/stats");

        set({
          stats: res.data.data,
        });
      } catch (error) {
        console.log(error);
      } finally {
        set({ profileLoading: false });
      }
    },

    getProfile: async () => {
      const res =
        await api.get("/user/me");

      set({
        profile: res.data.data,
      });
    },

    updateUsername: async (username) => {
      set({ updatingUsername: true });

      try {
        const res = await api.put(
          "/user/update-username",
          { username }
        );

        set({
          profile: res.data.data,
        });

        return res.data.message;
      } catch (error: any) {
        toast.error(
          error.response?.data?.message || "Failed to update username"
        );
        throw error;
      } finally {
        set({ updatingUsername: false });
      }
    },

    updateBio: async (bio) => {
      set({ updatingBio: true });

      try {
        const res = await api.put(
          "/user/update-bio",
          { bio }
        );

        set({
          profile: res.data.data,
        });

        return res.data.message;
      } finally {
        set({ updatingBio: false });
      }
    },

    changePassword: async (
      currentPassword: string,
      newPassword: string
    ) => {

      set({ updatingPassword: true });

      try {

        const res = await api.put(
          "/user/change-password",
          {
            currentPassword,
            newPassword,
          }
        );

        toast.success(res.data.message);

        return res.data.message;

      } catch (error: any) {

        toast.error(
          error.response?.data?.message ||
          "Failed to change password"
        );

        throw error;

      } finally {

        set({
          updatingPassword: false,
        });

      }

    },
  }));