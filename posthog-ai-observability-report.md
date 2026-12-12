# PostHog AI Observability report

Variant: `ai-observability-openai-node`. The app calls the plain `openai` SDK directly, with no framework and no gateway `baseURL`. Status: wired, unverified. I did not call the model.

## Changes

- `app/api/emotion/route.ts` is the only LLM call site.
  - It now builds a `PostHog` client from `posthog-node` and uses the `OpenAI` wrapper from `@posthog/ai/openai` in place of the plain `openai` client.
  - The PostHog client uses `flushAt: 1` and `flushInterval: 0`. The route awaits `posthog.flush().catch(() => {})` after the model call, because Next.js route handlers are short-lived.
  - The `chat.completions.create` call now passes `posthogTraceId: crypto.randomUUID()` and `posthogProperties: { $ai_session_id }`. Each request is one turn, so it gets its own trace id.
  - The session id is generated once per server process, because the app has no conversation id.
  - `OPENAI_API_KEY` now has a `!` non-null assertion to satisfy the wrapper's types.
- `package.json` and `package-lock.json` gained `@posthog/ai@8` and `posthog-node@6`. The existing `openai` version is unchanged.
- `.env.local` (not committed) now sets `POSTHOG_API_KEY` and `POSTHOG_HOST`.
- `.env.example` is new and lists `POSTHOG_API_KEY` and `POSTHOG_HOST` with empty values.
- `.posthog-wizard-cache/.posthog-ai.json` is the run record.

`npx tsc --noEmit` passes.

## Findings

- **Anonymous events:** the app has no user id, so `posthogDistinctId` is omitted and events are anonymous.
- **No tool spans:** the app registers no tools, so there are no `$ai_span` events.
- **Session grouping:** all turns from one server process share one session. For per-visitor sessions, have `hooks/use-emotion-api.ts` send a `conversationId` in the request body and use it for `$ai_session_id`.

## Privacy mode

Privacy mode is off, which is the SDK default, so prompt and completion content is captured in `$ai_input` and `$ai_output_choices`. Nothing in the project required it to be on.

To exclude that content, add `posthogPrivacyMode: true` to the `openai.chat.completions.create` call in `app/api/emotion/route.ts`. It removes `$ai_input` and `$ai_output_choices` from SDK-captured events only. See [AI Observability privacy mode](https://posthog.com/docs/ai-observability/privacy-mode).

## Notes

- This run found the instrumentation already in place from an earlier pass, so it made no further code changes. The wrapped client in `app/api/emotion/route.ts` was checked against the install doc and the skill's cardinality rules.
- The route builds its own `PostHog` client from `POSTHOG_API_KEY` and `POSTHOG_HOST`. The app's existing server client in `lib/posthog-server.ts` reads `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST`. Both point at the same project. If `POSTHOG_API_KEY` is unset, `posthog-node` rejects the missing key when the route module loads, so set it in every environment where `/api/emotion` runs.

## Next steps

1. Set `POSTHOG_API_KEY` and `POSTHOG_HOST` in your deployment environment. Keep `OPENAI_API_KEY` set there too.
2. Run `npm run dev`, open the emotion avatar lab experiment and send a message, or `POST /api/emotion` with `{"message":"hello"}`. Send a second message to check that both turns share one session.
3. In PostHog, open **AI Observability > Traces** and check the newest trace. It should have one generation with `$ai_session_id` set. Each message should be its own trace.
