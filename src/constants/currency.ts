import { isSriLankanHost } from "@/constants/region";
import type { Currency } from "@/types/pricing";

// USD is the default: the .io site serves everyone outside Sri Lanka, and so
// does any host not matched below — previews, staging and localhost included.
export const DEFAULT_CURRENCY: Currency = "USD";

// Shown on the Sri Lankan domain only.
export const LK_CURRENCY: Currency = "LKR";

/**
 * Which currency a visitor sees, decided from the domain they arrived on:
 * the .lk site shows LKR, the .io site and everything else shows USD.
 *
 * Resolved client-side rather than on the server so the pricing response
 * depends only on its URL and stays publicly cacheable; a server-side geo
 * lookup would make every response visitor-specific.
 */
export function resolveCurrencyFromHost(hostname?: string): Currency {
  return isSriLankanHost(hostname) ? LK_CURRENCY : DEFAULT_CURRENCY;
}

// Thousands separators only — no currency symbol, because the design shows the
// code ("LKR" / "USD") on its own line above the amount.
export function formatAmount(amount: number): string {
  return new Intl.NumberFormat("en-US").format(amount);
}
