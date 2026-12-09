import { test, expect } from "@playwright/test";

test("contact is mailto only", async ({ page }) => {
  await page.goto("/contact");
  await expect(
    page.getByRole("link", { name: "leovergaramarq@gmail.com" }),
  ).toHaveAttribute("href", "mailto:leovergaramarq@gmail.com");
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.locator("script[src*='smtpjs']")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "ResearchGate" })).toBeVisible();
  await expect(page.getByRole("link", { name: "LinkedIn" })).toBeVisible();
});
