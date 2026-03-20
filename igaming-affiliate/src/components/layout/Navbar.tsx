"use client";

import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_LINKS: Array<{ label: string; href: string }> = [
  { label: "Home", href: "/" },
  { label: "Top Casinos", href: "/#top-casinos" },
  { label: "Bonuses", href: "/#bonuses" },
  { label: "Reviews", href: "/#reviews" },
  { label: "About", href: "/#about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div className="relative flex items-center gap-3">
            <Link
              href="/"
              className="font-heading text-xl font-bold tracking-tight text-foreground"
              aria-label="CasinoRank Home"
            >
              CasinoRank
            </Link>
            <span
              className="absolute -right-2 -top-3 inline-flex h-8 items-center justify-center rounded-full border border-gold/40 bg-gold/10 px-2 text-xs font-bold text-gold"
              aria-label="18 plus"
            >
              18+
            </span>
          </div>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md px-2 py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button
                variant="outline"
                size="md"
                href="#responsible-gambling"
              >
                Play Responsibly
              </Button>
            </div>

            <button
              type="button"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-background md:hidden",
                "hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              )}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5 text-foreground" /> : <Menu className="h-5 w-5 text-foreground" />}
            </button>
          </div>
        </div>

        <div id={menuId} className={cn("md:hidden", open ? "block" : "hidden")}>
          <div className="pb-5">
            <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-card p-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold text-foreground hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md px-2 py-1"
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-2">
                <Button
                  variant="outline"
                  size="md"
                  href="#responsible-gambling"
                  onClick={() => setOpen(false)}
                  className="w-full"
                >
                  Play Responsibly
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

