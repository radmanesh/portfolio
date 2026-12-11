import { createOnRequestError } from "@posthog/next";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getPostHogServer } = await import("./lib/posthog-server");
    getPostHogServer();
  }
}

// Captures errors thrown in Server Components, Route Handlers and Server Actions.
// Reads NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN / NEXT_PUBLIC_POSTHOG_HOST and no-ops when unset.
export const onRequestError = createOnRequestError({
  projectToken: process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN,
  host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
});
