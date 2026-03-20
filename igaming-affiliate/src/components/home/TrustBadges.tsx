import {
  BadgeCheck,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";

export function TrustBadges() {
  return (
    <section className="border-y border-white/10 bg-trust">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-background/30 p-4">
            <ShieldCheck className="h-5 w-5 text-gold" aria-hidden="true" />
            <div className="text-sm font-semibold text-foreground">
              Independent Reviews
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-background/30 p-4">
            <BadgeCheck className="h-5 w-5 text-gold" aria-hidden="true" />
            <div className="text-sm font-semibold text-foreground">
              Verified Bonuses
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-background/30 p-4">
            <Zap className="h-5 w-5 text-gold" aria-hidden="true" />
            <div className="text-sm font-semibold text-foreground">
              Fast Payout Tested
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-background/30 p-4">
            <Star className="h-5 w-5 text-gold" aria-hidden="true" />
            <div className="text-sm font-semibold text-foreground">
              Licensed Casinos Only
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

