import { test, expect } from "./fixtures";

// Saved data can be old, hand-edited or from another version. No page may crash because of it.
const KEYS = ["st-best-v1", "st-daily-v1", "st-dele-v1", "st-exam-v1", "st-lang", "st-live-name", "st-mistakes-v1", "st-notes-v1", "st-placement-v1", "st-progress-v1", "st-skills-v1", "st-srs-v1", "st-stories-v1", "st-xp-v1"];
const PAGES = ["/", "/unit/a1-u3", "/placement", "/dele", "/games", "/live", "/scenarios", "/stories", "/daily", "/review", "/conjugate?v=tener", "/pronounce", "/notes", "/progress"];

for (const value of ["null", "42", '"oops"', "[]", '{"a":1}', "{broken"]) {
  test(`pages survive saved data set to ${value}`, async ({ page, errors }) => {
    void errors; // the fixture fails the test on any page error
    await page.addInitScript(([keys, v]) => {
      if (sessionStorage.getItem("seeded")) return;
      for (const k of keys as string[]) localStorage.setItem(k, v as string);
      sessionStorage.setItem("seeded", "1");
    }, [KEYS, value] as const);
    for (const path of PAGES) {
      await page.goto(path);
      await expect(page.locator("main h1").first()).toBeVisible();
    }
  });
}
