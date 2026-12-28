/* Animated illustration: the sun powers a rooftop solar array, the house lights up
   and surplus energy flows to the grid. Pure SVG + CSS (see "Solar" in globals.css). */

type Pt = [number, number];

// Roof face as a trapezoid (perspective), panels laid out by bilinear interpolation.
const TL: Pt = [205, 212];
const TR: Pt = [415, 212];
const BL: Pt = [128, 300];
const BR: Pt = [492, 300];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const at = (u: number, v: number) => lerp(lerp(TL, TR, u), lerp(BL, BR, u), v);

const ROWS = 3;
const COLS = 6;
const GAP = 0.012;
const panels = Array.from({ length: ROWS * COLS }, (_, i) => {
  const r = Math.floor(i / COLS);
  const c = i % COLS;
  const u0 = 0.05 + (c / COLS) * 0.9 + GAP;
  const u1 = 0.05 + ((c + 1) / COLS) * 0.9 - GAP;
  const v0 = 0.1 + (r / ROWS) * 0.82 + GAP * 2;
  const v1 = 0.1 + ((r + 1) / ROWS) * 0.82 - GAP * 2;
  const pts = [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
  return pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
});

const rays = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  const c = (r: number) => [500 + Math.cos(a) * r, 112 + Math.sin(a) * r].map((n) => n.toFixed(1));
  const [x1, y1] = c(68);
  const [x2, y2] = c(i % 2 ? 84 : 94);
  return { x1, y1, x2, y2 };
});

export function SolarScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 470" className={`solar-scene ${className}`} role="img" aria-label="A house with rooftop solar panels powered by the sun">
      <defs>
        <radialGradient id="ss-sun" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffe2bf" />
          <stop offset="45%" stopColor="#ff9440" />
          <stop offset="100%" stopColor="#e25e00" />
        </radialGradient>
        <radialGradient id="ss-glow">
          <stop offset="0%" stopColor="#fc6a00" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fc6a00" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ss-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3442c9" />
          <stop offset="100%" stopColor="#0d1274" />
        </linearGradient>
        <linearGradient id="ss-sweep" x1="0" x2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ss-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c2396" />
          <stop offset="100%" stopColor="#0b0f62" />
        </linearGradient>
        <clipPath id="ss-panels">
          {panels.map((p, i) => (
            <polygon key={i} points={p} />
          ))}
        </clipPath>
      </defs>

      {/* Sun */}
      <g className="ss-sun-in">
        <circle cx="500" cy="112" r="140" fill="url(#ss-glow)" className="sun-pulse" />
        <g className="sun-rays" stroke="#ff9440" strokeWidth="5" strokeLinecap="round">
          {rays.map((r, i) => (
            <line key={i} {...r} />
          ))}
        </g>
        <circle cx="500" cy="112" r="52" fill="url(#ss-sun)" />
      </g>

      {/* Sunbeams to the roof */}
      <g stroke="#ffb070" strokeWidth="2.5" strokeLinecap="round" fill="none" className="ss-fade [--sd:900ms]">
        <path d="M458 150 L330 238" className="beam" />
        <path d="M472 162 L392 248" className="beam [animation-delay:-0.5s]" />
        <path d="M444 138 L268 236" className="beam [animation-delay:-1s]" />
      </g>

      {/* Ground */}
      <ellipse cx="320" cy="432" rx="280" ry="16" fill="#000" opacity="0.25" />
      <line x1="40" y1="424" x2="610" y2="424" stroke="#fff" strokeOpacity="0.12" strokeWidth="2" />

      {/* Tree */}
      <g className="ss-rise [--sd:200ms]">
        <rect x="80" y="372" width="8" height="52" rx="3" fill="#0b0f62" />
        <circle cx="84" cy="360" r="30" fill="#1c2396" />
        <circle cx="70" cy="376" r="18" fill="#13187a" />
      </g>

      {/* House */}
      <g className="ss-rise">
        <rect x="160" y="300" width="300" height="124" fill="url(#ss-wall)" />
        <polygon points={`${TL.join(",")} ${TR.join(",")} ${BR.join(",")} ${BL.join(",")}`} fill="#070a4a" />
        <line x1={TL[0]} y1={TL[1]} x2={TR[0]} y2={TR[1]} stroke="#3442c9" strokeWidth="4" strokeLinecap="round" />
        <rect x="118" y="298" width="384" height="9" rx="3" fill="#2a32a8" />
        {/* Windows light up once the panels are generating */}
        <rect x="188" y="330" width="62" height="50" rx="4" fill="#0a0d57" />
        <rect x="370" y="330" width="62" height="50" rx="4" fill="#0a0d57" />
        <rect x="188" y="330" width="62" height="50" rx="4" fill="#ffc285" className="window-glow" />
        <rect x="370" y="330" width="62" height="50" rx="4" fill="#ffc285" className="window-glow [--wd:250ms]" />
        <path d="M219 330 V380 M188 355 H250 M401 330 V380 M370 355 H432" stroke="#0a0d57" strokeWidth="3" />
        <rect x="285" y="344" width="50" height="80" rx="4" fill="#05073d" />
        <circle cx="326" cy="386" r="3" fill="#fc6a00" />
      </g>

      {/* Solar array */}
      <g>
        {panels.map((p, i) => (
          <polygon
            key={i}
            points={p}
            fill="url(#ss-panel)"
            stroke="#6f7cf0"
            strokeOpacity="0.55"
            strokeWidth="0.8"
            className="panel-in"
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}
        <g clipPath="url(#ss-panels)">
          <rect x="0" y="200" width="120" height="110" fill="url(#ss-sweep)" className="panel-sweep" />
        </g>
      </g>

      {/* Inverter + wiring */}
      <g className="ss-fade [--sd:1500ms]">
        <path d="M470 303 H484 V334" fill="none" stroke="#fc6a00" strokeWidth="3" strokeLinecap="round" className="energy-flow" />
        <rect x="470" y="334" width="30" height="42" rx="5" fill="#eef0ff" />
        <rect x="476" y="342" width="18" height="10" rx="2" fill="#0a0d57" />
        <circle cx="485" cy="364" r="3" fill="#22c55e" className="led-blink" />
        <path d="M500 360 H585 V254" fill="none" stroke="#fc6a00" strokeWidth="3" strokeLinecap="round" className="energy-flow" />
      </g>

      {/* Grid pole */}
      <g className="ss-rise [--sd:400ms]">
        <rect x="582" y="236" width="6" height="188" rx="2" fill="#3442c9" />
        <rect x="562" y="246" width="46" height="5" rx="2" fill="#3442c9" />
        <rect x="568" y="262" width="34" height="4" rx="2" fill="#3442c9" />
        <circle cx="565" cy="244" r="3.5" fill="#ff9440" />
        <circle cx="605" cy="244" r="3.5" fill="#ff9440" />
      </g>
    </svg>
  );
}
