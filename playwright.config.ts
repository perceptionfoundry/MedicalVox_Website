import { defineConfig } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";

/** Firefox gets a home folder of its own: it neither needs nor touches the one of the person testing. */
const home = `${tmpdir()}/medicalvox-firefox`;
mkdirSync(`${home}/Library/Application Support`, { recursive: true });
mkdirSync(`${home}/Library/Caches`, { recursive: true });

export default defineConfig({
  testDir: "tests", fullyParallel: true, workers: 4, reporter: "line", forbidOnly: true,
  use: { baseURL: "http://127.0.0.1:4321" },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }, { name: "firefox", use: { browserName: "firefox", launchOptions: { env: { ...process.env as Record<string, string>, HOME: home, CFFIXED_USER_HOME: home } } } }, { name: "webkit", use: { browserName: "webkit" } }],
  webServer: [
    { command: "node tests/mailbox.mjs", url: "http://127.0.0.1:4326" },
    { command: "node server/index.mjs", url: "http://127.0.0.1:4321/en/",
      env: { PORT: "4321", TRUST_PROXY: "1", SMTP_URL: "smtp://127.0.0.1:4325", MAIL_FROM: "site@test.invalid", DEMO_TO: "demo@test.invalid", CONTACT_TO: "contact@test.invalid" } },
  ],
});
