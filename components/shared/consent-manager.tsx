"use client";

import Script from "next/script";

import { CLARITY_ID, CONSENT_READY_EVENT, GA_ID, HAS_TRACKERS } from "@/lib/consent";

const TRACKING_COOKIE = /^(_ga|_ga_.+|_gid|_clck|_clsk)$/;

// The wording and colours follow the banner as customised on silktide.com.
const clarityNote = CLARITY_ID ? " Microsoft Clarity also records clicks and scrolling." : "";
const description = `<p>We use cookies on our site to enhance your user experience and analyze our traffic.${clarityNote}</p>`;

const ANALYTICS_KEY = "stcm.consent.analytics";

let started = false;
let configured = false;
let granted = false;
let scrollY = 0;
let pinned = false;

/** Consent can be withdrawn in another tab, which this page only learns about from storage. */
function reloadIfWithdrawn() {
  if (!granted) return;
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(ANALYTICS_KEY);
  } catch {
    // Storage is unavailable, so there is no choice to keep honouring.
  }
  // A reload is the only way to unload the trackers.
  if (stored !== "true") location.reload();
}

function deleteTrackingCookies() {
  const labels = location.hostname.split(".");
  const domains = ["", ...labels.map((_, i) => `; domain=.${labels.slice(i).join(".")}`)];
  for (const pair of document.cookie.split("; ")) {
    const name = pair.split("=")[0];
    if (!TRACKING_COOKIE.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

function onAccept() {
  granted = true;
  // Later, so that the "granted" update Silktide sends is queued before the first GA4 hit.
  setTimeout(() => {
    if (GA_ID && !configured) {
      configured = true;
      window.gtag?.("js", new Date());
      window.gtag?.("config", GA_ID);
    }
    if (CLARITY_ID) window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  }, 0);
}

function onReject() {
  if (CLARITY_ID) window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
  deleteTrackingCookies();
}

function start() {
  if (started || !window.silktideConsentManager) return;
  started = true;

  // Neither of these contacts Google or Microsoft: they only queue commands for scripts
  // that Silktide adds once the visitor accepts.
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js only understands the arguments object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  const clarity: NonNullable<Window["clarity"]> = function () {
    // eslint-disable-next-line prefer-rest-params
    (clarity.q = clarity.q ?? []).push(arguments);
  };
  window.clarity = window.clarity ?? clarity;

  window.silktideConsentManager.init({
    consentTypes: [
      {
        id: "essential",
        label: "Essential",
        description:
          "<p>These cookies are necessary for the website to function properly and cannot be switched off. They help with things like setting your privacy preferences.</p>",
        required: true,
      },
      {
        id: "analytics",
        label: "Analytics",
        description: `<p>These cookies help us improve the site by tracking which pages are most popular and how visitors move around the site.${clarityNote}</p>`,
        defaultValue: false,
        gtag: "analytics_storage",
        // Removing consent reloads the page, which is what unloads these again.
        scripts: [
          GA_ID && { url: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`, load: "async" },
          CLARITY_ID && { url: `https://www.clarity.ms/tag/${CLARITY_ID}`, load: "async" },
        ].filter(Boolean),
        onAccept,
        onReject,
      },
    ],
    prompt: { position: "bottomRight" },
    onPreferencesOpen: () => {
      pinned = true;
      document.body.style.top = `-${scrollY}px`;
    },
    // Silktide also calls this when nothing was open.
    onPreferencesClose: () => {
      if (!pinned) return;
      pinned = false;
      document.body.style.top = "";
      window.scrollTo({ top: scrollY, behavior: "instant" });
    },
    text: {
      prompt: {
        accessibleLabel: "Cookie consent",
        description,
        acceptAllButtonText: "Accept all",
        acceptAllButtonAccessibleLabel: "Accept all cookies",
        rejectNonEssentialButtonText: "Reject non-essential",
        rejectNonEssentialButtonAccessibleLabel: "Reject all non-essential cookies",
        preferencesButtonText: "Preferences",
        preferencesButtonAccessibleLabel: "Toggle preferences",
      },
      preferences: {
        title: "Customize your cookie preferences",
        description:
          "<p>We respect your right to privacy. You can choose not to allow some types of cookies. Your cookie preferences will apply across our website.</p>",
        saveButtonText: "Save and close",
        saveButtonAccessibleLabel: "Save your cookie preferences",
      },
    },
  });
  window.addEventListener("storage", (event) => {
    if (event.key === null || event.key === ANALYTICS_KEY) reloadIfWithdrawn();
  });
  // A page restored from the back/forward cache still has its trackers running.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) reloadIfWithdrawn();
  });
  // Silktide pins the body while its settings window is open, which loses the scroll position.
  window.addEventListener(
    "scroll",
    () => {
      if (document.body.style.position !== "fixed") scrollY = window.scrollY;
    },
    { passive: true },
  );
  window.dispatchEvent(new Event(CONSENT_READY_EVENT));
}

/** The consent banner. It asks before Google Analytics or Microsoft Clarity is loaded. */
export function ConsentManager() {
  if (!HAS_TRACKERS) return null;

  return (
    <>
      {/* Served as a file, like the script, so that Silktide's two files stay together and unchanged. */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/vendor/silktide/silktide-consent-manager.css" precedence="default" />
      <Script src="/vendor/silktide/silktide-consent-manager.js" onReady={start} />
    </>
  );
}
