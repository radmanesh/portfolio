import { expect, test } from "@playwright/test";

const history = (length: number) => Array.from({ length }, () => ({ role: "user", text: "hi" }));

for (const [name, data] of Object.entries({
  "a missing message": {},
  "an empty message": { message: "  " },
  "a message that is not text": { message: { a: 1 } },
  "a message that is too long": { message: "a".repeat(501) },
  "history that is not a list": { message: "hi", conversationHistory: "x" },
  "history with an unknown role": { message: "hi", conversationHistory: [{ role: "system", text: "x" }] },
})) {
  test(`rejects ${name}`, async ({ request }) => {
    expect((await request.post("/api/emotion", { data })).status()).toBe(400);
  });
}

test("rejects a body that is not JSON", async ({ request }) => {
  const response = await request.post("/api/emotion", {
    headers: { "Content-Type": "application/json" },
    data: Buffer.from("{oops"),
  });
  expect(response.status()).toBe(400);
});

test("returns the reply", async ({ request }) => {
  const response = await request.post("/api/emotion", { data: { message: "I passed!" } });
  expect(await response.json()).toEqual({ emotion: "happy", response: "Nice to hear!", confidence: 0.9, gesture: "nod" });
});

test("sends only the last ten history items", async ({ request }) => {
  const response = await request.post("/api/emotion", {
    data: { message: "count messages", conversationHistory: history(50) },
  });
  // The system prompt, ten history items and the new message.
  expect((await response.json()).response).toBe("12");
});

for (const message of ["make it malformed", "make it fail"]) {
  test(`reports an error: ${message}`, async ({ request }) => {
    const response = await request.post("/api/emotion", { data: { message } });
    expect(response.status()).toBe(500);
    expect(await response.json()).toEqual({ error: "Failed to analyze emotion" });
  });
}
