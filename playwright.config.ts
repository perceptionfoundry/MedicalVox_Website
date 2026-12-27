import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests", fullyParallel: true, workers: 4, reporter: "line", forbidOnly: true,
  use: { baseURL: "http://127.0.0.1:4321" },
  webServer: [
    { command: "node tests/mailbox.mjs", url: "http://127.0.0.1:4326" },
    { command: "node server/index.mjs", url: "http://127.0.0.1:4321/en/",
      env: { PORT: "4321", TRUST_PROXY: "1", SMTP_URL: "smtp://127.0.0.1:4325", MAIL_FROM: "site@test.invalid", DEMO_TO: "demo@test.invalid", CONTACT_TO: "contact@test.invalid" } },
  ],
});
