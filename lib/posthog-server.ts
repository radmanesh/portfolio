import { PostHog } from "posthog-node";

const MISSING_TOKEN_WARNING =
  "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured";

let posthogServer: PostHog | null = null;
let warned = false;

/**
 * Shared posthog-node client for server-side error tracking.
 * Returns null when no project token is configured, so the app keeps running.
 */
export function getPostHogServer(): PostHog | null {
  const projectToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  if (!projectToken) {
    if (!warned && process.env.NODE_ENV !== "production") {
      warned = true;
      console.warn(MISSING_TOKEN_WARNING);
    }
    return null;
  }

  posthogServer ??= new PostHog(projectToken, {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    flushAt: 1,
    flushInterval: 0,
    // Uncaught exceptions and unhandled promise rejections, on the Node.js runtime only
    enableExceptionAutocapture: process.env.NEXT_RUNTIME === "nodejs",
  });
  return posthogServer;
}
