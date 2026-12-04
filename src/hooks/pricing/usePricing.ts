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
  // on a marketing page, stale figures beat a blank strip. isError is still
  // returned so a caller can surface the outage if it wants to.
  const pricing: PricingData = data?.data ?? getPricingFallback(selectedCurrency);

  return {
    pricing,
    packages: pricing.packages,
    currency: pricing.currency,
    availableCurrencies: pricing.availableCurrencies,
    isPending,
    isError,
    isFallback: isError || (!isPending && !data?.data),
  };
}

export default usePricing;
