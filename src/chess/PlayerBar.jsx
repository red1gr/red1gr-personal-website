import { NAME } from "../config.js";
import Piece from "./Piece.jsx";
import { ELO, formatClock } from "./rules.js";

export default function PlayerBar({ color, isMe, avatar, history, seconds, active }) {
  const taken = history.filter((m) => m.color === color && m.captured);
  return (
    <div className="ch-player">
      {!isMe && avatar && <img src={avatar} alt="" />}
      <strong>{isMe ? "You" : `${NAME} (${ELO})`}</strong>
      <span className="ch-taken">
        {taken.map((m, i) => (
          <Piece key={i} type={m.captured} color={color === "w" ? "b" : "w"} />
        ))}
      </span>
      <time className={active ? "live" : ""}>{formatClock(seconds)}</time>
    </div>
  );
}
