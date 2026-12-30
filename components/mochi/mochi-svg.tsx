import type { SVGProps } from "react";

export type MochiMood = "idle" | "happy" | "blink" | "love" | "curious" | "wow" | "think" | "sleep";
export type MochiPose = "sit" | "fly" | "peek" | "sleep";
export type MochiAccessory = "none" | "glasses" | "badge" | "laptop" | "helmet" | "blueprint" | "card" | "party";

/* Mochi is a cartoon of Urja: straight dark hair with bangs, round glasses,
   lavender top under a black coat. Drawn in a 240-wide box, then shifted up
   20px to fit the shared frame. */
const SKIN = "#E8B790";
const SKIN2 = "#D59B74";
const HAIR = "#2B1E30";
const RIM = "#5A4566";
const COAT = "#1F1B25";
const COAT2 = "#2C2734";
const LAV = "#A98BDB";
const LAV2 = "#8C6CC6";
const FRAME = "#121016";
const LIP = "#C8506A";
const EYE = "#2A1A14";
const PINK = "#FF2E88";
const ROSE = "#C2185B";
const CYAN = "#19E3FF";

type Props = {
  mood?: MochiMood;
  pose?: MochiPose;
  accessory?: MochiAccessory;
  /** eye offset in px, each axis clamped to ±4 */
  look?: { x: number; y: number };
  /** waves a hand (sit pose) */
  wag?: boolean;
  shadow?: boolean;
  title?: string;
} & Omit<SVGProps<SVGSVGElement>, "children">;

function Eyes({ mood, lx, ly }: { mood: MochiMood; lx: number; ly: number }) {
  const L = { x: 98 + lx, y: 114 + ly };
  const R = { x: 142 + lx, y: 114 + ly };
  if (mood === "happy")
    return (
      <g stroke={EYE} strokeWidth={4} strokeLinecap="round" fill="none">
        {[L, R].map((e, i) => (
          <path key={i} d={`M${e.x - 7} ${e.y + 3} Q${e.x} ${e.y - 7} ${e.x + 7} ${e.y + 3}`} />
        ))}
      </g>
    );
  if (mood === "blink" || mood === "sleep")
    return (
      <g stroke={EYE} strokeWidth={4} strokeLinecap="round" fill="none" opacity={mood === "sleep" ? 0.75 : 1}>
        {[L, R].map((e, i) => (
          <path key={i} d={`M${e.x - 7} ${e.y} Q${e.x} ${e.y + 5} ${e.x + 7} ${e.y}`} />
        ))}
      </g>
    );
  if (mood === "love")
    return (
      <g fill={PINK}>
        {[L, R].map((e, i) => (
          <path
            key={i}
            d={`M${e.x} ${e.y + 7} C${e.x - 12} ${e.y - 1} ${e.x - 7} ${e.y - 10} ${e.x} ${e.y - 3} C${e.x + 7} ${e.y - 10} ${e.x + 12} ${e.y - 1} ${e.x} ${e.y + 7} Z`}
          />
        ))}
      </g>
    );
  const s = mood === "wow" ? 1.25 : 1;
  return (
    <g>
      {[L, R].map((e, i) => {
        const grow = mood === "curious" && i === 1 ? 1.5 : 0;
        const cy = mood === "think" ? e.y - 3 : e.y;
        return (
          <g key={i}>
            <ellipse cx={e.x} cy={cy} rx={6 * s + grow} ry={7.5 * s + grow} fill={EYE} />
            <circle cx={e.x + 2} cy={cy - 3} r={2.3} fill="#fff" />
            <circle cx={e.x - 2} cy={cy + 3} r={1} fill="#fff" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
}

function Mouth({ mood }: { mood: MochiMood }) {
  if (mood === "happy" || mood === "love")
    return (
      <g>
        <path d="M109 137 Q120 151 131 137 Z" fill={LIP} stroke={LIP} strokeWidth={3} strokeLinejoin="round" />
        <path d="M114 143 Q120 147 126 143" stroke="#F08AA0" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    );
  if (mood === "wow") return <ellipse cx={120} cy={141} rx={5} ry={6} fill={LIP} />;
  if (mood === "think") return <path d="M113 140 Q120 137 128 141" stroke={LIP} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
  if (mood === "sleep") return <ellipse cx={120} cy={140} rx={3} ry={2.5} fill={LIP} />;
  if (mood === "curious") return <path d="M111 139 Q121 144 130 135" stroke={LIP} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
  return <path d="M110 137 Q120 145 130 137" stroke={LIP} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
}

/** Hair behind the head and shoulders. */
function HairBack() {
  return (
    <path
      d="M120 30 C74 28 46 58 46 100 L44 198 Q44 208 54 208 L100 208 L100 200 L140 200 L140 208 L186 208 Q196 208 196 198 L194 100 C194 58 166 28 120 30 Z"
      fill={HAIR}
      stroke={RIM}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
  );
}

function Face({ mood, lx, ly, accessory }: { mood: MochiMood; lx: number; ly: number; accessory: MochiAccessory }) {
  const smart = accessory === "glasses";
  return (
    <g>
      <ellipse cx={120} cy={106} rx={54} ry={56} fill={SKIN} />
      <ellipse cx={86} cy={134} rx={9} ry={5} fill={PINK} opacity={0.28} />
      <ellipse cx={154} cy={134} rx={9} ry={5} fill={PINK} opacity={0.28} />
      <Eyes mood={mood} lx={Math.max(-3, Math.min(3, lx))} ly={Math.max(-3, Math.min(3, ly))} />
      <g stroke={FRAME} strokeWidth={4} fill={smart ? CYAN : "none"} fillOpacity={smart ? 0.16 : undefined}>
        <circle cx={98} cy={114} r={18} />
        <circle cx={142} cy={114} r={18} />
        <path d="M116 112 Q120 108 124 112 M80 110 L68 106 M160 110 L172 106" fill="none" />
      </g>
      <path d="M86 104 Q90 99 96 98 M130 104 Q134 99 140 98" stroke={smart ? CYAN : "#fff"} strokeWidth={2} opacity={smart ? 0.9 : 0.35} fill="none" strokeLinecap="round" />
      <path d="M117 126 Q120 129 123 126" stroke={SKIN2} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Mouth mood={mood} />
    </g>
  );
}

/** Bangs, the locks over the shoulders and the hair clip. */
function HairFront() {
  const edge = { fill: HAIR, stroke: RIM, strokeWidth: 2, strokeLinejoin: "round" as const };
  return (
    <g>
      <path
        d="M62 112 C54 58 86 30 122 33 C158 34 188 62 178 114 C176 104 172 97 167 92 C168 101 164 106 159 108 C160 98 156 90 150 86 C146 96 140 100 133 102 C136 94 134 86 128 80 C122 92 112 98 99 100 C104 94 106 88 103 82 C96 92 86 98 76 100 C70 103 66 107 62 112 Z"
        {...edge}
      />
      <path d="M70 90 C62 112 60 150 58 198 Q58 208 66 208 L78 208 C79 170 80 130 82 102 Z" {...edge} />
      <path d="M170 90 C178 112 180 150 182 198 Q182 208 174 208 L162 208 C161 170 160 130 158 102 Z" {...edge} />
      <rect x={152} y={58} width={18} height={7} rx={3.5} transform="rotate(32 161 61)" fill={PINK} />
    </g>
  );
}

function Body() {
  return (
    <g>
      <path d="M56 252 C56 204 80 180 120 180 C160 180 184 204 184 252 Z" fill={COAT} />
      <path d="M102 181 L120 230 L138 181 Z" fill={LAV} />
      <path d="M110 181 L120 208 L130 181 Z" fill={SKIN2} />
      <path d="M102 181 L120 230 M138 181 L120 230" stroke={LAV2} strokeWidth={2} />
      <path d="M96 184 L116 236 L100 252 M144 184 L124 236 L140 252" stroke={COAT2} strokeWidth={3} fill="none" strokeLinejoin="round" />
      <rect x={109} y={150} width={22} height={34} rx={8} fill={SKIN2} />
      <circle cx={152} cy={214} r={4} fill={PINK} className="mochi-heart" />
    </g>
  );
}

function Hands({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g fill={SKIN}>
      <ellipse cx={x1} cy={y} rx={10} ry={8} />
      <ellipse cx={x2} cy={y} rx={10} ry={8} />
    </g>
  );
}

function Hat({ accessory }: { accessory: MochiAccessory }) {
  if (accessory === "party")
    return (
      <g>
        <path d="M100 44 L124 -16 L142 40 Z" fill="#8B3DFF" />
        <path d="M106 30 L136 26" stroke="#5FF5D6" strokeWidth={3} />
        <path d="M114 10 L132 8" stroke={PINK} strokeWidth={3} />
        <circle cx={124} cy={-18} r={6} fill="#5FF5D6" />
      </g>
    );
  if (accessory === "helmet")
    return (
      <g>
        <path d="M120 22 L120 2" stroke="#CDBEFF" strokeWidth={3} />
        <circle cx={120} cy={-2} r={6} fill={PINK} />
        <ellipse cx={120} cy={112} rx={88} ry={86} fill={CYAN} opacity={0.07} />
        <ellipse cx={120} cy={112} rx={88} ry={86} fill="none" stroke={CYAN} strokeWidth={2} opacity={0.7} />
        <path d="M58 70 C70 48 92 34 112 31" stroke="#fff" strokeWidth={4} opacity={0.55} strokeLinecap="round" fill="none" />
      </g>
    );
  return null;
}

function Held({ accessory }: { accessory: MochiAccessory }) {
  if (accessory === "badge")
    return (
      <g>
        <path d="M110 182 L114 200 M130 182 L126 200" stroke="#A57BFF" strokeWidth={3} />
        <rect x={100} y={198} width={40} height={46} rx={6} fill="#8B3DFF" />
        <rect x={108} y={205} width={24} height={17} rx={3} fill="#CDBEFF" />
        <text x={120} y={237} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#F7F1EA" className="mn">DEV</text>
      </g>
    );
  if (accessory === "laptop")
    return (
      <g>
        <path d="M72 244 L168 244 L162 252 L78 252 Z" fill="#3A3340" />
        <rect x={80} y={184} width={80} height={60} rx={6} fill="#2A2530" stroke="#3A3340" />
        <path d="M120 207 C114 201 106 207 112 214 L120 221 L128 214 C134 207 126 201 120 207 Z" fill={PINK} />
        <line x1={82} y1={185} x2={158} y2={185} stroke={CYAN} strokeWidth={2} opacity={0.7} />
        <Hands x1={78} x2={162} y={236} />
      </g>
    );
  if (accessory === "blueprint")
    return (
      <g>
        <g transform="translate(86 192) rotate(-8)">
          <rect width={70} height={52} rx={3} fill="#2B4BFF" />
          <g stroke="#fff" opacity={0.6} fill="none">
            <line x1={8} y1={12} x2={56} y2={12} />
            <line x1={8} y1={22} x2={44} y2={22} />
            <rect x={8} y={30} width={22} height={14} />
            <rect x={36} y={30} width={26} height={14} />
          </g>
        </g>
        <Hands x1={88} x2={154} y={234} />
      </g>
    );
  if (accessory === "card")
    return (
      <g>
        <g transform="translate(88 196) rotate(-6)">
          <rect width={64} height={44} rx={5} fill={PINK} />
          <path d="M0 2 L32 26 L64 2" stroke={ROSE} strokeWidth={2} fill="none" />
          <path d="M32 34 C29 30 24 32 27 36 L32 40 L37 36 C40 32 35 30 32 34 Z" fill="#F7F1EA" />
        </g>
        <Hands x1={90} x2={150} y={232} />
      </g>
    );
  return null;
}

export function MochiSvg({ mood = "idle", pose = "sit", accessory = "none", look = { x: 0, y: 0 }, wag = false, shadow = true, title = "Mochi, Urja's AI sidekick", ...rest }: Props) {
  const lx = Math.max(-4, Math.min(4, look.x));
  const ly = Math.max(-4, Math.min(4, look.y));
  const faceMood: MochiMood = pose === "sleep" ? "sleep" : mood;
  const lift = pose === "fly" ? -28 : pose === "peek" ? 20 : -20;
  const headTilt = pose === "sleep" ? "rotate(-12 120 170)" : undefined;
  const withBody = pose !== "peek";

  return (
    <svg viewBox="-20 -40 280 300" role="img" aria-label={title} {...rest}>
      <defs>
        <filter id="mochi-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation={4} />
        </filter>
      </defs>

      {shadow && withBody && pose !== "fly" && <ellipse cx={120} cy={232} rx={70} ry={7} fill="#000" opacity={0.35} />}

      <g transform={`translate(0 ${lift})`} className={pose === "sleep" ? "mochi-breathe" : undefined}>
        {pose === "fly" && (
          <g>
            <path d="M98 250 L120 286 L142 250 Z" fill={CYAN} opacity={0.35} filter="url(#mochi-glow)" />
            <path d="M106 250 L120 274 L134 250 Z" fill={CYAN} opacity={0.85} />
          </g>
        )}
        <g transform={headTilt}>
          <HairBack />
        </g>
        {withBody && <Body />}
        <g transform={headTilt}>
          <Face mood={faceMood} lx={lx} ly={ly} accessory={accessory} />
          <HairFront />
          <Hat accessory={accessory} />
        </g>
        {pose === "sit" && <Held accessory={accessory} />}
        {pose === "sit" && wag && (
          <g className="mochi-tail-wag" style={{ transformBox: "fill-box", transformOrigin: "15% 95%" }}>
            <path d="M166 222 C172 206 178 190 184 176" stroke={RIM} strokeWidth={19} strokeLinecap="round" fill="none" />
            <path d="M166 222 C172 206 178 190 184 176" stroke={COAT} strokeWidth={16} strokeLinecap="round" fill="none" />
            <circle cx={186} cy={168} r={10} fill={SKIN} />
          </g>
        )}
        {pose === "peek" && <Hands x1={94} x2={146} y={208} />}
      </g>

      {pose === "sleep" && (
        <g className="serif-it" fill="#CDBEFF" fontStyle="italic">
          <text x={196} y={102} fontSize={26} className="mochi-z" style={{ animationDelay: "0s" }}>z</text>
          <text x={212} y={80} fontSize={20} className="mochi-z" style={{ animationDelay: "0.6s" }}>z</text>
          <text x={224} y={62} fontSize={15} className="mochi-z" style={{ animationDelay: "1.2s" }}>z</text>
        </g>
      )}
      {mood === "think" && pose !== "sleep" && (
        <g fill={CYAN}>
          <circle cx={196} cy={30} r={4} opacity={0.5} />
          <circle cx={210} cy={18} r={5} opacity={0.7} />
          <circle cx={226} cy={4} r={6} />
        </g>
      )}
    </svg>
  );
}
