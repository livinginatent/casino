import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="font-heading text-sm font-bold text-foreground">
              About
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              CasinoRank provides independent online casino reviews, verified
              bonuses, and transparent scoring to help you play with clarity.
            </p>
          </div>

          <div>
            <div className="font-heading text-sm font-bold text-foreground">
              Quick Links
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link href="/#top-casinos" className="text-muted hover:text-foreground">
                Top Casinos
              </Link>
              <Link href="/#bonuses" className="text-muted hover:text-foreground">
                Verified Bonuses
              </Link>
              <Link href="/#reviews" className="text-muted hover:text-foreground">
                Reviews
              </Link>
              <Link href="/#about" className="text-muted hover:text-foreground">
                About
              </Link>
            </div>
          </div>

          <div>
            <div className="font-heading text-sm font-bold text-foreground">
              Categories
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link href="/#top-casinos" className="text-muted hover:text-foreground">
                Slots
              </Link>
              <Link href="/#top-casinos" className="text-muted hover:text-foreground">
                Live Casino
              </Link>
              <Link href="/#top-casinos" className="text-muted hover:text-foreground">
                Table Games
              </Link>
              <Link href="/#top-casinos" className="text-muted hover:text-foreground">
                Sports & Poker
              </Link>
            </div>
          </div>

          <div>
            <div className="font-heading text-sm font-bold text-foreground">
              Contact
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Questions or partnership ideas?
              <br />
              Email:{" "}
              <a
                href="mailto:hello@casinorank.com"
                className="text-gold hover:text-gold/80"
              >
                hello@casinorank.com
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-white/10 bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 px-3 text-sm font-bold text-gold">
                18+
              </span>
              <div className="text-sm leading-relaxed text-muted">
                <div className="font-semibold text-foreground">
                  Responsible Gambling
                </div>
                Gambling involves risk. Please play responsibly and use
                responsible gambling tools available via{" "}
                <a
                  href="https://www.gamcare.org.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline underline-offset-4 hover:text-gold/80"
                >
                  GamCare
                </a>{" "}
                and{" "}
                <a
                  href="https://www.begambleaware.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline underline-offset-4 hover:text-gold/80"
                >
                  BeGambleAware
                </a>
                .
              </div>
            </div>

            <div className="text-sm leading-relaxed text-muted">
              <div className="font-semibold text-foreground">
                Regulatory Notice
              </div>
              CasinoRank is an affiliate-style information site and does not offer
              gambling services directly.
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-6 text-sm text-muted">
            © {year} CasinoRank. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

