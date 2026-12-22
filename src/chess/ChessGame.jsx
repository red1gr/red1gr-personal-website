import { useEffect, useMemo, useRef, useState } from "react";
import { Chess } from "chess.js";
import { playSound, unlockSound } from "./sound.js";
import { useClock } from "./useClock.js";
import { useEngine } from "./useEngine.js";
import { NAMES, canMate, describe, neighbor, result } from "./rules.js";
import MoveList from "./MoveList.jsx";
import Piece from "./Piece.jsx";
import PlayerBar from "./PlayerBar.jsx";
import SidePicker from "./SidePicker.jsx";
import { NAME } from "../config.js";
import { Icon } from "../components/Icons.jsx";

export default function ChessGame({ avatar, open, onClose }) {
  const [game] = useState(() => new Chess());
  const [gameId, setGameId] = useState(0);
  const [on, setOn] = useState(false);
  const [, setVersion] = useState(0);
  const [me, setMe] = useState("w");
  const [side, setSide] = useState("w"); // choice before the game: w, b or r (random)
  const [flip, setFlip] = useState(false);
  const [sel, setSel] = useState(null);
  const [promo, setPromo] = useState(null);
  const [drag, setDrag] = useState(null);
  const [resigned, setResigned] = useState(false);
  const [muted, setMuted] = useState(false);
  const [cursor, setCursor] = useState(null); // the one square that Tab reaches
  const board = useRef(null);
  const heard = useRef(0);
  const closeButton = useRef(null);

  const fen = game.fen();
  const history = useMemo(() => game.history({ verbose: true }), [game, gameId, fen]);

  const [running, setRunning] = useState(null);
  const time = useClock(running, gameId);
  const loser = time.w === 0 ? "w" : time.b === 0 ? "b" : null;
  const flagged = !loser
    ? ""
    : !canMate(game, loser === "w" ? "b" : "w")
      ? "Draw: time ran out, but there's not enough material to mate."
      : loser === me
        ? `You ran out of time. ${NAME} wins.`
        : `${NAME} ran out of time. You win!`;
  const ended = resigned ? `You resigned. ${NAME} wins.` : flagged;
  const over = ended || result(game, me);

  const focusSquare = (sq) => board.current?.querySelector(`[data-sq="${sq}"]`)?.focus();

  const clearSelection = () => {
    setSel(null);
    setPromo(null);
    setDrag(null);
  };

  const play = (move) => {
    if (over) return;
    game.move(move);
    clearSelection();
    setVersion((v) => v + 1);
  };

  const { ready, broken } = useEngine({
    enabled: true, // start downloading as soon as the board opens, ahead of Start game
    game,
    gameId,
    fen,
    thinking: !over && game.turn() !== me,
    onMove: play,
  });

  // clocks start after the first move and pause while the board is closed
  const nextRunning = ready && !over && history.length && open ? game.turn() : null;
  if (running !== nextRunning) setRunning(nextRunning);

  // one sound per new move, yours or the engine's (none for take back)
  useEffect(() => {
    const m = history.at(-1);
    if (history.length > heard.current && !muted && !over) {
      playSound(
        game.inCheck()
          ? "check"
          : m.promotion
            ? "promote"
            : m.captured
              ? "capture"
              : m.san.startsWith("O-O")
                ? "castle"
                : "move",
      );
    }
    heard.current = history.length;
  }, [history.length]);

  useEffect(() => {
    if (over && !muted) playSound("end");
  }, [over]);

  // Escape cancels a pending promotion first, then closes the board
  useEffect(() => {
    if (!open) return;
    const esc = (e) => {
      if (e.key !== "Escape") return;
      if (promo) {
        focusSquare(promo.from);
        clearSelection();
      } else onClose();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, onClose, promo]);

  useEffect(() => {
    if (open) closeButton.current.focus();
  }, [open]);

  const reset = (color) => {
    game.reset();
    setGameId((id) => id + 1);
    setMe(color);
    setFlip(color === "b");
    setResigned(false);
    setCursor(null);
    clearSelection();
  };

  const begin = () => {
    const color = side === "r" ? (Math.random() < 0.5 ? "w" : "b") : side;
    unlockSound();
    playSound("start");
    reset(color);
    setOn(true);
  };

  const newGame = () => {
    reset(me);
    if (!muted) playSound("start");
  };

  const undo = () => {
    game.undo();
    if (game.turn() !== me) game.undo();
    clearSelection();
    setVersion((v) => v + 1);
  };

  const myTurn = on && ready && !over && !promo && game.turn() === me;
  const targets = sel ? game.moves({ square: sel, verbose: true }) : [];
  const tryMove = (to) => {
    const m = targets.find((t) => t.to === to);
    if (!m) return false;
    if (m.promotion) setPromo({ from: sel, to });
    else play({ from: sel, to });
    return true;
  };

  const down = (e, sq) => {
    if (!myTurn) return;
    if (sel && tryMove(sq)) return;
    const p = game.get(sq);
    if (p?.color !== me) return setSel(null);
    e.currentTarget.releasePointerCapture(e.pointerId);
    setSel(sq);
    setDrag({ p, x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    if (!drag) return;
    const move = (e) => setDrag((d) => d && { ...d, x: e.clientX, y: e.clientY });
    const up = (e) => {
      const to = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-sq]")?.dataset.sq;
      if (to && to !== sel) tryMove(to);
      setDrag(null);
    };
    const cancel = () => setDrag(null);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
  });

  const files = [..."abcdefgh"];
  const ranks = [8, 7, 6, 5, 4, 3, 2, 1];
  if (flip) {
    files.reverse();
    ranks.reverse();
  }
  const last = history.at(-1);
  const bottom = flip ? "b" : "w";
  const tabSquare = cursor ?? (me === "w" ? "e2" : "e7");

  const arrows = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return; // leave browser shortcuts alone
    const from = e.target.dataset.sq;
    const to = from && neighbor(from, e.key, flip);
    if (!to) return;
    e.preventDefault();
    focusSquare(to);
  };

  const promote = (type) => {
    focusSquare(promo.to);
    play({ ...promo, promotion: type });
  };

  const moved = last && last.color !== me ? `${NAME} ${describe(last)}. ` : "";
  const turnText = game.turn() === me ? (game.inCheck() ? "You're in check." : "Your move.") : `${NAME} is thinking…`;

  const player = (color) => (
    <PlayerBar
      color={color}
      isMe={color === me}
      avatar={avatar}
      history={history}
      seconds={time[color]}
      active={game.turn() === color && !over}
    />
  );

  const status = broken
    ? "The engine couldn't load. Reload the page to try again."
    : !on
      ? "10 minutes each. White moves first."
      : !ready
        ? "Loading engine…"
        : moved + (over || turnText);

  return (
    <section className={`ch${open ? " open" : ""}`} id="chess" aria-labelledby="ch-title" hidden={!open}>
      <div className="ch-head">
        <h2 id="ch-title">Play chess with me</h2>
        <button type="button" ref={closeButton} className="ch-close" onClick={onClose} aria-label="Close chess">
          <Icon name="close" />
        </button>
      </div>
      <div className="ch-wrap">
        <div className="ch-main">
          {player(bottom === "w" ? "b" : "w")}
          <div
            className="ch-board"
            ref={board}
            role="group"
            aria-label="Chess board. Use the arrow keys to move between squares."
            onKeyDown={arrows}
          >
            {ranks.map((r, y) =>
              files.map((f, x) => {
                const sq = f + r;
                const p = game.get(sq);
                const cls = [
                  (f.charCodeAt(0) + r) % 2 ? "dark" : "light",
                  (sq === sel || sq === last?.from || sq === last?.to) && "mark",
                  p?.type === "k" && p.color === game.turn() && game.inCheck() && "check",
                  targets.some((t) => t.to === sq) && (p ? "take" : "dot"),
                ];
                return (
                  <button
                    type="button"
                    key={sq}
                    data-sq={sq}
                    tabIndex={sq === tabSquare ? 0 : -1}
                    onFocus={() => setCursor(sq)}
                    className={cls.filter(Boolean).join(" ")}
                    aria-label={p ? `${sq} ${p.color === "w" ? "white" : "black"} ${NAMES[p.type]}` : sq}
                    onPointerDown={(e) => down(e, sq)}
                    onClick={(e) => {
                      // keyboard only
                      if (e.detail || !myTurn || (sel && tryMove(sq))) return;
                      setSel(p?.color === me ? sq : null);
                    }}
                  >
                    {p && <Piece {...p} />}
                    {x === 0 && <small className="rank">{r}</small>}
                    {y === 7 && <small className="file">{f}</small>}
                  </button>
                );
              }),
            )}
            {promo && !over && (
              <div className="ch-promo" role="dialog" aria-label="Choose a promotion piece">
                {["q", "r", "b", "n"].map((t) => (
                  <button type="button" key={t} autoFocus={t === "q"} aria-label={NAMES[t]} onClick={() => promote(t)}>
                    <Piece type={t} color={me} />
                  </button>
                ))}
              </div>
            )}
          </div>
          {player(bottom)}
        </div>

        <div className="ch-panel">
          <p role="status">{status}</p>
          {!on ? (
            <>
              <SidePicker side={side} onPick={setSide} />
              <button type="button" className="ch-go" onClick={begin}>
                Start game
              </button>
            </>
          ) : (
            <div className="ch-actions">
              <button type="button" onClick={newGame}>
                New game
              </button>
              <button type="button" onClick={() => reset(me === "w" ? "b" : "w")}>
                Switch sides
              </button>
              <button type="button" onClick={() => setMuted(!muted)}>
                {muted ? "Sound on" : "Sound off"}
              </button>
              <button type="button" onClick={() => setFlip(!flip)}>
                Flip board
              </button>
              <button type="button" onClick={undo} disabled={!!ended || !history.some((m) => m.color === me)}>
                Take back
              </button>
              <button type="button" onClick={() => setResigned(true)} disabled={!!over || !history.length}>
                Resign
              </button>
            </div>
          )}
          <MoveList history={history} />
        </div>
      </div>
      {drag && !over && (
        <div className="ch-ghost" style={{ left: drag.x, top: drag.y }}>
          <Piece {...drag.p} />
        </div>
      )}
    </section>
  );
}
