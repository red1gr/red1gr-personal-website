import assert from "node:assert/strict";
import { test } from "node:test";
import { fresh, spend } from "../src/chess/clock.js";

test("takes time off the side to move and stops at zero", () => {
  assert.deepEqual(spend(fresh(1), 1, "w", 5), { id: 1, w: 595, b: 600 });
  assert.equal(spend(fresh(1), 1, "b", 700).b, 0);
});

test("starts over for a new game", () => {
  assert.deepEqual(spend({ id: 1, w: 3, b: 4 }, 2, "w", 0), fresh(2));
});
