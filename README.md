<div align="center">

<img src="public/og.png" alt="red1gr-personal-website" width="600" />

# red1gr.dev

A minimal personal page with live Discord presence, GitHub activity and a chess game against Stockfish.

[![CI](https://github.com/red1gr/red1gr-personal-website/actions/workflows/ci.yml/badge.svg)](https://github.com/red1gr/red1gr-personal-website/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**[red1gr.dev](https://red1gr.dev)** · React 19 · Vite 8 · No backend

</div>

## Features

- **Live presence:** Discord status (online, idle, do not disturb, offline) and the current Spotify track, via [Lanyard](https://github.com/Phineas/lanyard)
- **GitHub:** your three most starred repositories
- **Chess:** play Stockfish (limited to 2500 Elo) with 10-minute clocks, drag or tap moves, take back and sound
- **Yukio:** a small chat cat with ready-made answers
- **Themes:** light by day, dark by night, with a manual toggle
- **Accessible:** keyboard-playable board, focus handling and reduced-motion support
- **Lightweight:** the chess code and engine load only when used; no analytics, no cookies

## Quick start

Requires Node 20.19+ or 22.12+ (see [`.nvmrc`](.nvmrc)).

```bash
git clone https://github.com/red1gr/red1gr-personal-website.git
cd red1gr-personal-website
npm install
npm run dev   # http://localhost:5173
```

## Scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Dev server with hot reload              |
| `npm run build`   | Production build in `dist/`             |
| `npm run preview` | Serve the production build              |
| `npm test`        | Unit and component tests |
| `npm run test:e2e` | Browser test (first run `npx playwright install chromium`) |
| `npm run lint`    | Lint with oxlint                        |
| `npm run format`  | Format with Prettier                    |
| `npm run check`   | Everything CI runs: format, lint, test, build |

## Make it yours

Accounts and display name live in [`src/config.js`](src/config.js). The [customization guide](docs/CUSTOMIZATION.md) covers the rest.

## Project structure

```
src/
├── App.jsx        page layout and Discord presence
├── config.js      name and accounts
├── components/    sidebar, GitHub, Spotify, Yukio and shared pieces
├── chess/         board, rules, clock, engine and sound
├── lib/           polling, theme, time and avatar helpers
└── styles/        one stylesheet per area
public/            static assets and the Stockfish engine
tests/             unit tests
```

## Deployment

`npm run build` produces a fully static `dist/`, ready for Cloudflare Pages, Netlify, Vercel, GitHub Pages or any web server.

## Data and privacy

The browser calls Lanyard (every 15 seconds) and the GitHub API (every 5 minutes) directly; hidden tabs don't poll.
Images and fonts come from Discord, Spotify and Google Fonts. The theme choice is kept in `localStorage`.

## License

The source code is released under the [MIT License](LICENSE).

The bundled chess engine, [Stockfish.js](https://github.com/nmrugg/stockfish.js), is **GPLv3** and is not covered by MIT;
see [`public/stockfish`](public/stockfish/README.md). Move rules come from [chess.js](https://github.com/jhlywa/chess.js).
