import type { Casino, PaymentMethod } from "@/types/casino";

import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { cn } from "@/lib/utils";

export interface CasinoCardProps {
  casino: Casino;
  rank: number;
}

function tagToVariant(tag: string): BadgeVariant {
  const normalized = tag.toLowerCase();

  if (normalized.includes("crypto")) return "crypto";
  if (normalized.includes("hot")) return "hot";
  if (normalized === "new" || normalized.includes("new")) return "new";
  if (
    normalized.includes("editor") ||
    normalized.includes("recommended") ||
    normalized.includes("pick")
  ) {
    return "recommended";
  }

  return "default";
}

function methodInitials(method: PaymentMethod): string {
  switch (method) {
    case "Visa":
      return "V";
    case "Mastercard":
      return "MC";
    case "PayPal":
      return "PP";
    case "Bitcoin":
      return "BTC";
    case "Skrill":
      return "SK";
    case "Neteller":
      return "NE";
    case "Paysafecard":
      return "PSC";
  }

  return "";
}

export function CasinoCard({ casino, rank }: CasinoCardProps) {
  const paymentMethods = casino.paymentMethods.slice(0, 3);
  const extraPaymentCount = casino.paymentMethods.length - paymentMethods.length;

  return (
    <div
      className={cn(
        "rounded-xl border border-white/10 bg-card p-5",
        casino.isRecommended && "border-l-2 border-gold/50"
      )}
    >
      <div className="flex items-start gap-3">
        <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-sm font-bold text-gold">
          {rank}
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={casino.logo}
          alt={`${casino.name} logo`}
          className="h-10 w-auto rounded-md border border-white/10 bg-background"
          width={80}
          height={40}
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-base font-semibold text-foreground">
              {casino.name}
            </p>
            {casino.isRecommended ? (
              <Badge label="Recommended" variant="recommended" />
            ) : null}
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {casino.tags.slice(0, 4).map((tag) => (
              <Badge key={tag} label={tag} variant={tagToVariant(tag)} />
            ))}
            {casino.tags.length > 4 ? (
              <span className="text-xs font-semibold text-muted">
                +{casino.tags.length - 4} more
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <StarRating
            rating={casino.userRating}
            showNumber={true}
            size="sm"
          />
          <Badge label={casino.license} variant="default" />
        </div>

        <div>
          <div className="text-sm font-semibold text-foreground">
            {casino.bonus.amount}
          </div>
          <div className="mt-1 text-xs text-muted">
            Wagering: {casino.bonus.wageringRequirement}
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-foreground">
            Payment Methods
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="inline-flex h-7 items-center justify-center rounded-lg border border-white/10 bg-background px-2 text-xs font-bold text-foreground"
                aria-label={`Payment method ${method}`}
              >
                {methodInitials(method)}
              </span>
            ))}
            {extraPaymentCount > 0 ? (
              <span className="text-xs font-semibold text-muted">
                +{extraPaymentCount} more
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            variant="primary"
            size="md"
            href={casino.affiliateUrl}
            aria-label={`Visit ${casino.name}`}
          >
            Visit Casino
          </Button>

          <a
            href={casino.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-gold underline underline-offset-4 hover:text-gold/80"
          >
            Read Review
          </a>
        </div>
      </div>
    </div>
  );
}

