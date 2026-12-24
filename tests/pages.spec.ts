import { readdirSync } from "node:fs";

import { lowContrastText } from "./contrast";
import { expect, test } from "./fixtures";

const PAGES = [
  "/",
  "/about",
  "/projects",
  "/blog",
  "/lab",
  "/lab/prime-patterns",
  "/lab/emotion-avatar",
  "/lab/conways-game-of-life",
  ...readdirSync("posts").map((file) => `/blog/${file.replace(/\.mdx$/, "")}`),
];

for (const colorScheme of ["light", "dark"] as const) {
  for (const width of [390, 768, 1280]) {
    test.describe(`${colorScheme}, ${width}px`, () => {
      test.use({ colorScheme, viewport: { width, height: 900 } });

      for (const path of PAGES) {
        test(path, async ({ page }) => {
          const problems: string[] = [];
          page.on("pageerror", (error) => problems.push(error.message));
          page.on("console", (message) => {
            if (["error", "warning"].includes(message.type())) problems.push(message.text());
          });

          const response = await page.goto(path);
          expect(response?.status()).toBe(200);
          await page.waitForLoadState("networkidle");

          const layout = await page.evaluate(() => ({
            // A dialog, such as the cookie settings, has an outline of its own.
            levels: [...document.querySelectorAll("h1, h2, h3, h4")]
              .filter((h) => !h.closest("[role=dialog]"))
              .map((h) => Number(h.tagName[1])),
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            imagesWithoutAlt: [...document.images].filter((image) => !image.hasAttribute("alt")).length,
          }));
          expect.soft(layout.levels.filter((level) => level === 1), "one h1").toHaveLength(1);
          expect.soft(layout.levels.filter((level, i) => i > 0 && level > layout.levels[i - 1] + 1), "no skipped heading level").toEqual([]);
          expect.soft(layout.overflow, "no sideways scrolling").toBe(0);
          expect.soft(layout.imagesWithoutAlt).toBe(0);
          expect.soft(await page.evaluate(lowContrastText), "text contrast").toEqual([]);
          expect.soft(problems, "console").toEqual([]);
        });
      }
    });
  }
}
