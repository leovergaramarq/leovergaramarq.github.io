import { test, expect } from "@playwright/test";

test("about shows education, current job, skills, and both CVs", async ({
  page,
}) => {
  await page.goto("/about");
  await expect(page.getByText("Universidad del Norte").first()).toBeVisible();
  await expect(page.getByText("GPA: 4.1/5.0")).toBeVisible();
  await expect(page.getByText("LatinHire")).toBeVisible();
  await expect(page.getByText("Current")).toBeVisible();
  await expect(page.getByText("Programming Languages")).toBeVisible();
  await expect(page.getByText("JavaScript", { exact: true })).toBeVisible();
  await expect(page.getByText("Good", { exact: false }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /English/ })).toHaveAttribute(
    "href",
    /leonardo-vergara\.en\.pdf$/,
  );
  await expect(page.getByRole("link", { name: /Spanish/ })).toHaveAttribute(
    "href",
    /leonardo-vergara\.es\.pdf$/,
  );
});
