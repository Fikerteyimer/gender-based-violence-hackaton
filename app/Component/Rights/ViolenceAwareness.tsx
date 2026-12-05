
import {
  Hand,
  HeartCrack,
  Wallet,
  Smartphone,
  MessageCircleWarning,
} from "lucide-react";

const types = [
  {
    icon: Hand,
    title: "Physical violence",
    description: "Hitting, pushing, beating, or causing bodily harm.",
  },
  {
    icon: HeartCrack,
    title: "Sexual violence",
    description: "Sexual contact or acts without free and informed consent.",
  },
  {
    icon: MessageCircleWarning,
    title: "Emotional abuse",
    description: "Threats, humiliation, intimidation, and controlling behavior.",
  },
  {
    icon: Wallet,
    title: "Economic abuse",
    description: "Controlling money or preventing someone from earning a living.",
  },
  {
    icon: Smartphone,
    title: "Digital abuse",
    description: "Online harassment, threats, and sharing private images without consent.",
  },
];

export default function ViolenceAwareness() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-widest text-[#718d16]">
            Recognize the signs
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[#263416] md:text-4xl">
            Violence has many faces.
          </h2>

          <p className="mt-4 leading-7 text-[#646b57]">
            Not all violence leaves visible marks. Understanding its
            different forms helps us recognize it and speak up.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {types.map((type, index) => {
            const Icon = type.icon;

            return (
              <article
                key={type.title}
                className="rounded-2xl border border-[#e2e8d0] bg-[#f8faed] p-6 transition hover:border-[#bfff00] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <Icon size={26} className="text-[#718d16]" />
                  <span className="text-xs font-bold text-[#a1ad7a]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-bold text-[#263416]">
                  {type.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#646b57]">
                  {type.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
