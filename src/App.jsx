import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import GitHub from "./components/GitHub.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Spotify from "./components/Spotify.jsx";
import StatusBadge, { STATUS } from "./components/StatusBadge.jsx";
import Yukio from "./components/Yukio.jsx";
import { DISCORD_ID, NAME } from "./config.js";
import { avatarUrl } from "./lib/discord.js";
import { usePolling } from "./lib/usePolling.js";
import { useTabIcon } from "./lib/useTabIcon.js";

const ChessGame = lazy(() => import("./chess/ChessGame.jsx"));
const API = `https://api.lanyard.rest/v1/users/${DISCORD_ID}`;

async function loadPresence(signal) {
  const r = await fetch(API, { signal });
  if (!r.ok) throw new Error(`http ${r.status}`);
  const { success, data } = await r.json();
  if (!success) throw new Error("not found");
  return data;
}

export default function App() {
  const { data, error, stale } = usePolling(loadPresence, 15000, 60000);
  const [imgReady, setImgReady] = useState(false);
  const [failedSrc, setFailedSrc] = useState(null);
  const [chessOpen, setChessOpen] = useState(false);
  const [chessUsed, setChessUsed] = useState(false); // stays mounted so a game survives closing
  if (chessOpen && !chessUsed) setChessUsed(true);

  // give focus back to whatever opened the board, once the page is no longer inert
  const opener = useRef(null);
  const openChess = () => {
    opener.current = document.activeElement;
    setChessOpen(true);
  };
  const closeChess = useCallback(() => setChessOpen(false), []);
  useEffect(() => {
    if (!chessOpen) opener.current?.focus();
  }, [chessOpen]);

  const user = data?.discord_user;
  const status = (!stale && data?.discord_status) || "offline";
  const spotify = !stale && data?.listening_to_spotify ? data.spotify : null;
  const src = avatarUrl(user);
  const avatar = imgReady ? src.replace("size=512", "size=128") : null;

  useTabIcon(avatar);

  const failed = error || (src !== null && failedSrc === src);
  const loading = !failed && !imgReady;

  return (
    <>
      <Sidebar avatar={avatar} chessOpen={chessOpen} onChess={chessOpen ? closeChess : openChess} />
      <main inert={chessOpen}>
        <div className="id" style={{ "--presence": (STATUS[status] || STATUS.offline).color }}>
          <div className={`avatar ${imgReady ? "ready" : ""}`}>
            {loading && <div className="ring" aria-hidden="true" />}
            {src && (
              <img
                src={src}
                alt={`${NAME} profile picture`}
                onLoad={() => setImgReady(true)}
                onError={() => setFailedSrc(src)}
              />
            )}
            {imgReady && !stale && <StatusBadge status={status} />}
          </div>
          <h1>{NAME}</h1>
          <p className="msg" role="status">
            {failed ? "Couldn't load the profile picture." : loading ? "Loading…" : ""}
          </p>
          <button type="button" className="play" onClick={openChess}>
            Play chess with me
          </button>
          {imgReady && <Spotify track={spotify} />}
        </div>
        <GitHub discordName={user?.username} />
      </main>
      {chessUsed && (
        <ErrorBoundary
          fallback={
            <p className="crash" role="alert">
              Chess couldn't load. Reload the page to try again.
            </p>
          }
        >
          <Suspense fallback={null}>
            <ChessGame avatar={avatar} open={chessOpen} onClose={closeChess} />
          </Suspense>
        </ErrorBoundary>
      )}
      <Yukio hidden={chessOpen} />
    </>
  );
}
