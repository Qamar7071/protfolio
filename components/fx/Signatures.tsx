/* Small animated diagrams, one per featured project, that show *how* the
   project works at a glance. Pure SVG + CSS keyframes (see globals.css,
   "signature diagrams"); they freeze under prefers-reduced-motion. */

export type SignatureKind = "scan" | "agents" | "graph" | "road";

const A = "rgb(var(--acc))";

export default function Signature({ kind }: { kind: SignatureKind }) {
  if (kind === "scan") return <Scan />;
  if (kind === "agents") return <Agents />;
  if (kind === "graph") return <Graph />;
  return <Road />;
}

/* CropDoc: a leaf under a moving scan line, with the spot the model looked at */
function Scan() {
  return (
    <svg viewBox="0 0 200 110" className="h-full w-full" role="img" aria-label="A leaf being scanned, with the diseased spot highlighted">
      <defs>
        <radialGradient id="sig-heat">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sig-beam" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={A} stopOpacity="0" />
          <stop offset="100%" stopColor={A} stopOpacity="0.55" />
        </linearGradient>
        <clipPath id="sig-frame">
          <rect x="14" y="10" width="92" height="90" rx="8" />
        </clipPath>
      </defs>
      <g clipPath="url(#sig-frame)">
        <rect x="14" y="10" width="92" height="90" fill="rgb(var(--fg) / 0.04)" />
        <path d="M60 92 C30 80 26 44 44 26 C54 16 70 14 82 18 C90 40 88 72 60 92 Z" fill="#22c55e" opacity="0.85" />
        <path d="M60 92 C62 66 70 40 82 18" stroke="#15803d" strokeWidth="1.6" fill="none" />
        <circle cx="52" cy="50" r="14" fill="url(#sig-heat)" className="sig-glow" />
        <rect x="14" y="0" width="92" height="14" fill="url(#sig-beam)" className="sig-scan" />
      </g>
      {/* corner brackets */}
      <g stroke={A} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M14 22 V10 H26" />
        <path d="M94 10 H106 V22" />
        <path d="M106 88 V100 H94" />
        <path d="M26 100 H14 V88" />
      </g>
      <g fontFamily="inherit">
        <text x="118" y="30" fontSize="8" fill="rgb(var(--muted))">Diagnosis</text>
        <text x="118" y="44" fontSize="11" fontWeight="600" fill="rgb(var(--fg))">Early blight</text>
        <text x="118" y="64" fontSize="8" fill="rgb(var(--muted))">Confidence</text>
        <rect x="118" y="69" width="68" height="6" rx="3" fill="rgb(var(--fg) / 0.1)" />
        <rect x="118" y="69" width="58" height="6" rx="3" fill={A} className="sig-fill" />
        <text x="118" y="92" fontSize="8" fill="rgb(var(--muted))">Grad-CAM: where it looked</text>
      </g>
    </svg>
  );
}

/* Raahi: an orchestrator handing work to its 8 specialist agents */
function Agents() {
  const names = ["Plan", "Weather", "Route", "Budget", "Stays", "Safety", "Packing", "Check"];
  const cx = 100;
  const cy = 55;
  return (
    <svg viewBox="0 0 200 110" className="h-full w-full" role="img" aria-label="An orchestrator agent connected to eight specialist agents">
      {names.map((n, i) => {
        const a = (i / names.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * 78;
        const y = cy + Math.sin(a) * 40;
        return (
          <g key={n}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke={A} strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 5" className="sig-flow" style={{ animationDelay: `${-i * 0.2}s` }} />
            <g className="sig-blink" style={{ animationDelay: `${i * 0.35}s` }}>
              <circle cx={x} cy={y} r="4.5" fill={A} />
              <text x={x} y={y + (y > cy ? 13 : -8)} fontSize="7" textAnchor="middle" fill="rgb(var(--fg))">
                {n}
              </text>
            </g>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="15" fill={A} className="sig-ring" />
      <circle cx={cx} cy={cy} r="15" fill="rgb(var(--surface))" stroke={A} strokeWidth="2" />
      <text x={cx} y={cy + 3} fontSize="8" fontWeight="700" textAnchor="middle" fill="rgb(var(--fg))">
        Lead
      </text>
    </svg>
  );
}

/* Explore GB: a corner of the knowledge graph drawing its relationships */
function Graph() {
  const nodes: [string, number, number, boolean?][] = [
    ["Hunza", 100, 55, true],
    ["Attabad Lake", 40, 24],
    ["Karimabad", 162, 22],
    ["Baltit Fort", 170, 82],
    ["Passu Cones", 34, 88],
    ["Khunjerab", 104, 100],
  ];
  const edges: [number, number, string][] = [
    [0, 1, "nearTo"],
    [0, 2, "locatedIn"],
    [2, 3, "locatedIn"],
    [0, 4, "nearTo"],
    [0, 5, "route"],
    [1, 4, "nearTo"],
  ];
  return (
    <svg viewBox="0 0 200 110" className="h-full w-full" role="img" aria-label="A knowledge graph linking places in Hunza">
      {edges.map(([a, b], i) => {
        const [, x1, y1] = nodes[a];
        const [, x2, y2] = nodes[b];
        const len = Math.hypot(x2 - x1, y2 - y1);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={A}
            strokeWidth="1.4"
            strokeOpacity="0.7"
            className="sig-draw"
            style={{ strokeDasharray: len, ["--len" as string]: len, animationDelay: `${i * 0.45}s` } as React.CSSProperties}
          />
        );
      })}
      {nodes.map(([n, x, y, hub], i) => (
        <g key={n}>
          {hub && <circle cx={x} cy={y} r="9" fill={A} className="sig-ring" />}
          <circle cx={x} cy={y} r={hub ? 9 : 5} fill={hub ? A : "rgb(var(--surface))"} stroke={A} strokeWidth="1.6" className={hub ? undefined : "sig-blink"} style={{ animationDelay: `${i * 0.45}s` }} />
          <text x={x} y={y + (y > 60 ? -9 : 15) + (hub ? 8 : 0)} fontSize="7" textAnchor="middle" fill="rgb(var(--fg))" fontWeight={hub ? 700 : 500}>
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* KKH: the highway as 8 segments coloured by tomorrow's blockage risk */
function Road() {
  const pts: [number, number][] = [
    [14, 96], [38, 84], [52, 92], [76, 70], [96, 76], [118, 52], [138, 58], [160, 32], [186, 16],
  ];
  const risk = ["#22c55e", "#22c55e", "#f59e0b", "#22c55e", "#ef4444", "#f59e0b", "#22c55e", "#22c55e"];
  const d = "M" + pts.map((p) => p.join(" ")).join(" L");
  return (
    <svg viewBox="0 0 200 110" className="h-full w-full" role="img" aria-label="The Karakoram Highway split into eight segments coloured by risk">
      <path d={d} stroke="rgb(var(--fg) / 0.12)" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {pts.slice(0, -1).map((p, i) => (
        <line key={i} x1={p[0]} y1={p[1]} x2={pts[i + 1][0]} y2={pts[i + 1][1]} stroke={risk[i]} strokeWidth="4.5" strokeLinecap="round" />
      ))}
      <circle r="4" fill="rgb(var(--surface))" stroke={A} strokeWidth="2" className="sig-travel" style={{ offsetPath: `path('${d}')` } as React.CSSProperties} />
      <circle cx="96" cy="76" r="5" fill="#ef4444" className="sig-ring" />
      <text x="12" y="108" fontSize="7" fill="rgb(var(--muted))">Havelian</text>
      <text x="188" y="10" fontSize="7" textAnchor="end" fill="rgb(var(--muted))">Khunjerab</text>
      <g fontSize="7" fill="rgb(var(--muted))">
        <circle cx="16" cy="12" r="3" fill="#22c55e" />
        <text x="22" y="14.5">Open</text>
        <circle cx="48" cy="12" r="3" fill="#f59e0b" />
        <text x="54" y="14.5">Watch</text>
        <circle cx="84" cy="12" r="3" fill="#ef4444" />
        <text x="90" y="14.5">Risk</text>
      </g>
    </svg>
  );
}
