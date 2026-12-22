const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const ICONS = {
  github: (
    <svg viewBox="0 0 16 16">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.23 1.88.87 2.33.67.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
      />
    </svg>
  ),
  discord: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="M8 6c2.7-.7 5.3-.7 8 0l1-1.5 3 1c2 3.500 2.500 7 2 11l-4.500 2-1.500-2.500c-2.700.8-5.300.8-8 0L6.500 18.500 2 16.500c-.5-4 0-7.500 2-11l3-1z" />
      <path d="M9 12v.5M15 12v.5" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M18.9 2h3.3l-7.2 8.3L23.5 22h-6.7l-5.2-6.8L5.600 22H2.3l7.7-8.8L1.9 2h6.8l4.7 6.2zm-1.2 18h1.8L7.700 3.900H5.700z"
      />
    </svg>
  ),
  folder: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M5 19l1.500-1.500M17.500 6.500 19 5" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="m12 3 2.800 5.700 6.200.9-4.500 4.400 1.1 6.200L12 17.300l-5.600 2.900 1.1-6.200L3 9.600l6.200-.9z" />
    </svg>
  ),
  chess: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <circle cx="12" cy="6.500" r="3" />
      <path d="M10 10.500c0 3-2 4-2.500 7h9c-.5-3-2.500-4-2.500-7M6 21h12M7.500 17.500 6 21M16.500 17.500 18 21" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
};

export function Icon({ name }) {
  return (
    <span className="icon" aria-hidden="true">
      {ICONS[name]}
    </span>
  );
}
