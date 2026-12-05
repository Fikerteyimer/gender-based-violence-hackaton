
import { BookOpen, ArrowDown } from "lucide-react";

export default function RightsIntro() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-12 pt-14 md:pt-20">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#718d16]">
            <BookOpen size={17} />
            Know your rights
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[#263416] md:text-5xl">
            Knowing your rights is the first step to protecting them.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-8 text-[#646b57]">
            Learn about the rights that protect you, recognize harmful
            behavior, and discover where to find support.
          </p>
        </div>

        <a
          href="#your-rights"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#dce5b8] px-5 py-3 text-sm font-semibold text-[#35451d] transition hover:bg-[#bfff00]/30"
        >
          Start exploring
          <ArrowDown size={17} />
        </a>
      </div>
    </section>
  );
}
