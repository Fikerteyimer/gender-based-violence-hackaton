
"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

const API_URL =
  "https://gbv-backend-5x51.onrender.com/api/v1";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          "Invalid email or password."
        );
      }

      // Extract authentication token.
      const token =
        data.token ||
        data.accessToken ||
        data.data?.token ||
        data.data?.accessToken;

      if (!token) {
        throw new Error(
          "Login succeeded, but the backend did not return a recognized authentication token. Check its response format."
        );
      }

      // Save authentication token.
      localStorage.setItem("tsema_token", token);

      // Save user information if returned.
      const user = data.user || data.data?.user;

      if (user) {
        localStorage.setItem(
          "tsema_user",
          JSON.stringify(user)
        );
      }

      // Redirect to admin dashboard.
      router.replace("/admin");
      router.refresh();

    } catch (err) {
      console.error("Admin login error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F8F1] px-5 py-10">
      <div className="w-full max-w-md">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#536D0D]"
        >
          <ArrowLeft size={17} />
          Back to website
        </Link>

        <div className="rounded-3xl border border-[#E8EDE4] bg-white p-8 shadow-sm sm:p-10">

          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#718D16] text-white shadow-md">
              <ShieldCheck size={34} />
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#26351E]">
              Admin Portal
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Welcome back! Sign in to manage Tsema.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#35451d]">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="username"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#35451d]">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-12 text-sm text-gray-800 outline-none transition focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#718D16]"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Login */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#718D16] py-4 text-sm font-semibold text-white transition hover:bg-[#536D0D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <div className="mt-8 border-t border-gray-100 pt-6 text-center">
            <p className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <LockKeyhole size={13} />
              Authorized administrators only
            </p>
          </div>

        </div>

        {/* Fixed: static year prevents prerendering error */}
        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 #tsema. All rights reserved.
        </p>

      </div>
    </main>
  );
}
