export type PaymentMethod =
  | "Visa"
  | "Mastercard"
  | "PayPal"
  | "Bitcoin"
  | "Skrill"
  | "Neteller"
  | "Paysafecard";

export type GameCategory =
  | "Slots"
  | "Live Casino"
  | "Table Games"
  | "Sports"
  | "Poker";

export type LicenseType =
  | "MGA"
  | "UKGC"
  | "Curaçao"
  | "Gibraltar"
  | "ADM"
  | "KGC";

export interface Casino {
  id: string;
  name: string;
  logo: string;
  rating: number;
  userRating: number;
  reviewCount: number;
  bonus: {
    amount: string;
    wageringRequirement: string;
    noDeposit: boolean;
  };
  paymentMethods: PaymentMethod[];
  games: GameCategory[];
  license: LicenseType;
  minDeposit: number;
  established: number;
  affiliateUrl: string;
  reviewUrl: string;
  tags: string[];
  isRecommended: boolean;
  acceptsCrypto: boolean;
}

