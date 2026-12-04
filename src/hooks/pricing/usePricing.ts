import { useQuery } from '@tanstack/react-query';

import PricingService from '@/api/services/PricingService';
import { resolveCurrencyFromHost } from '@/constants/currency';
import { getPricingFallback } from '@/lib/pricing-fallback';
import type { Currency, PricingData } from '@/types/pricing';

function usePricing({ currency }: { currency?: Currency } = {}) {
  const selectedCurrency = currency ?? resolveCurrencyFromHost();

  const { data, isPending, isError } = useQuery({
    queryKey: ['pricing', selectedCurrency],
    queryFn: ({ signal }) =>
      PricingService.getPricing({ currency: selectedCurrency, signal }),
    staleTime: 1000 * 60 * 5,
  });

  // Fall back to bundled copy rather than rendering an empty pricing section:
  // the strip keeps its cards, headings and calls to action. The amounts are
  // NOT presented as real — isFallback tells callers to invite contact instead
  // of quoting a figure the API never confirmed.
  const pricing: PricingData = data?.data ?? getPricingFallback(selectedCurrency);

  // True exactly when the bundled copy is what is being rendered. Derived from
  // the absence of API data rather than from isError: a failed background
  // refetch sets isError while cached live data is still on screen, and those
  // prices are real.
  const isFallback = !isPending && !data?.data;

  return {
    pricing,
    packages: pricing.packages,
    currency: pricing.currency,
    availableCurrencies: pricing.availableCurrencies,
    isPending,
    isError,
    isFallback,
  };
}

export default usePricing;
