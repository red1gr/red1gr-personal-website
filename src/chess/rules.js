import { NAME } from "../config.js";

export const ELO = 2500;
export const START_SECONDS = 600;
export const GLYPH = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
export const NAMES = { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" };

export const formatClock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function result(game, me) {
  if (game.isCheckmate()) return game.turn() === me ? `Checkmate. ${NAME} wins.` : "Checkmate. You win!";
  if (game.isStalemate()) return "Draw by stalemate.";
  if (game.isThreefoldRepetition()) return "Draw by repetition.";
  if (game.isInsufficientMaterial()) return "Draw: not enough material.";
  if (game.isDraw()) return "Draw by the 50-move rule.";
  return "";
}
