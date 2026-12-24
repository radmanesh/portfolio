"use client";

import { useSyncExternalStore } from "react";

declare global {
  interface Window {
    Cookiebot?: { renew?: () => void };
  }
}

const subscribe = (onChange: () => void) => {
  window.addEventListener("CookiebotOnLoad", onChange);
  return () => window.removeEventListener("CookiebotOnLoad", onChange);
};
const isReady = () => typeof window.Cookiebot?.renew === "function";

/** Reopens the consent banner. Hidden when Cookiebot is absent or blocked. */
export function CookieSettings() {
  const ready = useSyncExternalStore(subscribe, isReady, () => false);
  if (!ready) return null;

  return (
    <button
      type="button"
      onClick={() => window.Cookiebot?.renew?.()}
      className="cursor-pointer underline decoration-highlight underline-offset-4 hover:text-highlight"
    >
      Cookie settings
    </button>
  );
}
