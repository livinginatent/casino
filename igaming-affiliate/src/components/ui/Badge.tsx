import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "hot" | "new" | "crypto" | "recommended";

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
  children?: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "border-white/10 bg-card text-foreground",
  hot: "border-gold/40 bg-gold/10 text-gold",
  new: "border-green/40 bg-green/10 text-green",
  crypto: "border-fuchsia-500/35 bg-fuchsia-500/10 text-fuchsia-200",
  recommended: "border-gold/60 bg-gold/15 text-gold",
};

export function Badge({
  label,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold",
        variantClasses[variant],
        className
      )}
    >
      {label}
    </span>
  );
}

