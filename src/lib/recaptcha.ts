// Google reCAPTCHA v3, loaded on demand.
//
// Written by hand rather than pulled in as a package: the whole surface is one
// script tag and one execute() call, and a provider component would have to
// wrap the app, which would load Google's script on every page view instead of
// only when someone opens the enquiry form.

export const RECAPTCHA_SITE_KEY = import.meta.env
  .VITE_RECAPTCHA_SITE_KEY as string | undefined;

// Must match RECAPTCHA_ENQUIRY_ACTION on the backend, which refuses a token
// issued for any other action.
export const RECAPTCHA_ENQUIRY_ACTION = "sales_enquiry";

const SCRIPT_ID = "google-recaptcha-v3";

type Grecaptcha = {
  ready: (callback: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

// Cached so opening the modal repeatedly reuses one script tag; a rejected
// load is cleared so a later attempt can retry rather than failing forever.
let scriptLoadPromise: Promise<Grecaptcha> | null = null;

function loadRecaptchaScript(siteKey: string): Promise<Grecaptcha> {
  if (scriptLoadPromise) {
    return scriptLoadPromise;
  }

  scriptLoadPromise = new Promise<Grecaptcha>((resolve, reject) => {
    const existingScript = document.getElementById(SCRIPT_ID);

    const waitForReady = () => {
      const { grecaptcha } = window;

      if (!grecaptcha) {
        reject(new Error("reCAPTCHA script loaded but grecaptcha is missing"));
        return;
      }

      // ready() waits for Google's own internals to finish initialising;
      // calling execute() before it resolves throws.
      grecaptcha.ready(() => resolve(grecaptcha));
    };

    if (existingScript) {
      existingScript.addEventListener("load", waitForReady);
      existingScript.addEventListener("error", () =>
        reject(new Error("reCAPTCHA script failed to load")),
      );
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", waitForReady);
    script.addEventListener("error", () =>
      reject(new Error("reCAPTCHA script failed to load")),
    );

    document.head.appendChild(script);
  }).catch((error: unknown) => {
    scriptLoadPromise = null;
    throw error;
  });

  return scriptLoadPromise;
}

/**
 * Returns a fresh reCAPTCHA token for the given action, loading Google's
 * script first if this is the first call.
 *
 * Returns an empty string when no site key is configured, so local
 * development works without one. The backend is what enforces verification —
 * it refuses a submission with no token unless RECAPTCHA_ENABLED=false is set
 * there too, so an unconfigured frontend cannot be used to skip the check.
 *
 * Tokens are single-use and expire after about two minutes, so this must be
 * called at submit time, never cached.
 */
export async function executeRecaptcha(
  action: string = RECAPTCHA_ENQUIRY_ACTION,
): Promise<string> {
  if (!RECAPTCHA_SITE_KEY) {
    return "";
  }

  const grecaptcha = await loadRecaptchaScript(RECAPTCHA_SITE_KEY);
  return grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
}
