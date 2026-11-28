import { useCurrentFrame } from "remotion";
import type { Speaker } from "./timeline";

export type Pose = "stand" | "walk" | "type" | "point" | "present" | "wave";
export type Mood = "happy" | "neutral" | "worried";

// Penampilan tiap tokoh dikunci di sini supaya SELALU sama di semua adegan.
export const LOOK = {
  syifa: { name: "Syifa", hijab: "#1c1c28", hijabDark: "#0f0f18", top: "#9fd0f3", topDark: "#78b4e2", bottom: "#2f3e5c", skin: "#f2c9a8", shoe: "#ffffff" },
  talitha: { name: "Talitha", hijab: "#8a5a3b", hijabDark: "#6e452b", top: "#f0e2c4", topDark: "#d9c69f", bottom: "#5a4636", skin: "#ecbf98", shoe: "#4a3a2e" },
  nadya: { name: "Nadya", hijab: "#f28bb3", hijabDark: "#d96c97", top: "#1f4d3b", topDark: "#153629", bottom: "#2d3748", skin: "#f4cfae", shoe: "#e5e7eb" },
} as const;

type Props = {
  who: Speaker;
  x: number; // tengah badan (px)
  y: number; // posisi telapak kaki (px)
  scale?: number;
  pose?: Pose;
  mood?: Mood;
  talking?: boolean;
  flip?: boolean;
  phase?: number;
  opacity?: number;
};

export const Character: React.FC<Props> = ({ who, x, y, scale = 1, pose = "stand", mood = "happy", talking = false, flip = false, phase = 0, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const L = LOOK[who as keyof typeof LOOK];
  const t = frame + phase;

  const walking = pose === "walk";
  const sw = walking ? Math.sin(t * 0.3) : 0;
  const bob = walking ? -Math.abs(Math.sin(t * 0.3)) * 8 : Math.sin(t * 0.07) * -2;

  // sudut lengan: 0 = menggantung; kiri (kiri layar) positif = ke luar; kanan negatif = ke luar
  let la = 5 + Math.sin(t * 0.06) * 1.5;
  let ra = -5;
  if (walking) { la = 8 + 12 * sw; ra = -8 + 12 * sw; }
  if (pose === "type") { la = -36 + Math.sin(t * 0.9) * 3; ra = 36 + Math.sin(t * 0.9 + 1.5) * 3; }
  if (pose === "point") { la = 6; ra = -100 + Math.sin(t * 0.12) * 6; }
  if (pose === "present") { la = 14; ra = -128 + Math.sin(t * 0.1) * 8; }
  if (pose === "wave") { la = 6; ra = -150 + Math.sin(t * 0.4) * 14; }
  if (talking && pose === "stand") la = 10 + Math.sin(t * 0.2) * 7;

  const blink = t % 110 > 105;
  const open = talking ? (Math.sin(t * 0.95) + 1) / 2 : 0;

  const arm = (px: number, ang: number) => (
    <g transform={`rotate(${ang} ${px} 166)`}>
      <rect x={px - 9} y={160} width={18} height={78} rx={9} fill={L.top} />
      <rect x={px - 9} y={224} width={18} height={14} rx={7} fill={L.topDark} />
      <circle cx={px} cy={244} r={10} fill={L.skin} />
    </g>
  );

  return (
    <div
      style={{
        position: "absolute",
        left: x - 100 * scale,
        top: y - 380 * scale,
        width: 200 * scale,
        height: 400 * scale,
        transform: `translateY(${bob * scale}px)${flip ? " scaleX(-1)" : ""}`,
        opacity,
        pointerEvents: "none",
      }}
    >
      <svg viewBox="0 0 200 400" width="100%" height="100%">
        <ellipse cx={100} cy={378} rx={62} ry={9} fill="#000" opacity={0.14} />
        {/* rok / bawahan + sepatu */}
        <path d="M72 250 L128 250 L144 356 L56 356 Z" fill={L.bottom} />
        <path d="M56 356 L144 356" stroke="#fff" strokeOpacity={0.28} strokeWidth={3} />
        <ellipse cx={80 + sw * 7} cy={367 - Math.max(0, sw) * 9} rx={17} ry={8} fill={L.shoe} stroke="#00000030" />
        <ellipse cx={120 + sw * 7} cy={367 - Math.max(0, -sw) * 9} rx={17} ry={8} fill={L.shoe} stroke="#00000030" />
        {/* badan */}
        <rect x={66} y={148} width={68} height={128} rx={22} fill={L.top} />
        {who === "syifa" && (
          <g>
            <path d="M86 150 L100 170 L114 150 L108 145 L100 157 L92 145 Z" fill="#fff" />
            <line x1={100} y1={170} x2={100} y2={272} stroke={L.topDark} strokeWidth={2} />
            {[188, 214, 240].map((v) => (<circle key={v} cx={100} cy={v} r={2.6} fill="#fff" opacity={0.85} />))}
          </g>
        )}
        {who === "talitha" && (
          <g>
            <rect x={84} y={150} width={32} height={126} fill="#fff" />
            <line x1={84} y1={150} x2={84} y2={276} stroke={L.topDark} strokeWidth={3} />
            <line x1={116} y1={150} x2={116} y2={276} stroke={L.topDark} strokeWidth={3} />
          </g>
        )}
        {who === "nadya" && (
          <g>
            <ellipse cx={100} cy={160} rx={40} ry={16} fill={L.topDark} />
            <rect x={80} y={226} width={40} height={30} rx={8} fill={L.topDark} />
            <line x1={92} y1={176} x2={92} y2={208} stroke="#e5e7eb" strokeWidth={3} strokeLinecap="round" />
            <line x1={108} y1={176} x2={108} y2={208} stroke="#e5e7eb" strokeWidth={3} strokeLinecap="round" />
          </g>
        )}
        {/* lengan */}
        {arm(72, la)}
        {arm(128, ra)}
        {/* hijab (jilbab) menutup bahu */}
        <path d="M52 98 Q52 38 100 36 Q148 38 148 98 L146 160 Q100 190 54 160 Z" fill={L.hijab} />
        <path d="M70 150 Q100 176 130 150" stroke={L.hijabDark} strokeWidth={3} fill="none" opacity={0.7} />
        {/* wajah */}
        <ellipse cx={100} cy={92} rx={32} ry={37} fill={L.skin} />
        <path d="M68 108 Q100 150 132 108 Q136 136 132 150 Q100 170 68 150 Q64 136 68 108 Z" fill={L.hijab} />
        <path d="M66 82 Q70 52 100 50 Q130 52 134 82 Q118 66 100 66 Q82 66 66 82 Z" fill={L.hijab} />
        <path d="M70 80 Q100 58 130 80" stroke={L.hijabDark} strokeWidth={2} fill="none" opacity={0.6} />
        <circle cx={80} cy={104} r={5} fill="#f59e9e" opacity={0.45} />
        <circle cx={120} cy={104} r={5} fill="#f59e9e" opacity={0.45} />
        {/* mata */}
        <ellipse cx={88} cy={93} rx={3.6} ry={blink ? 0.8 : 4.6} fill="#2a1b17" />
        <ellipse cx={112} cy={93} rx={3.6} ry={blink ? 0.8 : 4.6} fill="#2a1b17" />
        {!blink && (<><circle cx={89.2} cy={91.4} r={1.2} fill="#fff" /><circle cx={113.2} cy={91.4} r={1.2} fill="#fff" /></>)}
        {/* alis */}
        {mood === "worried" ? (
          <g stroke="#3b2a22" strokeWidth={2.6} fill="none" strokeLinecap="round">
            <path d="M80 85 Q88 82 96 76" />
            <path d="M104 76 Q112 82 120 85" />
          </g>
        ) : (
          <g stroke="#3b2a22" strokeWidth={2.6} fill="none" strokeLinecap="round">
            <path d="M80 82 Q88 78 96 82" />
            <path d="M104 82 Q112 78 120 82" />
          </g>
        )}
        {/* mulut */}
        {talking ? (
          <ellipse cx={100} cy={116} rx={7} ry={2 + open * 7} fill="#8b2e3c" />
        ) : mood === "worried" ? (
          <path d="M92 120 Q100 112 108 120" stroke="#8b2e3c" strokeWidth={3} fill="none" strokeLinecap="round" />
        ) : mood === "neutral" ? (
          <path d="M93 116 Q100 118 107 116" stroke="#8b2e3c" strokeWidth={3} fill="none" strokeLinecap="round" />
        ) : (
          <path d="M90 113 Q100 124 110 113" stroke="#8b2e3c" strokeWidth={3} fill="none" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
};

export const NameTag: React.FC<{ who: Speaker; x: number; y: number; size?: number }> = ({ who, x, y, size = 26 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translateX(-50%)",
      padding: "4px 18px",
      borderRadius: 999,
      background: "#ffffffee",
      color: "#14284b",
      fontWeight: 700,
      fontSize: size,
      boxShadow: "0 4px 14px rgba(0,0,0,.18)",
      whiteSpace: "nowrap",
    }}
  >
    {LOOK[who].name}
  </div>
);
