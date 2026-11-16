const SKIN = '#ffd9b8';
const HAIR = '#3b2a2a';

function Face({ mood = 'neutral', x = 0, y = 0 }) {
  const mouth = {
    happy: <path d="M-10 10 Q0 20 10 10" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />,
    neutral: <path d="M-7 12 H7" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />,
    worried: <path d="M-9 15 Q0 7 9 15" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />,
    surprised: <ellipse cx="0" cy="13" rx="5" ry="7" fill="var(--ink)" />,
  }[mood];

  const brows =
    mood === 'worried' ? (
      <>
        <path d="M-20 -14 L-8 -10" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 -14 L8 -10" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      </>
    ) : mood === 'surprised' ? (
      <>
        <path d="M-20 -16 Q-14 -20 -8 -16" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M8 -16 Q14 -20 20 -16" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" fill="none" />
      </>
    ) : null;

  return (
    <g transform={`translate(${x} ${y})`}>
      {brows}
      <g className="char-eye" style={{ transformOrigin: '-13px 0px' }}>
        <circle cx="-13" cy="0" r="4" fill="var(--ink)" />
        <circle cx="-11.5" cy="-1.5" r="1.3" fill="#fff" />
      </g>
      <g className="char-eye" style={{ transformOrigin: '13px 0px' }}>
        <circle cx="13" cy="0" r="4" fill="var(--ink)" />
        <circle cx="14.5" cy="-1.5" r="1.3" fill="#fff" />
      </g>
      <circle cx="-22" cy="9" r="5" fill="#ffb3a7" opacity="0.7" />
      <circle cx="22" cy="9" r="5" fill="#ffb3a7" opacity="0.7" />
      {mouth}
    </g>
  );
}

function Base({ children, className = '', ...rest }) {
  return (
    <svg
      viewBox="0 0 160 220"
      className={`char ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function Student({ mood = 'neutral', ...rest }) {
  return (
    <Base {...rest}>
      <ellipse cx="80" cy="212" rx="46" ry="7" fill="rgba(43,45,66,0.12)" />
      <path d="M48 120 h64 a18 18 0 0 1 18 18 v70 H30 v-70 a18 18 0 0 1 18 -18z" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <path d="M68 120 L80 150 L92 120" fill="var(--sky)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <rect x="96" y="150" width="20" height="26" rx="4" fill="var(--sky)" stroke="var(--ink)" strokeWidth="3" />
      <path d="M100 156 h12 M100 162 h12" stroke="var(--ink)" strokeWidth="2" />
      <rect x="28" y="130" width="24" height="60" rx="12" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <rect x="108" y="130" width="24" height="60" rx="12" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="40" cy="192" r="10" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <circle cx="120" cy="192" r="10" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <rect x="66" y="98" width="28" height="26" rx="8" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <path d="M32 60 C28 40 44 14 80 14 C116 14 132 40 128 60 L128 92 C128 102 122 106 114 104 L112 70 L48 70 L46 104 C38 106 32 102 32 92z" fill={HAIR} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="80" cy="66" r="44" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <path d="M36 58 C36 28 56 16 80 16 C104 16 124 28 124 58 C118 50 112 46 106 50 C100 54 94 44 86 46 C80 48 74 44 66 48 C58 52 52 44 46 50 C42 54 38 56 36 58z" fill={HAIR} stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <Face mood={mood} x={80} y={70} />
    </Base>
  );
}

export function Preceptor({ mood = 'neutral', ...rest }) {
  return (
    <Base {...rest}>
      <ellipse cx="80" cy="212" rx="46" ry="7" fill="rgba(43,45,66,0.12)" />
      <path d="M48 120 h64 a18 18 0 0 1 18 18 v70 H30 v-70 a18 18 0 0 1 18 -18z" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <path d="M62 120 L80 142 L98 120" fill="var(--teal)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M80 142 v50" stroke="var(--ink)" strokeWidth="3" />
      <rect x="40" y="150" width="22" height="28" rx="4" fill="var(--mint)" stroke="var(--ink)" strokeWidth="3" />
      <rect x="28" y="130" width="24" height="60" rx="12" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <rect x="108" y="130" width="24" height="60" rx="12" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="40" cy="192" r="10" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <circle cx="120" cy="192" r="10" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <rect x="66" y="98" width="28" height="26" rx="8" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <circle cx="80" cy="66" r="44" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <path d="M36 58 C36 26 58 14 80 14 C102 14 124 26 124 58 C118 46 108 40 98 42 C90 44 82 40 72 42 C60 44 48 44 36 58z" fill="#5a3b2e" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <g fill="none" stroke="var(--ink)" strokeWidth="3">
        <circle cx="65" cy="70" r="13" fill="rgba(168,220,255,0.25)" />
        <circle cx="95" cy="70" r="13" fill="rgba(168,220,255,0.25)" />
        <path d="M78 68 h4" />
      </g>
      <Face mood={mood} x={80} y={70} />
    </Base>
  );
}

export function Nurse({ mood = 'neutral', ...rest }) {
  return (
    <Base {...rest}>
      <ellipse cx="80" cy="212" rx="46" ry="7" fill="rgba(43,45,66,0.12)" />
      <path d="M48 120 h64 a18 18 0 0 1 18 18 v70 H30 v-70 a18 18 0 0 1 18 -18z" fill="var(--lavender)" stroke="var(--ink)" strokeWidth="3" />
      <path d="M68 120 L80 134 L92 120" fill="#fff" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <rect x="28" y="130" width="24" height="60" rx="12" fill="var(--lavender)" stroke="var(--ink)" strokeWidth="3" />
      <rect x="108" y="130" width="24" height="60" rx="12" fill="var(--lavender)" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="40" cy="192" r="10" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <circle cx="120" cy="192" r="10" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <rect x="66" y="98" width="28" height="26" rx="8" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <circle cx="80" cy="66" r="44" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <path d="M36 62 C36 28 58 16 80 16 C102 16 124 28 124 62 C116 48 100 40 80 40 C60 40 44 48 36 62z" fill="#1f1a1a" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="118" cy="52" r="12" fill="#1f1a1a" stroke="var(--ink)" strokeWidth="3" />
      <path d="M58 22 h44 l-4 14 h-36z" fill="#fff" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M80 24 v10 M75 29 h10" stroke="var(--coral)" strokeWidth="3" strokeLinecap="round" />
      <Face mood={mood} x={80} y={70} />
    </Base>
  );
}

export function Patient({ mood = 'neutral', ...rest }) {
  return (
    <Base {...rest}>
      <ellipse cx="80" cy="212" rx="46" ry="7" fill="rgba(43,45,66,0.12)" />
      <path d="M48 120 h64 a18 18 0 0 1 18 18 v70 H30 v-70 a18 18 0 0 1 18 -18z" fill="var(--mint)" stroke="var(--ink)" strokeWidth="3" />
      <path d="M66 120 L80 136 L94 120" fill="#fff" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <g fill="none" stroke="var(--ink)" strokeWidth="2" opacity="0.35">
        <path d="M50 160 h60 M50 180 h60" />
      </g>
      <rect x="28" y="130" width="24" height="60" rx="12" fill="var(--mint)" stroke="var(--ink)" strokeWidth="3" />
      <rect x="108" y="130" width="24" height="60" rx="12" fill="var(--mint)" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="40" cy="192" r="10" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <circle cx="120" cy="192" r="10" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <rect x="66" y="98" width="28" height="26" rx="8" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <circle cx="80" cy="22" r="14" fill="#cfcac3" stroke="var(--ink)" strokeWidth="3" />
      <path d="M32 76 C26 48 42 22 64 24 L58 84z" fill="#cfcac3" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M128 76 C134 48 118 22 96 24 L102 84z" fill="#cfcac3" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="80" cy="66" r="44" fill={SKIN} stroke="var(--ink)" strokeWidth="3" />
      <path d="M36 58 C36 28 56 18 80 18 C104 18 124 28 124 58 C116 48 104 44 92 46 C84 48 76 44 66 46 C54 48 44 50 36 58z" fill="#cfcac3" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M80 20 C78 30 76 38 79 46" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <Face mood={mood} x={80} y={70} />
    </Base>
  );
}

export const SPEAKERS = {
  preceptor: { Component: Preceptor, name: 'พี่เภสัชกร', color: 'var(--teal)' },
  nurse: { Component: Nurse, name: 'พี่พยาบาล', color: '#8b84e6' },
  patient: { Component: Patient, name: 'ผู้ป่วย / ญาติ', color: 'var(--teal-deep)' },
  student: { Component: Student, name: 'คุณ', color: 'var(--coral)' },
};

export function speakerForCategory(category) {
  switch (category) {
    case 'incident':
      return 'nurse';
    case 'ethics':
      return 'patient';
    default:
      return 'preceptor';
  }
}
