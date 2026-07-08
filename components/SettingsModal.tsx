"use client";

import { useEffect, useState } from "react";
import { X, Eye, EyeOff, Check, AlertCircle, Loader2, LogOut, Lock, ChevronRight, Shield } from "lucide-react";
import { createPortal } from "react-dom";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  onChangePassword?: (data: { currentPassword: string; newPassword: string }) => Promise<void>;
  onLogout?: () => void;
  user?: { username: string; email: string };
  isLoading?: boolean;
}

type Tab = "main" | "password";

export default function SettingsModal({
  open,
  onClose,
  onChangePassword,
  onLogout,
  user,
  isLoading = false,
}: SettingsModalProps) {
  const [tab, setTab] = useState<Tab>("main");

  // password form
  const [current, setCurrent]       = useState("");
  const [newPass, setNewPass]       = useState("");
  const [confirm, setConfirm]       = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew]         = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [touched, setTouched]         = useState(false);
  const [saved, setSaved]             = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);

  // validation
  const newPassErrors = (() => {
    if (!touched || !newPass) return null;
    if (newPass.length < 8) return "At least 8 characters required";
    return null;
  })();
  const confirmError = touched && confirm && newPass !== confirm ? "Passwords do not match" : null;
  const isValid = current && newPass.length >= 8 && newPass === confirm;

  // reset on close
  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setTab("main");
        setCurrent(""); setNewPass(""); setConfirm("");
        setTouched(false); setSaved(false); setConfirmLogout(false);
        setShowCurrent(false); setShowNew(false); setShowConfirm(false);
      }, 300);
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (tab === "password") setTab("main");
        else onClose();
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose, tab]);

  const handleChangePassword = async () => {
    setTouched(true);
    if (!isValid) return;
    try {
      await onChangePassword?.({ currentPassword: current, newPassword: newPass });
      setSaved(true);
      setTimeout(() => { setSaved(false); setTab("main"); }, 1000);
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
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-sm bg-[#141929] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden font-[Poppins,sans-serif]">

        {/* ── HEADER ── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            {tab === "password" && (
              <button
                onClick={() => setTab("main")}
                className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors mr-1"
              >
                <ChevronRight size={14} className="rotate-180" />
              </button>
            )}
            <h2 className="text-white font-bold text-base">
              {tab === "main" ? "Settings" : "Change Password"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* ── MAIN TAB ── */}
        {tab === "main" && (
          <div className="p-5 space-y-2">

            {/* user info pill */}
            {user && (
              <div className="flex items-center gap-3 bg-[#0B0F1A]/60 border border-white/5 rounded-xl p-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {user.username?.[0]?.toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-semibold leading-tight">@{user.username}</p>
                  <p className="text-gray-600 text-xs truncate">{user.email}</p>
                </div>
              </div>
            )}

            {/* Change Password row */}
            <button
              onClick={() => setTab("password")}
              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 hover:border-white/10 transition-all group"
            >
              <div className="w-8 h-8 bg-purple-600/15 border border-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Lock size={14} className="text-purple-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white text-sm font-medium">Change Password</p>
                <p className="text-gray-600 text-xs">Update your account password</p>
              </div>
              <ChevronRight size={14} className="text-gray-700 group-hover:text-gray-500 transition-colors" />
            </button>

            {/* Privacy row (non-functional, cosmetic) */}
            <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 hover:border-white/10 transition-all group">
              <div className="w-8 h-8 bg-blue-600/15 border border-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield size={14} className="text-blue-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white text-sm font-medium">Privacy</p>
                <p className="text-gray-600 text-xs">Manage your data and visibility</p>
              </div>
              <ChevronRight size={14} className="text-gray-700 group-hover:text-gray-500 transition-colors" />
            </button>

            {/* divider */}
            <div className="h-px bg-white/5 my-1" />

            {/* Logout */}
            {confirmLogout ? (
              <div className="flex items-center gap-2 bg-red-900/20 border border-red-500/20 rounded-xl px-4 py-3">
                <p className="text-red-400 text-xs flex-1">Are you sure you want to logout?</p>
                <button
                  onClick={() => { onLogout?.(); onClose(); }}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-700 rounded-lg text-xs text-white font-medium transition-colors"
                >
                  Logout
                </button>
                <button
                  onClick={() => setConfirmLogout(false)}
                  className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs text-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmLogout(true)}
                className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-red-500/[0.05] hover:bg-red-500/[0.10] border border-red-500/10 hover:border-red-500/20 transition-all group"
              >
                <div className="w-8 h-8 bg-red-600/15 border border-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <LogOut size={14} className="text-red-400" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-red-400 text-sm font-medium">Logout</p>
                  <p className="text-gray-600 text-xs">Sign out of your account</p>
                </div>
              </button>
            )}
          </div>
        )}

        {/* ── CHANGE PASSWORD TAB ── */}
        {tab === "password" && (
          <div className="p-5 space-y-4">

            {/* Current password */}
            <div>
              <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrent ? "text" : "password"}
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full bg-[#0B0F1A] border border-white/5 rounded-xl px-4 py-3 pr-11 text-white placeholder-gray-700 text-sm focus:outline-none focus:border-purple-500/40 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
                >
                  {showCurrent ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* New password */}
            <div>
              <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="••••••••••"
                  className={`w-full bg-[#0B0F1A] border rounded-xl px-4 py-3 pr-11 text-white placeholder-gray-700 text-sm focus:outline-none transition-colors ${
                    newPassErrors
                      ? "border-red-500/40 focus:border-red-500/60"
                      : "border-white/5 focus:border-purple-500/40"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
                >
                  {showNew ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>

              {/* strength bar */}
              {newPass.length > 0 && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((level) => {
                      const strength = Math.min(
                        4,
                        Math.floor(newPass.length / 3) +
                        ((/[A-Z]/).test(newPass) ? 1 : 0) +
                        ((/[0-9]/).test(newPass) ? 1 : 0) +
                        ((/[^a-zA-Z0-9]/).test(newPass) ? 1 : 0)
                      );
                      const colors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500"];
                      return (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                            level <= strength ? colors[strength - 1] : "bg-white/10"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-gray-600">
                    {["", "Weak", "Fair", "Good", "Strong"][
                      Math.min(4, Math.floor(newPass.length / 3) +
                        ((/[A-Z]/).test(newPass) ? 1 : 0) +
                        ((/[0-9]/).test(newPass) ? 1 : 0) +
                        ((/[^a-zA-Z0-9]/).test(newPass) ? 1 : 0))
                    ]}
                  </p>
                </div>
              )}

              {newPassErrors && (
                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle size={11} /> {newPassErrors}
                </p>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="••••••••••"
                  className={`w-full bg-[#0B0F1A] border rounded-xl px-4 py-3 pr-11 text-white placeholder-gray-700 text-sm focus:outline-none transition-colors ${
                    confirmError
                      ? "border-red-500/40 focus:border-red-500/60"
                      : confirm && !confirmError
                      ? "border-green-500/30 focus:border-green-500/50"
                      : "border-white/5 focus:border-purple-500/40"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
                >
                  {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                {confirm && !confirmError && (
                  <Check size={13} className="absolute right-10 top-1/2 -translate-y-1/2 text-green-500" />
                )}
              </div>
              {confirmError && (
                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle size={11} /> {confirmError}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <button
                onClick={() => setTab("main")}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm text-gray-400 hover:text-white font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleChangePassword}
                disabled={isLoading}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  saved
                    ? "bg-green-600 text-white"
                    : "bg-purple-600 hover:bg-purple-700 text-white hover:scale-[1.01] disabled:hover:scale-100"
                }`}
              >
                {saved ? (
                  <><Check size={15} /> Updated!</>
                ) : isLoading ? (
                  <Loader2 className="size-5 animate-spin" />
                ) : (
                  "Update Password"
                )}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );

  return typeof window !== "undefined"
    ? createPortal(modal, document.body)
    : null;
}