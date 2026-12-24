import { test as base } from "@playwright/test";

/** The made-up IDs that `npm run build:test` builds the site with. */
export const GA_SCRIPT = "https://www.googletagmanager.com/gtag/js?id=G-TEST000000";
export const CLARITY_SCRIPT = "https://www.clarity.ms/tag/testclarity00";

/** Keeps tests off the network: Google, Microsoft and Vercel's analytics script are replaced. */
export const test = base.extend({
  context: async ({ context }, provide) => {
    for (const pattern of ["https://www.googletagmanager.com/**", "https://www.clarity.ms/**", "**/_vercel/insights/**"]) {
      await context.route(pattern, (route) => route.fulfill({ contentType: "text/javascript", body: "" }));
    }
    await provide(context);
  },
});

export { expect } from "@playwright/test";
