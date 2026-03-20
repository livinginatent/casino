import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  variant: ButtonVariant;
  size: ButtonSize;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-green text-background hover:bg-green/90",
  secondary: "bg-card text-foreground border border-white/10 hover:bg-card/70",
  outline: "border border-white/15 bg-transparent hover:bg-white/5",
  ghost: "bg-transparent hover:bg-white/5 border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  variant,
  size,
  href,
  onClick,
  children,
  className,
  disabled,
}: ButtonProps) {
  const mergedClassName = cn(base, variantClasses[variant], sizeClasses[size], className);

  if (href) {
    return (
      <a
        href={disabled ? undefined : href}
        onClick={disabled ? undefined : onClick}
        className={cn(mergedClassName, disabled && "pointer-events-none opacity-60")}
        aria-disabled={disabled ? true : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(mergedClassName, disabled && "pointer-events-none opacity-60")}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

