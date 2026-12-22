import { useEffect, useState } from "react";
import { fresh, spend } from "./clock.js";

export function useClock(side, gameId) {
  const [time, setTime] = useState(() => fresh(gameId));

  useEffect(() => {
    if (!side) return;
    let last = Date.now();
    const tick = () => {
      const now = Date.now();
      const passed = (now - last) / 1000;
      last = now;
      setTime((t) => spend(t, gameId, side, passed));
    };
    const timer = setInterval(tick, 250);
    return () => {
      clearInterval(timer);
      tick(); // count the time since the last tick
    };
  }, [side, gameId]);

  return time.id === gameId ? time : fresh(gameId);
}
