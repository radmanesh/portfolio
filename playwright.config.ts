import { defineConfig, devices } from "@playwright/test";

const PORT = 3111;
const FAKE_OPENAI_PORT = 3112;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { ...devices["Desktop Chrome"], baseURL: `http://localhost:${PORT}` },
  webServer: [
    {
      command: `node tests/fake-openai.mjs ${FAKE_OPENAI_PORT}`,
      url: `http://localhost:${FAKE_OPENAI_PORT}`,
    },
    {
      // Needs a finished `npm run build`.
      command: `npm run start -- -p ${PORT}`,
      url: `http://localhost:${PORT}`,
      // The real OpenAI service is never called.
      env: {
        OPENAI_API_KEY: "test-key",
        OPENAI_BASE_URL: `http://localhost:${FAKE_OPENAI_PORT}/v1`,
      },
    },
  ],
});
