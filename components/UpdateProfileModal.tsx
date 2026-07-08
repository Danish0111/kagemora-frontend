"use client";

import { useEffect, useState } from "react";
import { X, Check, AlertCircle, Loader2, User, FileText } from "lucide-react";
import { createPortal } from "react-dom";

interface UpdateProfileModalProps {
  open: boolean;
  onClose: () => void;
  initialData: {
    username: string;
    bio: string;
  };
  onSubmit?: (data: { username: string; bio: string }) => Promise<void>;
  isLoading?: boolean;
}

const USERNAME_MIN = 3;
const USERNAME_MAX = 24;
const BIO_MAX = 160;

// only letters, numbers, underscores, hyphens
const USERNAME_REGEX = /^[a-zA-Z0-9_-]+$/;

export default function UpdateProfileModal({
  open,
  onClose,
  initialData,
  onSubmit,
  isLoading = false,
}: UpdateProfileModalProps) {
  const [username, setUsername] = useState(initialData.username);
  const [bio, setBio]           = useState(initialData.bio);
  const [saved, setSaved]       = useState(false);
  const [touched, setTouched]   = useState({ username: false, bio: false });

  // ── validation ──────────────────────────────────────────────
  const usernameErrors = (() => {
    if (!touched.username) return null;
    if (!username.trim()) return "Username is required";
    if (username.trim().length < USERNAME_MIN) return `At least ${USERNAME_MIN} characters`;
    if (username.trim().length > USERNAME_MAX) return `Max ${USERNAME_MAX} characters`;
    if (!USERNAME_REGEX.test(username.trim())) return "Only letters, numbers, _ and - allowed";
    return null;
  })();

  const isValid = !usernameErrors && username.trim().length >= USERNAME_MIN;

  const hasChanges =
    username.trim() !== initialData.username.trim() ||
    bio.trim() !== initialData.bio.trim();

  // ── sync on open ────────────────────────────────────────────
  useEffect(() => {
    setUsername(initialData.username);
    setBio(initialData.bio);
    setTouched({ username: false, bio: false });
    setSaved(false);
  }, [initialData.username, initialData.bio, open]);

  // ── body scroll lock ────────────────────────────────────────
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // ── escape to close ─────────────────────────────────────────
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  // ── submit ──────────────────────────────────────────────────
  const handleSubmit = async () => {
    setTouched({ username: true, bio: true });
    if (!isValid) return;

    try {
      await onSubmit?.({ username: username.trim(), bio: bio.trim() });
      setSaved(true);
      setTimeout(() => { setSaved(false); onClose(); }, 900);
    } catch (err) {
      console.error(err);
    }
  };

  if (!open) return null;

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#141929] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden font-[Poppins,sans-serif]">

        {/* ── header ── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <div>
            <h2 className="text-white font-bold text-base">Edit Profile</h2>
            <p className="text-gray-500 text-xs mt-0.5">Update your username and bio</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-5 space-y-5">

          {/* ── USERNAME ── */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-widest">
                Username
              </label>
              <span className={`text-[10px] ${
                username.trim().length > USERNAME_MAX ? "text-red-400" : "text-gray-600"
              }`}>
                {username.trim().length} / {USERNAME_MAX}
              </span>
            </div>

            <div className="relative">
              <User
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
              />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onBlur={() => setTouched((p) => ({ ...p, username: true }))}
                placeholder="your_username"
                maxLength={USERNAME_MAX + 5} // let them type, we validate
                className={`w-full bg-[#0B0F1A] border rounded-xl pl-9 pr-4 py-3 text-white placeholder-gray-700 text-sm focus:outline-none transition-colors ${
                  usernameErrors
                    ? "border-red-500/40 focus:border-red-500/60"
                    : touched.username && !usernameErrors
                    ? "border-green-500/30 focus:border-green-500/50"
                    : "border-white/5 focus:border-purple-500/40"
                }`}
              />
              {touched.username && !usernameErrors && username.trim() && (
                <Check
                  size={13}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-green-500"
                />
              )}
            </div>

            {usernameErrors && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle size={11} /> {usernameErrors}
              </p>
            )}

            <p className="text-gray-700 text-[10px] mt-1.5">
              Letters, numbers, underscores and hyphens only
            </p>
          </div>

          {/* ── BIO ── */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                <FileText size={10} /> Bio
                <span className="normal-case text-gray-700 font-normal">(optional)</span>
              </label>
              <span className={`text-[10px] ${
                bio.length > BIO_MAX ? "text-red-400" : "text-gray-600"
              }`}>
                {bio.length} / {BIO_MAX}
              </span>
            </div>

            <textarea
              value={bio}
              onChange={(e) => {
                if (e.target.value.length <= BIO_MAX) setBio(e.target.value);
              }}
              placeholder="Tell others about yourself, your favorite anime, or what you're currently watching..."
              rows={3}
              className="w-full bg-[#0B0F1A] border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-700 text-sm resize-none focus:outline-none focus:border-purple-500/40 transition-colors leading-relaxed"
            />

            <p className="text-gray-700 text-[10px] mt-1.5">
              Shown on your public profile
            </p>
          </div>

          {/* ── ACTIONS ── */}
          <div className="flex gap-3 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm text-gray-400 hover:text-white font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!hasChanges || isLoading || !isValid}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                saved
                  ? "bg-green-600 text-white"
                  : "bg-purple-600 hover:bg-purple-700 text-white hover:scale-[1.01] disabled:hover:scale-100"
              }`}
            >
              {saved ? (
                <><Check size={15} /> Saved!</>
              ) : isLoading ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                "Save Changes"
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );

  return typeof window !== "undefined"
    ? createPortal(modal, document.body)
    : null;
}