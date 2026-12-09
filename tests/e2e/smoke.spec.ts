import { test, expect } from "@playwright/test";

test("home responds with HTML", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator("html")).toBeVisible();
});
