"use client";

import { useSyncExternalStore } from "react";

import { CONSENT_READY_EVENT } from "@/lib/consent";

const subscribe = (onChange: () => void) => {
  window.addEventListener(CONSENT_READY_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_READY_EVENT, onChange);
};
const isReady = () => Boolean(window.silktideConsentManager?.getInstance());

/** Reopens the consent choices. Hidden when the site has no consent banner. */
export function CookieSettings() {
  const ready = useSyncExternalStore(subscribe, isReady, () => false);
  if (!ready) return null;

  return (
    <button
      type="button"
      onClick={() => window.silktideConsentManager?.getInstance()?.toggleModal(true)}
      className="cursor-pointer underline decoration-highlight underline-offset-4 hover:text-highlight"
    >
      Cookie settings
    </button>
  );
}
