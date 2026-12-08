// Ballroom light effects for the palace-at-night theme.

// Stable pseudo-random numbers, so the lights sit in the same places on every visit.
const rand = (i, n) => {
  const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/** Soft, out-of-focus chandelier lights drifting slowly behind the content. */
export function Bokeh({ count = 16, className = "" }) {
  const lights = Array.from({ length: count }, (_, i) => ({
    left: `${(rand(i, 1) * 100).toFixed(1)}%`,
    top: `${(rand(i, 2) * 100).toFixed(1)}%`,
    "--size": `${Math.round(18 + rand(i, 3) * 110)}px`,
    "--o": (0.1 + rand(i, 4) * 0.3).toFixed(2),
    animationDuration: `${Math.round(14 + rand(i, 5) * 14)}s`,
    animationDelay: `${(-rand(i, 6) * 20).toFixed(1)}s`,
  }));
  return (
    <div className={`bokeh ${className}`} aria-hidden="true">
      {lights.map((style, i) => (
        <span key={i} style={style} />
      ))}
    </div>
  );
}

/**
 * A crystal-curtain chandelier hanging from the top edge: strands of crystals,
 * longest in the middle, with a few crystals catching the light.
 */
const STRANDS = Array.from({ length: 49 }, (_, i) => {
  const x = 20 + i * 20;
  const t = 1 - Math.abs(x - 500) / 480; // 0 at the edges, 1 in the middle
  const len = Math.round(40 + 150 * Math.pow(Math.max(t, 0), 1.6) + rand(i, 7) * 14);
  const beads = [];
  for (let y = 16; y < len - 6; y += 18) beads.push(y);
  return { x, len, beads };
});

export function CrystalCurtain({ className = "" }) {
  return (
    <svg className={`curtain ${className}`} viewBox="0 0 1000 220" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <path className="curtain__rail" d="M0 1.5H1000" />
      {STRANDS.map((s, i) => (
        <g key={s.x}>
          <path className="curtain__wire" d={`M${s.x} 0V${s.len}`} />
          {s.beads.map((y, j) => (
            <path
              key={y}
              className={(i * 7 + j * 3) % 11 === 0 ? "curtain__bead is-lit" : "curtain__bead"}
              style={{ animationDelay: `${((i * 0.37 + j * 0.91) % 6).toFixed(2)}s` }}
              d={`M${s.x} ${y - 3}l2.2 3l-2.2 3l-2.2-3z`}
            />
          ))}
          <path className="curtain__drop" d={`M${s.x} ${s.len - 2}l3.2 5l-3.2 7l-3.2-7z`} />
        </g>
      ))}
    </svg>
  );
}
