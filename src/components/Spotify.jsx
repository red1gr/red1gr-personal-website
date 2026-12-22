export default function Spotify({ track }) {
  if (!track) return null;
  const href = track.track_id ? `https://open.spotify.com/track/${track.track_id}` : undefined;
  const artist = track.artist.replaceAll(";", ",");

  return (
    <a className="sp" href={href} target="_blank" rel="noopener noreferrer" title={`${track.song} · ${artist}`}>
      <img src={track.album_art_url} alt="" />
      <span className="sp-text">
        <b>{track.song}</b> · {artist}
      </span>
      <span className="sp-eq" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </a>
  );
}
