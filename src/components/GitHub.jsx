import { Icon } from "./Icons.jsx";
import { DISCORD_URL, GITHUB_URL, GITHUB_USER, X_USER } from "../config.js";
import { ago } from "../lib/time.js";
import { usePolling } from "../lib/usePolling.js";

const API = `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`;
const REFRESH_MS = 300000; // well under the 60 req/h unauthenticated limit

const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  HTML: "#e34c26",
  CSS: "#663399",
  Go: "#00add8",
  Rust: "#dea584",
  Java: "#b07219",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Shell: "#89e051",
  PHP: "#4f5d95",
  Lua: "#000080",
};

async function loadRepos(signal) {
  const r = await fetch(API, { signal, headers: { Accept: "application/vnd.github+json" } });
  if (!r.ok) throw new Error(`http ${r.status}`);
  const repos = await r.json();
  return repos
    .filter((repo) => !repo.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 3);
}

export default function GitHub({ discordName }) {
  const { data: repos } = usePolling(loadRepos, REFRESH_MS);

  const socials = [
    { icon: "github", name: "GitHub", label: `@${GITHUB_USER}`, href: GITHUB_URL },
    { icon: "discord", name: "Discord", label: discordName ? `@${discordName}` : "Discord", href: DISCORD_URL },
    { icon: "x", label: `@${X_USER}`, href: `https://x.com/${X_USER}`, name: "X" },
  ];

  return (
    <section className="gh" aria-label="Profiles and repositories">
      <div className="socials">
        {socials.map((l) => (
          <a
            key={l.icon}
            className="gh-head"
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${l.name} ${l.label}`}
          >
            <Icon name={l.icon} />
            <span>{l.label}</span>
          </a>
        ))}
      </div>

      {repos?.length > 0 && (
        <ul className="gh-repos">
          {repos.map((r) => (
            <li key={r.id}>
              <a href={r.html_url} target="_blank" rel="noopener noreferrer">
                <span className="gh-name">
                  <Icon name="folder" />
                  {r.name}
                </span>
                {r.description && <span className="gh-desc">{r.description}</span>}
                <span className="gh-meta">
                  {r.language && (
                    <span className="gh-lang">
                      <i style={{ background: LANG_COLORS[r.language] || "var(--mute)" }} />
                      {r.language}
                    </span>
                  )}
                  {r.stargazers_count > 0 && (
                    <span className="gh-stat">
                      <Icon name="star" />
                      {r.stargazers_count}
                    </span>
                  )}
                  <span className="gh-stat">
                    <Icon name="clock" />
                    {ago(r.pushed_at)}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
