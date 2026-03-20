import type { PaymentMethod } from "@/types/casino";
import type { Casino } from "@/types/casino";

import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { cn } from "@/lib/utils";

export interface CasinoRowProps {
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

export function CasinoRow({ casino, rank }: CasinoRowProps) {
  const paymentMethods = casino.paymentMethods.slice(0, 4);
  const extraPaymentCount = casino.paymentMethods.length - paymentMethods.length;

  return (
    <tr
      className={cn(
        "border-t border-white/5 transition-colors hover:bg-white/5",
        rank % 2 === 0 && "bg-white/3"
      )}
    >
      <td
        className={cn(
          "w-14 px-4 py-4 align-top",
          casino.isRecommended && "border-l border-gold/50 pl-4"
        )}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-sm font-bold text-gold">
          {rank}
        </div>
      </td>

      <td className="px-4 py-4 align-top">
        <div className="flex items-start gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={casino.logo}
            alt={`${casino.name} logo`}
            className="h-10 w-auto rounded-md border border-white/10 bg-background"
            width={80}
            height={40}
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-sm font-semibold text-foreground sm:text-base">
                {casino.name}
              </p>
              {casino.isRecommended ? (
                <Badge label="Recommended" variant="recommended" />
              ) : null}
            </div>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {casino.tags.map((tag) => (
                <Badge key={tag} label={tag} variant={tagToVariant(tag)} />
              ))}
            </div>
          </div>
        </div>
      </td>

      <td className="px-4 py-4 align-top">
        <StarRating rating={casino.userRating} showNumber={false} size="sm" />
        <div className="mt-1 text-xs text-muted">{casino.reviewCount} reviews</div>
      </td>

      <td className="px-4 py-4 align-top">
        <div className="flex flex-col gap-1">
          <div className="text-sm font-semibold text-foreground">
            {casino.bonus.amount}
          </div>
          <div className="text-xs text-muted">
            Wagering: {casino.bonus.wageringRequirement}
          </div>
        </div>
      </td>

      <td className="px-4 py-4 align-top">
        <div className="flex flex-wrap items-center gap-2">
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
      </td>

      <td className="px-4 py-4 align-top">
        <Badge label={casino.license} variant="default" />
      </td>

      <td className="px-4 py-4 align-top">
        <div className="flex flex-col gap-2">
          <Button
            variant="primary"
            size="sm"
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
      </td>
    </tr>
  );
}

