const SIDES = [
  ["w", "White"],
  ["b", "Black"],
  ["r", "Random"],
];

export default function SidePicker({ side, onPick }) {
  return (
    <div className="ch-side" role="group" aria-label="Choose your side">
      <span>Play as</span>
      <div className="ch-pick">
        {SIDES.map(([value, label]) => (
          <button type="button" key={value} aria-pressed={side === value} onClick={() => onPick(value)}>
            <i className={`k-${value}`} aria-hidden="true">
              {"♚\uFE0E"}
            </i>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
