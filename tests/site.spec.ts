import type { Page } from "@playwright/test";

import { CLARITY_SCRIPT, GA_SCRIPT, expect, test } from "./fixtures";

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test("works with the keyboard", async ({ page }) => {
    await page.goto("/blog");
    await page.waitForLoadState("networkidle");
    const trigger = page.getByRole("button", { name: "Open menu" });
    const menu = page.getByRole("dialog", { name: "Menu" });

    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(menu.getByRole("link", { name: "Blog" })).toHaveAttribute("aria-current", "page");

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(trigger).toBeFocused();

    await page.keyboard.press("Enter");
    await menu.getByRole("link", { name: "Projects" }).press("Enter");
    await expect(page).toHaveURL("/projects");
    await expect(menu).toBeHidden();
  });
});

test.describe("resume", () => {
  const resume = "/docs/Arman_Radmanesh_CV.pdf";

  test("the home page button points to a PDF", async ({ page, request }) => {
    await page.goto("/");
    const link = page.getByRole("link", { name: "Resume (PDF)" });
    await expect(link).toHaveAttribute("href", resume);
    const response = await request.get(resume);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });

  for (const old of ["Arman_Radmanesh_CV_2026_Nov.pdf", "radmanesh-resume.pdf"]) {
    test(`${old} redirects to the current one`, async ({ request }) => {
      const response = await request.get(`/docs/${old}`, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers()["location"]).toBe(resume);
    });
  }
});

test.describe("consent", () => {
  const trackers = [GA_SCRIPT, CLARITY_SCRIPT];
  const paths = ["/", "/about", "/projects", "/blog/wwf-solver"];

  /** Every host the page contacts, apart from the site itself. */
  function outsideRequests(page: Page) {
    const urls: string[] = [];
    page.on("request", (request) => {
      if (new URL(request.url()).host !== "localhost:3111") urls.push(request.url());
    });
    return urls;
  }
  const banner = (page: Page) => page.getByRole("dialog", { name: "Cookie consent" });
  const consentCommands = (page: Page) =>
    page.evaluate(() =>
      (window.dataLayer ?? [])
        .map((entry) => Array.from(entry as ArrayLike<unknown>))
        .filter((entry) => entry[0] === "consent")
        .map((entry) => [entry[1], (entry[2] as { analytics_storage?: string }).analytics_storage]),
    );

  /** The queued Google commands, once GA4 is configured, which happens a moment after consent. */
  async function configuredOrder(page: Page) {
    const names = () =>
      page.evaluate(() => (window.dataLayer ?? []).map((entry) => (entry as ArrayLike<unknown>)[0]));
    await expect.poll(names).toContain("config");
    return names();
  }

  test("the banner uses the chosen colours and wording in both themes", async ({ page }) => {
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      await page.goto("/");
      await expect(banner(page)).toContainText("We use cookies on our site to enhance your user experience");
      await expect(banner(page)).toContainText("Microsoft Clarity also records clicks and scrolling.");
      await expect(banner(page)).toHaveCSS("background-color", "rgb(7, 2, 25)");
      await expect(banner(page)).toHaveCSS("color", "rgb(229, 246, 250)");
      const accept = banner(page).getByRole("button", { name: "Accept all cookies" });
      await expect(accept).toHaveText("Accept all");
      await expect(accept).toHaveCSS("background-color", "rgb(175, 227, 255)");
      await expect(banner(page).getByRole("button", { name: "Reject all non-essential cookies" })).toHaveText("Reject non-essential");
    }
  });

  test("nothing is loaded or stored before a choice", async ({ page, context }) => {
    const urls = outsideRequests(page);
    for (const path of paths) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      await expect(banner(page)).toBeVisible();
    }
    expect(urls).toEqual([]);
    expect(await context.cookies()).toEqual([]);
    expect(await consentCommands(page)).toEqual([["default", "denied"]]);
  });

  test("accepting loads both trackers, and the choice is remembered", async ({ page }) => {
    const urls = outsideRequests(page);
    await page.goto("/");
    await banner(page).getByRole("button", { name: "Accept all cookies" }).click();
    await expect(banner(page)).toBeHidden();
    await expect.poll(() => [...urls].sort()).toEqual([...trackers].sort());
    expect(await consentCommands(page)).toEqual([["default", "denied"], ["update", "granted"]]);
    // The update has to be queued before GA4 is configured, or its first hit counts as refused.
    const order = await configuredOrder(page);
    expect(order.indexOf("config")).toBeGreaterThan(order.lastIndexOf("consent"));

    urls.length = 0;
    await page.goto("/about");
    await expect.poll(() => [...urls].sort()).toEqual([...trackers].sort());
    await expect(banner(page)).toBeHidden();
    const order2 = await configuredOrder(page);
    expect(order2.indexOf("config")).toBeGreaterThan(order2.lastIndexOf("consent"));
  });

  test("rejecting loads nothing, and the choice is remembered", async ({ page, context }) => {
    const urls = outsideRequests(page);
    await page.goto("/");
    await banner(page).getByRole("button", { name: "Reject all non-essential cookies" }).click();
    await expect(banner(page)).toBeHidden();
    for (const path of paths) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      await expect(banner(page)).toBeHidden();
    }
    expect(urls).toEqual([]);
    expect(await context.cookies()).toEqual([]);
  });

  test("consent can be withdrawn from the footer", async ({ page, context }) => {
    await page.goto("/");
    await banner(page).getByRole("button", { name: "Accept all cookies" }).click();
    // Stand-ins for the cookies the real trackers would have set by now.
    await page.evaluate(() => {
      for (const name of ["_ga", "_ga_TEST000000", "_clck", "_clsk"]) document.cookie = `${name}=1; path=/`;
      document.cookie = "unrelated=1; path=/";
    });

    await page.getByRole("button", { name: "Cookie settings" }).click();
    const settings = page.getByRole("dialog", { name: "Customize your cookie preferences" });
    await settings.getByRole("group", { name: "Analytics" }).locator("label").click();
    const reloaded = page.waitForEvent("load");
    await settings.getByRole("button", { name: /save/i }).click();
    await reloaded;

    const urls = outsideRequests(page);
    await page.reload();
    await page.waitForLoadState("networkidle");
    expect(urls).toEqual([]);
    expect((await context.cookies()).map((cookie) => cookie.name)).toEqual(["unrelated"]);
    await expect(banner(page)).toBeHidden();
  });

  test("the settings window works with the keyboard", async ({ page }) => {
    await page.goto("/");
    await banner(page).getByRole("button", { name: "Reject all non-essential cookies" }).click();
    const link = page.getByRole("button", { name: "Cookie settings" });
    await link.focus();
    await page.keyboard.press("Enter");
    const settings = page.getByRole("dialog", { name: "Customize your cookie preferences" });
    await expect(settings).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(settings).toBeHidden();
    await expect(link).toBeFocused();
  });

  test("a blocked banner script leaves no dead settings link", async ({ page }) => {
    await page.route("**/vendor/silktide/silktide-consent-manager.js", (route) => route.abort());
    const urls = outsideRequests(page);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("button", { name: "Cookie settings" })).toHaveCount(0);
    await expect(banner(page)).toHaveCount(0);
    expect(urls).toEqual([]);
  });

  test("withdrawing consent in one tab unloads the trackers in another", async ({ page, context }) => {
    await page.goto("/");
    await banner(page).getByRole("button", { name: "Accept all cookies" }).click();
    const other = await context.newPage();
    await other.goto("/about");
    await expect.poll(() => other.evaluate(() => (window.dataLayer ?? []).length)).toBeGreaterThan(2);

    const reloaded = other.waitForEvent("load");
    await page.getByRole("button", { name: "Cookie settings" }).click();
    const settings = page.getByRole("dialog", { name: "Customize your cookie preferences" });
    await settings.getByRole("group", { name: "Analytics" }).locator("label").click();
    await settings.getByRole("button", { name: /save/i }).click();
    await reloaded;

    const urls = outsideRequests(other);
    await other.waitForLoadState("networkidle");
    expect(await consentCommands(other)).toEqual([["default", "denied"], ["update", "denied"]]);
    expect(urls).toEqual([]);
  });

  test("the settings window keeps the scroll position", async ({ page }) => {
    await page.goto("/blog/wwf-solver");
    await banner(page).getByRole("button", { name: "Reject all non-essential cookies" }).click();
    const link = page.getByRole("button", { name: "Cookie settings" });
    await link.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(500);

    await link.click();
    const settings = page.getByRole("dialog", { name: "Customize your cookie preferences" });
    await expect(settings).toBeVisible();
    expect(await page.evaluate(() => document.body.getBoundingClientRect().top)).toBeCloseTo(-before, 0);
    // Safari does not focus a clicked button, so nothing scrolls the link back into view there.
    await page.evaluate(() => (document.activeElement as HTMLElement).blur());
    await settings.getByRole("button", { name: /save/i }).click();
    await expect(settings).toBeHidden();
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
  });

  test.describe("on a phone", () => {
    test.use({ viewport: { width: 390, height: 800 } });

    test("the menu opens above the banner", async ({ page }) => {
      await page.goto("/");
      await expect(banner(page)).toBeVisible();
      await page.getByRole("button", { name: "Open menu" }).click();
      const menu = page.getByRole("dialog", { name: "Menu" });
      for (const name of ["About", "Blog", "Projects", "Lab"]) {
        // A click fails if the banner still covers the link.
        await menu.getByRole("link", { name, exact: true }).click({ trial: true });
      }
    });
  });
});
