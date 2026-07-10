"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account",
};

const POSTERS = [
  { src: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21-ELSYx3yMPcKM.jpg", title: "Solo Leveling" },
  { src: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg", title: "Demon Slayer" },
  { src: "https://cdn.myanimelist.net/images/anime/1792/138022.jpg", title: "Jujutsu Kaisen" },
  { src: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg", title: "Frieren" },
  { src: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg", title: "FMA Brotherhood" },
  { src: "https://cdn.myanimelist.net/images/anime/9/9453.jpg", title: "Death Note" },
];

export default function Register() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { signup, loading } = useAuthStore();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const registeredEmail = await signup(username, email, password);

      router.push(
        `/verify-email?email=${encodeURIComponent(registeredEmail)}`
      );
    } catch {
      // already handled by toast
    }
  };

  return (
    <div className="min-h-screen flex font-[Poppins,sans-serif] bg-[#07090F]">

      {/* ── LEFT — poster mosaic ── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden flex-col items-center justify-center p-12">

        {/* bg grid of posters */}
        <div className="absolute inset-0 grid grid-cols-3 gap-2 p-2 opacity-30 scale-110">
          {[...POSTERS, ...POSTERS].map((p, i) => (
            <div key={i} className="rounded-xl overflow-hidden">
              <img src={p.src} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        {/* dark vignette overlay */}
        <div className="absolute inset-0 bg-[#07090F]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#07090F_80%)]" />

        {/* content on top */}
        <div className="relative z-10 text-center">
          {/* logo mark */}
          <div className="flex justify-center mb-8 items-center gap-2.5">
            <div className="w-9 h-9 backdrop-blur-sm border bg-purple-600/20 border border-purple-500/30 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">
                <img src="/kagemora.png" width={44} height={44} alt="" />
              </span>
            </div>
            <span className="text-white font-bold text-lg tracking-widest uppercase">Kagemora</span>
          </div>

          <p className="text-purple-400 text-xs font-semibold uppercase tracking-[0.25em] mb-4">
            Start your journey
          </p>
          <h2 className="text-5xl font-black text-white leading-[1.05] tracking-tight mb-6">
            Track.<br />Rate.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
              Discover.
            </span>
          </h2>
          <p className="text-gray-500 text-sm max-w-[220px] mx-auto leading-relaxed">
            Join anime fans building their lists on Kagemora.
          </p>

          {/* floating poster previews */}
          <div className="flex justify-center gap-2 mt-10">
            {POSTERS.slice(0, 4).map((p, i) => (
              <div
                key={i}
                className="w-12 h-16 rounded-lg overflow-hidden ring-2 ring-white/10"
                style={{ transform: `rotate(${(i - 1.5) * 3}deg) translateY(${Math.abs(i - 1.5) * 4}px)` }}
              >
                <img src={p.src} alt={p.title} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT — form ── */}
      <div className="flex-1 lg:max-w-[460px] flex flex-col justify-center px-8 md:px-14 py-12 bg-[#07090F] relative">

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
              Create account
            </h1>
            <p className="text-gray-600 text-sm mt-2">
              Already a member?{" "}
              <Link href="/login" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          {/* form */}
          <form onSubmit={handleRegister} className="space-y-4">

            <div>
              <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-[0.12em] mb-2">
                Username
              </label>
              <input
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 py-3.5 text-white text-sm placeholder:text-gray-700 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.06] transition-all duration-200"
                placeholder="danish"
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-[0.12em] mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 py-3.5 text-white text-sm placeholder:text-gray-700 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.06] transition-all duration-200"
                placeholder="danish150106@gmail.com"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-[0.12em] mb-2">
                Password
              </label>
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
              className="w-full relative mt-2 h-12 rounded-2xl font-semibold text-sm text-white overflow-hidden transition-all duration-200 active:scale-[0.98] flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 50%, #5b21b6 100%)",
                boxShadow: "0 0 0 1px rgba(124,58,237,0.4), 0 8px 24px rgba(124,58,237,0.25)",
              }}
            >
              <span className="absolute inset-0 bg-white/0 hover:bg-white/5 transition-colors duration-200" />
              {loading ? <Loader2 className="size-5 animate-spin" /> : "Create account"}
            </button>
          </form>

          <p className="text-[11px] text-gray-700 text-center mt-5 leading-relaxed">
            By creating an account you agree to our{" "}
            <span className="text-gray-600 cursor-pointer hover:text-gray-400 transition-colors">Terms</span>{" "}
            &{" "}
            <span className="text-gray-600 cursor-pointer hover:text-gray-400 transition-colors">Privacy Policy</span>
          </p>

        </div>
      </div>
    </div>
  );
}