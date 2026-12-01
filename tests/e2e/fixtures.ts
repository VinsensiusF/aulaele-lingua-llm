import { test as base, expect, type Page } from "@playwright/test";

/** Fails the test on any uncaught page error or console error. */
export const test = base.extend<{ errors: string[] }>({
  errors: async ({ page }, provide) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await provide(errors);
    expect(errors, "page errors").toEqual([]);
  },
});
export { expect };

/** Silences text-to-speech so tests don't depend on installed voices. */
export async function muteSpeech(page: Page) {
  await page.addInitScript(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.speak = () => {};
  });
}
