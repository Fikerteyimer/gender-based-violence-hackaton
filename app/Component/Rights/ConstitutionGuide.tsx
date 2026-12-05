
import { ArrowUpRight, BookOpen, FileText } from "lucide-react";

export default function ConstitutionGuide() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#263416] p-8 text-white md:p-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#bfff00]/10 blur-3xl" />

        <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#bfff00]">
              <BookOpen size={18} />
              GO BEYOND THE SUMMARY
            </div>

            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
              Your rights are written in the Constitution.
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-white/70">
              Explore the Constitution of Ethiopia, understand the
              articles that protect you, and learn how they apply to
              everyday life.
            </p>

            <a
              href="https://www.wipo.int/wipolex/en/legislation/details/7438"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#bfff00] px-6 py-4 font-semibold text-[#263416] transition hover:bg-white"
            >
              Explore the Constitution
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="flex justify-center">
            <div className="flex aspect-[4/3] w-full max-w-sm flex-col items-center justify-center rounded-3xl border border-white/15 bg-white/5 p-8 text-center">
              <FileText size={55} className="text-[#bfff00]" />
              <p className="mt-6 text-xl font-bold">
                Federal Democratic Republic of Ethiopia
              </p>
              <p className="mt-3 text-sm leading-6 text-white/60">
                Constitution of the Federal Democratic Republic of Ethiopia
              </p>
              <span className="mt-6 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70">
                Read • Understand • Know
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
