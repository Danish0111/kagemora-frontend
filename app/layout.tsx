import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import AuthProvider from "@/lib/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kagemora - Track, Rate & Discover Anime",
    template: "%s | Kagemora",
  },
  description:
    "Track your anime, rate your favorites, build your watchlist, discover trending anime, and connect with anime fans on Kagemora.",

  keywords: [
    "anime",
    "anime tracker",
    "anime watchlist",
    "anime ratings",
    "anime reviews",
    "AniList alternative",
    "MyAnimeList alternative",
    "Kagemora",
  ],

  authors: [
    {
      name: "Md Danish",
    },
  ],

  creator: "Md Danish",

  publisher: "Kagemora",

  metadataBase: new URL("https://kagemora-frontend.vercel.app"),

  verification: {
    google: "jdIi0XshHZaOgqcE_Ln1Z2KwOrpaL5dFa_L1MuMgrIo",
  },

  openGraph: {
    title: "Kagemora",
    description: "Track, Rate & Discover Anime",
    url: "https://kagemora-frontend.vercel.app",
    siteName: "Kagemora",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kagemora",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          {children}
        </AuthProvider>

        <Toaster
          position="top-right"
          reverseOrder={false}
        />
      </body>
    </html>
  );
}
