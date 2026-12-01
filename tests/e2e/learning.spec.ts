import { test, expect, muteSpeech } from "./fixtures";

test.beforeEach(async ({ page }) => muteSpeech(page));

test("unit exercises are checked and wrong answers reach the mistake notebook", async ({ page, errors }) => {
  void errors;
  await page.goto("/unit/a2-u8");
  await page.getByRole("button", { name: "Check answers" }).first().click();
  await expect(page.getByText("0 / 5 correct")).toBeVisible();
  await page.goto("/review");
  await page.getByRole("tab", { name: "Mistake notebook" }).click();
  await expect(page.getByTestId("mistake")).toHaveCount(5);
});

test("conjugator shows irregular forms and reflexive commands", async ({ page, errors }) => {
  void errors;
  await page.goto("/conjugate?v=tener");
  await expect(page.getByTestId("tense-indefinido").getByRole("button", { name: "tuve" })).toHaveClass(/text-accent/);
  await page.getByLabel("Verb").fill("levantarse");
  await page.getByRole("button", { name: "Conjugate" }).click();
  await expect(page.getByTestId("tense-imperativo")).toContainText("levántate");
  await page.getByLabel("Verb").fill("casa");
  await page.getByRole("button", { name: "Conjugate" }).click();
  await expect(page.getByText("doesn't look like a Spanish infinitive")).toBeVisible();
});

test("review deck: add unit words, flip and rate a card", async ({ page, errors }) => {
  void errors;
  await page.goto("/unit/a1-u3");
  await page.getByRole("tab", { name: "Vocabulary" }).click();
  await page.getByRole("button", { name: /to my review deck/ }).click();
  await page.goto("/review");
  await expect(page.getByRole("button", { name: "Show answer" })).toBeVisible();
  const due = Number(await page.getByTestId("due-count").textContent());
  expect(due).toBeGreaterThan(5);
  await page.getByRole("button", { name: "Show answer" }).click();
  await page.getByRole("button", { name: /^Good/ }).click();
  await expect(page.getByTestId("due-count")).toHaveText(String(due - 1));
});

test("notes: select text to save, then export", async ({ page, errors }) => {
  void errors;
  await page.goto("/unit/a2-u8");
  await page.locator("[role=tabpanel] p").first().evaluate((el) => {
    const r = document.createRange();
    r.selectNodeContents(el.firstChild!);
    getSelection()!.removeAllRanges();
    getSelection()!.addRange(r);
  });
  await page.getByRole("button", { name: /Save to notes/ }).click();
  await page.getByRole("tab", { name: "My notes" }).click();
  await expect(page.getByTestId("note")).toHaveCount(1);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: /Export this unit/ }).click();
  expect((await download).suggestedFilename()).toBe("notes-a2-u8.md");
});

test("pronunciation check scores what the recogniser heard", async ({ page, errors }) => {
  void errors;
  // Stand-in recogniser that "hears" the sentence minus its second word.
  await page.addInitScript(() => {
    class FakeRec {
      onresult?: (e: unknown) => void;
      onend?: () => void;
      start() {
        setTimeout(() => {
          const words = document.querySelector("[data-testid=pron-target]")!.textContent!.trim().split(/\s+/);
          words.splice(1, 1);
          this.onresult?.({ results: [Object.assign([{ transcript: words.join(" ") }], { isFinal: true })] });
          this.onend?.();
        }, 100);
      }
      stop() {}
    }
    for (const name of ["SpeechRecognition", "webkitSpeechRecognition"]) Object.defineProperty(window, name, { value: FakeRec, configurable: true });
  });
  await page.goto("/pronounce");
  await page.getByRole("button", { name: /Start 8 sentences/ }).click();
  await page.getByRole("button", { name: /Read aloud/ }).click();
  const score = Number((await page.getByTestId("pron-score").textContent())!.replace("%", ""));
  expect(score).toBeGreaterThan(50);
  expect(score).toBeLessThan(100);
});

test("real-life scenarios: pick one, read the brief, start the role-play", async ({ page, errors }) => {
  void errors;
  await page.route("/api/tutor", (r) => r.fulfill({ json: { reply: "¡Muy bien! ¿Y para beber?" } }));
  await page.goto("/scenarios");
  await page.getByRole("button", { name: "A1", exact: true }).click();
  await page.getByTestId("scenario").filter({ hasText: "Madrid café" }).click();
  await expect(page.getByText("Your mission")).toBeVisible();
  await page.getByRole("button", { name: "Start the conversation" }).click();
  await expect(page.getByText("¿Qué le pongo?")).toBeVisible();
  await page.getByLabel("Your message").fill("Un café con leche, por favor.");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText("¿Y para beber?")).toBeVisible();
});

test("daily challenge: play all 8 and it locks until tomorrow", async ({ page, errors }) => {
  void errors;
  await page.addInitScript(() => { if ("speechSynthesis" in window) window.speechSynthesis.speak = () => {}; });
  await page.goto("/daily");
  await page.getByRole("button", { name: /Start today/ }).click();
  for (let k = 0; k < 8; k++) {
    const q = page.getByTestId("daily-question");
    const input = q.getByLabel("Your answer");
    if (await input.isVisible()) {
      await input.fill("x");
      await input.press("Enter");
    } else await q.locator("button.chip").first().click();
    await q.getByRole("button", { name: k < 7 ? "Next" : "Finish" }).click();
  }
  await expect(page.getByTestId("daily-done")).toContainText("Done for today");
  await page.reload();
  await expect(page.getByTestId("daily-done")).toBeVisible();
});

test("stories: tap a word for its meaning, answer the questions", async ({ page, errors }) => {
  void errors;
  await page.goto("/stories");
  await page.getByTestId("story").filter({ hasText: "El gato de Ana" }).click();
  await page.getByTestId("story-text").getByRole("button", { name: "lavadora" }).first().click();
  await expect(page.getByTestId("word-card")).toContainText("washing machine");
  for (const [i, answer] of ["Gris, blanco y perezoso", "Hasta las diez", "En la lavadora"].entries())
    await page.locator("fieldset").nth(i).getByText(answer).click();
  await page.getByRole("button", { name: "Check answers" }).click();
  await expect(page.getByTestId("story-score")).toHaveText("3 / 3 correct");
  await page.getByRole("button", { name: "Add them to my review deck" }).click();
  await expect(page.getByText("Added 1 cards to Review.")).toBeVisible();
});

test("progress analytics: charts read the learner's local data", async ({ page, errors }) => {
  void errors;
  await page.addInitScript(() => {
    const today = new Date().toLocaleDateString("en-CA");
    localStorage.setItem("st-xp-v1", JSON.stringify({ xp: 30, days: [today] }));
    localStorage.setItem("st-skills-v1", JSON.stringify({ grammar: [{ pct: 80, at: Date.now() }, { pct: 40, at: Date.now() - 86400000 }] }));
    localStorage.setItem("st-mistakes-v1", JSON.stringify({ a: { id: "a", source: "Conjugator", prompt: "", answer: "", given: "", at: 0, count: 1 } }));
  });
  await page.goto("/progress");
  await expect(page.getByTestId("chart-calendar").getByRole("img")).toHaveAttribute("aria-label", /1 active day/);
  await expect(page.getByTestId("chart-trends")).toContainText("80% latest");
  await expect(page.getByTestId("chart-mistakes")).toContainText("Conjugator");
  await expect(page.getByTestId("analytics")).toContainText("Your deck is empty");
  await page.getByTestId("chart-trends").getByRole("img", { name: /Grammar/ }).hover();
  await expect(page.getByTestId("chart-trends").getByRole("status")).toContainText("%");
});
