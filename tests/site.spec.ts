import { expect, test } from "./fixtures";

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test("works with the keyboard", async ({ page }) => {
    await page.goto("/blog");
    await page.waitForLoadState("networkidle");
    const trigger = page.getByRole("button", { name: "Open menu" });
    const menu = page.getByRole("dialog");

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

test("sets no cookies and contacts no unexpected service", async ({ page, context }) => {
  const hosts = new Set<string>();
  page.on("request", (request) => hosts.add(new URL(request.url()).host));
  for (const path of ["/", "/about", "/projects", "/blog/wwf-solver"]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
  }
  expect(await context.cookies()).toEqual([]);
  expect([...hosts].sort()).toEqual(["consent.cookiebot.com", "localhost:3111"]);
});

test.describe("cookie settings", () => {
  test("reopens the consent banner", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Cookie settings" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-banner-opened", "true");
  });

  test("is hidden when Cookiebot is blocked", async ({ page }) => {
    await page.route("https://consent.cookiebot.com/uc.js", (route) => route.abort());
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("button", { name: "Cookie settings" })).toHaveCount(0);
  });
});
