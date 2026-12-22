import { useEffect, useState } from "react";
import { Icon } from "./Icons.jsx";
import { DISCORD_URL, GITHUB_URL, NAME } from "../config.js";
import { nextSwitch, readChoice, saveChoice, timeTheme } from "../lib/theme.js";

export default function Sidebar({ avatar, chessOpen, onChess }) {
  const [choice, setChoice] = useState(readChoice);
  const [auto, setAuto] = useState(timeTheme);
  const theme = choice && choice.until > Date.now() ? choice.theme : auto;
  const next = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    const t = setInterval(() => {
      setAuto(timeTheme());
      setChoice(readChoice());
    }, 60000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#000000" : "#ffffff");
  }, [theme]);

  const toggle = () => {
    const c = { theme: next, until: nextSwitch() };
    setChoice(c);
    saveChoice(c);
  };

  const links = [
    { label: "GitHub", icon: "github", href: GITHUB_URL },
    { label: "Repositories", icon: "folder", href: `${GITHUB_URL}?tab=repositories` },
    { label: "Discord", icon: "discord", href: DISCORD_URL },
  ];

  return (
    <nav className="side" aria-label="Links">
      {avatar ? (
        <img className="logo" src={avatar} alt="" />
      ) : (
        <span className="logo" aria-hidden="true">
          {NAME[0]}
        </span>
      )}
      <ul>
        {links.map((l) => (
          <li key={l.label}>
            <a
              className="side-btn"
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              data-tip={l.label}
            >
              <Icon name={l.icon} />
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={`side-btn${chessOpen ? " on" : ""}`}
        onClick={onChess}
        aria-pressed={chessOpen}
        aria-label="Play chess"
        data-tip="Play chess"
      >
        <Icon name="chess" />
      </button>
      <button
        type="button"
        className="side-btn theme"
        onClick={toggle}
        aria-label={`Use ${next} theme`}
        data-tip={`${next === "light" ? "Light" : "Dark"} theme`}
      >
        <Icon name={next === "light" ? "sun" : "moon"} />
      </button>
    </nav>
  );
}
