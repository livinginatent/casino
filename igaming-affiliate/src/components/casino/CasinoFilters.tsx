import type { ChangeEvent } from "react";

import type { CasinoFilters as CasinoFiltersType } from "@/lib/utils";
import type { GameCategory, PaymentMethod } from "@/types/casino";

export interface CasinoFiltersProps {
  filters: CasinoFiltersType;
  onChange: (next: CasinoFiltersType) => void;
  onReset: () => void;
}

const GAME_CATEGORIES: Array<GameCategory | "All"> = [
  "All",
  "Slots",
  "Live Casino",
  "Table Games",
  "Sports",
  "Poker",
];

const PAYMENT_METHODS: Array<PaymentMethod | "All"> = [
  "All",
  "Visa",
  "Mastercard",
  "PayPal",
  "Bitcoin",
  "Skrill",
  "Neteller",
  "Paysafecard",
];

const SORT_OPTIONS: Array<CasinoFiltersType["sortBy"]> = [
  "rating",
  "bonus",
  "established",
  "minDeposit",
];

export function CasinoFilters({
  filters,
  onChange,
  onReset,
}: CasinoFiltersProps) {
  const updateField = <K extends keyof CasinoFiltersType>(
    key: K,
    value: CasinoFiltersType[K]
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const onSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateField("searchQuery", e.target.value);
  };

  const onMinRatingChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateField("minRating", Number(e.target.value));
  };

  return (
    <div className="rounded-xl border border-white/10 bg-card p-4 sm:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <div className="flex-1">
          <label
            htmlFor="casino-search"
            className="text-sm font-semibold text-foreground"
          >
            Search
          </label>
          <input
            id="casino-search"
            name="casino-search"
            type="search"
            value={filters.searchQuery}
            onChange={onSearchChange}
            placeholder="Name or tag (e.g. Crypto)"
            className="mt-1 w-full rounded-lg border border-white/10 bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-gold/60"
          />
        </div>

        <div className="flex-1">
          <label
            htmlFor="casino-game-category"
            className="text-sm font-semibold text-foreground"
          >
            Game Category
          </label>
          <select
            id="casino-game-category"
            name="casino-game-category"
            value={filters.gameCategory}
            onChange={(e) => updateField("gameCategory", e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/10 bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            {GAME_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label
            htmlFor="casino-payment-method"
            className="text-sm font-semibold text-foreground"
          >
            Payment Method
          </label>
          <select
            id="casino-payment-method"
            name="casino-payment-method"
            value={filters.paymentMethod}
            onChange={(e) => updateField("paymentMethod", e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/10 bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            {PAYMENT_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label
            htmlFor="casino-min-rating"
            className="text-sm font-semibold text-foreground"
          >
            Min Rating ({filters.minRating.toFixed(1)})
          </label>
          <input
            id="casino-min-rating"
            name="casino-min-rating"
            type="range"
            min={0}
            max={10}
            step={0.1}
            value={filters.minRating}
            onChange={onMinRatingChange}
            className="mt-2 w-full accent-gold"
            aria-label="Minimum rating"
          />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label
            htmlFor="casino-accepts-crypto"
            className="flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            <input
              id="casino-accepts-crypto"
              type="checkbox"
              checked={filters.acceptsCrypto}
              onChange={(e) => updateField("acceptsCrypto", e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            Crypto
          </label>

          <label
            htmlFor="casino-no-deposit"
            className="flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            <input
              id="casino-no-deposit"
              type="checkbox"
              checked={filters.noDeposit}
              onChange={(e) => updateField("noDeposit", e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            No Deposit
          </label>
        </div>

        <div className="flex-1">
          <label
            htmlFor="casino-sort-by"
            className="text-sm font-semibold text-foreground"
          >
            Sort By
          </label>
          <select
            id="casino-sort-by"
            name="casino-sort-by"
            value={filters.sortBy}
            onChange={(e) => updateField("sortBy", e.target.value as CasinoFiltersType["sortBy"])}
            className="mt-1 w-full rounded-lg border border-white/10 bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            {SORT_OPTIONS.map((sortBy) => (
              <option key={sortBy} value={sortBy}>
                {sortBy === "rating"
                  ? "Rating"
                  : sortBy === "bonus"
                    ? "Bonus"
                    : sortBy === "established"
                      ? "Established"
                      : "Min Deposit"}
              </option>
            ))}
          </select>
        </div>

        <div className="md:ml-auto">
          <button
            type="button"
            onClick={onReset}
            className="mt-1 inline-flex h-11 items-center justify-center rounded-lg border border-white/10 bg-transparent px-4 text-sm font-semibold text-foreground transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}

