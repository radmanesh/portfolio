import type { Page } from "@playwright/test";

import { expect, test } from "./fixtures";

type Body = { message: string; conversationHistory: { role: string; text: string }[] };
type FakeRecognition = { onresult(event: unknown): void };

/** Records what the page would send to the emotion API. */
async function recordRequests(page: Page) {
  const bodies: Body[] = [];
  await page.route("**/api/emotion", async (route) => {
    bodies.push(route.request().postDataJSON());
    await route.fulfill({ json: { emotion: "happy", response: "From the API", confidence: 0.9, gesture: "nod" } });
  });
  return bodies;
}

async function type(page: Page, text: string) {
  await page.getByLabel("Message to the avatar").fill(text);
  await page.getByRole("button", { name: "Send" }).click();
}

const say = (page: Page, text: string) =>
  page.evaluate((transcript) => {
    const recognition = (window as unknown as { fakeRecognition: FakeRecognition }).fakeRecognition;
    recognition.onresult({ resultIndex: 0, results: [Object.assign([{ transcript }], { isFinal: true })] });
  }, text);

test("messages written with AI off are never sent, not even as history", async ({ page }) => {
  const bodies = await recordRequests(page);
  await page.goto("/lab/emotion-avatar");
  const useAI = page.getByLabel("Use AI Analysis");

  await useAI.uncheck();
  await type(page, "my private note");
  await expect(page.getByText("Got it.")).toBeVisible();
  expect(bodies).toEqual([]);

  await useAI.check();
  await type(page, "hello");
  await expect(page.getByText("From the API")).toBeVisible();
  expect(bodies).toHaveLength(1);
  expect(JSON.stringify(bodies)).not.toContain("my private note");
  expect(JSON.stringify(bodies)).not.toContain("Got it.");
});

test("turning AI off also applies to voice mode", async ({ page }) => {
  await page.addInitScript(() => {
    class FakeSpeechRecognition {
      onstart?: () => void;
      onend?: () => void;
      constructor() {
        Object.assign(window, { fakeRecognition: this });
      }
      start() {
        this.onstart?.();
      }
      stop() {
        this.onend?.();
      }
    }
    Object.assign(window, { SpeechRecognition: FakeSpeechRecognition });
  });
  const bodies = await recordRequests(page);
  await page.goto("/lab/emotion-avatar");

  await page.getByRole("button", { name: "Voice" }).click();
  await say(page, "spoken with AI on");
  await expect(page.getByText("From the API")).toBeVisible();
  expect(bodies.map((body) => body.message)).toEqual(["spoken with AI on"]);

  await page.getByLabel("Use AI Analysis").uncheck();
  await say(page, "my private note");
  await expect(page.getByText("Got it.")).toBeVisible();
  expect(bodies).toHaveLength(1);
});
