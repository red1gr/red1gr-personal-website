import assert from "node:assert/strict";
import { test } from "node:test";
import { nextSwitch, timeTheme } from "../src/lib/theme.js";

const at = (hour, day = 10) => new Date(2026, 0, day, hour);

test("is light by day and dark by night", () => {
  assert.equal(timeTheme(at(5)), "dark");
  assert.equal(timeTheme(at(6)), "light");
  assert.equal(timeTheme(at(17)), "light");
  assert.equal(timeTheme(at(18)), "dark");
});

test("finds the next switch", () => {
  assert.equal(nextSwitch(at(3)), at(6).getTime());
  assert.equal(nextSwitch(at(12)), at(18).getTime());
  assert.equal(nextSwitch(at(22)), at(6, 11).getTime());
});
