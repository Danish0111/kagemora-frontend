"use client"

import Link from "next/link";
import { Star, Play, ChevronRight, Tv, BookMarked, Users, ArrowRight } from "lucide-react";
import { useAnimeStore } from "@/store/animeStore";
import { useEffect, useState } from "react";
import { getFeaturedAnime } from "@/lib/anilist";

const FEATURED = [
  { id: 1, title: "Solo Leveling",      image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx182896-mvxTVHGdDB4q.jpg", rating: 8.6 },
  { id: 2, title: "Demon Slayer",       image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg", rating: 8.7 },
  { id: 3, title: "Jujutsu Kaisen S2",  image: "https://cdn.myanimelist.net/images/anime/1792/138022.jpg", rating: 8.7 },
  { id: 4, title: "Attack on Titan",    image: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx147105-rwOX8qyUy8gV.jpg", rating: 9.0 },
  { id: 5, title: "Frieren",            image: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg", rating: 9.0 },
  { id: 6, title: "Death Note",         image: "https://cdn.myanimelist.net/images/anime/9/9453.jpg",      rating: 9.0 },
  { id: 7, title: "FMA Brotherhood",    image: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg", rating: 9.6 },
  { id: 8, title: "Hunter x Hunter",    image: "https://cdn.myanimelist.net/images/anime/1337/99013.jpg", rating: 9.2 },
];

const FEATURES = [
  {
    icon: Tv,
    title: "Track",
    desc: "Never lose your place. Log every episode and keep a perfect record of your anime history.",
    gradient: "from-purple-500/15 to-transparent",
    border: "border-purple-500/20",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
  },
  {
    icon: Star,
    title: "Rate",
    desc: "Score what you watch, write reviews, and build a taste profile that reflects who you are.",
    gradient: "from-yellow-500/10 to-transparent",
    border: "border-yellow-500/20",
    iconBg: "bg-yellow-500/15",
    iconColor: "text-yellow-400",
  },
  {
    icon: BookMarked,
    title: "Discover",
    desc: "Get recommendations built around your ratings. Find your next obsession before anyone else.",
    gradient: "from-blue-500/10 to-transparent",
    border: "border-blue-500/20",
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Share your lists, debate your scores, and connect with fans who get it.",
    gradient: "from-green-500/10 to-transparent",
    border: "border-green-500/20",
    iconBg: "bg-green-500/15",
    iconColor: "text-green-400",
  },
];

interface FeaturedAnime {
  id: number;
  title: {
    english: string | null;
    romaji: string;
  };
  coverImage: {
    extraLarge: string;
    large: string;
  };
  averageScore: number;
  episodes: number | null;
  format: string;
}

export default function LandingPage() {
  const [featuredAnime, setFeaturedAnime] = useState<FeaturedAnime[]>([]);

  useEffect(() => {
      async function load() {
        const anime = await getFeaturedAnime();
  
        setFeaturedAnime(anime);
      }
  
      load();
    }, []);
  

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white font-[Poppins,sans-serif] overflow-x-hidden">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F1A]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10  rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                <img src="/kagemora.png" width={44} height={44} alt="" />
              </span>
            </div>
            <span className="text-white font-bold text-lg tracking-wide cursor-default select-none">KAGEMORA</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Login</Link>
            <Link href="/register" className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-medium transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -right-20 top-20 w-[600px] h-[600px] opacity-20">
            <div className="grid grid-cols-3 gap-3 rotate-12">
              {FEATURED.concat(FEATURED).map((anime, i) => (
                <div key={i} className="w-32 h-44 rounded-xl overflow-hidden">
                  <img src={anime.image} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/8 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-purple-800/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-blue-900/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-purple-600/15 border border-purple-500/25 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            <span className="text-purple-300 text-sm font-medium">Your anime companion</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-none mb-6">
            <span className="block text-white">TRACK.</span>
            <span className="block text-white">RATE.</span>
            <span className="block bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              DISCOVER ANIME.
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
            Build your anime journey, rate what you love, and discover your next obsession.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/register" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold text-white flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-purple-900/40">
              Get Started <ChevronRight size={18} />
            </Link>
            <Link href="/login" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-white flex items-center gap-2 transition-all">
              <Play size={16} className="fill-white" /> Explore Anime
            </Link>
          </div>

          <div className="mt-20 flex flex-col items-center gap-2 opacity-30">
            <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-gray-500 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-32 px-6 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.04),transparent_70%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <p className="text-purple-400 text-xs font-semibold uppercase tracking-[0.2em] mb-3">What you get</p>
            <h2 className="text-4xl font-bold text-white mb-4">Everything you need</h2>
            <p className="text-gray-500 max-w-md mx-auto">Built for the fans who take their watchlists seriously.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc, gradient, border, iconBg, iconColor }) => (
              <div key={title} className={`bg-gradient-to-b ${gradient} border ${border} rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 bg-[#141929]`}>
                <div className={`w-11 h-11 ${iconBg} rounded-xl flex items-center justify-center mb-5`}>
                  <Icon size={20} className={iconColor} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRENDING ── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0D111E]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(124,58,237,0.06),transparent_60%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-purple-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">Right now</p>
              <h2 className="text-4xl font-bold text-white">Trending</h2>
            </div>
            <Link href="/register" className="hidden md:flex items-center gap-1.5 text-sm text-gray-500 hover:text-white transition-colors group">
              View all <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: "none" }}>
            {featuredAnime?.map((anime, i) => (
              <div key={anime.id} className="flex-shrink-0 w-40 group cursor-pointer">
                <div className="relative h-56 rounded-2xl overflow-hidden mb-3">
                  <img src={anime.coverImage.extraLarge} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-2.5 left-2.5 w-7 h-7 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5">
                    <Star size={9} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-white text-[11px] font-semibold">{anime.averageScore/10}</span>
                  </div>
                </div>
                <p className="text-white text-xs font-semibold line-clamp-2 leading-snug">{anime.title.english}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 grid grid-cols-4 opacity-15">
              {FEATURED.map((a) => (
                <img key={a.id} src={a.image} alt="" className="w-full h-full object-cover" />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-[#0B0F1A]/90 to-[#0B0F1A]/95" />
            <div className="absolute inset-0 border border-purple-500/20 rounded-3xl" />
            <div className="relative text-center py-20 px-8">
              <p className="text-purple-400 text-xs font-semibold uppercase tracking-[0.2em] mb-4">Ready?</p>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                Start your anime<br />journey today
              </h2>
              <p className="text-gray-400 mb-10 max-w-sm mx-auto">
                Free forever. No credit card needed. Just you and your watchlist.
              </p>
              <Link href="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold text-white transition-all hover:scale-105 shadow-2xl shadow-purple-900/50">
                Create Free Account <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">K</span>
            </div>
            <span className="text-white font-bold tracking-wide">KAGEMORA</span>
          </div>
          <p className="text-gray-700 text-sm">© {new Date().getFullYear()} Kagemora · Track. Rate. Discover.</p>
          <div className="flex items-center gap-6">
            {["Terms", "Privacy", "Contact"].map((l) => (
              <span key={l} className="text-gray-700 text-sm hover:text-gray-400 cursor-pointer transition-colors">{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}