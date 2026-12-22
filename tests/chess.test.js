import assert from "node:assert/strict";
import { test } from "node:test";
import { Chess } from "chess.js";
import { formatClock, result } from "../src/chess/rules.js";

test("formats the clock", () => {
  assert.equal(formatClock(600), "10:00");
  assert.equal(formatClock(61.9), "1:01");
  assert.equal(formatClock(0), "0:00");
});

test("reports checkmate from the player's side", () => {
  const game = new Chess();
  ["f3", "e5", "g4", "Qh4#"].forEach((m) => game.move(m));
  assert.match(result(game, "w"), /R E D 1 wins/);
  assert.match(result(game, "b"), /You win/);
});

test("has no result while the game is on", () => {
  assert.equal(result(new Chess(), "w"), "");
});
