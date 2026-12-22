export default function MoveList({ history }) {
  const rows = [];
  for (let i = 0; i < history.length; i += 2) rows.push([history[i].san, history[i + 1]?.san]);

  return (
    <ol className="ch-moves">
      {rows.map(([white, black], i) => (
        <li key={i}>
          <span>{white}</span>
          <span>{black}</span>
        </li>
      ))}
    </ol>
  );
}
