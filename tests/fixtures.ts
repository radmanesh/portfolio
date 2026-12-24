import { test as base } from "@playwright/test";

const COOKIEBOT_STUB = `
  window.Cookiebot = { renew: () => { document.documentElement.dataset.bannerOpened = "true"; } };
  window.dispatchEvent(new Event("CookiebotOnLoad"));
`;

/** Keeps tests off the network: Cookiebot and Vercel's analytics script are replaced. */
export const test = base.extend({
  context: async ({ context }, provide) => {
    await context.route("https://consent.cookiebot.com/uc.js", (route) =>
      route.fulfill({ contentType: "text/javascript", body: COOKIEBOT_STUB }),
    );
    await context.route("**/_vercel/insights/**", (route) =>
      route.fulfill({ contentType: "text/javascript", body: "" }),
    );
    await provide(context);
  },
});

export { expect } from "@playwright/test";
