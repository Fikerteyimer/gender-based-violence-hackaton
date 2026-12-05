
"use client";

import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShieldCheck,
  Siren,
  Clock,
  Lock,
} from "lucide-react";

export default function ReportSection() {
  const router = useRouter();

  return (
    <section className="min-h-screen bg-[#fffaf9] px-6 py-20">
      <div className="mx-auto max-w-6xl">

        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#fcebea] px-4 py-2 text-sm font-medium text-[#a63d40]">
            <ShieldCheck size={17} />
            A safe space to seek help
          </div>

          <h1 className="mb-5 text-4xl font-bold tracking-tight text-[#29202a] md:text-5xl">
            We're here to <span className="text-[#a63d40]">help.</span>
          </h1>

          <p className="text-base leading-7 text-gray-600 md:text-lg">
            You don't have to face this alone. Choose the option
            that describes your situation. Your safety and privacy matter.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">

          {/* Emergency */}
          <button
            onClick={() => router.push("/report/emergency")}
            className="group rounded-2xl border border-red-100 bg-white p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-red-300 hover:shadow-xl"
          >
            <div className="mb-7 flex items-center justify-between">
              <div className="rounded-xl bg-red-50 p-4 text-[#b83b43]">
                <Siren size={28} />
              </div>
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-[#b83b43]">
                EMERGENCY
              </span>
            </div>

            <h2 className="mb-3 text-2xl font-bold text-[#29202a]">
              The incident is happening now
            </h2>

            <p className="mb-8 leading-7 text-gray-600">
              Get help with an immediate safety concern. You can
              choose to share your location with the emergency
              response team.
            </p>

            <div className="flex items-center justify-between border-t border-red-100 pt-5">
              <span className="font-semibold text-[#b83b43]">
                Request emergency assistance
              </span>
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-2"
              />
            </div>
          </button>

          {/* Past Incident */}
          <button
            onClick={() => router.push("/report/past")}
            className="group rounded-2xl border border-purple-100 bg-white p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl"
          >
            <div className="mb-7 flex items-center justify-between">
              <div className="rounded-xl bg-purple-50 p-4 text-[#80518e]">
                <Clock size={28} />
              </div>
              <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-[#80518e]">
                PAST INCIDENT
              </span>
            </div>

            <h2 className="mb-3 text-2xl font-bold text-[#29202a]">
              The incident happened earlier
            </h2>

            <p className="mb-8 leading-7 text-gray-600">
              Report what happened and request medical,
              psychological, or legal support.
            </p>

            <div className="flex items-center justify-between border-t border-purple-100 pt-5">
              <span className="font-semibold text-[#80518e]">
                Report and seek support
              </span>
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-2"
              />
            </div>
          </button>

        </div>

        {/* Privacy Notice */}
        <div className="mx-auto mt-12 flex max-w-2xl items-start justify-center gap-3 rounded-xl bg-white p-5 shadow-sm">
          <Lock size={20} className="mt-1 shrink-0 text-[#80518e]" />
          <p className="text-sm leading-6 text-gray-600">
            You can choose how much information to share.
            You do not have to identify yourself to begin.
            Your privacy and consent come first.
          </p>
        </div>

      </div>
    </section>
  );
}
