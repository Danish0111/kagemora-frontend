"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Search, Home, Bookmark, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuthStore();

  const links = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Search" },
    { href: "/watchlist", label: "Watchlist" },
    { href: "/community", label: "Community" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F1A]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                <img src="/kagemora.png" width={44} height={44} alt="" />
              </span>
            </div>
            <span className="text-white font-bold text-lg tracking-wide">KAGEMORA</span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <div className="h-0.5 bg-purple-500 mt-0.5 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 items-center justify-center transition-colors">
              <Bell size={16} className="text-gray-300" />
            </button>
            <Link href="/profile">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold">
                {user?.username.charAt(0).toUpperCase()}
              </div>
            </Link>
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#0B0F1A] border-t border-white/5 px-6 py-4 flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium py-2 ${
                  isActive(link.href) ? "text-white" : "text-gray-400"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0B0F1A]/95 backdrop-blur-md border-t border-white/5">
        <div className="flex items-center justify-around h-16 px-4">
          {[
            { href: "/home", icon: Home, label: "Home" },
            { href: "/search", icon: Search, label: "Search" },
            { href: "/watchlist", icon: Bookmark, label: "Watchlist" },
            { href: "/profile", icon: User, label: "Profile" },
          ].map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 ${
                isActive(href) ? "text-purple-400" : "text-gray-500"
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px]">{label}</span>
              {isActive(href) && (
                <div className="absolute bottom-0 w-1 h-1 rounded-full bg-purple-400" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}