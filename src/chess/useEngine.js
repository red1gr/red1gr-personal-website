import { useEffect, useRef, useState } from "react";
import { createEngine } from "./engine.js";
import { ELO } from "./rules.js";

const ENGINE = "/stockfish/stockfish-19-lite-single.js";

export function useEngine({ enabled, game, gameId, fen, thinking, onMove }) {
  const engine = useRef(null);
  const moveHandler = useRef(onMove);
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    moveHandler.current = onMove;
  });

  useEffect(() => {
    if (!enabled) return;
    const w = new Worker(ENGINE);
    w.onerror = () => setBroken(true);
    engine.current = createEngine(w, {
      elo: ELO,
      onReady: () => setReady(true),
      onMove: (move) => moveHandler.current(move),
    });
    return () => w.terminate();
  }, [enabled]);

  useEffect(() => {
    if (ready) engine.current.newGame();
  }, [ready, gameId]);

  useEffect(() => {
    if (!ready || !thinking) return;
    const current = engine.current;
    const moves = game
      .history({ verbose: true })
      .map((m) => m.lan)
      .join(" ");
    current.search(moves);
    return () => current.stop();
  }, [ready, thinking, game, gameId, fen]);

  return { ready, broken };
}
