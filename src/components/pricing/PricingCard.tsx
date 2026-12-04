import { CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { formatAmount } from "@/constants/currency";
import type { Currency, PricingPackage } from "@/types/pricing";

type PricingCardProps = {
  pricingPackage: PricingPackage;
  currency: Currency;
  // The card never opens the sales form itself — it reports which package was
  // chosen and lets the page decide. Keeps the card reusable across strips.
  onEnquire: (enquiryValue: string) => void;
  // Additional-service cards lead with an icon where plan cards lead with the
  // category chip. Passing one swaps the header rather than stacking both.
  icon?: LucideIcon;
  // False when the figures did not come from the API — the bundled fallback is
  // in use. The card then invites contact instead of quoting a number nobody
  // has confirmed. Defaults to true so a caller with live data says nothing.
  isPriceAvailable?: boolean;
};

function PricingCard({
  pricingPackage,
  currency,
  onEnquire,
  icon: Icon,
  isPriceAvailable = true,
}: PricingCardProps) {
  const {
    name,
    tagline,
    description,
    price,
    additionalCharge,
    features,
    cta,
    isHighlighted,
  } = pricingPackage;

  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-2xl border bg-white p-6 md:p-8 transition-shadow duration-300",
        isHighlighted
          ? "border-[#00B786] shadow-lg shadow-[#00B786]/10"
          : "border-gray-200 hover:shadow-md",
      )}
    >
      {/* Header: an icon for service cards, a category chip for plan cards, plus
          a marker on the plan we steer people to. */}
      <div className="flex items-start justify-between gap-3">
        {Icon ? (
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00B786]/10">
            <Icon className="h-5 w-5 text-[#00B786]" aria-hidden="true" />
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full border border-gray-200 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-gray-600">
            {name}
          </span>
        )}
        {isHighlighted && (
          <span className="inline-flex items-center rounded-full bg-[#00B786] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white">
            Recommended
          </span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-bold tracking-tight text-black">
        {name}
      </h3>

      {tagline && <p className="mt-1 text-sm text-gray-500">{tagline}</p>}

      {/* Price block. The currency code sits on its own line above the amount
          because LKR figures run long enough to wrap beside a symbol.
          With no confirmed figure the amount is replaced outright rather than
          shown struck through or approximated — a wrong number on a pricing
          page is worse than no number. */}
      {isPriceAvailable ? (
        <div className="mt-6">
          <span className="block text-sm font-medium text-gray-500">
            {currency}
          </span>
          <span className="block text-4xl font-bold leading-tight tracking-tight text-black md:text-[2.75rem]">
            {formatAmount(price.amount)}
          </span>
          <span className="mt-1 block text-sm text-gray-500">
            {price.unitLabel}
          </span>
          {additionalCharge && (
            <span className="mt-2 block text-sm font-medium text-[#00B786]">
              + {currency} {formatAmount(additionalCharge.amount)}{" "}
              {additionalCharge.unitLabel}
            </span>
          )}
        </div>
      ) : (
        <div className="mt-6">
          <span className="block text-2xl font-bold leading-tight tracking-tight text-black md:text-[1.75rem]">
            Contact us for pricing
          </span>
          {/* The unit is kept: it says how the plan is billed, which is still
              true without a figure. */}
          <span className="mt-1 block text-sm text-gray-500">
            {price.unitLabel}
          </span>
        </div>
      )}

      {description && (
        <p className="mt-5 text-sm leading-[1.6] text-gray-500">
          {description}
        </p>
      )}

      {features.length > 0 && (
        <>
          <div className="mt-6 border-t border-gray-200" />
          <ul className="mt-6 flex flex-col gap-3.5">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00B786]"
                  aria-hidden="true"
                />
                <span className="text-sm leading-snug text-gray-700">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* mt-auto on the wrapper pushes the button to the card's bottom edge, so
          buttons line up across cards whose feature lists differ in length. */}
      {cta && (
        <div className="mt-auto pt-8">
          <button
            type="button"
            onClick={() => onEnquire(cta.enquiryValue)}
            className="w-full rounded-xl bg-[#00B786] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#009e74] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B786] focus-visible:ring-offset-2"
          >
            {cta.label}
          </button>
        </div>
      )}
    </div>
  );
}

export default PricingCard;
