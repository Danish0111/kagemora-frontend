"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { Loader2, Eye, EyeOff, Star } from "lucide-react";
import Link from "next/link";
import { useAnimeStore } from "@/store/animeStore";
import { getFeaturedAnime } from "@/lib/anilist";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

export default function Login() {
  const router = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login, loading } = useAuthStore();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(identifier, password);
      router.push("/");
    } catch {
      // already handled by toast
    }
  };

  const [featuredAnime, setFeaturedAnime] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const anime = await getFeaturedAnime();

      const hour = new Date().getHours();

      setFeaturedAnime(
        anime[hour % anime.length]
      );
    }

    load();
  }, []);

  return (
    <div className="min-h-screen flex font-[Poppins,sans-serif] bg-[#07090F]">

      {/* ── LEFT — cinematic panel ── */}
      <div className="hidden lg:block relative flex-1 overflow-hidden">
        {featuredAnime && (
          <>
            <img
              src={featuredAnime?.coverImage.extraLarge}
              alt={featuredAnime?.title.english}
              className="absolute inset-0 w-full h-full object-cover scale-105"
              style={{ filter: "brightness(0.45) saturate(1.2)" }}
            />

            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-transparent to-[#07090F]/80" />

            <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#07090F] to-transparent" />

            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07090F]/60 to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-between p-12">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 backdrop-blur-sm border bg-purple-600/20 border border-purple-500/30 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold">
                    <img src="/kagemora.png" width={44} height={44} alt="" />
                  </span>
                </div>
                <span className="text-white font-bold text-lg tracking-widest uppercase">Kagemora</span>
              </div>

              <div>
                <h2 className="text-5xl font-black text-white leading-tight mb-4">
                  {featuredAnime?.title.english ??
                    featuredAnime?.title.romaji}
                </h2>
                <div className="flex items-center gap-3">
                  <span className="text-white/70 text-sm flex gap-1">
                    <Star className="size-4 fill-yellow-400 text-yellow-400" /> {(featuredAnime?.averageScore / 10).toFixed(1)} • {featuredAnime?.format} • {featuredAnime?.episodes ?? "0"} Episodes
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── RIGHT — form ── */}
      <div className="flex-1 lg:max-w-[460px] flex flex-col justify-center px-8 md:px-14 py-12 bg-[#07090F] relative">

        {/* subtle noise texture feel via gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.06),transparent_60%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(124,58,237,0.04),transparent_60%)] pointer-events-none" />

        <div className="relative w-full max-w-xs mx-auto lg:mx-0">

          {/* mobile logo */}
          <div className="flex items-center gap-2 mb-12 lg:hidden">
            <div className="w-8 h-8 bg-purple-600/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                <img src="/kagemora.png" width={44} height={44} alt="" />
              </span>
            </div>
            <span className="text-white font-bold text-lg tracking-wide">KAGEMORA</span>
          </div>

          {/* heading */}
          <div className="mb-10">
            <h1 className="text-[2rem] font-black text-white leading-none tracking-tight">
              Sign in
            </h1>
            <p className="text-gray-600 text-sm mt-2">
              Don't have an account?{" "}
              <Link href="/register" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">
                Register
              </Link>
            </p>
          </div>

          {/* form */}
          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-[0.12em] mb-2">
                Email or Username
              </label>
              <input
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 py-3.5 text-white text-sm placeholder:text-gray-700 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.06] transition-all duration-200"
                placeholder="you@example.com"
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-[0.12em]">
                  Password
                </label>
                <button type="button" className="text-[11px] text-purple-400/80 hover:text-purple-300 transition-colors">
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 py-3.5 pr-11 text-white text-sm placeholder:text-gray-700 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.06] transition-all duration-200"
                  placeholder="••••••••••"
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative mt-2 h-12 rounded-2xl font-semibold text-sm text-white overflow-hidden transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 50%, #5b21b6 100%)",
                boxShadow: "0 0 0 1px rgba(124,58,237,0.4), 0 8px 24px rgba(124,58,237,0.25)",
              }}
            >
              <span className="absolute inset-0 bg-white/0 hover:bg-white/5 transition-colors duration-200" />
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}