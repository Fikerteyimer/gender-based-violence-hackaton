
"use client";

import { useState, type FormEvent } from "react";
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
  AlertCircle,
  Building2,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const API_URL = "https://gbv-backend-5x51.onrender.com/api/v1";

export default function ProviderRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (
      !name.trim() ||
      !email.trim() ||
      !serviceId.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const token = sessionStorage.getItem("token");

    if (!token) {
      setError(
        "Admin authentication required. Please sign in with an administrator account first."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/admin/responders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
          serviceId: serviceId.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error(
            "Your administrator session is invalid or does not have permission to register providers."
          );
        }

        throw new Error(
          data?.message ||
            data?.error ||
            "Provider registration failed. Please try again."
        );
      }

      setSuccess(true);

      setName("");
      setEmail("");
      setServiceId("");
      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirm(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F8F1] px-5 py-10">
      <div className="mx-auto max-w-md">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#536D0D]"
        >
          <ArrowLeft size={17} />
          Back to website
        </Link>

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#718D16] text-white shadow-md">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-3xl font-bold text-[#26351E]">
            Provider Registration
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create a Tsema service provider account.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E8EDE4] bg-white p-8 shadow-sm">

          {success ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF3E5] text-[#718D16]">
                <CheckCircle2 size={35} />
              </div>

              <h2 className="text-xl font-bold text-[#26351E]">
                Provider Registered!
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                The provider account has been successfully created.
                They can now use their registered email and password
                to access the Tsema provider dashboard.
              </p>

              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#718D16] py-3.5 text-sm font-semibold text-white transition hover:bg-[#536D0D]"
              >
                Register Another Provider
                <ArrowRight size={17} />
              </button>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <div className="mb-3 flex items-center gap-2 text-[#718D16]">
                  <Building2 size={19} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Service Providers
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#26351E]">
                  Create provider account
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter the provider's account details.
                </p>
              </div>

              <form onSubmit={handleRegister} className="space-y-5">

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-[#35451d]"
                  >
                    Full Name
                  </label>

                  <div className="relative">
                    <User
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter provider's full name"
                      autoComplete="name"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-[#35451d]"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter provider's email"
                      autoComplete="email"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="serviceId"
                    className="mb-2 block text-sm font-semibold text-[#35451d]"
                  >
                    Organization / Service ID
                  </label>

                  <div className="relative">
                    <Building2
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="serviceId"
                      type="text"
                      required
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      placeholder="Enter registered service ID"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                    />
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Use the service ID of an organization already registered
                    in Tsema.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold text-[#35451d]"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password"
                      autoComplete="new-password"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-12 text-sm text-gray-800 outline-none transition focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Use at least 8 characters.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-semibold text-[#35451d]"
                  >
                    Confirm Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                      autoComplete="new-password"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFCF8] py-3.5 pl-12 pr-12 text-sm text-gray-800 outline-none transition focus:border-[#718D16] focus:ring-2 focus:ring-[#718D16]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      aria-label="Toggle confirm password visibility"
                    >
                      {showConfirm ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600"
                  >
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#718D16] py-4 text-sm font-semibold text-white transition hover:bg-[#536D0D] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Registering...
                    </>
                  ) : (
                    <>
                      Create Provider Account
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            </>
          )}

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
          © 2026 #tsema. All rights reserved.
        </p>
      </div>
    </main>
  );
}
