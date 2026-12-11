import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import type { Logger } from "@opentelemetry/api-logs";

// Dedicated PostHog logger. Only lines emitted through this logger are exported;
// the app's existing console output is left untouched.
let loggerProvider: LoggerProvider | null = null;

function getLoggerProvider(): LoggerProvider | null {
  if (loggerProvider) return loggerProvider;
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  if (!token || !host) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured"
      );
    }
    return null;
  }
  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "portfolio" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host.replace(/\/$/, "")}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
      }),
    ],
  });
  return loggerProvider;
}

// Returns null when PostHog is not configured, so callers never break the app.
export function getPostHogLogger(): Logger | null {
  return getLoggerProvider()?.getLogger("portfolio") ?? null;
}

// Best effort and bounded; never throws. Call after the response, not before it.
export async function flushPostHogLogs(): Promise<void> {
  if (!loggerProvider) return;
  try {
    await Promise.race([
      loggerProvider.forceFlush(),
      new Promise<void>((resolve) => setTimeout(resolve, 2000)),
    ]);
  } catch {
    // Log delivery must never affect the app
  }
}
