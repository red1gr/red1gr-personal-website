import assert from "node:assert/strict";
import { test } from "node:test";
import { ago } from "../src/lib/time.js";

test("describes elapsed time", () => {
  const now = Date.parse("2026-01-02T00:00:00Z");
  assert.equal(ago("2026-01-02T00:00:00Z", now), "just now");
  assert.equal(ago("2026-01-01T23:55:00Z", now), "5m ago");
  assert.equal(ago("2026-01-01T00:00:00Z", now), "1d ago");
});
