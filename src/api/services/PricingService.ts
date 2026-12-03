import { get } from '../axiosClient';
import type { Currency } from '@/types/pricing';

class PricingService {
  static async getPricing({
    currency,
    signal,
  }: { currency?: Currency; signal?: AbortSignal } = {}) {
    const params = currency ? { currency } : {};
    const response = await get({ path: '/pricing', params, signal });
    return response;
  }
}

export default PricingService;
