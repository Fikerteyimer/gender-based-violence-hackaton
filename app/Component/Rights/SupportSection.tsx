
import Link from "next/link";
import { ArrowUpRight, HeartHandshake } from "lucide-react";

export default function SupportSection() {
  return (
    <section className="px-6 pb-16">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#bfff00] p-8 md:p-12">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <HeartHandshake size={32} className="text-[#35451d]" />

            <h2 className="mt-5 text-3xl font-bold text-[#263416]">
              Your voice deserves to be heard.
            </h2>

            <p className="mt-3 leading-7 text-[#46551c]">
              Whether you need help now or want to understand your
              options, TSEMA is here to help you take the next step.
            </p>
          </div>

          <Link
            href="/report"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#35451d] px-7 py-4 font-semibold text-white transition hover:bg-[#526b20]"
          >
            Get Support
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}
