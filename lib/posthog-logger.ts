import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import {
  BatchLogRecordProcessor,
  LoggerProvider,
} from "@opentelemetry/sdk-logs";

export { SeverityNumber };

let loggerProvider: LoggerProvider | null = null;
let logger: Logger | null = null;

// Dedicated PostHog logger. Only lines emitted through it are exported; the app's
// existing console output is untouched. Returns null when PostHog is not configured.
export function getPostHogLogger(): Logger | null {
  if (logger) return logger;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  if (!token || !host) {
    if (process.env.NODE_ENV !== "production") {
      const missing = !token
        ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN"
        : "NEXT_PUBLIC_POSTHOG_HOST";
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`
      );
    }
    return null;
  }

  // Take the logger from the provider we construct, not the global logs API
  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "portfolio" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host.replace(/\/+$/, "")}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeoutMillis: 3000,
        }),
      }),
    ],
  });
  logger = loggerProvider.getLogger("portfolio");

  // Flush buffered lines at shutdown only, with a bounded wait. No SIGTERM
  // listener: adding one would override the host's own termination handling.
  process.once("beforeExit", () => {
    void Promise.race([
      loggerProvider?.shutdown(),
      new Promise((resolve) => setTimeout(resolve, 3000)),
    ]).catch(() => {});
  });

  return logger;
}

// Best-effort flush for short-lived route handlers; never throws.
export async function flushPostHogLogs(): Promise<void> {
  try {
    await Promise.race([
      loggerProvider?.forceFlush(),
      new Promise((resolve) => setTimeout(resolve, 3000)),
    ]);
  } catch {
    // Log delivery must never break the app
  }
}
