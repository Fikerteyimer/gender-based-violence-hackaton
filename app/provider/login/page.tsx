
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  User,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Building2,
} from "lucide-react";

export default function ProviderLogin() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    setError("");

    // Frontend demonstration only
    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }

    router.push("/dashboard");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F8F1] px-5 py-10">

      <div className="w-full max-w-md">

        {/* Back to website */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#536D0D]"
        >
          <ArrowLeft size={17} />
          Back to website
        </Link>

        {/* Logo */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#718D16] text-white shadow-md">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#26351E]">
            Provider Portal
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to manage your organization's services.
          </p>

        </div>

        {/* Login Card */}
        <div className="rounded-3xl border border-[#E8EDE4] bg-white p-8 shadow-sm sm:p-10">

          <div className="mb-7">
            <div className="mb-3 flex items-center gap-2 text-[#718D16]">
              <Building2 size={19} />
              <span className="text-xs font-bold uppercase tracking-wider">
                Service Provider
              </span>
            </div>

            <h2 className="text-xl font-bold text-[#26351E]">
              Welcome back
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter your account details to continue.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Username */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#35451d]">
                Username
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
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
                  aria-label={showPassword ? "Hide password" : "Show password"}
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
              <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                <AlertCircle size={17} />
                {error}
              </div>
            )}

            {/* Login */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#718D16] py-4 text-sm font-semibold text-white transition hover:bg-[#536D0D]"
            >
              Sign In
              <ArrowRight size={18} />
            </button>

          </form>

          {/* Registration */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              New approved provider?{" "}
              <Link
                href="/provider/register"
                className="font-semibold text-[#718D16] hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} #tsema. All rights reserved.
        </p>

      </div>
    </main>
  );
}
