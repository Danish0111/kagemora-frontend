"use client";

import { X } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect } from "react";

interface TrailerModalProps {
  open: boolean;
  onClose: () => void;
  trailerId?: string;
  title: string;
}

export default function TrailerModal({
  open,
  onClose,
  trailerId,
  title,
}: TrailerModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handler);

    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!open || !trailerId) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">

      {/* Close when clicking background */}
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      <div className="relative w-full max-w-5xl bg-[#141929] rounded-2xl overflow-y-scroll h-screen shadow-2xl">

        {/* Header */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-white/10">
          <h2 className="text-white font-semibold">
            {title} Trailer
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Video */}
        <div className="aspect-video">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${trailerId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

      </div>
    </div>,
    document.body
  );
}