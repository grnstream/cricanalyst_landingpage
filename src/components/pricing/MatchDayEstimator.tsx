import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { formatAmount } from "@/constants/currency";
import type { Currency, PricingPackage } from "@/types/pricing";

const MIN_MATCH_DAYS = 1;
const MAX_MATCH_DAYS = 10;

type MatchDayEstimatorProps = {
  // The single-day rate applies when only one day is selected; beyond that the
  // multi-day package's first-day + additional-day rates take over.
  singleDayPackage?: PricingPackage;
  multiDayPackage?: PricingPackage;
  currency: Currency;
};

// Kept as a named function rather than inlined so the pricing rule — which day
// is charged at which rate — sits in one readable place.
function calculateEstimate({
  matchDays,
  singleDayPackage,
  multiDayPackage,
}: {
  matchDays: number;
  singleDayPackage?: PricingPackage;
  multiDayPackage?: PricingPackage;
}): number | null {
  if (matchDays <= 1) {
    return (
      singleDayPackage?.price.amount ?? multiDayPackage?.price.amount ?? null
    );
  }

  if (!multiDayPackage) {
    return null;
  }

  const additionalDayRate = multiDayPackage.additionalCharge?.amount ?? 0;
  return multiDayPackage.price.amount + (matchDays - 1) * additionalDayRate;
}

function MatchDayEstimator({
  singleDayPackage,
  multiDayPackage,
  currency,
}: MatchDayEstimatorProps) {
  const [matchDays, setMatchDays] = useState(2);

  const estimatedTotal = calculateEstimate({
    matchDays,
    singleDayPackage,
    multiDayPackage,
  });

  // Nothing sensible to estimate if neither match package is published.
  if (estimatedTotal === null) {
    return null;
  }

  const changeMatchDays = (delta: number) => {
    setMatchDays((currentDays) =>
      Math.min(MAX_MATCH_DAYS, Math.max(MIN_MATCH_DAYS, currentDays + delta)),
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
      <h4 className="text-base font-semibold text-black">
        Estimate Your Match Subscription
      </h4>

      <div className="mt-5 flex items-center justify-between gap-4">
        <span className="text-sm text-gray-600">Number of match days</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => changeMatchDays(-1)}
            disabled={matchDays <= MIN_MATCH_DAYS}
            aria-label="Decrease match days"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition-colors hover:border-gray-400 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span
            aria-live="polite"
            className="w-8 text-center text-base font-semibold text-black"
          >
            {matchDays}
          </span>
          <button
            type="button"
            onClick={() => changeMatchDays(1)}
            disabled={matchDays >= MAX_MATCH_DAYS}
            aria-label="Increase match days"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition-colors hover:border-gray-400 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-5 border-t border-gray-200 pt-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="block text-sm text-gray-700">
              Estimated software subscription
            </span>
            <span className="block text-xs text-gray-500">
              No additional charges will apply unless separately agreed upon
            </span>
          </div>
          <span className="text-xl font-bold text-[#00B786]">
            {currency} {formatAmount(estimatedTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default MatchDayEstimator;
