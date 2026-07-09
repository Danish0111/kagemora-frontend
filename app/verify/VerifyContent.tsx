"use client";

export const dynamic = "force-dynamic";

import api from "@/lib/axios";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function VerifyPage() {

  const params = useSearchParams();

  const token =
    params.get("token");

  const [status, setStatus] =
    useState<
      "loading" |
      "success" |
      "error"
    >("loading");

  const [message, setMessage] =
    useState("");

  useEffect(() => {

    if (!token) {

      setStatus("error");

      setMessage("Invalid verification link.");

      return;

    }

    async function verify() {

      try {

        const res =
          await api.get(
            `/auth/verify-email?token=${token}`
          );

        setStatus("success");

        setMessage(
          res.data.message
        );

      } catch (error: any) {

        setStatus("error");

        setMessage(
          error.response?.data?.message ??
          "Verification failed."
        );

      }

    }

    verify();

  }, [token]);

  return (

    <div className="min-h-screen bg-[#07090F] flex items-center justify-center px-6 font-[Poppins,sans-serif]">

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#141929] p-8 text-center">

        {status === "loading" && (

          <>
            <Loader2
              className="mx-auto animate-spin text-purple-500"
              size={42}
            />

            <h1 className="text-2xl font-bold text-white mt-6">

              Verifying Email...

            </h1>

          </>

        )}

        {status === "success" && (

          <>

            <CheckCircle2
              className="mx-auto text-green-500"
              size={48}
            />

            <h1 className="text-2xl font-bold text-white mt-6">

              Email Verified

            </h1>

            <p className="text-gray-400 mt-3">

              {message}

            </p>

          </>

        )}

        {status === "error" && (

          <>

            <XCircle
              className="mx-auto text-red-500"
              size={48}
            />

            <h1 className="text-2xl font-bold text-white mt-6">

              Verification Failed

            </h1>

            <p className="text-gray-400 mt-3">

              {message}

            </p>

          </>

        )}

        <Link
          href="/login"
          className="mt-8 block w-full bg-purple-600 hover:bg-purple-700 rounded-2xl py-3 text-white font-medium transition"
        >
          Continue to Login
        </Link>

      </div>

    </div>

  );

}