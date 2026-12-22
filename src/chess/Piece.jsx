import { GLYPH } from "./rules.js";

export default function Piece({ color, type }) {
  return <span className={`pc pc-${color}`}>{GLYPH[type] + "\uFE0E"}</span>;
}
