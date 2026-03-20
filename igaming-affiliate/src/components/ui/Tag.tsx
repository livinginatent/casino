import { cn } from "@/lib/utils";

export type TagColor = "slate" | "gold" | "green" | "crypto";

export interface TagProps {
  label: string;
  color?: TagColor;
  className?: string;
}

const colorClasses: Record<TagColor, string> = {
  slate: "border-white/10 bg-card text-foreground",
  gold: "border-gold/40 bg-gold/10 text-gold",
  green: "border-green/40 bg-green/10 text-green",
  crypto: "border-fuchsia-500/35 bg-fuchsia-500/10 text-fuchsia-200",
};

export function Tag({ label, color = "slate", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        colorClasses[color],
        className
      )}
    >
      {label}
    </span>
  );
}

