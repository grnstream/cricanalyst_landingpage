// Last-resort pricing, rendered when the API is unreachable.
//
// A marketing page must never show an empty pricing section because of a
// network hiccup, so the strips fall back to this copy instead. It mirrors the
// records seeded by the backend's scripts/seed-pricing-packages.js — keep the
// two in step when prices change, or visitors can be shown a stale figure
// during an outage.
//
// Copy is written once and the amounts are keyed by currency, matching the
// seed script's shape, so the .lk and .io sites cannot fall back to each
// other's prices.

import type {
  Currency,
  PricingData,
  PricingPackage,
  PricingPackageGroups,
} from "@/types/pricing";

type FallbackDefinition = {
  slug: string;
  name: string;
  tagline?: string;
  description?: string;
  amounts: Partial<Record<Currency, number>>;
  priceUnitLabel: string;
  additionalChargeAmounts?: Partial<Record<Currency, number>>;
  additionalChargeUnitLabel?: string;
  features: string[];
  ctaLabel?: string;
  enquiryValue?: string;
  isHighlighted?: boolean;
};

const ANNUAL_PLANS: FallbackDefinition[] = [
  {
    slug: "basic",
    name: "Basic",
    tagline: "Essential cricket analytics",
    amounts: { LKR: 250000, USD: 2250 },
    priceUnitLabel: "per year",
    features: [
      "CricAnalyst software access",
      "Online training",
      "Online support",
    ],
    ctaLabel: "Enquire About Basic",
    enquiryValue: "basic-plan",
  },
  {
    slug: "professional",
    name: "Professional",
    tagline: "Extended analytics capabilities",
    amounts: { LKR: 375000, USD: 3400 },
    priceUnitLabel: "per year",
    features: [
      "Everything in Basic",
      "Up to 5 TB cloud storage",
      "Additional storage options",
    ],
    ctaLabel: "Enquire About Professional",
    enquiryValue: "professional-plan",
    isHighlighted: true,
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    tagline: "Comprehensive analytical support",
    amounts: { LKR: 500000, USD: 4500 },
    priceUnitLabel: "per year",
    features: [
      "Everything in Professional",
      "Full analytical support",
      "Custom reporting",
    ],
    ctaLabel: "Enquire About Enterprise",
    enquiryValue: "enterprise-plan",
  },
];

const MATCH_ACCESS: FallbackDefinition[] = [
  {
    slug: "single-day-match",
    name: "Single-Day Match",
    description:
      "Ideal for limited-overs matches, friendly fixtures and single-day cricket events.",
    amounts: { LKR: 10000, USD: 90 },
    priceUnitLabel: "per match day",
    features: ["One-day software access", "No annual commitment"],
    ctaLabel: "Request Match Access",
    enquiryValue: "single-day-match",
  },
  {
    slug: "multi-day-match",
    name: "Multi-Day Match",
    description:
      "Designed for traditional cricket fixtures and matches extending over multiple days.",
    amounts: { LKR: 10000, USD: 90 },
    priceUnitLabel: "for the first day",
    additionalChargeAmounts: { LKR: 7500, USD: 69 },
    additionalChargeUnitLabel: "per additional day",
    features: ["Multi-day software access", "Reduced additional-day rate"],
    ctaLabel: "Request Match Access",
    enquiryValue: "multi-day-match",
  },
];

const ADDITIONAL_SERVICES: FallbackDefinition[] = [
  {
    slug: "video-feed-setup",
    name: "Video Feed Setup",
    description:
      "Capture the action with a dedicated camera setup at your cricket ground.",
    amounts: { LKR: 20000, USD: 180 },
    priceUnitLabel: "per day",
    features: [
      "Provision of up to two cameras",
      "On-site camera installation",
      "Match video feed setup",
    ],
    ctaLabel: "Request Video Setup",
    enquiryValue: "video-feed-setup",
  },
  {
    slug: "on-site-match-analyst",
    name: "On-Site Match Analyst",
    description:
      "Let a dedicated match analyst handle your match data capture and standard reporting.",
    amounts: { LKR: 5000, USD: 45 },
    priceUnitLabel: "per match day",
    features: [
      "Dedicated on-site analyst",
      "Ball-by-ball data capture",
      "Standard match reporting",
    ],
    ctaLabel: "Request an Analyst",
    enquiryValue: "on-site-match-analyst",
  },
];

const ADD_ONS: FallbackDefinition[] = [
  {
    // LKR only — no USD rate has been set for extra storage, so the .io site
    // shows no storage footnote, matching the backend.
    slug: "cloud-storage",
    name: "Additional cloud storage",
    amounts: { LKR: 125000 },
    priceUnitLabel: "per 5TB annually",
    features: [],
  },
];

// Returns null when the package carries no price in this currency, mirroring
// how the backend omits it.
function toPackage(
  definition: FallbackDefinition,
  currency: Currency,
): PricingPackage | null {
  const amount = definition.amounts[currency];

  if (typeof amount !== "number") {
    return null;
  }

  const additionalChargeAmount = definition.additionalChargeAmounts?.[currency];

  return {
    slug: definition.slug,
    name: definition.name,
    tagline: definition.tagline ?? null,
    description: definition.description ?? null,
    price: { amount, unitLabel: definition.priceUnitLabel },
    additionalCharge:
      typeof additionalChargeAmount === "number"
        ? {
            amount: additionalChargeAmount,
            unitLabel: definition.additionalChargeUnitLabel ?? "",
          }
        : null,
    features: definition.features,
    cta: definition.ctaLabel
      ? {
          label: definition.ctaLabel,
          enquiryValue: definition.enquiryValue ?? definition.slug,
        }
      : null,
    isHighlighted: definition.isHighlighted ?? false,
  };
}

function toGroup(
  definitions: FallbackDefinition[],
  currency: Currency,
): PricingPackage[] {
  return definitions
    .map((definition) => toPackage(definition, currency))
    .filter((pricingPackage): pricingPackage is PricingPackage =>
      Boolean(pricingPackage),
    );
}

export function getPricingFallback(currency: Currency): PricingData {
  const packages: PricingPackageGroups = {
    annualPlan: toGroup(ANNUAL_PLANS, currency),
    matchAccess: toGroup(MATCH_ACCESS, currency),
    additionalService: toGroup(ADDITIONAL_SERVICES, currency),
    addOn: toGroup(ADD_ONS, currency),
  };

  return {
    currency,
    availableCurrencies: [currency],
    packages,
  };
}
