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

const FILES = "abcdefgh";
const shade = ({ square }) => (FILES.indexOf(square[0]) + Number(square[1])) % 2;

// could `color` still mate by any legal sequence? if not, the other side running out of time is a draw
export function canMate(game, color) {
  const pieces = game
    .board()
    .flat()
    .filter((p) => p && p.type !== "k");
  const mine = pieces.filter((p) => p.color === color);
  const theirs = pieces.filter((p) => p.color !== color);
  if (!mine.length) return false;
  if (mine.some((p) => "prq".includes(p.type))) return true;
  const knights = mine.filter((p) => p.type === "n").length;
  // a lone knight needs one of the other side's pieces to block their king
  if (knights) return mine.length > 1 || theirs.some((p) => p.type !== "q");
  // only bishops left: they must cover both colors, or the other side must have a blocker
  if (new Set(mine.map(shade)).size > 1) return true;
  return theirs.some((p) => "pn".includes(p.type) || (p.type === "b" && shade(p) !== shade(mine[0])));
}

// a move in words, for the status line that screen readers announce
export function describe(m) {
  if (m.san.startsWith("O-O-O")) return "castled queenside";
  if (m.san.startsWith("O-O")) return "castled kingside";
  const action = m.captured
    ? `took your ${NAMES[m.captured]} on ${m.to} with a ${NAMES[m.piece]}`
    : `moved a ${NAMES[m.piece]} to ${m.to}`;
  return m.promotion ? `${action}, promoting to a ${NAMES[m.promotion]}` : action;
}

const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };

// the square an arrow key leads to, as seen on screen; null for other keys
export function neighbor(square, key, flip) {
  if (!ARROWS[key]) return null;
  const sign = flip ? -1 : 1;
  const [dx, dy] = ARROWS[key];
  const clamp = (n) => Math.min(7, Math.max(0, n));
  const file = clamp(FILES.indexOf(square[0]) + dx * sign);
  const rank = clamp(Number(square[1]) - 1 + dy * sign);
  return FILES[file] + (rank + 1);
}
