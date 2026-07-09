"use client";

export const dynamic = "force-dynamic";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loader2, Mail } from "lucide-react";
import api from "@/lib/axios";
import toast from "react-hot-toast";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";

export default function VerifyEmailContent() {

    const params = useSearchParams();

    const email = params.get("email") ?? "";

    const [resent, setResent] = useState(false);

    const {
        resendVerification,
        isSending,
    } = useAuthStore();

    const resendEmail = async () => {
        try {
            await resendVerification(email!);
            setResent(true);
        } catch {
            // toast already handled
        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-[#0B0F1A]">

            <div className="w-full max-w-md bg-[#141929] rounded-2xl p-8 border border-white/10">

                <div className="w-16 h-16 rounded-full bg-purple-600/20 flex items-center justify-center mx-auto mb-6">

                    <Mail className="text-purple-400" size={30} />

                </div>

                <h1 className="text-2xl font-bold text-center text-white">

                    Verify your email

                </h1>

                <p className="text-purple-400 text-center mt-2 font-medium">

                    {email}

                </p>

                <p className="text-gray-500 text-center mt-6 text-sm">
                    {resent
                        ? "A new verification email has been sent. Please check your inbox."
                        : "Click the verification link in your email to activate your account."}
                </p>

                <Link
                    href="/login"
                    className="mt-8 block w-full text-center bg-purple-600 hover:bg-purple-700 rounded-xl py-3 text-white font-medium"
                >
                    Back to Login
                </Link>

                <div className="mt-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-white/10" />
                    <span className="text-xs text-gray-500 uppercase tracking-wider">
                        Didn't receive it?
                    </span>
                    <div className="h-px flex-1 bg-white/10" />
                </div>

                <button
                    onClick={resendEmail}
                    disabled={resent}
                    className={`mt-4 w-full rounded-xl px-4 py-3 text-sm font-medium transition-all flex justify-center items-center
    ${resent
                            ? "bg-green-600/20 text-green-300 border border-green-500/30 cursor-not-allowed"
                            : "bg-purple-500/10 text-purple-300 border border-purple-500/30 hover:bg-purple-500/20 hover:text-white"
                        }`}
                >
                    {resent ? "Verification Email Sent ✓" : isSending ? <Loader2 className=" size-5 animate-spin" /> : "Resend Verification Email"}
                </button>

            </div>

        </div>

    );

}