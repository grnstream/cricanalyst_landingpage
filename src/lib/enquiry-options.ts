// Builds the "Interested in" dropdown from whatever pricing is actually
// published, so the options can never drift from the cards on the page.

import { GENERAL_ENQUIRY_VALUE } from "@/constants/pricing-content";
import { areOnSiteServicesAvailable } from "@/constants/region";
import type { PricingPackageGroups } from "@/types/pricing";

export type EnquiryOption = {
  value: string;
  label: string;
};

export type EnquiryOptionGroup = {
  label: string;
  options: EnquiryOption[];
};

export const GENERAL_ENQUIRY_OPTION: EnquiryOption = {
  value: GENERAL_ENQUIRY_VALUE,
  label: "General enquiry",
};

export function buildEnquiryOptionGroups(
  packages: PricingPackageGroups,
  // Defaulted rather than required so a new call site cannot forget the gate
  // and reopen on-site services on the international site; passing it
  // explicitly keeps the builder testable without a window.
  { includeOnSiteServices = areOnSiteServicesAvailable() }: {
    includeOnSiteServices?: boolean;
  } = {},
): EnquiryOptionGroup[] {
  const groupDefinitions: Array<{
    label: string;
    packages: PricingPackageGroups[keyof PricingPackageGroups];
  }> = [
    { label: "Annual Plans", packages: packages.annualPlan },
    { label: "Match Based", packages: packages.matchAccess },
    // Hidden wherever the Additional Services strip is hidden, so the form
    // can never offer something the page does not sell in that region.
    {
      label: "Additional Services",
      packages: includeOnSiteServices ? packages.additionalService : [],
    },
  ];

  return groupDefinitions
    .map((groupDefinition) => ({
      label: groupDefinition.label,
      // Add-ons and anything else without a call to action carry no enquiry
      // value, so they never reach the dropdown.
      options: groupDefinition.packages
        .filter((pricingPackage) => pricingPackage.cta)
        .map((pricingPackage) => ({
          value: pricingPackage.cta!.enquiryValue,
          label: pricingPackage.name,
        })),
    }))
    .filter((group) => group.options.length > 0);
}

// Confirms a value the page handed us is actually selectable, so a stale or
// unknown enquiry value falls back to the general option rather than leaving
// the select showing nothing.
export function resolveEnquiryValue(
  requestedValue: string | null,
  optionGroups: EnquiryOptionGroup[],
): string {
  if (!requestedValue) {
    return GENERAL_ENQUIRY_OPTION.value;
  }

  const isSelectable = optionGroups.some((group) =>
    group.options.some((option) => option.value === requestedValue),
  );

  return isSelectable ? requestedValue : GENERAL_ENQUIRY_OPTION.value;
}
