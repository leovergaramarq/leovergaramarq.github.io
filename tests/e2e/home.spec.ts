import { test, expect } from "@playwright/test";

test("home shows identity, EN CV, and home socials", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Leonardo Vergara",
  );
  await expect(page.getByRole("link", { name: /Download CV/ })).toHaveAttribute(
    "href",
    /leonardo-vergara\.en\.pdf$/,
  );
  await expect(page.getByRole("link", { name: "LinkedIn" })).toBeVisible();
  await expect(page.getByRole("link", { name: "GitHub" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Instagram" })).toBeVisible();
  await expect(page.getByRole("link", { name: "ResearchGate" })).toHaveCount(0);
  await expect(page.locator("form")).toHaveCount(0);
});

test("legacy hash about maps to /about", async ({ page }) => {
  await page.goto("/#about");
  await page.waitForURL("**/about");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("About");
});
