import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import ChessGame from "../../src/chess/ChessGame.jsx";

// stands in for Stockfish: the test decides what it answers
const engine = vi.hoisted(() => ({ move: null }));
vi.mock("../../src/chess/useEngine.js", () => ({
  useEngine: ({ enabled, onMove }) => {
    engine.move = onMove;
    return { ready: enabled, broken: false };
  },
}));
vi.mock("../../src/chess/sound.js", () => ({ playSound: () => {}, unlockSound: () => {} }));

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const square = (name) => document.querySelector(`[data-sq="${name}"]`);
const status = () => screen.getByRole("status").textContent;
const button = (name) => screen.getByRole("button", { name });
const press = (name) => fireEvent.click(button(name));

function start() {
  render(<ChessGame open onClose={() => {}} />);
  press("Start game");
}

// a click with no detail is what the keyboard sends
function play(from, to) {
  fireEvent.click(square(from));
  fireEvent.click(square(to));
}

const reply = (from, to) => act(() => engine.move({ from, to }));

function reachPromotion() {
  start();
  for (const [from, to, answerFrom, answerTo] of [
    ["h2", "h4", "g7", "g5"],
    ["h4", "g5", "h7", "h6"],
    ["g5", "h6", "g8", "f6"],
    ["h6", "h7", "f6", "g8"],
  ]) {
    play(from, to);
    reply(answerFrom, answerTo);
  }
  play("h7", "g8");
}

test("the board does nothing before Start game, even with the engine loaded", () => {
  render(<ChessGame open onClose={() => {}} />);
  play("e2", "e4");
  expect(square("e2").getAttribute("aria-label")).toBe("e2 white pawn");
});

test("announces the engine's move and takes a move back", () => {
  start();
  play("e2", "e4");
  reply("e7", "e5");
  expect(status()).toContain("moved a pawn to e5. Your move.");

  press("Take back");
  expect(square("e2").getAttribute("aria-label")).toBe("e2 white pawn");
  expect(square("e7").getAttribute("aria-label")).toBe("e7 black pawn");
});

test("resigning ends the game and a new game clears it", () => {
  start();
  play("e2", "e4");
  press("Resign");
  expect(status()).toContain("You resigned.");
  expect(button("Take back").disabled).toBe(true);

  press("New game");
  expect(status()).toBe("Your move.");
});

test("running out of time loses the game", () => {
  start();
  play("e2", "e4");
  reply("e7", "e5");
  act(() => vi.advanceTimersByTime(601000));
  expect(status()).toContain("You ran out of time.");
});

test("the promotion picker takes focus and hands it back", () => {
  reachPromotion();
  expect(document.activeElement).toBe(button("queen"));
  press("knight");
  expect(square("g8").getAttribute("aria-label")).toBe("g8 white knight");
  expect(document.activeElement).toBe(square("g8"));
});

test("Escape cancels a promotion", () => {
  reachPromotion();
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBe(null);
  expect(document.activeElement).toBe(square("h7"));
});

test("the board is one tab stop, moved with the arrow keys", () => {
  start();
  const stops = () => [...document.querySelectorAll("[data-sq]")].filter((s) => s.tabIndex === 0);
  expect(stops()).toEqual([square("e2")]);

  act(() => square("e2").focus());
  fireEvent.keyDown(square("e2"), { key: "ArrowUp" });
  expect(document.activeElement).toBe(square("e3"));
  expect(stops()).toEqual([square("e3")]);
});
