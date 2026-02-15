import { expect, test } from "@playwright/test";

const APP_USER_EMAIL = "admin@starterkit.local";
const APP_USER_PASSWORD = process.env.E2E_APP_USER_PASSWORD ?? "Starterkit123!";

test("unauthorized user diarahkan ke /login saat membuka /dashboard", async ({ page }) => {
  await page.goto("/dashboard");

  await expect(page).toHaveURL(/\/login/);
});

test("login valid berhasil masuk ke /dashboard", async ({ page }) => {
  await page.goto("/login");

  await page.getByLabel("Email").fill(APP_USER_EMAIL);
  await page.getByLabel("Password").fill(APP_USER_PASSWORD);
  await page.locator("form").getByRole("button", { name: "Masuk" }).click();

  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});
