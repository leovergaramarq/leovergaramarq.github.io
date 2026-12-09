import { test, expect } from "@playwright/test";

test("built HTML does not load banned third parties", async ({ request }) => {
  const html = await (await request.get("/")).text();
  expect(html).not.toContain("cdnjs.cloudflare.com");
  expect(html).not.toContain("fonts.googleapis.com");
  expect(html).not.toContain("smtpjs.com");
});
