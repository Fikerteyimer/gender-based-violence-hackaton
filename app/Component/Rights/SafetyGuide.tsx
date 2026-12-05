
import { ShieldCheck, HeartHandshake, Stethoscope, Scale } from "lucide-react";

const steps = [
  {
    icon: ShieldCheck,
    title: "Prioritize your safety",
    description: "If you are in immediate danger, try to reach a safer place.",
  },
  {
    icon: Stethoscope,
    title: "Seek medical care",
    description: "A health facility can provide treatment and medical support.",
  },
  {
    icon: HeartHandshake,
    title: "Reach out for support",
    description: "Talk to someone you trust. You do not have to face this alone.",
  },
  {
    icon: Scale,
    title: "Know your options",
    description: "Explore psychological, legal, and protection services.",
  },
];

export default function SafetyGuide() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-[#718d16]">
            You are not alone
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-[#263416] md:text-4xl">
            What can you do when your rights are violated?
          </h2>

          <p className="mt-5 leading-8 text-[#646b57]">
            Every situation is different. You deserve to be heard,
            respected, and supported. Choose the steps that feel safe
            for you.
          </p>
        </div>

        <div className="space-y-7">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.title} className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#bfff00]/40 text-[#536b20]">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-[#263416]">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#646b57]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
