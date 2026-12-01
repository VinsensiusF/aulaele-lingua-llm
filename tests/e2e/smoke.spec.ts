import { test, expect } from "./fixtures";

const ROUTES = ["/", "/placement", "/unit/a1-u1", "/unit/a2-u8", "/dele", "/games", "/live", "/review", "/conjugate?v=ser", "/pronounce", "/notes", "/progress", "/login", "/privacy", "/scenarios", "/daily", "/stories"];

for (const route of ROUTES) {
  test(`${route} renders without errors or sideways scroll`, async ({ page, errors }) => {
    void errors;
    await page.goto(route);
    await expect(page.locator("main h1").first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
