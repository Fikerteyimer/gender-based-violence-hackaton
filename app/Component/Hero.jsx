
import Link from "next/link";
import { ArrowUpRight, Heart, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-[#f8faed]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#bfff00]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#dfff00]/30 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-12 md:grid-cols-2 md:gap-16">

        {/* Left content */}
        <div className="z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d5e69a] bg-white/80 px-4 py-2 text-sm font-medium text-[#536b20] shadow-sm">
            <Heart size={15} />
            Every voice matters
          </div>

          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-[#263416] sm:text-6xl lg:text-7xl">
            Tsema.
            <span className="mt-2 block text-[#718d16]">
              She needs
              <br />
              to be heard.
            </span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-8 text-[#646b57] md:text-lg">
            A safe space for women to report gender-based violence,
            share their experiences, and find the support they deserve.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/report"
              className="group inline-flex items-center gap-3 rounded-full bg-[#35451d] px-7 py-4 font-semibold text-white shadow-lg shadow-[#35451d]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#526b20] hover:shadow-xl"
            >
              Speak Up
              <ArrowUpRight
                size={20}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <div className="flex items-center gap-2 text-sm text-[#646b57]">
              <ShieldCheck size={19} className="text-[#718d16]" />
              Your voice matters
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto w-full max-w-[440px]">

          {/* Decorative circle */}
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-[18px] border-[#bfff00]/40" />
          <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-[#dfff00]/50" />

          {/* Main visual card */}
          <div className="relative flex aspect-[4/4.5] flex-col justify-between overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#35451d] via-[#607c27] to-[#91a93e] p-8 shadow-2xl shadow-[#35451d]/20 md:p-10">

            {/* Abstract design */}
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20" />
            <div className="absolute -right-8 -top-8 h-52 w-52 rounded-full border border-white/20" />
            <div className="absolute bottom-20 right-8 h-36 w-36 rounded-full bg-[#bfff00]/10 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <span className="text-sm font-semibold tracking-[0.3em] text-white">
                TSEMA
              </span>
              <span className="rounded-full border border-white/30 px-3 py-1 text-xs text-white/90">
                Her voice matters
              </span>
            </div>

            <div className="relative">
              <div className="mb-5 h-1 w-14 rounded-full bg-[#bfff00]" />

              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                Be heard.
                <br />
                Be supported.
                <br />
                Be safe.
              </h2>

              <p className="mt-6 max-w-xs text-sm leading-7 text-white/80">
                You deserve to be listened to, believed, and supported.
              </p>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/20 pt-5">
              <span className="text-sm text-white/80">
                A space for her.
              </span>
              <Heart size={21} className="text-[#bfff00]" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
