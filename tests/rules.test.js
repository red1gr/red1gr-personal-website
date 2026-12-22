import assert from "node:assert/strict";
import { test } from "node:test";
import { Chess } from "chess.js";
import { canMate, describe, neighbor } from "../src/chess/rules.js";

test("knows when a side can no longer mate", () => {
  const can = (placement, color) => canMate(new Chess(`${placement} w - - 0 1`), color);
  assert.equal(can("4k3/8/8/8/8/8/4P3/4K3", "b"), false);
  assert.equal(can("4k3/8/8/8/8/8/4P3/4K3", "w"), true);
  assert.equal(can("4k3/8/8/8/8/8/8/4K1N1", "w"), false);
  assert.equal(can("4k3/4p3/8/8/8/8/8/4K1N1", "w"), true);
  assert.equal(can("4kb2/8/8/8/8/8/8/2B1K3", "w"), false);
  assert.equal(can("2b1k3/8/8/8/8/8/8/2B1K3", "w"), true);
});

test("describes moves in words", () => {
  const game = new Chess();
  assert.equal(describe(game.move("e4")), "moved a pawn to e4");
  game.move("d5");
  assert.equal(describe(game.move("exd5")), "took your pawn on d5 with a pawn");
});

test("moves around the board with the arrow keys", () => {
  assert.equal(neighbor("e2", "ArrowUp", false), "e3");
  assert.equal(neighbor("e2", "ArrowUp", true), "e1");
  assert.equal(neighbor("a1", "ArrowLeft", false), "a1");
  assert.equal(neighbor("a1", "Enter", false), null);
});
