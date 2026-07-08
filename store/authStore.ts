import { create } from "zustand";
import api from "@/lib/axios";
import toast from "react-hot-toast";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  authLoading: boolean;
  isSending: boolean;

  login: (
    identifier: string,
    password: string
  ) => Promise<void>;

  signup: (
    username: string,
    email: string,
    password: string
  ) => Promise<string>;

  logout: () => Promise<void>;

  checkAuth: () => Promise<void>;

  resendVerification: (
    email: string
  ) => Promise<void>;
}

interface User {
  id: number;
  username: string;
  email: string;
  bio: string;
}

export const useAuthStore =
  create<AuthStore>((set) => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    authLoading: true,
    isSending: false,

    login: async (identifier, password) => {
      try {
        set({ loading: true });

        await api.post("/auth/login", {
          identifier,
          password,
        });

        await useAuthStore.getState().checkAuth();

        toast.success("Logged In");

      } catch (error: any) {

        toast.error(
          error.response?.data?.message ||
          "Login Failed"
        );

        throw error;

      } finally {
        set({ loading: false });
      }
    },

    signup: async (username, email, password) => {

      try {
        set({ loading: true });

        const res = await api.post("/auth/signup", {
          username,
          email,
          password,
        });

        toast.success(res.data.message);

        return email;

      } catch (error: any) {
        toast.error(
          error.response?.data?.message ||
          "Signup Failed"
        );

        throw error;

      } finally {
        set({ loading: false });
      }
    },

    logout: async () => {
      try {
        await api.post("/auth/logout");

        set({
          user: null,
          isAuthenticated: false,
        });

        toast.success("Logged Out");
      } catch (error: any) {
        toast.error(
          error.response?.data?.message ||
          "Logout Failed"
        );
      }
    },

    checkAuth: async () => {
      try {
        const res =
          await api.get("/user/me");

        set({
          user: res.data.data,
          isAuthenticated: true,
          authLoading: false,
        });

      } catch {

        set({
          user: null,
          isAuthenticated: false,
          authLoading: false,
        });

      }
    },

    resendVerification: async (email) => {
      try {
        set({ isSending: true });

        const res = await api.post(
          "/auth/resend-verification",
          { email }
        );

        toast.success(res.data.message);

      } catch (error: any) {
        toast.error(
          error.response?.data?.message ||
          "Failed to resend verification email."
        );

        throw error;

      } finally {
        set({ isSending: false });
      }
    },
  }));