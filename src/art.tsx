// Hand-painted chapter scenes, drawn as SVG with a gouache/paper filter.
// Palette: faded 90s print colours.
const C = {
  paper: "#efe3c8", cream: "#f6ecd6", ink: "#2b211a", brown: "#7a4a2a", rust: "#b5532a",
  mustard: "#d9a23a", teal: "#2f6f6a", sky: "#9cc3c9", blue: "#3d5d8a", red: "#b8352d",
  green: "#5d7f3a", steel: "#a9adb0", steelDark: "#6f7478", pink: "#d97a7a", night: "#1d2340",
};

function Defs() {
  return (
    <defs>
      <filter id="paint" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
      </filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
        <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.12  0 0 0 0.22 0" />
      </filter>
      <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
        <stop offset="60%" stopColor="#000" stopOpacity="0" />
        <stop offset="100%" stopColor="#2b1a0c" stopOpacity="0.45" />
      </radialGradient>
    </defs>
  );
}

const Frame = ({ bg, children }: { bg: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 600 400" className="scene-svg" role="img" preserveAspectRatio="xMidYMid slice">
    <Defs />
    <rect width="600" height="400" fill={bg} />
    <g filter="url(#paint)">{children}</g>
    <rect width="600" height="400" filter="url(#grain)" />
    <rect width="600" height="400" fill="url(#vignette)" />
  </svg>
);

const Wall = ({ c = C.cream }: { c?: string }) => (
  <>
    <rect width="600" height="270" fill={c} />
    <path d="M40 60 q20 -8 40 4 q10 16 -6 26 q-22 6 -34 -30z" fill="#e2d3b2" />
    <path d="M480 150 q30 -10 50 10 q4 20 -26 22 q-30 -2 -24 -32z" fill="#e2d3b2" />
  </>
);

export const SCENES: Record<string, () => React.JSX.Element> = {
  tiffin: () => (
    <Frame bg={C.paper}>
      <Wall />
      {/* wall clock at 7:20 */}
      <circle cx="470" cy="80" r="42" fill={C.cream} stroke={C.brown} strokeWidth="8" />
      <line x1="470" y1="80" x2="470" y2="48" stroke={C.ink} strokeWidth="4" transform="rotate(120 470 80)" />
      <line x1="470" y1="80" x2="470" y2="58" stroke={C.ink} strokeWidth="6" transform="rotate(220 470 80)" />
      {/* calendar */}
      <rect x="90" y="40" width="90" height="120" fill="#fff8e8" stroke={C.brown} strokeWidth="3" />
      <rect x="90" y="40" width="90" height="44" fill={C.rust} />
      {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => <rect key={r + "" + c} x={98 + c * 20} y={92 + r * 16} width="12" height="9" fill={C.steelDark} opacity=".5" />))}
      {/* table */}
      <rect y="270" width="600" height="130" fill={C.brown} />
      <rect y="262" width="600" height="14" fill="#8e5a35" />
      {/* tiffin stack */}
      <g transform="translate(230 130)">
        <rect x="0" y="40" width="130" height="40" rx="10" fill={C.steel} />
        <rect x="0" y="82" width="130" height="40" rx="10" fill={C.steel} />
        <rect x="0" y="124" width="130" height="16" rx="6" fill={C.steelDark} />
        <rect x="-6" y="36" width="142" height="10" rx="4" fill={C.steelDark} />
        <path d="M20 36 Q65 -30 110 36" fill="none" stroke={C.steelDark} strokeWidth="9" />
        <ellipse cx="40" cy="60" rx="20" ry="8" fill="#fff" opacity=".45" />
      </g>
      {/* milk glass */}
      <rect x="420" y="200" width="54" height="74" rx="6" fill="#fdfbf4" stroke={C.steelDark} strokeWidth="3" />
      <rect x="424" y="214" width="46" height="56" fill="#fffef8" />
      {/* bag */}
      <path d="M40 272 l30 -90 h110 l20 90z" fill={C.blue} />
      <rect x="85" y="196" width="70" height="40" fill="#34507a" />
      <rect x="168" y="215" width="26" height="58" rx="8" fill={C.red} />
    </Frame>
  ),

  classroom: () => (
    <Frame bg={C.paper}>
      <rect width="600" height="400" fill="#d8c9a6" />
      <rect x="70" y="40" width="460" height="210" fill={C.teal} stroke={C.brown} strokeWidth="12" />
      <text x="110" y="110" fill="#f4f1e8" fontFamily="Kalam" fontSize="34">23 × 4 = ?</text>
      <text x="110" y="160" fill="#f4f1e8" fontFamily="Kalam" fontSize="28">Aaj ka vichar: Mehnat hi safalta hai</text>
      <text x="380" y="225" fill="#f4f1e8" fontFamily="Kalam" fontSize="22">Dinank: 14/8/95</text>
      <rect x="120" y="252" width="70" height="6" fill="#efefe6" />
      {/* bench */}
      <rect y="300" width="600" height="100" fill={C.brown} />
      <rect y="288" width="600" height="18" fill="#8e5a35" />
      {/* slate */}
      <g transform="rotate(-6 200 330)">
        <rect x="140" y="300" width="150" height="100" fill="#3b3b3b" stroke="#a9773c" strokeWidth="10" />
        <text x="160" y="350" fill="#ddd" fontFamily="Kalam" fontSize="26">क ख ग</text>
      </g>
      {/* ink pen + blot */}
      <ellipse cx="420" cy="340" rx="40" ry="14" fill={C.blue} opacity=".8" />
      <rect x="380" y="318" width="110" height="12" rx="6" fill={C.red} transform="rotate(-14 430 324)" />
      <rect x="470" y="306" width="30" height="8" fill={C.mustard} transform="rotate(-14 430 324)" />
    </Frame>
  ),

  gola: () => (
    <Frame bg="#f0d9a8">
      <rect width="600" height="240" fill="#f3e2b8" />
      <circle cx="500" cy="70" r="40" fill="#f2b84b" />
      <rect y="240" width="600" height="160" fill="#c9a26b" />
      {/* cart */}
      <rect x="80" y="170" width="260" height="90" fill={C.rust} />
      <rect x="80" y="160" width="260" height="14" fill={C.mustard} />
      <circle cx="120" cy="280" r="30" fill="none" stroke={C.ink} strokeWidth="8" />
      <circle cx="300" cy="280" r="30" fill="none" stroke={C.ink} strokeWidth="8" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={100 + i * 55} y="120" width="34" height="44" rx="4" fill={["#6b1f3b", "#e0862f", "#b8352d", "#3d8a4a"][i]} />
      ))}
      {/* gola */}
      <g transform="translate(430 150)">
        <rect x="18" y="80" width="8" height="110" fill="#d8c49a" />
        <ellipse cx="22" cy="60" rx="44" ry="58" fill="#4a1630" />
        <ellipse cx="8" cy="34" rx="12" ry="18" fill="#fff" opacity=".35" />
      </g>
      {/* coin */}
      <circle cx="380" cy="350" r="20" fill="#c8b07a" stroke="#8b7442" strokeWidth="4" />
    </Frame>
  ),

  cricket: () => (
    <Frame bg="#e9c98f">
      <rect width="600" height="230" fill="#f0b46a" />
      <rect x="0" y="40" width="160" height="200" fill="#d8b58a" />
      <rect x="440" y="20" width="160" height="220" fill="#c98f6a" />
      <rect x="470" y="70" width="40" height="50" fill={C.teal} />
      <path d="M160 70 Q300 110 440 60" stroke={C.ink} strokeWidth="2" fill="none" />
      {[200, 250, 300, 350, 390].map((x, i) => <rect key={x} x={x} y={80 + (i % 2) * 8} width="22" height="30" fill={[C.red, C.blue, C.mustard, C.green, C.pink][i]} />)}
      <rect y="230" width="600" height="170" fill="#c9a06b" />
      {/* brick stumps */}
      <rect x="270" y="250" width="22" height="50" fill={C.rust} />
      <rect x="296" y="255" width="22" height="45" fill={C.rust} />
      <rect x="322" y="250" width="22" height="50" fill={C.rust} />
      {/* bat */}
      <g transform="rotate(-30 160 320)">
        <rect x="140" y="230" width="44" height="140" rx="10" fill="#e3c38b" />
        <rect x="152" y="180" width="20" height="60" fill="#7a4a2a" />
      </g>
      <circle cx="420" cy="320" r="16" fill="#cfd64b" />
      <path d="M404 320 h32" stroke="#e8e8e8" strokeWidth="5" />
    </Frame>
  ),

  kite: () => (
    <Frame bg={C.sky}>
      <rect width="600" height="400" fill="#bcd6d6" />
      <circle cx="90" cy="70" r="36" fill="#f4e3a8" />
      {[[420, 70, C.red], [160, 150, C.mustard], [300, 60, C.blue], [520, 180, C.green]].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 9 - 10})`}>
          <path d="M0 -30 L26 0 L0 30 L-26 0z" fill={c as string} />
          <path d="M0 -30 V30 M-26 0 H26" stroke="#fff6" strokeWidth="2" />
          <path d="M0 30 q-6 20 6 34" stroke={c as string} strokeWidth="3" fill="none" />
        </g>
      ))}
      <path d="M420 100 Q360 260 250 330" stroke="#fff" strokeWidth="2" fill="none" />
      {/* rooftops */}
      <rect y="300" width="600" height="100" fill="#c7b08a" />
      <rect x="30" y="250" width="70" height="60" fill="#5b6b75" />
      <path d="M470 300 v-80 M440 230 h60 M450 250 h40" stroke={C.ink} strokeWidth="4" />
      {/* charkhi */}
      <g transform="translate(250 330)">
        <rect x="-36" y="-26" width="72" height="52" rx="8" fill="#e6c35a" />
        <ellipse cx="0" cy="0" rx="28" ry="22" fill="#fbf2d6" stroke={C.red} strokeWidth="6" />
        <rect x="-50" y="-4" width="100" height="8" fill="#8b5a2b" />
      </g>
    </Frame>
  ),

  lantern: () => (
    <Frame bg={C.night}>
      <rect width="600" height="400" fill={C.night} />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={(i * 137) % 600} cy={(i * 71) % 220} r={i % 5 === 0 ? 2.4 : 1.3} fill="#f6efd5" />
      ))}
      <circle cx="510" cy="70" r="30" fill="#f3ecd0" />
      <circle cx="522" cy="62" r="30" fill={C.night} />
      <rect y="300" width="600" height="100" fill="#2c2a35" />
      <ellipse cx="300" cy="300" rx="220" ry="80" fill="#f2b84b" opacity=".18" />
      {/* lantern */}
      <g transform="translate(300 190)">
        <path d="M-30 -60 Q0 -96 30 -60" fill="none" stroke="#3a3a3a" strokeWidth="5" />
        <rect x="-42" y="-62" width="84" height="16" rx="4" fill="#5a4a3a" />
        <ellipse cx="0" cy="10" rx="40" ry="56" fill="#ffd98a" opacity=".9" />
        <ellipse cx="0" cy="16" rx="10" ry="18" fill="#fff4c4" />
        <rect x="-48" y="64" width="96" height="40" rx="8" fill="#5a4a3a" />
      </g>
      {/* hand fan */}
      <g transform="translate(110 320) rotate(-20)">
        <rect x="-6" y="0" width="12" height="70" fill="#b98b4e" />
        <path d="M-60 0 Q0 -90 60 0z" fill="#d8b06a" stroke="#8b6a3a" strokeWidth="4" />
      </g>
    </Frame>
  ),

  tv: () => (
    <Frame bg="#d9c39c">
      <rect width="600" height="400" fill="#e6d5b2" />
      <rect y="300" width="600" height="100" fill="#8e5a35" />
      {/* lace cover + TV */}
      <rect x="170" y="70" width="260" height="210" rx="16" fill="#5b4330" />
      <rect x="196" y="94" width="170" height="150" rx="18" fill="#8f9498" />
      <rect x="196" y="94" width="170" height="150" rx="18" fill="url(#grain)" />
      <circle cx="398" cy="130" r="12" fill="#2b211a" />
      <circle cx="398" cy="170" r="12" fill="#2b211a" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={386} y={200 + i * 8} width="24" height="4" fill="#2b211a" />)}
      <path d="M170 70 q130 -20 260 0 l-10 20 q-120 -14 -240 0z" fill="#f6f1e2" />
      {/* antenna */}
      <path d="M300 50 L230 -10 M300 50 L380 -10" stroke={C.steelDark} strokeWidth="6" />
      <rect x="280" y="44" width="40" height="18" rx="6" fill="#3a3a3a" />
      {/* steel table legs */}
      <rect x="190" y="280" width="14" height="60" fill={C.steelDark} />
      <rect x="396" y="280" width="14" height="60" fill={C.steelDark} />
    </Frame>
  ),

  cassette: () => (
    <Frame bg="#d6b98a">
      <rect width="600" height="400" fill="#c98f5a" />
      <g transform="translate(140 110) rotate(-5)">
        <rect width="320" height="200" rx="14" fill="#2f2f33" />
        <rect x="22" y="20" width="276" height="96" rx="6" fill="#f2e6c6" />
        <text x="40" y="60" fontFamily="Kalam" fontSize="26" fill={C.red}>Mama ke gaane — side A</text>
        <rect x="80" y="122" width="160" height="52" rx="26" fill="#1c1c1f" />
        <circle cx="112" cy="148" r="18" fill="#f2e6c6" />
        <circle cx="208" cy="148" r="18" fill="#f2e6c6" />
        <path d="M60 200 Q30 260 90 290 Q160 320 120 260" stroke="#5a3a20" strokeWidth="4" fill="none" />
      </g>
      {/* pencil */}
      <g transform="translate(330 250) rotate(40)">
        <rect x="0" y="0" width="200" height="22" fill="#e2b23a" />
        <rect x="0" y="0" width="200" height="7" fill="#c99a2a" />
        <path d="M200 0 l34 11 l-34 11z" fill="#efd4a8" />
        <path d="M224 8 l10 3 l-10 3z" fill="#333" />
        <rect x="-20" y="0" width="20" height="22" fill="#d97a7a" />
      </g>
    </Frame>
  ),

  mango: () => (
    <Frame bg="#efd9a0">
      <rect width="600" height="260" fill="#f4dc9a" />
      <path d="M0 140 Q160 60 300 110 Q460 160 600 90 V260 H0z" fill="#9db06a" />
      <rect x="440" y="40" width="40" height="200" fill="#6b4a2a" />
      <ellipse cx="460" cy="50" rx="130" ry="70" fill={C.green} />
      {[[410, 80], [500, 70], [460, 100]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="12" ry="16" fill={C.mustard} />)}
      <rect y="260" width="600" height="140" fill="#c9a26b" />
      {/* charpai */}
      <g transform="translate(60 250)">
        <rect width="260" height="16" fill="#7a4a2a" />
        <rect y="70" width="260" height="16" fill="#7a4a2a" />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${10 + i * 21} 16 L${20 + i * 21} 70`} stroke="#e7d2a0" strokeWidth="3" />)}
        <rect x="-6" y="0" width="12" height="120" fill="#5a3a20" />
        <rect x="254" y="0" width="12" height="120" fill="#5a3a20" />
      </g>
      {/* mango basket */}
      <path d="M380 300 h170 l-20 70 h-130z" fill="#b8864a" />
      {[[410, 296], [450, 288], [490, 294], [530, 298], [470, 278]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="24" ry="18" fill={i % 2 ? "#e9a62f" : "#d9c13a"} />
      ))}
    </Frame>
  ),
};

// A painted stand-in for a kid's photo until the real one is added.
export function KidStandIn({ kid }: { kid: "boy" | "girl" }) {
  const g = kid === "girl";
  return (
    <svg viewBox="0 0 300 400" className="scene-svg" role="img" aria-label={g ? "Painted girl" : "Painted boy"}>
      <Defs />
      <rect width="300" height="400" fill="#efe3c8" />
      <rect x="200" width="100" height="330" fill="#5f88a3" />
      <rect y="330" width="300" height="70" fill="#cdb38a" />
      <g filter="url(#paint)" transform="translate(150 0)">
        {g ? (
          <>
            <path d="M-40 110 q-30 60 -10 120" stroke="#1d1712" strokeWidth="14" fill="none" />
            <path d="M40 110 q30 60 10 120" stroke="#1d1712" strokeWidth="14" fill="none" />
            <circle cx="-48" cy="230" r="9" fill="#c0392b" />
            <circle cx="48" cy="230" r="9" fill="#c0392b" />
          </>
        ) : null}
        <ellipse cx="0" cy="110" rx="42" ry="50" fill="#9a6a45" />
        <path d={g ? "M-44 100 q44 -70 88 0 q-44 -30 -88 0z" : "M-44 96 q30 -60 88 -4 q-30 -24 -88 4z"} fill="#1d1712" />
        <path d="M-18 128 q18 14 36 0" stroke="#3a1f12" strokeWidth="4" fill="none" />
        <circle cx="-16" cy="104" r="4" fill="#1d1712" />
        <circle cx="16" cy="104" r="4" fill="#1d1712" />
        {g ? (
          <path d="M-60 170 h120 l20 130 h-160z" fill="#8fb0d0" />
        ) : (
          <>
            <path d="M-58 168 h116 l6 90 h-128z" fill="#a9c4dc" />
            <path d="M-6 168 l6 70 l6 -70z" fill="#4a4a7a" />
            <rect x="-56" y="258" width="112" height="56" fill="#6f6f6f" />
          </>
        )}
        <rect x="-36" y={g ? 300 : 314} width="16" height="56" fill="#9a6a45" />
        <rect x="20" y={g ? 300 : 314} width="16" height="56" fill="#9a6a45" />
        <rect x="-42" y="356" width="30" height="14" rx="5" fill="#222" />
        <rect x="14" y="356" width="30" height="14" rx="5" fill="#222" />
      </g>
      <rect width="300" height="400" filter="url(#grain)" />
    </svg>
  );
}
