// the UCI conversation with Stockfish, kept apart from React so it can be tested
export function createEngine(worker, { elo, onReady, onMove }) {
  let pending = 0; // only the answer to the newest search counts
  let wanted = false;

  worker.onmessage = ({ data }) => {
    const line = String(data);
    if (line === "uciok") {
      worker.postMessage("setoption name UCI_LimitStrength value true");
      worker.postMessage(`setoption name UCI_Elo value ${elo}`);
      worker.postMessage("isready");
    } else if (line === "readyok") {
      onReady();
    } else if (line.startsWith("bestmove") && --pending === 0 && wanted) {
      const m = line.split(" ")[1];
      if (m !== "(none)") onMove({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
    }
  };
  worker.postMessage("uci");

  return {
    newGame: () => worker.postMessage("ucinewgame"),
    search(moves) {
      pending += 1;
      wanted = true;
      worker.postMessage(`position startpos${moves ? ` moves ${moves}` : ""}`);
      worker.postMessage("go movetime 1200");
    },
    stop() {
      wanted = false;
      worker.postMessage("stop");
    },
  };
}
