import { START_SECONDS } from "./rules.js";

export const fresh = (id) => ({ id, w: START_SECONDS, b: START_SECONDS });

// take `passed` seconds off one side, starting over if this is a new game
export function spend(time, gameId, side, passed) {
  const current = time.id === gameId ? time : fresh(gameId);
  return { ...current, [side]: Math.max(0, current[side] - passed) };
}
