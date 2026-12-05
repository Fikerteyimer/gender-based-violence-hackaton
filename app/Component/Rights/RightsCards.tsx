
import { ShieldCheck, Scale, Heart, Users } from "lucide-react";

const rights = [
  {
    icon: ShieldCheck,
    article: "Article 16",
    title: "Personal safety",
    description:
      "Every person has the right to protection against bodily harm.",
  },
  {
    icon: Scale,
    article: "Article 35",
    title: "Equality and dignity",
    description:
      "Women are entitled to equal rights and protections under the Constitution.",
  },
  {
    icon: Heart,
    article: "Article 34",
    title: "Free consent in marriage",
    description:
      "Marriage requires the free and full consent of both parties.",
  },
  {
    icon: Users,
    article: "Article 35",
    title: "Protection from harmful practices",
    description:
      "The Constitution calls for the elimination of harmful practices against women.",
  },
];

export default function RightsCards() {
  return (
    <section id="your-rights" className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-9">
        <p className="text-sm font-bold uppercase tracking-widest text-[#718d16]">
          Your constitutional protections
        </p>
        <h2 className="mt-3 text-3xl font-bold text-[#263416] md:text-4xl">
          Every woman deserves to know.
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {rights.map((right, index) => {
          const Icon = right.icon;

          return (
            <article
              key={right.title}
              className="group rounded-3xl border border-[#dce5b8] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#bfff00]/40 text-[#536b20]">
                  <Icon size={23} />
                </div>
                <span className="text-sm font-bold text-[#a1ad7a]">
                  0{index + 1}
                </span>
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-wider text-[#718d16]">
                {right.article}
              </p>

              <h3 className="mt-2 text-lg font-bold text-[#263416]">
                {right.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#646b57]">
                {right.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
