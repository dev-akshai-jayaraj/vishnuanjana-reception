// Fine gold line ornaments for the palace theme. Colours come from CSS.

// A hanging chandelier: chain, slim body, four curved arms with candles and crystal drops.
const ARMS = [
  { d: "M120 124C100 152 44 150 38 112", x: 38, y: 112 },
  { d: "M120 124C108 142 80 142 76 118", x: 76, y: 118 },
  { d: "M120 124C132 142 160 142 164 118", x: 164, y: 118 },
  { d: "M120 124C140 152 196 150 202 112", x: 202, y: 112 },
];
const DROPS = [
  [58, 141],
  [96, 135],
  [144, 135],
  [182, 141],
];
const diamond = (x, y, w = 3, h = 5) => `M${x} ${y}l${w} ${h}l-${w} ${h}l-${w}-${h}z`;

export function Chandelier({ className = "" }) {
  return (
    <svg className={`chandelier ${className}`} viewBox="0 0 240 182" aria-hidden="true">
      <defs>
        <radialGradient id="flame" cx="50%" cy="70%" r="60%">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset=".55" stopColor="#ffd98f" />
          <stop offset="1" stopColor="#e9a24a" />
        </radialGradient>
        <filter id="halo" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <g className="chandelier__metal">
        <path d="M120 0V46" />
        {[8, 19, 30, 41].map((y) => (
          <ellipse key={y} cx="120" cy={y} rx="2.2" ry="4.2" />
        ))}
        <path d="M106 52h28" />
        <path d="M120 52C108 70 110 92 120 104C130 92 132 70 120 52Z" />
        <path d="M120 104V124" />
        <ellipse cx="120" cy="124" rx="10" ry="3" />
        <path d="M98 124C102 133 138 133 142 124" />
        <circle cx="120" cy="136" r="5" />
        <path d="M120 141V160" />
        <path className="chandelier__crystal" d={diamond(120, 160, 4, 7)} />

        {ARMS.map((a) => (
          <g key={a.x}>
            <path d={a.d} />
            <path d={`M${a.x - 7} ${a.y}h14l-3 5h-8z`} />
            <rect x={a.x - 2.5} y={a.y - 15} width="5" height="15" rx="1" className="chandelier__candle" />
          </g>
        ))}
        {DROPS.map(([x, y]) => (
          <g key={x}>
            <path d={`M${x} ${y}v8`} />
            <path className="chandelier__crystal" d={diamond(x, y + 8)} />
          </g>
        ))}
      </g>

      <g className="chandelier__lights">
        {ARMS.map((a, i) => (
          <g key={a.x} className="chandelier__flame" style={{ animationDelay: `${i * -0.7}s` }}>
            <circle cx={a.x} cy={a.y - 24} r="9" className="chandelier__halo" filter="url(#halo)" />
            <path
              transform={`translate(${a.x} ${a.y - 16})`}
              d="M0 0C4 -4 3 -10 0 -15C-3 -10 -4 -4 0 0Z"
              fill="url(#flame)"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

// line — diamond — line
export function Divider({ className = "" }) {
  return (
    <svg className={`divider ${className}`} viewBox="0 0 220 16" aria-hidden="true">
      <path d="M0 8H92M128 8H220" />
      <path d="M110 1l7 7l-7 7l-7-7z" />
      <path d="M98 8l3-3l3 3l-3 3zM116 8l3-3l3 3l-3 3z" className="divider__fill" />
    </svg>
  );
}

// A crescent moon for the night window.
export function Moon({ className = "" }) {
  return (
    <svg className={`moon ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <mask id="crescent">
          <rect width="48" height="48" fill="#fff" />
          <circle cx="31" cy="19" r="17" fill="#000" />
        </mask>
      </defs>
      <circle cx="24" cy="24" r="18" mask="url(#crescent)" />
    </svg>
  );
}
