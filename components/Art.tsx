/* Animated line-art for the pillar and cost/security cards (from the v1 design). */

const NET_PATH = 'M28 44 L72 92 L118 34 L136 100 L176 62 L214 30 M72 92 L136 100 M176 62 L206 112 M118 34 L176 62 M28 44 L62 22';
const NET_NODES = [[28, 44], [72, 92], [118, 34], [136, 100], [176, 62], [214, 30], [206, 112], [62, 22]];

export function ArtDiscover() {
  return (
    <svg className="pillar__art" viewBox="0 0 240 140" aria-hidden="true">
      <defs>
        <clipPath id="art-scan-clip">
          <rect x="-70" y="0" width="70" height="140"><animate attributeName="x" values="-70;240" dur="4.5s" repeatCount="indefinite" /></rect>
        </clipPath>
      </defs>
      <g className="art-dim"><path d={NET_PATH} />{NET_NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" />)}</g>
      <g className="art-lit" clipPath="url(#art-scan-clip)"><path d={NET_PATH} />{NET_NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />)}</g>
      <line className="art-scan" x1="0" y1="6" x2="0" y2="134">
        <animate attributeName="x1" values="0;310" dur="4.5s" repeatCount="indefinite" />
        <animate attributeName="x2" values="0;310" dur="4.5s" repeatCount="indefinite" />
      </line>
    </svg>
  );
}

export function ArtCapture() {
  return (
    <svg className="pillar__art" viewBox="0 0 240 140" aria-hidden="true">
      <g transform="translate(120 70)">
        <circle className="art-ring" r="58" strokeDasharray="2 7">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="40s" repeatCount="indefinite" />
        </circle>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="16s" repeatCount="indefinite" />
          <circle className="art-ring" r="42" strokeDasharray="26 10" />
          <circle className="art-node" cx="42" cy="0" r="4" />
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="10s" repeatCount="indefinite" />
          <circle className="art-ring art-ring--lit" r="26" strokeDasharray="40 124" />
          <circle className="art-node art-node--lit" cx="0" cy="-26" r="3.5" />
        </g>
        <rect className="art-core" x="-9" y="-9" width="18" height="18" transform="rotate(45)" />
      </g>
    </svg>
  );
}

const CELLS = [20, 46, 72, 98].flatMap((y) => [22, 48, 74, 100, 126, 152, 178, 204].map((x) => [x, y]));
const HITS = [
  { x: 74, y: 46, values: '0;0;1;1;0;0;0;0;0;0', keyTimes: '0;.12;.2;.3;.36;.45;.6;.75;.9;1' },
  { x: 178, y: 20, values: '0;0;0;0;0;1;1;0;0;0', keyTimes: '0;.12;.2;.3;.36;.45;.55;.62;.9;1' },
  { x: 126, y: 98, values: '0;0;0;0;0;0;0;1;1;0', keyTimes: '0;.12;.2;.3;.36;.45;.6;.75;.9;1' },
];

export function ArtProtect() {
  return (
    <svg className="pillar__art" viewBox="0 0 240 140" aria-hidden="true">
      <g className="art-cells">{CELLS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="16" height="16" />)}</g>
      {HITS.map((h) => (
        <rect key={`${h.x}-${h.y}`} className="art-hit" x={h.x} y={h.y} width="16" height="16" opacity="0">
          <animate attributeName="opacity" values={h.values} keyTimes={h.keyTimes} dur="6s" repeatCount="indefinite" />
        </rect>
      ))}
      <g className="art-bracket">
        <animateTransform
          attributeName="transform" type="translate"
          values="82 54; 82 54; 186 28; 186 28; 134 106; 134 106; 82 54"
          keyTimes="0;.28;.4;.58;.7;.92;1" calcMode="spline"
          keySplines="0 0 1 1; .7 0 .3 1; 0 0 1 1; .7 0 .3 1; 0 0 1 1; .7 0 .3 1"
          dur="6s" repeatCount="indefinite"
        />
        <path d="M-16 -8 V-16 H-8 M8 -16 H16 V-8 M16 8 V16 H8 M-8 16 H-16 V8" />
      </g>
    </svg>
  );
}

const STEP_PATH = 'M14 116 H72 L102 86 H146 L176 56 H226';

export function ArtEvolve() {
  return (
    <svg className="pillar__art" viewBox="0 0 240 140" aria-hidden="true">
      <g className="art-grid"><path d="M0 30 H240 M0 60 H240 M0 90 H240 M0 120 H240" /></g>
      <path className="art-trace" d={STEP_PATH} />
      <path className="art-trace art-trace--lit" d={STEP_PATH} pathLength={100} strokeDasharray="18 82">
        <animate attributeName="stroke-dashoffset" values="100;0" dur="3.2s" repeatCount="indefinite" />
      </path>
      <rect className="art-term" x="6" y="110" width="12" height="12" />
      <rect className="art-term art-term--lit" x="222" y="50" width="12" height="12" />
      <circle className="art-node" cx="102" cy="86" r="3.5" />
      <circle className="art-node" cx="176" cy="56" r="3.5" />
    </svg>
  );
}

export function ArtCost() {
  const arc = 'M-84 0 A84 84 0 0 1 84 0';
  return (
    <svg className="pillar__art" viewBox="0 0 240 140" aria-hidden="true">
      <g transform="translate(120 112)">
        <path className="art-trace" d={arc} />
        <path className="art-trace art-trace--lit" d={arc} pathLength={100} strokeDasharray="46 100" />
        <g className="art-grid"><path d="M-84 0 H-70 M84 0 H70 M0 -84 V-70 M-59 -59 L-49 -49 M59 -59 L49 -49" /></g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-70;-20;-34;-26;-70" keyTimes="0;.3;.55;.8;1" dur="7s" repeatCount="indefinite" />
          <path d="M0 0 V-62" style={{ stroke: 'var(--paper)', strokeWidth: 2 }} />
        </g>
        <circle className="art-core" r="6" />
      </g>
    </svg>
  );
}

const SHIELD = 'M120 30 L150 42 V70 C150 90 136 102 120 110 C104 102 90 90 90 70 V42 Z';

export function ArtSecurity() {
  return (
    <svg className="pillar__art" viewBox="0 0 240 140" aria-hidden="true">
      <g className="art-cells"><rect x="36" y="22" width="168" height="96" rx="14" strokeDasharray="4 6" /></g>
      <path className="art-ring" d={SHIELD} />
      <path className="art-ring art-ring--lit" d={SHIELD} pathLength={100} strokeDasharray="22 78">
        <animate attributeName="stroke-dashoffset" values="100;0" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M108 70 l8 8 l16 -18" style={{ fill: 'none', stroke: 'var(--signal)', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
      <circle className="art-node" cx="36" cy="70" r="3.5" />
      <circle className="art-node" cx="204" cy="70" r="3.5" />
    </svg>
  );
}

export function ArtHedge() {
  return (
    <svg className="pillar__art" viewBox="0 0 240 140" aria-hidden="true">
      <g className="art-grid"><path d="M0 30 H240 M0 60 H240 M0 90 H240 M0 120 H240" /></g>
      <path className="art-trace" d="M8 96 L34 52 L58 104 L84 30 L110 92 L134 44 L160 100 L186 58 L210 88 L232 40" />
      <path className="art-trace art-trace--lit" d="M8 72 H232" pathLength={100} strokeDasharray="30 70">
        <animate attributeName="stroke-dashoffset" values="100;0" dur="3.6s" repeatCount="indefinite" />
      </path>
      <rect className="art-term" x="2" y="66" width="12" height="12" />
      <rect className="art-term art-term--lit" x="226" y="66" width="12" height="12" />
    </svg>
  );
}
