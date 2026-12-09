import { test, expect } from "@playwright/test";

test("projects grid, tags, research, and draft 404", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { name: "Eyeland" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Source" }).first(),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Research" })).toBeVisible();
  await page.getByRole("link", { name: "ReactJS" }).click();
  await expect(page).toHaveURL(/tag=ReactJS/);
  await expect(page.getByRole("heading", { name: "Eyeland" })).toBeVisible();

  const response = await page.goto("/projects/my-portfolio");
  expect(response?.status()).toBe(404);
});
