import type { Metadata } from "next";
import { JsonLdScript } from "next-seo";

import { CasinoTable } from "@/components/casino/CasinoTable";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TrustBadges } from "@/components/home/TrustBadges";
import { casinos } from "@/data/casinos";

export const metadata: Metadata = {
  title:
    "Best Online Casinos 2025 | Expert Reviews & Bonuses | CasinoRank",
  description:
    "Compare top online casinos with independent expert reviews, verified bonuses, and player ratings. Find the best casino for you.",
  keywords:
    "best online casinos, casino bonuses, casino reviews, online gambling",
  openGraph: {
    title: "Best Online Casinos 2025 | CasinoRank",
    description: "Independent casino reviews and verified bonuses.",
    type: "website",
    url: "https://casinorank.com",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "CasinoRank" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Online Casinos 2025 | CasinoRank",
    description: "Independent casino reviews and verified bonuses.",
  },
  alternates: {
    canonical: "https://casinorank.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: casinos.map((casino, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Casino",
      name: casino.name,
      url: casino.affiliateUrl,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: casino.rating,
        reviewCount: casino.reviewCount,
      },
    },
  })),
};

export default function Home() {
  return (
    <>
      <main className="flex flex-col gap-12">
        <Hero />
        <TrustBadges />

        <section id="top-casinos" className="pt-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-heading font-bold tracking-tight text-foreground sm:text-3xl">
                Top Rated Casinos This Month
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Hand-picked for reliability and bonus quality, these casinos
                pair independent reviews with verified offers. Use the filters
                to find the best match for your deposit size, payment method,
                and preferred games.
              </p>
            </div>

            <div className="mt-8">
              <CasinoTable casinos={casinos} />
            </div>
          </div>
        </section>

        <HowItWorks />

        <section id="bonuses" className="pt-2">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-white/10 bg-card p-6 sm:p-8">
              <h3 className="text-xl font-heading font-bold text-foreground">
                Verified Bonuses, No Fluff
              </h3>
              <p className="mt-2 text-muted">
                We verify bonus wagering and highlight no-deposit promos when they
                genuinely fit your play style.
              </p>
            </div>
          </div>
        </section>

        <section id="reviews" className="pt-2">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-white/10 bg-card p-6 sm:p-8">
              <h3 className="text-xl font-heading font-bold text-foreground">
                Independent Reviews & Expert Ratings
              </h3>
              <p className="mt-2 text-muted">
                Our scoring focuses on game variety, payout speed signals, and
                bonus transparency.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="pt-2">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-white/10 bg-card p-6 sm:p-8">
              <h3 className="text-xl font-heading font-bold text-foreground">
                About CasinoRank
              </h3>
              <p className="mt-2 text-muted">
                CasinoRank is built for players who want clear information before
                making deposits.
              </p>
            </div>
          </div>
        </section>

        <section id="responsible-gambling" className="pb-16 pt-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-white/10 bg-card p-6 sm:p-8">
              <h3 className="text-lg font-heading font-bold text-foreground">
                Responsible Gambling
              </h3>
              <p className="mt-2 text-muted">
                Casino gambling involves risk. Please play responsibly and only
                with money you can afford to lose.
              </p>
              <p className="mt-2 text-muted">
                Learn more from{" "}
                <a
                  href="https://www.gamcare.org.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline underline-offset-4 hover:text-gold/80"
                >
                  GamCare
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <JsonLdScript
        id="casinorank-itemlist-jsonld"
        scriptKey="casinorank-itemlist"
        data={itemListJsonLd}
      />
    </>
  );
}
