// Section copy for the pricing page.
//
// Headings and supporting text live here rather than in the database: they are
// marketing copy, changed in a deploy alongside the layout they belong to.
// Only the packages and their prices come from the API, because sales edits
// those independently and they differ per currency.

// Where sales enquiries go. Declared once here so the mailto links in the
// copy and the address printed in the call to action can never disagree.
export const SALES_EMAIL = "sales@cricanalyst.io";

// Marker inside a copy string, replaced at render time by a mailto link to
// SALES_EMAIL. Kept as a token rather than splitting the sentence into
// fragments so the copy stays readable and translatable as one phrase.
export const SALES_TEAM_TOKEN = "{salesTeam}";

// The words the link is wrapped around where the token appears.
export const SALES_TEAM_LINK_LABEL = "sales team";

export const PRICING_TABS = {
  ANNUAL: "annual",
  MATCH: "match",
} as const;

export type PricingTab = (typeof PRICING_TABS)[keyof typeof PRICING_TABS];

export const PRICING_SECTION = {
  heading: "Simple Pricing Plans",
  supportingText:
    "Choose the plan that fits your team. Subscribe annually, or pay only for the matches you play.",
  tabs: [
    { id: PRICING_TABS.ANNUAL, label: "Annual Plans" },
    { id: PRICING_TABS.MATCH, label: "Match Based" },
  ],
  annual: {
    eyebrow: "Annual Subscription",
    heading: "Choose the Right Plan for Your Team",
    supportingText:
      "Explore our annual subscription plans designed to meet the cricket analytics needs of schools, clubs, academies and professional teams. Contact our {salesTeam} to discuss your requirements and get started.",
    footnote:
      "All annual subscriptions are arranged through our sales team and activated upon payment confirmation.",
  },
  match: {
    eyebrow: "Pay As You Play",
    heading: "Flexible Access for Every Match",
    supportingText:
      "Access CricAnalyst for individual cricket matches without an annual subscription. Share your match schedule with our {salesTeam} to arrange software access and any additional services you require.",
    footnote:
      "Arrangements in advance and payment confirmations are required before software access is granted. Terms & Conditions apply.",
  },
} as const;

export const ADDITIONAL_SERVICES_SECTION = {
  eyebrow: "Enhance Your Match Experience",
  heading: "Enhance Your Cricket Analytics Experience",
  supportingText:
    "Complement your CricAnalyst subscription with professional video feed setup and on-site match analyst support. Contact our team to arrange the services based on your match requirements.",
  footnote:
    "Additional services are subject to availability and prior arrangements with our sales team. Terms & Conditions apply.",
} as const;

export const PRICING_CTA_SECTION = {
  eyebrow: "Let's Talk Cricket Analytics",
  heading: "Find the Right Solution for Your Team",
  supportingText:
    "Whether you are managing a school cricket team, a professional club, an academy or a tournament, our team is here to help you find the right CricAnalyst solution.",
  buttonLabel: "Contact Our Sales Team",
  salesEmail: SALES_EMAIL,
} as const;

// Sent as the enquiry subject when someone opens the form from the general
// call to action rather than from a specific package card.
export const GENERAL_ENQUIRY_VALUE = "general-enquiry";
