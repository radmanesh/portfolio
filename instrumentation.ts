import type { Instrumentation } from "next";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getPostHogServer } = await import("./lib/posthog-server");
    getPostHogServer();

    // Purpose-written PostHog log line; emitted without waiting on delivery
    const { getPostHogLogger, SeverityNumber } = await import(
      "./lib/posthog-logger"
    );
    getPostHogLogger()?.emit({
      body: "Next.js server runtime started",
      severityNumber: SeverityNumber.INFO,
      attributes: { runtime: process.env.NEXT_RUNTIME ?? "nodejs" },
    });
  }
}

// Next.js calls this when a Server Component, Route Handler or Server Action throws.
export const onRequestError: Instrumentation.onRequestError = async (
  err,
  request
) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  try {
    const { getPostHogServer } = await import("./lib/posthog-server");
    const posthog = getPostHogServer();
    if (!posthog) return;

    // Link the error to the browser's PostHog identity when its cookie is present
    let distinctId: string | undefined;
    const cookieHeader = request.headers.cookie;
    const cookie = Array.isArray(cookieHeader)
      ? cookieHeader.join("; ")
      : cookieHeader;
    const match = cookie?.match(/ph_phc_.*?_posthog=([^;]+)/);
    if (match) {
      try {
        distinctId = JSON.parse(decodeURIComponent(match[1])).distinct_id;
      } catch {
        // Ignore malformed cookie
      }
    }

    await posthog
      .captureExceptionImmediate(err, {
        distinctId,
        properties: { path: request.path, method: request.method },
      })
      .catch(() => {});
  } catch {
    // Error reporting must never break the app
  }
};
