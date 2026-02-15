import { defineConfig } from "@playwright/test";

const APP_USER_EMAIL = "admin@starterkit.local";
const APP_USER_PASSWORD = "Starterkit123!";
const APP_USER_PASSWORD_HASH =
  "$2b$10$QHIh76LcSFNJRehM8PNIT.O/SCzDWGNo3E9l3OC2GZwHeB4CBXhfq";

export default defineConfig({
  testDir: "./tests/integration",
  fullyParallel: false,
  timeout: 30_000,
  retries: 0,
  expect: {
    timeout: 5_000,
  },
  use: {
    baseURL: "http://localhost:3100",
    trace: "on-first-retry",
    headless: true,
  },
  webServer: {
    command: "npm run dev -- --port 3100",
    url: "http://localhost:3100/login",
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      AUTH_SECRET:
        "starterkit-auth-secret-32-chars-minimum-value-1234567890",
      NEXTAUTH_URL: "http://localhost:3100",
      APP_USER_EMAIL,
      APP_USER_NAME: "Starterkit Admin",
      APP_USER_ROLE: "admin",
      APP_USER_PASSWORD_HASH,
      E2E_APP_USER_PASSWORD: APP_USER_PASSWORD,
    },
  },
});
