import { Search, ShieldCheck, Star } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "We Test",
    description:
      "We review bonus terms, payout signals, and game variety so you can deposit with confidence.",
    icon: Search,
  },
  {
    number: "02",
    title: "We Rate",
    description:
      "Our scoring highlights transparency and player value, not marketing noise.",
    icon: Star,
  },
  {
    number: "03",
    title: "You Play Safe",
    description:
      "Use filters and clear guidance to choose casinos that match your preferences.",
    icon: ShieldCheck,
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-we-rate" className="pt-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-white/10 bg-card p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            How We Rate
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            A simple process designed to keep bonuses fair and information clear.
          </p>

          <div className="mt-8 flex flex-col gap-4 md:flex-row">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex-1 rounded-lg border border-white/10 bg-background/30 p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-sm font-bold text-gold">
                    {step.number}
                  </div>
                  <step.icon className="h-5 w-5 text-gold" aria-hidden="true" />
                  <div className="text-lg font-semibold text-foreground">
                    {step.title}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

