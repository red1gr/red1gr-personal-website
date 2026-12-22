// Light by day, dark by night. index.html repeats this inline to avoid a flash before first paint.
const DAY_START = 6; // light from 06:00
const NIGHT_START = 18; // dark from 18:00
const KEY = "theme-choice";

export function timeTheme(now = new Date()) {
  const h = now.getHours();
  return h >= DAY_START && h < NIGHT_START ? "light" : "dark";
}

// timestamp of the next morning or evening switch
export function nextSwitch(now = new Date()) {
  const t = new Date(now);
  const h = now.getHours();
  if (h >= NIGHT_START) t.setDate(t.getDate() + 1);
  t.setHours(h >= DAY_START && h < NIGHT_START ? NIGHT_START : DAY_START, 0, 0, 0);
  return t.getTime();
}

// a theme picked with the button lasts until the next switch
export function readChoice() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY));
    if (c && c.until > Date.now()) return c;
  } catch {
    // storage can be blocked or hold an old value
  }
  return null;
}

export function saveChoice(choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // the choice just won't be remembered
  }
}
