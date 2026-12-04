// Which regional site a visitor is on, decided from the domain they arrived
// on. Kept separate from currency.ts because the region drives more than the
// price label: on-site services (video feed setup, match analysts) are only
// offered in Sri Lanka for now, so the .io site must not advertise them.

// Used when VITE_CRICANALYST_LK_URL is unset, so a missing env var still
// resolves the production .lk site correctly.
const LK_HOST_FALLBACK = ".lk";

// The env vars hold full URLs ("https://cricanalyst.lk/"), so reduce one to
// the bare host to compare against window.location.hostname. A "www." prefix
// is dropped so www.cricanalyst.lk and cricanalyst.lk resolve alike.
function extractHost(configuredUrl: string): string {
  return configuredUrl
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/^www\./, "");
}

/**
 * True only on the Sri Lankan domain. The .io site and every unmatched host
 * — previews, staging and localhost included — count as international, so an
 * unrecognised host never shows Sri Lanka-only offerings by accident.
 */
export function isSriLankanHost(
  hostname = typeof window === "undefined" ? "" : window.location.hostname,
): boolean {
  const lkUrl = import.meta.env.VITE_CRICANALYST_LK_URL as string | undefined;
  const lkHost = lkUrl ? extractHost(lkUrl) : LK_HOST_FALLBACK;

  return hostname.toLowerCase().endsWith(lkHost);
}

/**
 * On-site services need our people at the ground, which we only do in Sri
 * Lanka at present. Gates both the Additional Services strip and the matching
 * options in the enquiry form so the two can never disagree.
 */
export function areOnSiteServicesAvailable(hostname?: string): boolean {
  return isSriLankanHost(hostname);
}
