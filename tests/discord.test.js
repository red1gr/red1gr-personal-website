import assert from "node:assert/strict";
import { test } from "node:test";
import { avatarUrl } from "../src/lib/discord.js";

test("builds avatar URLs", () => {
  assert.equal(avatarUrl(null), null);
  assert.match(avatarUrl({ id: "1", avatar: "abc" }), /avatars\/1\/abc\.png\?size=512$/);
  assert.match(avatarUrl({ id: "1", avatar: "a_abc" }), /a_abc\.gif/);
  assert.match(avatarUrl({ id: "146007196617015296", avatar: null }), /embed\/avatars\/[0-5]\.png$/);
});
