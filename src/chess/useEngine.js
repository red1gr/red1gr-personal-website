import { useEffect, useRef, useState } from "react";
import { ELO } from "./rules.js";

const ENGINE = "/stockfish/stockfish-19-lite-single.js";

export function useEngine({ enabled, game, gameId, fen, thinking, onMove }) {
  const worker = useRef(null);
  const pending = useRef(0); // only the answer to the newest search counts
  const wanted = useRef(false);
  const moveHandler = useRef(onMove);
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    moveHandler.current = onMove;
  });

  useEffect(() => {
    if (!enabled) return;
    const w = new Worker(ENGINE);
    worker.current = w;
    pending.current = 0;
    w.onerror = () => setBroken(true);
    w.onmessage = ({ data }) => {
      const line = String(data);
      if (line === "uciok") {
        w.postMessage("setoption name UCI_LimitStrength value true");
        w.postMessage(`setoption name UCI_Elo value ${ELO}`);
        w.postMessage("isready");
      } else if (line === "readyok") {
        setReady(true);
      } else if (line.startsWith("bestmove") && --pending.current === 0 && wanted.current) {
        const m = line.split(" ")[1];
        if (m !== "(none)") moveHandler.current({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
      }
    };
    w.postMessage("uci");
    return () => w.terminate();
  }, [enabled]);

  useEffect(() => {
    if (ready) worker.current.postMessage("ucinewgame");
  }, [ready, gameId]);

  useEffect(() => {
    if (!ready || !thinking) return;
    const w = worker.current;
    const moves = game
      .history({ verbose: true })
      .map((m) => m.lan)
      .join(" ");
    pending.current += 1;
    wanted.current = true;
    w.postMessage(`position startpos${moves ? ` moves ${moves}` : ""}`);
    w.postMessage("go movetime 1200");
    return () => {
      wanted.current = false;
      w.postMessage("stop");
    };
  }, [ready, thinking, game, gameId, fen]);

  return { ready, broken };
}
