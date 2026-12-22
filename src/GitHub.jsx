import { useEffect, useState } from "react";

const USER = "red1gr";
const BASE = "https://api.github.com";
const REFRESH_MS = 300000; // 5 min keeps us well under the 60 req/h unauthenticated limit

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

function ago(iso) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  const units = [
    ["y", 31536000],
    ["mo", 2592000],
    ["d", 86400],
    ["h", 3600],
    ["m", 60],
  ];
  for (const [label, size] of units) {
    if (s >= size) return `${Math.floor(s / size)}${label} ago`;
  }
  return "just now";
}

async function getJson(url, signal) {
  const r = await fetch(url, { signal, headers: { Accept: "application/vnd.github+json" } });
  if (!r.ok) throw new Error(`http ${r.status}`);
  return r.json();
}

function useGitHub() {
  const [state, setState] = useState({ profile: null, repos: [], error: false });

  useEffect(() => {
    let alive = true;
    const ctrl = new AbortController();
    const load = () =>
      Promise.all([
        getJson(`${BASE}/users/${USER}`, ctrl.signal),
        getJson(`${BASE}/users/${USER}/repos?sort=pushed&per_page=12`, ctrl.signal),
      ])
        .then(([profile, repos]) => {
          if (!alive) return;
          setState({ profile, repos: repos.filter((r) => !r.fork).slice(0, 4), error: false });
        })
        // keep showing stale data if a refresh fails (rate limit, offline)
        .catch(() => alive && setState((p) => (p.profile ? p : { ...p, error: true })));
    load();
    const t = setInterval(load, REFRESH_MS);
    return () => {
      alive = false;
      ctrl.abort();
      clearInterval(t);
    };
  }, []);

  return state;
}

export default function GitHub() {
  const { profile, repos, error } = useGitHub();

  if (error) return null; // the rest of the page stays clean if GitHub is unreachable
  if (!profile) return <section className="gh gh-loading" aria-busy="true" aria-label="GitHub activity" />;

  return (
    <section className="gh" aria-label="GitHub activity">
      <a className="gh-head" href={profile.html_url} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path
            fill="currentColor"
            d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.23 1.88.87 2.33.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
          />
        </svg>
        <span>@{profile.login}</span>
      </a>

      {repos.length > 0 && (
        <ul className="gh-repos">
          {repos.map((r) => (
            <li key={r.id}>
              <a href={r.html_url} target="_blank" rel="noopener noreferrer">
                <span className="gh-name">{r.name}</span>
                {r.description && <span className="gh-desc">{r.description}</span>}
                <span className="gh-meta">
                  {r.language && (
                    <span className="gh-lang">
                      <i style={{ background: LANG_COLORS[r.language] || "var(--mute)" }} />
                      {r.language}
                    </span>
                  )}
                  {r.stargazers_count > 0 && <span>★ {r.stargazers_count}</span>}
                  <span>updated {ago(r.pushed_at)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
