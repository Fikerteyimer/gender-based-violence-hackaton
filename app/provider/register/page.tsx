
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Building2,
} from "lucide-react";

export default function ProviderRegister() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!email || !username) {
      setError("Please complete all fields.");
      return;
    }

    // Frontend demonstration only
    setSuccess(true);
  };

  return (
    <main className="min-h-screen bg-[#F5F8F1] px-5 py-10">

      <div className="mx-auto max-w-md">

        {/* Back Link */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#536D0D]"
        >
          <ArrowLeft size={17} />
          Back to website
        </Link>

        {/* Logo */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#718D16] text-white shadow-md">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-3xl font-bold text-[#26351E]">
            Provider Registration
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create your Tsema service provider account.
          </p>

        </div>

        {/* Registration Card */}
        <div className="rounded-3xl border border-[#E8EDE4] bg-white p-8 shadow-sm">

          {success ? (

            <div className="py-6 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF3E5] text-[#718D16]">
                <CheckCircle2 size={35} />
              </div>

              <h2 className="text-xl font-bold text-[#26351E]">
                Registration Submitted!
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Your account details have been collected.
                Complete account verification to access your provider dashboard.
              </p>

              <Link
                href="/provider/login"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#718D16] py-3.5 text-sm font-semibold text-white hover:bg-[#536D0D]"
              >
                Go to Login
                <ArrowRight size={17} />
              </Link>

            </div>

          ) : (

            <>
              <div className="mb-7">
                <div className="mb-3 flex items-center gap-2 text-[#718D16]">
                  <Building2 size={19} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Approved Providers
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#26351E]">
                  Create your account
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Use the email address associated with your approved application.
                </p>
              </div>

              <form onSubmit={handleRegister} className="space-y-5">

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#35451d]">
                    Registered Email
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your registered email"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-4 text-sm text-gray-800 outline-none focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                    />
                  </div>
                </div>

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
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Choose a username"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-4 text-sm text-gray-800 outline-none focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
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
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-12 text-sm text-gray-800 outline-none focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Use at least 8 characters.
                  </p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#35451d]">
                    Confirm Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type={showConfirm ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm your password"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-12 text-sm text-gray-800 outline-none focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#718D16] py-4 text-sm font-semibold text-white transition hover:bg-[#536D0D]"
                >
                  Create Account
                  <ArrowRight size={18} />
                </button>

              </form>
            </>
          )}

          {/* Login Link */}
          {!success && (
            <div className="mt-7 border-t border-gray-100 pt-6 text-center">
              <p className="text-sm text-gray-500">
                Already have an account?{" "}
                <Link
                  href="/provider/login"
                  className="font-semibold text-[#718D16] hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          )}

        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} #tsema. All rights reserved.
        </p>

      </div>

    </main>
  );
}
