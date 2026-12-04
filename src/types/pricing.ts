export type Currency = 'LKR' | 'USD';

export type PricingAmount = {
  amount: number;
  unitLabel: string;
};

export type PricingCta = {
  label: string;
  enquiryValue: string;
};

export type PricingPackage = {
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  price: PricingAmount;
  // Second price line: the multi-day extra-day rate, or the per-TB storage
  // rate. Null when the package has a single price.
  additionalCharge: PricingAmount | null;
  features: string[];
  // Null for add-ons, which render as a footnote line rather than a card.
  cta: PricingCta | null;
  isHighlighted: boolean;
};

// Keyed by category. Every key is always present, empty when nothing is
// published for it, so a strip can render its empty state without guarding.
export type PricingPackageGroups = {
  annualPlan: PricingPackage[];
  matchAccess: PricingPackage[];
  additionalService: PricingPackage[];
  addOn: PricingPackage[];
};

export type PricingData = {
  currency: Currency;
  availableCurrencies: Currency[];
  packages: PricingPackageGroups;
};

export type PricingResponse = {
  status: string;
  message: string;
  data: PricingData;
};
