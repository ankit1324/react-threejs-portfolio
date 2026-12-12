// Line drawings that stand in for screenshots. They use currentColor, so they follow the theme.

const Frame = ({ label, children }) => (
  <svg className="drawing" viewBox="0 0 320 180" role="img" aria-label={label}>
    {children}
  </svg>
);

// pathLength="1" lets CSS draw a solid line in; it would turn a dash pattern solid, so dashed lines skip it.
const Line = ({ dashed = false, ...props }) =>
  dashed ? (
    <path className="ink dashed" {...props} />
  ) : (
    <path pathLength="1" className="ink plotted" {...props} />
  );

// ArchIt: map grid, a parcel outline and an extruded house on it.
export const ArchItDrawing = () => (
  <Frame label="Line drawing of a 3D map with a house placed on a parcel">
    <g className="faint">
      {[30, 60, 90, 120, 150].map((y) => (
        <path key={`h${y}`} d={`M10 ${y} L310 ${y}`} />
      ))}
      {[40, 80, 120, 160, 200, 240, 280].map((x) => (
        <path key={`v${x}`} d={`M${x} 10 L${x} 170`} />
      ))}
    </g>
    <Line d="M58 128 L104 70 L190 62 L232 104 L172 150 Z" dashed />
    <Line d="M126 118 L126 88 L166 74 L206 88 L206 118 L166 132 Z" />
    <Line d="M126 88 L166 102 L206 88 M166 102 L166 132" />
    <Line d="M126 88 L146 56 L186 42 L206 88 M146 56 L166 102 M186 42 L166 74" />
    <Line d="M238 34 L300 34 M238 34 L238 30 M300 34 L300 30" />
    <text x="269" y="28" textAnchor="middle" className="label">
      PARCEL 14
    </text>
    <circle cx="70" cy="40" r="10" className="ink" />
    <path d="M70 26 L70 54 M56 40 L84 40" className="ink" />
    <text x="70" y="66" textAnchor="middle" className="label">
      N
    </text>
  </Frame>
);

const CuewellDrawing = () => (
  <Frame label="Line drawing of a desktop app window with an interview question and an answer">
    <Line d="M30 20 H290 V160 H30 Z" />
    <Line d="M30 40 H290" />
    <g className="ink">
      <circle cx="44" cy="30" r="3.5" />
      <circle cx="56" cy="30" r="3.5" />
      <circle cx="68" cy="30" r="3.5" />
    </g>
    <Line d="M50 60 H200 V88 H50 Z" />
    <Line d="M60 70 H170 M60 79 H140" />
    <Line d="M120 104 H270 V140 H120 Z" dashed />
    <Line d="M132 114 H250 M132 123 H230 M132 132 H200" />
    <text x="56" y="54" className="label">
      Q · INTERVIEWER
    </text>
    <text x="126" y="152" className="label">
      A · YOU, TIMED
    </text>
  </Frame>
);

const EchoFrameDrawing = () => (
  <Frame label="Line drawing of a phone screenshot turned into a text note">
    <Line d="M52 14 H118 Q126 14 126 22 V158 Q126 166 118 166 H52 Q44 166 44 158 V22 Q44 14 52 14 Z" />
    <Line d="M54 34 H116 V132 H54 Z" dashed />
    <Line d="M62 46 H104 M62 56 H96 M62 66 H108" />
    <Line d="M142 90 H188" />
    <path d="M182 84 L190 90 L182 96" className="ink" />
    <text x="165" y="80" textAnchor="middle" className="label">
      OCR
    </text>
    <Line d="M206 40 H286 V140 H206 Z" />
    <Line d="M216 56 H270 M216 68 H276 M216 80 H254 M216 104 H262 M216 116 H240" />
    <text x="246" y="156" textAnchor="middle" className="label">
      NOTE · OFFLINE
    </text>
  </Frame>
);

const WasmDrawing = () => (
  <Frame label="Line drawing of a browser tab running a platform game">
    <Line d="M20 16 H300 V164 H20 Z" />
    <Line d="M20 36 H300" />
    <Line d="M30 26 H40 M48 26 H58" />
    <Line d="M80 22 H230 V30 H80 Z" />
    <Line d="M20 142 H120 V128 H170 V142 H300" />
    <Line d="M200 108 H262 V116 H200 Z" />
    <Line d="M62 108 H78 V142 H62 Z" />
    <Line d="M66 98 H74 V108 H66 Z" />
    <Line d="M226 88 L238 88 L238 100 L226 100 Z" dashed />
    <text x="160" y="66" textAnchor="middle" className="label">
      .WASM → TAB
    </text>
  </Frame>
);

const Schematic = () => (
  <div
    className="flow mono"
    role="img"
    aria-label="Claude Code hands work to agy or codex in a worktree, then a gate checks secrets, tests, lint and review, then it merges"
  >
    <span className="flow-box solid">Claude Code</span>
    <span aria-hidden="true">→</span>
    <span className="flow-box dashed">
      agy / codex
      <br />
      in worktree
    </span>
    <span aria-hidden="true">→</span>
    <span className="flow-box gate">
      GATE
      <br />
      secrets · tests · lint · review
    </span>
    <span aria-hidden="true">→</span>
    <span className="flow-box filled">merge</span>
  </div>
);

export const DETAIL_DRAWINGS = {
  cuewell: CuewellDrawing,
  echoframe: EchoFrameDrawing,
  wasm: WasmDrawing,
  schematic: Schematic,
};
