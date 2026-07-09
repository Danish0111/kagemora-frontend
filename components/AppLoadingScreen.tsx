"use client";

import { Loader2 } from "lucide-react";

export default function AppLoadingScreen() {
  return (
    <div className="min-h-screen bg-[#07090F] flex flex-col items-center justify-center px-6">

      <div className="w-16 h-16 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center mb-6">
        <span className="text-white text-2xl font-bold">
          <img src="/kagemora.png" width={44} height={44} alt="" />
        </span>
      </div>

      <Loader2 className="w-8 h-8 text-purple-500 animate-spin mb-6" />

      <h2 className="text-white text-2xl font-bold">
        Starting Kagemora...
      </h2>

      <p className="text-gray-400 text-center mt-3 max-w-sm">
        The server may be waking up after a period of inactivity.
        This usually takes less than a minute.
      </p>

    </div>
  );
}