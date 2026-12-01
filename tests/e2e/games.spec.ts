import { test, expect, muteSpeech } from "./fixtures";

test("live quiz: a host and three players finish a game", async ({ page, context, errors }) => {
  void errors;
  await muteSpeech(page);
  await page.goto("/live");
  await page.getByRole("button", { name: /Host a game/ }).click();
  await page.locator("select").nth(1).selectOption("5");
  await page.getByRole("button", { name: "Create room" }).click();
  const code = (await page.getByTestId("room-code").textContent())!.trim();

  const players = [];
  for (const name of ["Lucía", "Marco", "Aisha"]) {
    const p = await context.newPage();
    await p.goto(`/live?code=${code}`);
    await p.getByLabel("Your nickname").fill(name);
    await p.getByRole("button", { name: "Join" }).click();
    await expect(p.getByTestId("player-wait")).toHaveText(/Waiting for the host/);
    players.push(p);
  }
  await expect(page.getByText("3 players")).toBeVisible();
  await page.getByRole("button", { name: "Start" }).click();

  for (let q = 0; q < 5; q++) {
    // Each player picks a different tile; some questions have only two options.
    for (const [k, p] of players.entries()) {
      const tiles = p.locator("button.min-h-24");
      await expect(tiles.first()).toBeVisible();
      await tiles.nth(Math.min(k, (await tiles.count()) - 1)).click();
    }
    await expect(page.getByText("Leaderboard")).toBeVisible();
    await expect(players[0].getByTestId("player-reveal")).toBeVisible();
    await page.getByRole("button", { name: q < 4 ? "Next question" : "Show podium" }).click();
  }
  await expect(page.getByTestId("podium")).toBeVisible();
  for (const p of players) await expect(p.getByText(/You finished #\d of 3/)).toBeVisible();
});

test("group sort scores a perfect sort", async ({ page, errors }) => {
  void errors;
  await page.goto("/games");
  await page.getByRole("button", { name: /Group sort/ }).click();
  await page.getByRole("button", { name: /El or la\?/ }).click();
  const el = ["problema", "día", "mapa", "coche", "idioma", "sofá", "planeta", "árbol", "lápiz"];
  const pool = page.getByTestId("sort-pool").getByRole("button");
  while (await pool.count()) {
    const word = (await pool.first().textContent())!.trim();
    await pool.first().click();
    await page.getByTestId(`group-${el.includes(word) ? 0 : 1}`).click({ position: { x: 8, y: 8 } });
  }
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("18 / 18 in the right group")).toBeVisible();
});

test("live quiz: a player who reloads rejoins as the same player", async ({ page, context, errors }) => {
  void errors;
  await muteSpeech(page);
  await page.goto("/live");
  await page.getByRole("button", { name: /Host a game/ }).click();
  await page.getByRole("button", { name: "Create room" }).click();
  const code = (await page.getByTestId("room-code").textContent())!.trim();

  const p = await context.newPage();
  const join = async () => {
    await p.goto(`/live?code=${code}`);
    await p.getByLabel("Your nickname").fill("Lucía");
    await p.getByRole("button", { name: "Join" }).click();
    await expect(p.getByTestId("player-wait")).toHaveText(/Waiting for the host/);
  };
  await join();
  await expect(page.getByText("1 player")).toBeVisible();
  await join(); // a reload in the same tab
  await page.waitForTimeout(500);
  await expect(page.getByText("1 player")).toBeVisible();
  await expect(page.getByText("2 players")).toHaveCount(0);
});

test("live quiz: a wrong code tells the player no game was found", async ({ page, errors }) => {
  void errors;
  await page.goto("/live?code=000000");
  await page.getByLabel("Your nickname").fill("Marco");
  await page.getByRole("button", { name: "Join" }).click();
  await expect(page.getByTestId("player-not-found")).toBeVisible({ timeout: 15_000 });
  await page.getByRole("button", { name: "Try another code" }).click();
  await expect(page.getByRole("button", { name: "Join" })).toBeVisible();
});
