import { clsx, type ClassValue } from "clsx";

import type { Casino, GameCategory, PaymentMethod } from "@/types/casino";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export type CasinoFilters = {
  gameCategory: string;
  paymentMethod: string;
  minRating: number;
  acceptsCrypto: boolean;
  noDeposit: boolean;
  searchQuery: string;
  sortBy: "rating" | "bonus" | "established" | "minDeposit";
};

function parseBonusPrimaryValue(amount: string): number {
  const normalized = amount.replaceAll(",", "");
  const match = normalized.match(/(\d+(\.\d+)?)/);
  return match ? Number(match[1]) : 0;
}

function includesSearch(casino: Casino, searchQuery: string): boolean {
  const q = searchQuery.trim().toLowerCase();
  if (q.length === 0) return true;

  const nameMatch = casino.name.toLowerCase().includes(q);
  const tagMatch = casino.tags.some((t) => t.toLowerCase().includes(q));
  return nameMatch || tagMatch;
}

export function filterCasinos(
  casinos: Casino[],
  filters: CasinoFilters
): Casino[] {
  const normalizedGameCategory = filters.gameCategory;
  const normalizedPaymentMethod = filters.paymentMethod;

  const filtered = casinos
    .filter((casino) => includesSearch(casino, filters.searchQuery))
    .filter((casino) =>
      normalizedGameCategory === "All"
        ? true
        : casino.games.includes(
            normalizedGameCategory as GameCategory
          )
    )
    .filter((casino) =>
      normalizedPaymentMethod === "All"
        ? true
        : casino.paymentMethods.includes(
            normalizedPaymentMethod as PaymentMethod
          )
    )
    .filter((casino) => casino.rating >= filters.minRating)
    .filter((casino) => (filters.acceptsCrypto ? casino.acceptsCrypto : true))
    .filter((casino) => (filters.noDeposit ? casino.bonus.noDeposit : true));

  const sorted = [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case "rating": {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return b.userRating - a.userRating;
      }
      case "bonus": {
        const bonusA = parseBonusPrimaryValue(a.bonus.amount);
        const bonusB = parseBonusPrimaryValue(b.bonus.amount);
        if (bonusB !== bonusA) return bonusB - bonusA;
        return b.rating - a.rating;
      }
      case "established": {
        if (b.established !== a.established)
          return b.established - a.established;
        return b.rating - a.rating;
      }
      case "minDeposit": {
        if (a.minDeposit !== b.minDeposit) return a.minDeposit - b.minDeposit;
        return b.rating - a.rating;
      }
      default:
        return b.rating - a.rating;
    }
  });

  return sorted;
}

