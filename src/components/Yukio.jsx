import { useEffect, useRef, useState } from "react";
import { GITHUB_USER } from "../config.js";

const HELLO = "Hi! I'm Yukio. Want to chat?";

const ANSWERS = {
  "Who are you?": "I'm Yukio, the little cat who looks after this page.",
  "Can we play chess?": "Yes! Press the chess piece in the sidebar, then Start game.",
  "Where are the projects?": `The most starred ones are listed on this page, and there's more on github.com/${GITHUB_USER}.`,
  "How do I contact you?": "You'll find Discord and X right above the projects.",
};

export default function Yukio({ hidden }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: HELLO }]);
  const log = useRef(null);

  useEffect(() => {
    log.current?.scrollTo(0, log.current.scrollHeight);
  }, [messages, open]);

  const ask = (q) =>
    setMessages((m) => [...m, { role: "user", content: q }, { role: "assistant", content: ANSWERS[q] }]);

  return (
    <div className="yk" inert={hidden}>
      {open && (
        <section
          className="yk-panel"
          aria-label="Chat with Yukio"
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            e.stopPropagation(); // don't close the chess board too
            setOpen(false);
          }}
        >
          <header>
            <img src="/yukio.webp" alt="" />
            <strong>Yukio</strong>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              ✕
            </button>
          </header>
          <div className="yk-log" ref={log} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={m.role}>
                {m.content}
              </p>
            ))}
          </div>
          <div className="yk-ask">
            {Object.keys(ANSWERS).map((q) => (
              <button type="button" key={q} onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </div>
        </section>
      )}
      {!open && (
        <span className="yk-bubble" aria-hidden="true">
          {HELLO}
        </span>
      )}
      <button
        type="button"
        className="yk-cat"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Chat with Yukio"
      >
        <img src="/yukio.webp" alt="" />
      </button>
    </div>
  );
}
