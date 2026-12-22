import { expect, test } from "@playwright/test";

test("Stockfish answers a move", async ({ page }) => {
  // no outside services, so the test only depends on this repository
  await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/");
  const engine = page.waitForRequest(/stockfish.*\.wasm$/);
  await page.getByRole("button", { name: "Play chess with me" }).click();
  await engine; // requested before Start game is pressed
  await page.getByRole("button", { name: "Start game" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Your move." })).toBeVisible();

  await page.locator('[data-sq="e2"]').click();
  await page.locator('[data-sq="e4"]').click();

  await expect(page.locator(".ch-moves span").nth(1)).not.toBeEmpty();
  await expect(page.locator("#chess").getByRole("status")).toContainText("Your move.");
  expect(errors).toEqual([]);
});
