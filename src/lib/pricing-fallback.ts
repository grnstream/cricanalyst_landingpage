// Last-resort pricing, rendered when the API is unreachable.
//
// A marketing page must never show an empty pricing section because of a
// network hiccup, so the strips fall back to this copy instead. It mirrors the
// LKR records seeded by the backend's scripts/seed-pricing-packages.js —
// keep the two in step when prices change, or visitors can be shown a stale
// figure during an outage.

import type { PricingData } from '@/types/pricing';

export const PRICING_FALLBACK: PricingData = {
  currency: 'LKR',
  availableCurrencies: ['LKR'],
  packages: {
    annualPlan: [
      {
        slug: 'basic',
        name: 'Basic',
        tagline: 'Essential cricket analytics',
        description: null,
        price: { amount: 250000, unitLabel: 'per year' },
        additionalCharge: null,
        features: [
          'CricAnalyst software access',
          'Online training',
          'Online support',
        ],
        cta: { label: 'Enquire About Basic', enquiryValue: 'basic-plan' },
        isHighlighted: false,
      },
      {
        slug: 'professional',
        name: 'Professional',
        tagline: 'Extended analytics capabilities',
        description: null,
        price: { amount: 375000, unitLabel: 'per year' },
        additionalCharge: null,
        features: [
          'Everything in Basic',
          'Up to 1 TB cloud storage',
          'Additional storage options',
        ],
        cta: {
          label: 'Enquire About Professional',
          enquiryValue: 'professional-plan',
        },
        isHighlighted: true,
      },
      {
        slug: 'enterprise',
        name: 'Enterprise',
        tagline: 'Comprehensive analytical support',
        description: null,
        price: { amount: 500000, unitLabel: 'per year' },
        additionalCharge: null,
        features: [
          'Everything in Professional',
          'Full analytical support',
          'Custom reporting',
        ],
        cta: {
          label: 'Enquire About Enterprise',
          enquiryValue: 'enterprise-plan',
        },
        isHighlighted: false,
      },
    ],
    matchAccess: [
      {
        slug: 'single-day-match',
        name: 'Single-Day Match',
        tagline: null,
        description:
          'Ideal for limited-overs matches, friendly fixtures and single-day cricket events.',
        price: { amount: 10000, unitLabel: 'per match day' },
        additionalCharge: null,
        features: ['One-day software access', 'No annual commitment'],
        cta: {
          label: 'Request Match Access',
          enquiryValue: 'single-day-match',
        },
        isHighlighted: false,
      },
      {
        slug: 'multi-day-match',
        name: 'Multi-Day Match',
        tagline: null,
        description:
          'Designed for traditional cricket fixtures and matches extending over multiple days.',
        price: { amount: 10000, unitLabel: 'for the first day' },
        additionalCharge: { amount: 7500, unitLabel: 'per additional day' },
        features: [
          'Multi-day software access',
          'Reduced additional-day rate',
        ],
        cta: { label: 'Request Match Access', enquiryValue: 'multi-day-match' },
        isHighlighted: false,
      },
    ],
    additionalService: [
      {
        slug: 'video-feed-setup',
        name: 'Video Feed Setup',
        tagline: null,
        description:
          'Capture the action with a dedicated camera setup at your cricket ground.',
        price: { amount: 20000, unitLabel: 'per day' },
        additionalCharge: null,
        features: [
          'Provision of up to two cameras',
          'On-site camera installation',
          'Match video feed setup',
        ],
        cta: { label: 'Request Video Setup', enquiryValue: 'video-feed-setup' },
        isHighlighted: false,
      },
      {
        slug: 'on-site-match-analyst',
        name: 'On-Site Match Analyst',
        tagline: null,
        description:
          'Let a dedicated match analyst handle your match data capture and standard reporting.',
        price: { amount: 5000, unitLabel: 'per match day' },
        additionalCharge: null,
        features: [
          'Dedicated on-site analyst',
          'Ball-by-ball data capture',
          'Standard match reporting',
        ],
        cta: {
          label: 'Request an Analyst',
          enquiryValue: 'on-site-match-analyst',
        },
        isHighlighted: false,
      },
    ],
    addOn: [
      {
        slug: 'cloud-storage',
        name: 'Additional cloud storage',
        tagline: null,
        description: null,
        price: { amount: 125000, unitLabel: 'per TB annually' },
        additionalCharge: null,
        features: [],
        cta: null,
        isHighlighted: false,
      },
    ],
  },
};
