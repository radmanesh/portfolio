export function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    void import("./lib/posthog-server").then((m) => m.getPostHogServer());
    // Emit and move on: never wait on log delivery during boot
    void import("./lib/posthog-logger")
      .then(async ({ getPostHogLogger }) => {
        const { SeverityNumber } = await import("@opentelemetry/api-logs");
        getPostHogLogger()?.emit({
          body: "portfolio server started",
          severityNumber: SeverityNumber.INFO,
          attributes: { runtime: "nodejs" },
        });
      })
      .catch(() => {});
  }
}

// Next.js calls this when a Server Component, Route Handler or Server Action throws.
export async function onRequestError(err: unknown) {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  try {
    const { getPostHogServer } = await import("./lib/posthog-server");
    const posthog = getPostHogServer();
    if (!posthog) return;
    posthog.captureException(err);
    await posthog.flush().catch(() => {});
  } catch {
    // Error reporting must never break the request
  }
}
