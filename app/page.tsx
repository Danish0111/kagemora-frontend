"use client";

import { Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import HomePage from "@/components/HomePage";
import LandingPage from "@/components/LandingPage";
import AppLoadingScreen from "@/components/AppLoadingScreen";

export default function Page() {
  const { isAuthenticated, authLoading } = useAuthStore();

  if (authLoading) {
    return <AppLoadingScreen/>
  }

  return isAuthenticated ? <HomePage /> : <LandingPage />;
}

// (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <Loader2 className="size-8 animate-spin" />
//       </div>
//     );