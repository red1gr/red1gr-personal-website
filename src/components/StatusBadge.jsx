export const STATUS = {
  online: { label: "Online", color: "#23a55a", cut: null },
  idle: { label: "Idle", color: "#f0b232", cut: <circle cx="4" cy="4" r="4.5" fill="#000" /> },
  dnd: {
    label: "Do not disturb",
    color: "#f23f43",
    cut: <rect x="3.5" y="6.4" width="9" height="3.2" rx="1.6" fill="#000" />,
  },
  offline: { label: "Offline", color: "#80848e", cut: <circle cx="8" cy="8" r="3.6" fill="#000" /> },
};

// the Discord-style dot: a shape is masked out of the circle for each state
export default function StatusBadge({ status }) {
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
