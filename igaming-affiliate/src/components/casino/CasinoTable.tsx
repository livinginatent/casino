"use client";

import { useMemo, useState } from "react";

import type { Casino } from "@/types/casino";
import { filterCasinos, type CasinoFilters as CasinoFiltersType } from "@/lib/utils";

import { CasinoCard } from "./CasinoCard";
import { CasinoFilters as CasinoFiltersBar } from "./CasinoFilters";
import { CasinoRow } from "./CasinoRow";

export interface CasinoTableProps {
  casinos: Casino[];
}

const initialFilters: CasinoFiltersType = {
  gameCategory: "All",
  paymentMethod: "All",
  minRating: 0,
  acceptsCrypto: false,
  noDeposit: false,
  searchQuery: "",
  sortBy: "rating",
};

export function CasinoTable({ casinos }: CasinoTableProps) {
  const [filters, setFilters] = useState<CasinoFiltersType>(initialFilters);
  const animKey = useMemo(() => JSON.stringify(filters), [filters]);

  const results = useMemo(
    () => filterCasinos(casinos, filters),
    [casinos, filters]
  );

  const onReset = () => setFilters(initialFilters);

  return (
    <div className="flex flex-col gap-4">
      <CasinoFiltersBar
        filters={filters}
        onChange={setFilters}
        onReset={onReset}
      />

      <div className="flex flex-col gap-3">
        <div className="text-sm text-muted">
          Showing <span className="font-semibold text-foreground">{results.length}</span> of{" "}
          <span className="font-semibold text-foreground">{casinos.length}</span>{" "}
          casinos
        </div>

        {results.length === 0 ? (
          <div className="animate-fade-in-up rounded-xl border border-white/10 bg-card p-8 text-center">
            <div className="text-base font-semibold text-foreground">
              No matches found
            </div>
            <p className="mt-2 text-sm text-muted">
              Try broadening your filters or searching for a different tag.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="mt-4 inline-flex h-11 items-center justify-center rounded-lg border border-white/10 bg-transparent px-5 text-sm font-semibold text-foreground transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div
              key={`desktop-${animKey}`}
              className="hidden md:block animate-fade-in-up"
            >
              <table className="w-full border-separate border-spacing-0">
                <thead>
                  <tr className="text-xs font-semibold uppercase tracking-wider text-muted">
                    <th className="w-14 px-4 py-3 text-left">Rank</th>
                    <th className="px-4 py-3 text-left">Casino</th>
                    <th className="px-4 py-3 text-left">Rating</th>
                    <th className="px-4 py-3 text-left">Bonus</th>
                    <th className="px-4 py-3 text-left">Payment</th>
                    <th className="px-4 py-3 text-left">License</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((casino, index) => (
                    <CasinoRow
                      key={casino.id}
                      casino={casino}
                      rank={index + 1}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            <div
              key={`mobile-${animKey}`}
              className="md:hidden animate-fade-in-up"
            >
              <div className="flex flex-col gap-4">
                {results.map((casino, index) => (
                  <CasinoCard
                    key={casino.id}
                    casino={casino}
                    rank={index + 1}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

