const BOTTLE_COLORS = ['var(--coral)', 'var(--sun)', 'var(--sky)', 'var(--lavender)', 'var(--mint)', 'var(--rose)'];

function Shelf({ y, seed }) {
  const bottles = Array.from({ length: 9 }, (_, i) => {
    const color = BOTTLE_COLORS[(i + seed) % BOTTLE_COLORS.length];
    const h = 26 + ((i * 7 + seed * 5) % 14);
    const x = 40 + i * 58;
    return (
      <g key={i}>
        <rect x={x} y={y - h} width="34" height={h} rx="7" fill={color} stroke="var(--ink)" strokeWidth="3" />
        <rect x={x + 8} y={y - h - 8} width="18" height="10" rx="3" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
        <rect x={x + 6} y={y - h / 2 - 4} width="22" height="9" rx="2" fill="#fff" opacity="0.9" />
      </g>
    );
  });
  return (
    <g>
      {bottles}
      <rect x="20" y={y} width="560" height="12" rx="4" fill="#e6c79c" stroke="var(--ink)" strokeWidth="3" />
    </g>
  );
}

export default function Scene({ shift = 'morning' }) {
  const night = shift === 'afternoon';
  return (
    <svg viewBox="0 0 600 300" className="scene" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? '#dbe7f5' : '#e8f7f3'} />
          <stop offset="1" stopColor={night ? '#c9d8ee' : '#d2efe8'} />
        </linearGradient>
      </defs>
      <rect width="600" height="300" fill="url(#wall)" />

      <g className="scene-clouds" opacity="0.9">
        <g fill="#fff">
          <ellipse cx="90" cy="40" rx="34" ry="14" />
          <ellipse cx="110" cy="32" rx="22" ry="14" />
          <ellipse cx="420" cy="30" rx="30" ry="12" />
          <ellipse cx="440" cy="24" rx="20" ry="12" />
          <ellipse cx="660" cy="40" rx="34" ry="14" />
        </g>
      </g>

      <g transform="translate(520 40)">
        {night ? (
          <path d="M0 -22 A22 22 0 1 0 12 18 A17 17 0 1 1 0 -22z" fill="var(--sun)" stroke="var(--ink)" strokeWidth="3" />
        ) : (
          <g className="scene-sun">
            <circle r="20" fill="var(--sun)" stroke="var(--ink)" strokeWidth="3" />
            {Array.from({ length: 8 }, (_, i) => (
              <line key={i} x1="0" y1="-28" x2="0" y2="-36" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 45})`} />
            ))}
          </g>
        )}
      </g>

      <rect x="20" y="70" width="560" height="150" rx="10" fill="#fff" opacity="0.5" stroke="var(--ink)" strokeWidth="3" />
      <Shelf y={130} seed={0} />
      <Shelf y={200} seed={3} />

      <path d="M0 228 H600 V300 H0z" fill="#7cc8ba" />
      <rect x="0" y="222" width="600" height="14" fill="var(--teal)" stroke="var(--ink)" strokeWidth="3" />
      <g>
        <rect x="150" y="236" width="300" height="64" fill="#fff" opacity="0.25" />
        <rect x="258" y="190" width="84" height="40" rx="6" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
        <rect x="266" y="198" width="68" height="24" rx="3" fill="var(--sky)" />
        <path d="M270 208 h30 M270 214 h20" stroke="var(--ink)" strokeWidth="2" opacity="0.6" />
      </g>
      <g transform="translate(60 180)">
        <path d="M0 0 h40 l-6 40 h-28z" fill="#fff" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M20 10 v18 M11 19 h18" stroke="var(--coral)" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
