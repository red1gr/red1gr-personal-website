import { useEffect, useState } from "react";

const API = "https://api.lanyard.rest/v1/users/146007196617015296";

const STATUS = {
  online: { label: "Online", color: "#23a55a", cut: null },
  idle: { label: "Idle", color: "#f0b232", cut: <circle cx="4" cy="4" r="4.5" fill="#000" /> },
  dnd: { label: "Do not disturb", color: "#f23f43", cut: <rect x="3.5" y="6.4" width="9" height="3.2" rx="1.6" fill="#000" /> },
  offline: { label: "Offline", color: "#80848e", cut: <circle cx="8" cy="8" r="3.6" fill="#000" /> },
};

function StatusIcon({ status }) {
  const s = STATUS[status] || STATUS.offline;
  const id = `cut-${status}`;
  return (
    <span className="status" title={s.label}>
      <svg viewBox="0 0 16 16" role="img" aria-label={s.label}>
        <mask id={id}>
          <rect width="16" height="16" fill="#fff" />
          {s.cut}
        </mask>
        <circle cx="8" cy="8" r="8" fill={s.color} mask={`url(#${id})`} />
      </svg>
    </span>
  );
}

function useLanyard(refreshMs = 30000) {
  const [state, setState] = useState({ user: null, status: "offline", error: false });

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch(API)
        .then((r) => r.json())
        .then((j) => {
          if (!j.success) throw new Error("not found");
          if (alive) setState({ user: j.data.discord_user, status: j.data.discord_status, error: false });
        })
        .catch(() => alive && setState((p) => (p.user ? p : { ...p, error: true })));
    load();
    const t = setInterval(load, refreshMs);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [refreshMs]);

  return state;
}

export default function App() {
  const { user, status, error } = useLanyard();
  const [imgReady, setImgReady] = useState(false);

  const ext = user?.avatar?.startsWith("a_") ? "gif" : "png";
  const src = user ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=512` : null;
  const loading = !error && !imgReady;

  return (
    <main>
      <style>{css}</style>
      <div className={`avatar ${imgReady ? "ready" : ""}`}>
        {loading && <div className="ring" />}
        {src && <img src={src} alt="RED1 profile picture" onLoad={() => setImgReady(true)} />}
        {imgReady && <StatusIcon status={status} />}
      </div>
      <h1>RED1</h1>
      {user && <p className="handle">@{user.username}</p>}
      <p className="msg" role="status">
        {error ? "Couldn't load the profile picture." : loading ? "Loading…" : ""}
      </p>
    </main>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@800&family=Figtree:wght@600&display=swap");
 :root{
    --bg:#eef0f8;
    --ink:#1b1d3a;
    --mute:#5d6285;
    --accent:#5865f2;
    --track:rgba(128,128,160,.25)
}
 @media (prefers-color-scheme:dark){
    :root{
        --bg:#fff;
        --ink:#000;
        --mute:#9ca1c7;
        --accent:#8b95ff
    }
}
 *{
    box-sizing:border-box;
    margin:0
}
 html,body,#root{
    height:100%
}
 body{
    background:var(--bg);
    color:var(--ink);
    font-family:Figtree,system-ui,sans-serif
}
 main{
    min-height:100%;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    gap:20px;
    padding:24px;
    text-align:center
}
 .avatar{
    --s:clamp(140px,32vw,200px);
    position:relative;
    width:var(--s);
    height:var(--s)
}
 .avatar img{
    width:100%;
    height:100%;
    border-radius:50%;
    object-fit:cover;
    background:var(--track);
    opacity:0;
    transition:opacity .4s
}
 .avatar.ready img{
    opacity:1
}
 .ring{
    position:absolute;
    inset:-10px;
    border-radius:50%;
    border:4px solid var(--track);
    border-top-color:var(--accent);
    animation:spin .9s linear infinite
}
 .status{
    position:absolute;
    right:3%;
    bottom:3%;
    width:24%;
    height:24%;
    padding:4.5%;
    border-radius:50%;
    background:var(--bg)
}
 .status svg{
    display:block;
    width:100%;
    height:100%
}
 h1{
    font-family:"Bricolage Grotesque",system-ui,sans-serif;
    font-weight:800;
    font-size:clamp(3.5rem,16vw,8rem);
    letter-spacing:-.04em;
    line-height:1
}
 .handle{
    color:var(--mute);
    font-size:1rem;
    font-weight:600;
    letter-spacing:.04em;
    margin-top:-10px
}
 .msg{
    color:var(--mute);
    min-height:1.6em
}
 @keyframes spin{
    to{
        transform:rotate(360deg)
    }
}
 @media (prefers-reduced-motion:reduce){
    .ring{
        animation:none
    }
}

`;