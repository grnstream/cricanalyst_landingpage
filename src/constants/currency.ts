import type { Currency } from "@/types/pricing";

// USD is the default: the .io site serves everyone outside Sri Lanka, and so
// does any host not matched below — previews, staging and localhost included.
export const DEFAULT_CURRENCY: Currency = "USD";

// Shown on the Sri Lankan domain only.
export const LK_CURRENCY: Currency = "LKR";

// Used when VITE_CRICANALYST_LK_URL is unset, so a missing env var still
// resolves the production .lk site correctly.
const LK_HOST_FALLBACK = ".lk";

// The env vars hold full URLs ("https://cricanalyst.lk/"), so reduce one to the
// bare host to compare against window.location.hostname. A "www." prefix is
// dropped so www.cricanalyst.lk and cricanalyst.lk resolve alike.
function extractHost(configuredUrl: string): string {
  return configuredUrl
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/^www\./, "");
}

/**
 * Which currency a visitor sees, decided from the domain they arrived on:
 * the .lk site shows LKR, the .io site and everything else shows USD.
 *
 * Resolved client-side rather than on the server so the pricing response
 * depends only on its URL and stays publicly cacheable; a server-side geo
 * lookup would make every response visitor-specific.
 */
export function resolveCurrencyFromHost(
  hostname = typeof window === "undefined" ? "" : window.location.hostname,
): Currency {
  const lkUrl = import.meta.env.VITE_CRICANALYST_LK_URL as string | undefined;
  const lkHost = lkUrl ? extractHost(lkUrl) : LK_HOST_FALLBACK;

  return hostname.toLowerCase().endsWith(lkHost)
    ? LK_CURRENCY
    : DEFAULT_CURRENCY;
}

// Thousands separators only — no currency symbol, because the design shows the
// code ("LKR" / "USD") on its own line above the amount.
export function formatAmount(amount: number): string {
  return new Intl.NumberFormat("en-US").format(amount);
}
