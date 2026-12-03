import type { Currency } from '@/types/pricing';

export const DEFAULT_CURRENCY: Currency = 'LKR';

// Which currency a visitor sees is decided here, from the domain they arrived
// on, rather than by the backend. Keeping it client-side means the pricing
// response depends only on its URL, so it stays publicly cacheable — a
// server-side geo lookup would make every response visitor-specific.
export function resolveCurrencyFromHost(
  hostname = typeof window === 'undefined' ? '' : window.location.hostname,
): Currency {
  return hostname.endsWith('.lk') ? 'LKR' : 'USD';
}

// Thousands separators only — no currency symbol, because the design shows the
// code ("LKR") on its own line above the amount.
export function formatAmount(amount: number): string {
  return new Intl.NumberFormat('en-US').format(amount);
}
