import type { SVGProps } from "react";

export type MochiMood = "idle" | "happy" | "blink" | "love" | "curious" | "wow" | "think" | "sleep";
export type MochiPose = "sit" | "fly" | "peek" | "sleep";
export type MochiAccessory = "none" | "glasses" | "badge" | "laptop" | "helmet" | "blueprint" | "card" | "party";

const SHELL = "#F6EFE6";
const SHELL2 = "#E4D8CB";
const HEAD = "#EBD9C6";
const VISOR = "#121016";
const PINK = "#FF2E88";
const ROSE = "#C2185B";
const CYAN = "#19E3FF";
const NOSE = "#2A2530";

type Props = {
  mood?: MochiMood;
  pose?: MochiPose;
  accessory?: MochiAccessory;
  /** eye offset in px, each axis clamped to ±4 */
  look?: { x: number; y: number };
  wag?: boolean;
  shadow?: boolean;
  title?: string;
} & Omit<SVGProps<SVGSVGElement>, "children">;

function Eyes({ mood, lx, ly }: { mood: MochiMood; lx: number; ly: number }) {
  const L = { x: 98 + lx, y: 84 + ly };
  const R = { x: 142 + lx, y: 84 + ly };
  if (mood === "happy")
    return (
      <g stroke={CYAN} strokeWidth={4.5} strokeLinecap="round" fill="none">
        {[L, R].map((e, i) => (
          <path key={i} d={`M${e.x - 9} ${e.y + 4} Q${e.x} ${e.y - 10} ${e.x + 9} ${e.y + 4}`} />
        ))}
      </g>
    );
  if (mood === "blink")
    return (
      <g stroke={CYAN} strokeWidth={4} strokeLinecap="round">
        {[L, R].map((e, i) => (
          <line key={i} x1={e.x - 8} y1={e.y} x2={e.x + 8} y2={e.y} />
        ))}
      </g>
    );
  if (mood === "sleep")
    return (
      <g stroke={CYAN} strokeWidth={3.5} strokeLinecap="round" fill="none" opacity={0.6}>
        {[L, R].map((e, i) => (
          <path key={i} d={`M${e.x - 8} ${e.y - 2} Q${e.x} ${e.y + 7} ${e.x + 8} ${e.y - 2}`} />
        ))}
      </g>
    );
  if (mood === "love")
    return (
      <g fill={PINK}>
        {[L, R].map((e, i) => (
          <path
            key={i}
            d={`M${e.x} ${e.y + 8} C${e.x - 14} ${e.y - 2} ${e.x - 8} ${e.y - 12} ${e.x} ${e.y - 4} C${e.x + 8} ${e.y - 12} ${e.x + 14} ${e.y - 2} ${e.x} ${e.y + 8} Z`}
          />
        ))}
      </g>
    );
  const size = mood === "wow" ? [9, 10] : mood === "think" ? [6, 8] : [7, 9];
  return (
    <g>
      {[L, R].map((e, i) => {
        const grow = mood === "curious" && i === 1 ? 2 : 0;
        const cy = mood === "think" ? e.y - 4 : e.y;
        return (
          <g key={i}>
            <ellipse cx={e.x} cy={cy} rx={size[0] + 6 + grow} ry={size[1] + 6 + grow} fill={CYAN} opacity={0.18} />
            <ellipse cx={e.x} cy={cy} rx={size[0] + grow} ry={size[1] + grow} fill={CYAN} />
            <circle cx={e.x + 2.5} cy={cy - 3.5} r={2.2} fill="#fff" opacity={0.9} />
          </g>
        );
      })}
    </g>
  );
}

function Snout({ mood }: { mood: MochiMood }) {
  return (
    <g>
      <ellipse cx={120} cy={124} rx={31} ry={19} fill="#FFFFFF" />
      <ellipse cx={120} cy={115} rx={11} ry={7.5} fill={NOSE} />
      <ellipse cx={116} cy={112.5} rx={3} ry={1.8} fill="#fff" opacity={0.6} />
      {mood === "wow" ? (
        <ellipse cx={120} cy={130} rx={4.5} ry={5} fill={NOSE} />
      ) : mood === "think" || mood === "sleep" || mood === "blink" ? (
        <path d="M112 127 q8 3 16 0" stroke={NOSE} strokeWidth={2.2} strokeLinecap="round" fill="none" />
      ) : (
        <>
          <path d="M108 125 q6 7 12 0 q6 7 12 0" stroke={NOSE} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {(mood === "happy" || mood === "love") && <path d="M114 129 L126 129 L126 135 C126 141 114 141 114 135 Z" fill={PINK} />}
        </>
      )}
    </g>
  );
}

function Ear({ right }: { right?: boolean }) {
  return (
    <g transform={right ? "translate(240 0) scale(-1 1)" : undefined}>
      <path d="M54 74 C40 46 42 16 54 2 C74 8 96 28 104 46 C84 48 66 58 54 74 Z" fill={SHELL2} />
      <path d="M64 58 C56 38 57 22 62 14 C76 20 89 32 94 42 C80 44 70 50 64 58 Z" fill={PINK} />
    </g>
  );
}

function Head({ mood, lx, ly, accessory }: { mood: MochiMood; lx: number; ly: number; accessory: MochiAccessory }) {
  return (
    <g>
      <Ear />
      <Ear right />
      <ellipse cx={120} cy={88} rx={66} ry={56} fill={HEAD} />
      <ellipse cx={120} cy={112} rx={54} ry={30} fill={SHELL} />
      <path d="M70 62 C80 44 100 36 118 35" stroke="#fff" strokeWidth={4} opacity={0.75} strokeLinecap="round" fill="none" />
      <rect x={70} y={58} width={100} height={50} rx={25} fill={VISOR} />
      <path d="M86 64 L154 64" stroke="#fff" strokeWidth={1.5} opacity={0.08} />
      <ellipse cx={64} cy={110} rx={8} ry={5} fill={PINK} opacity={0.55} />
      <ellipse cx={176} cy={110} rx={8} ry={5} fill={PINK} opacity={0.55} />
      <Eyes mood={mood} lx={lx} ly={ly} />
      <Snout mood={mood} />
      {accessory === "glasses" && (
        <g stroke={CYAN} strokeWidth={2.2}>
          <rect x={76} y={70} width={40} height={26} rx={9} fill={CYAN} fillOpacity={0.1} />
          <rect x={124} y={70} width={40} height={26} rx={9} fill={CYAN} fillOpacity={0.1} />
          <line x1={116} y1={80} x2={124} y2={80} />
          <line x1={58} y1={78} x2={76} y2={80} />
          <line x1={164} y1={80} x2={182} y2={78} />
          <path d="M82 76 L92 72 M130 76 L140 72" stroke="#fff" strokeWidth={2} opacity={0.8} />
        </g>
      )}
      {accessory === "helmet" && (
        <g>
          <path d="M120 4 L120 -16" stroke="#CDBEFF" strokeWidth={3} />
          <circle cx={120} cy={-20} r={6} fill={PINK} />
          <ellipse cx={120} cy={84} rx={84} ry={78} fill={CYAN} opacity={0.07} />
          <ellipse cx={120} cy={84} rx={84} ry={78} fill="none" stroke={CYAN} strokeWidth={2} opacity={0.7} />
          <path d="M62 46 C74 26 94 16 112 14" stroke="#fff" strokeWidth={4} opacity={0.55} strokeLinecap="round" fill="none" />
          <rect x={52} y={140} width={136} height={12} rx={6} fill="#A57BFF" />
        </g>
      )}
      {accessory === "party" && (
        <g>
          <path d="M100 40 L124 -20 L142 36 Z" fill="#8B3DFF" />
          <path d="M106 26 L136 22" stroke="#5FF5D6" strokeWidth={3} />
          <path d="M114 6 L132 4" stroke={PINK} strokeWidth={3} />
          <circle cx={124} cy={-22} r={6} fill="#5FF5D6" />
        </g>
      )}
    </g>
  );
}

function Paws({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g>
      <ellipse cx={x1} cy={y} rx={14} ry={7} fill={SHELL2} />
      <ellipse cx={x2} cy={y} rx={14} ry={7} fill={SHELL2} />
      {[x1, x2].map((x) => (
        <g key={x} fill={PINK}>
          <circle cx={x - 5} cy={y} r={1.8} />
          <circle cx={x} cy={y + 1.5} r={1.8} />
          <circle cx={x + 5} cy={y} r={1.8} />
        </g>
      ))}
    </g>
  );
}

export function MochiSvg({ mood = "idle", pose = "sit", accessory = "none", look = { x: 0, y: 0 }, wag = false, shadow = true, title = "Mochi, Urja's AI dog", ...rest }: Props) {
  const lx = Math.max(-4, Math.min(4, look.x));
  const ly = Math.max(-4, Math.min(4, look.y));
  const eyeMood: MochiMood = pose === "sleep" ? "sleep" : mood;
  const headDy = pose === "sleep" ? 62 : pose === "peek" ? 40 : pose === "fly" ? -4 : 0;

  return (
    <svg viewBox="-20 -40 280 300" role="img" aria-label={title} {...rest}>
      <defs>
        <filter id="mochi-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation={4} />
        </filter>
      </defs>

      {pose === "sit" && (
        <g>
          {shadow && <ellipse cx={120} cy={230} rx={74} ry={8} fill="#000" opacity={0.35} />}
          <g className={wag ? "mochi-tail-wag" : undefined} style={{ transformOrigin: "156px 192px" }}>
            <path d="M156 192 C196 194 214 156 196 140 C182 128 166 142 176 152" stroke={SHELL2} strokeWidth={12} strokeLinecap="round" fill="none" />
            <circle cx={178} cy={152} r={15} fill={PINK} opacity={0.25} filter="url(#mochi-glow)" />
            <circle cx={178} cy={152} r={6.5} fill={PINK} />
          </g>
          <ellipse cx={76} cy={202} rx={30} ry={25} fill={SHELL2} />
          <ellipse cx={164} cy={202} rx={30} ry={25} fill={SHELL2} />
          <path d="M76 196 C72 150 92 132 120 132 C148 132 168 150 164 196 C162 214 146 224 120 224 C94 224 78 214 76 196 Z" fill={SHELL} />
          <circle cx={120} cy={184} r={11} fill={PINK} opacity={0.22} filter="url(#mochi-glow)" />
          <circle cx={120} cy={184} r={5.5} fill={PINK} className="mochi-heart" />
          <rect x={94} y={190} width={20} height={34} rx={10} fill={SHELL} />
          <rect x={126} y={190} width={20} height={34} rx={10} fill={SHELL} />
          <Paws x1={104} x2={136} y={225} />
          <path d="M80 132 Q120 150 160 132 L160 140 Q120 158 80 140 Z" fill={PINK} />
          <circle cx={120} cy={152} r={7} fill="#CDBEFF" />
          <text x={120} y={155.5} textAnchor="middle" fontSize={8} fontWeight={700} fill="#3B2A8F" className="mn">M</text>
        </g>
      )}
      {pose === "sleep" && (
        <g>
          {shadow && <ellipse cx={120} cy={230} rx={92} ry={8} fill="#000" opacity={0.35} />}
          <path d="M40 214 C40 176 80 160 128 160 C176 160 206 180 206 210 C206 226 190 230 120 230 C60 230 40 228 40 214 Z" fill={SHELL} className="mochi-breathe" />
          <path d="M196 206 C220 206 226 190 214 178" stroke={SHELL2} strokeWidth={9} strokeLinecap="round" fill="none" />
          <circle cx={212} cy={174} r={7} fill={PINK} opacity={0.5} />
          <ellipse cx={84} cy={226} rx={18} ry={7} fill={SHELL2} />
          <ellipse cx={122} cy={227} rx={18} ry={7} fill={SHELL2} />
        </g>
      )}
      {pose === "fly" && (
        <g>
          <path d="M100 206 L120 238 L140 206 Z" fill={CYAN} opacity={0.35} filter="url(#mochi-glow)" />
          <path d="M108 206 L120 226 L132 206 Z" fill={CYAN} opacity={0.85} />
          <path d="M160 186 C190 186 204 160 200 122" stroke={SHELL2} strokeWidth={9} strokeLinecap="round" fill="none" />
          <circle cx={200} cy={116} r={8} fill={PINK} />
          <path d="M80 186 C76 146 94 128 120 128 C146 128 164 146 160 186 C158 202 144 210 120 210 C96 210 82 202 80 186 Z" fill={SHELL} />
          <ellipse cx={102} cy={206} rx={13} ry={8} fill={SHELL2} />
          <ellipse cx={138} cy={206} rx={13} ry={8} fill={SHELL2} />
          <circle cx={120} cy={176} r={5.5} fill={PINK} />
          <path d="M82 130 Q120 148 158 130 L158 138 Q120 156 82 138 Z" fill={PINK} />
        </g>
      )}
      {pose === "peek" && (
        <g>
          <ellipse cx={96} cy={228} rx={15} ry={9} fill={SHELL} />
          <ellipse cx={144} cy={228} rx={15} ry={9} fill={SHELL} />
        </g>
      )}

      <g transform={`translate(0 ${headDy})`}>
        <Head mood={eyeMood} lx={lx} ly={ly} accessory={accessory} />
      </g>

      {pose === "sit" && accessory === "badge" && (
        <g>
          <path d="M96 140 L110 168 M144 140 L130 168" stroke="#A57BFF" strokeWidth={3} />
          <rect x={100} y={164} width={40} height={50} rx={6} fill="#8B3DFF" />
          <rect x={108} y={172} width={24} height={18} rx={3} fill="#CDBEFF" />
          <text x={120} y={205} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#F7F1EA" className="mn">DEV</text>
        </g>
      )}
      {pose === "sit" && accessory === "laptop" && (
        <g>
          <path d="M72 214 L168 214 L162 222 L78 222 Z" fill="#3A3340" />
          <rect x={80} y={152} width={80} height={62} rx={6} fill="#2A2530" stroke="#3A3340" />
          <path d="M120 176 C114 170 106 176 112 183 L120 190 L128 183 C134 176 126 170 120 176 Z" fill={PINK} />
          <line x1={82} y1={153} x2={158} y2={153} stroke={CYAN} strokeWidth={2} opacity={0.7} />
          <ellipse cx={78} cy={196} rx={9} ry={12} fill={SHELL} />
          <ellipse cx={162} cy={196} rx={9} ry={12} fill={SHELL} />
        </g>
      )}
      {pose === "sit" && accessory === "blueprint" && (
        <g>
          <g transform="translate(86 160) rotate(-8)">
            <rect width={70} height={52} rx={3} fill="#2B4BFF" />
            <g stroke="#fff" opacity={0.6} fill="none">
              <line x1={8} y1={12} x2={56} y2={12} />
              <line x1={8} y1={22} x2={44} y2={22} />
              <rect x={8} y={30} width={22} height={14} />
              <rect x={36} y={30} width={26} height={14} />
            </g>
          </g>
          <ellipse cx={88} cy={202} rx={10} ry={9} fill={SHELL} />
          <ellipse cx={152} cy={202} rx={10} ry={9} fill={SHELL} />
        </g>
      )}
      {pose === "sit" && accessory === "card" && (
        <g>
          <g transform="translate(88 162) rotate(-6)">
            <rect width={64} height={44} rx={5} fill={PINK} />
            <path d="M0 2 L32 26 L64 2" stroke={ROSE} strokeWidth={2} fill="none" />
            <path d="M32 34 C29 30 24 32 27 36 L32 40 L37 36 C40 32 35 30 32 34 Z" fill={SHELL} />
          </g>
          <ellipse cx={90} cy={198} rx={10} ry={9} fill={SHELL} />
          <ellipse cx={150} cy={198} rx={10} ry={9} fill={SHELL} />
        </g>
      )}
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
