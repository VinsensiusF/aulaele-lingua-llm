import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "./fixtures";

const PAGES = ["/", "/unit/a1-u3", "/placement", "/dele", "/games", "/live", "/scenarios", "/stories", "/daily", "/review", "/conjugate?v=tener", "/pronounce", "/notes", "/progress", "/privacy"];

for (const scheme of ["light", "dark"] as const)
for (const route of PAGES) {
  test(`${route} (${scheme}) has no WCAG A/AA violations`, async ({ page, errors }) => {
    void errors;
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto(route);
    await page.locator("main").waitFor();
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× ${v.nodes[0]?.target.join(" ")}`);
    expect(summary).toEqual([]);
  });
}

test("menu language switches to Spanish and back, and is remembered", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("lang-toggle").click();
  await expect(page.getByRole("link", { name: "Historias" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Aprende español");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.reload();
  await expect(page.getByRole("link", { name: "Repasar" })).toBeVisible();
  await page.getByTestId("lang-toggle").click();
  await expect(page.getByRole("link", { name: "Stories" })).toBeVisible();
});

test("skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});
