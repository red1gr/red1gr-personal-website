import assert from "node:assert/strict";
import { test } from "node:test";
import { createEngine } from "../src/chess/engine.js";

function setup() {
  const sent = [];
  const moves = [];
  const worker = { postMessage: (m) => sent.push(m) };
  const engine = createEngine(worker, { elo: 2500, onReady: () => {}, onMove: (m) => moves.push(m) });
  const reply = (data) => worker.onmessage({ data });
  return { engine, sent, moves, reply };
}

test("sets the strength before asking if the engine is ready", () => {
  const { sent, reply } = setup();
  reply("uciok");
  assert.deepEqual(sent, [
    "uci",
    "setoption name UCI_LimitStrength value true",
    "setoption name UCI_Elo value 2500",
    "isready",
  ]);
});

test("ignores the answer to a search that was replaced", () => {
  const { engine, moves, reply } = setup();
  engine.search("e2e4");
  engine.stop();
  engine.search("d2d4");
  reply("bestmove e7e5");
  reply("bestmove d7d5");
  assert.deepEqual(moves, [{ from: "d7", to: "d5", promotion: undefined }]);
});

test("ignores the answer after a stop", () => {
  const { engine, moves, reply } = setup();
  engine.search("");
  engine.stop();
  reply("bestmove e2e4");
  assert.deepEqual(moves, []);
});
