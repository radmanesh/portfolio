// The IDs are public: they appear in the page source of any site that uses these services.
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "";

// Both end up in script URLs, so anything unexpected counts as not set.
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(gaId) ? gaId : "";
export const CLARITY_ID = /^[a-z0-9]{6,20}$/.test(clarityId) ? clarityId : "";

/** With no tracker configured there is nothing to ask consent for. */
export const HAS_TRACKERS = Boolean(GA_ID || CLARITY_ID);

export const CONSENT_READY_EVENT = "consent-manager-ready";

type ConsentInstance = { toggleModal: (show: boolean) => void };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: { (...args: unknown[]): void; q?: unknown[] };
    silktideConsentManager?: {
      init: (config: Record<string, unknown>) => void;
      getInstance: () => ConsentInstance | null | undefined;
    };
  }
}
