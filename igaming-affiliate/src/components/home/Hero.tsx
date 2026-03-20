import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-background">
      <div
        className="absolute inset-0"
        aria-hidden="true"
      >
        <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgb(var(--color-gold-rgb)_/_0.25),_transparent_55%)]" />
        <div className="h-full w-full bg-[radial-gradient(circle_at_bottom,_rgb(var(--color-green-rgb)_/_0.12),_transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Find the Best Online Casinos in 2026
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Independent reviews, verified bonuses, and expert ratings — no fluff.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="primary"
                size="lg"
                href="#top-casinos"
              >
                See Top Casinos
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="#how-we-rate"
              >
                How We Rate
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-background/40 p-4">
                <div className="text-xl font-bold text-foreground">500+</div>
                <div className="mt-1 text-sm font-semibold text-muted">
                  Casinos Reviewed
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-background/40 p-4">
                <div className="text-xl font-bold text-foreground">100%</div>
                <div className="mt-1 text-sm font-semibold text-muted">
                  Independent
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-background/40 p-4">
                <div className="text-xl font-bold text-foreground">Weekly</div>
                <div className="mt-1 text-sm font-semibold text-muted">
                  Updated
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

