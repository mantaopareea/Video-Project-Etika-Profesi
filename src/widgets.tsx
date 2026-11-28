import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, FONT } from "./config";
import { CL, range, mix, rnd } from "./anim";
import * as I from "./Icons";
import { Character, Mood, Pose } from "./Characters";
import { DigitalBg, RoomBg } from "./Backgrounds";
import type { Speaker } from "./timeline";

/* ---------- teks & label ---------- */
export const Txt: React.FC<{ x: number; y: number; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number; opacity?: number; children: React.ReactNode }> = ({ x, y, size = 36, color = "#fff", anchor = "middle", weight = 700, opacity = 1, children }) => (
  <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontWeight={weight} fontFamily={FONT} opacity={opacity}>
    {children}
  </text>
);

export const Pill: React.FC<{ text: string; color?: string; fg?: string; size?: number; style?: React.CSSProperties }> = ({ text, color = C.blue, fg = "#fff", size = 30, style }) => (
  <div style={{ display: "inline-block", padding: "8px 26px", borderRadius: 999, background: color, color: fg, fontWeight: 700, fontSize: size, fontFamily: FONT, boxShadow: "0 6px 18px rgba(0,0,0,.22)", whiteSpace: "nowrap", ...style }}>{text}</div>
);

/** Kotak muncul dengan skala (pop) */
export const Pop: React.FC<{ v: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ v, children, style }) => (
  <div style={{ transform: `scale(${0.6 + 0.4 * v})`, opacity: Math.min(1, v * 1.4), transformOrigin: "50% 50%", ...style }}>{children}</div>
);

/* ---------- jendela kode, mock aplikasi, hasil uji ---------- */
export const CodeWin: React.FC<{ x: number; y: number; w: number; h: number; reveal?: number; title?: string; tint?: string; opacity?: number }> = ({ x, y, w, h, reveal = 1, title, tint = C.teal, opacity = 1 }) => {
  const widths = [0.62, 0.4, 0.78, 0.5, 0.3, 0.7, 0.46, 0.58, 0.36, 0.66];
  const cols = [C.teal, C.lilac, C.sky, C.amber, "#f9a8d4"];
  const n = Math.max(1, Math.floor((h - 56) / 26));
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#0f1b3a" stroke={tint} strokeWidth={3} />
      <rect x={x} y={y} width={w} height={34} rx={14} fill="#1b2c58" />
      {[0, 1, 2].map((i) => (<circle key={i} cx={x + 22 + i * 20} cy={y + 17} r={6} fill={["#ef4444", "#f59e0b", "#22c55e"][i]} />))}
      {title ? <Txt x={x + w - 16} y={y + 24} size={16} anchor="end" color={C.sky} weight={600}>{title}</Txt> : null}
      {Array.from({ length: n }).map((_, i) => {
        const vis = range(reveal, i / n, (i + 1) / n);
        const indent = (i % 3) * 16;
        return <rect key={i} x={x + 20 + indent} y={y + 52 + i * 26} width={(w - 60 - indent) * widths[i % widths.length] * vis} height={10} rx={5} fill={cols[i % cols.length]} />;
      })}
    </g>
  );
};

export const AppMock: React.FC<{ x: number; y: number; w: number; h: number; frame: number }> = ({ x, y, w, h, frame }) => {
  const scan = ((frame * 0.012) % 1) * (h - 120);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={30} fill="#0f1b3a" stroke={C.sky} strokeWidth={4} />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={22} fill="#fff" />
      <rect x={x + 10} y={y + 10} width={w - 20} height={52} rx={22} fill={C.teal} />
      <circle cx={x + 40} cy={y + 36} r={12} fill="#fff" />
      <rect x={x + 62} y={y + 30} width={70} height={10} rx={5} fill="#fff" opacity={0.85} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x + 26} y={y + 78 + i * 62} width={w - 52} height={50} rx={12} fill="#eef4ff" />
          <circle cx={x + 52} cy={y + 103 + i * 62} r={14} fill={[C.blue, C.purple, C.teal][i]} />
          <rect x={x + 76} y={y + 94 + i * 62} width={w - 140} height={8} rx={4} fill="#94a3b8" />
          <rect x={x + 76} y={y + 108 + i * 62} width={(w - 140) * 0.6} height={8} rx={4} fill="#cbd5e1" />
        </g>
      ))}
      <rect x={x + 26} y={y + h - 76} width={w - 52} height={40} rx={20} fill={C.purple} />
      <rect x={x + 16} y={y + 70 + scan} width={w - 32} height={60} rx={14} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="10 8" />
    </g>
  );
};

export const TestCard: React.FC<{ x: number; y: number; w: number; h: number; frame: number }> = ({ x, y, w, h, frame }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={16} fill="#fff" stroke={C.blue} strokeWidth={4} />
    <rect x={x} y={y} width={w} height={46} rx={16} fill={C.blue} />
    <Txt x={x + 22} y={y + 32} size={22} anchor="start">Hasil pemeriksaan</Txt>
    {[0, 1, 2, 3].map((i) => {
      const ok = range(frame, 20 + i * 32, 40 + i * 32);
      const ry = y + 78 + i * 52;
      return (
        <g key={i}>
          <circle cx={x + 44} cy={ry} r={16} fill="#e2e8f0" />
          <path d={`M${x + 35} ${ry} l7 7 l12 -14`} stroke={C.green} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ok} />
          <rect x={x + 78} y={ry - 6} width={(w - 120) * (0.9 - i * 0.12)} height={12} rx={6} fill="#cbd5e1" />
        </g>
      );
    })}
    <g transform={`translate(${x + w - 80} ${y + h - 70 + Math.sin(frame * 0.08) * 6})`}>
      <circle cx={26} cy={26} r={22} fill="#ffffff66" stroke={C.purple} strokeWidth={6} />
      <line x1={42} y1={42} x2={66} y2={66} stroke={C.purple} strokeWidth={8} strokeLinecap="round" />
    </g>
  </g>
);

/* ---------- meja kerja mahasiswa lain (dipakai adegan pembuka) ---------- */
export const Workstation: React.FC<{ x: number; y: number; kind: 0 | 1 | 2; shirt: string; hijab?: string; s?: number; frame: number; appear?: number }> = ({ x, y, kind, shirt, hijab, s = 1, frame, appear = 1 }) => {
  const W = 520;
  const H = 440;
  const laptop = kind === 1;
  return (
    <div style={{ position: "absolute", left: x - W / 2, top: y - H, width: W, height: H, transform: `scale(${s * (0.7 + 0.3 * appear)})`, transformOrigin: "50% 100%", opacity: appear }}>
      <I.Person size={180} shirt={shirt} hijab={hijab} style={{ position: "absolute", left: 170, top: 6 }} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {laptop ? (
          <g>
            <rect x={140} y={170} width={240} height={150} rx={12} fill="#1b2a4a" />
            <rect x={150} y={180} width={220} height={130} rx={6} fill="#0f1b3a" />
            <g transform="translate(150 180)">{[0, 1, 2, 3, 4].map((i) => (<rect key={i} x={10} y={14 + i * 22} width={(60 + ((i * 37) % 110)) * Math.min(1, (frame - i * 8) / 30 + 0.2)} height={9} rx={4} fill={[C.teal, C.lilac, C.sky, C.amber, C.teal][i]} />))}</g>
            <path d="M120 326 H400 L384 346 H136 Z" fill="#334155" />
          </g>
        ) : (
          <g>
            <rect x={110} y={140} width={300} height={190} rx={16} fill="#1b2a4a" />
            <rect x={122} y={152} width={276} height={158} rx={8} fill="#0f1b3a" />
            {kind === 0 ? (
              <g>{[0, 1, 2, 3, 4, 5].map((i) => (<rect key={i} x={138 + (i % 3) * 12} y={166 + i * 22} width={(70 + ((i * 53) % 130)) * Math.min(1, Math.max(0.15, (frame - i * 6) / 30))} height={9} rx={4} fill={[C.teal, C.lilac, C.sky, C.amber, C.teal, C.lilac][i]} />))}</g>
            ) : (
              <g>
                <rect x={140} y={170} width={100} height={110} rx={10} fill={C.purple} opacity={0.85} />
                <rect x={252} y={170} width={132} height={50} rx={10} fill={C.teal} />
                <rect x={252} y={230} width={132} height={50} rx={10} fill={C.sky} />
              </g>
            )}
            <rect x={240} y={330} width={40} height={26} fill="#334155" />
            <rect x={200} y={352} width={120} height={12} rx={6} fill="#334155" />
          </g>
        )}
        <rect x={0} y={368} width={W} height={26} rx={9} fill="#c9a77c" />
        <rect x={24} y={394} width={18} height={46} fill="#a88860" />
        <rect x={W - 42} y={394} width={18} height={46} fill="#a88860" />
        <rect x={170} y={374} width={180} height={10} rx={5} fill="#e2e8f0" />
      </svg>
    </div>
  );
};

/* ---------- layar presentasi besar + panggung diskusi ---------- */
export const SCREEN = { x: 260, y: 50, w: 1400, h: 600, iw: 1380, ih: 580 };

export const Screen: React.FC<{ glow?: string; children: React.ReactNode }> = ({ glow = C.blue, children }) => (
  <>
    <div style={{ position: "absolute", left: SCREEN.x + SCREEN.w / 2 - 90, top: SCREEN.y + SCREEN.h - 4, width: 180, height: 34, background: "#1b2a4a", borderRadius: "0 0 14px 14px" }} />
    <div style={{ position: "absolute", left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h, boxSizing: "border-box", borderRadius: 28, background: "linear-gradient(160deg,#0f2447,#1a2f6e)", border: "10px solid #1b2a4a", boxShadow: `0 0 70px ${glow}66, 0 20px 50px rgba(0,0,0,.35)`, overflow: "hidden" }}>
      {children}
    </div>
  </>
);

export const DiscussionStage: React.FC<{
  speaking: Speaker | null;
  bg?: "room" | "digital";
  moods?: Partial<Record<Speaker, Mood>>;
  poses?: Partial<Record<Speaker, Pose>>;
  tint?: string;
  glow?: string;
  extras?: React.ReactNode;
  front?: React.ReactNode;
  children: React.ReactNode;
}> = ({ speaking, bg = "room", moods, poses, tint, glow, extras, front, children }) => {
  const order: Speaker[] = ["syifa", "talitha", "nadya"];
  const xs = [700, 960, 1220];
  return (
    <AbsoluteFill>
      {bg === "room" ? <RoomBg /> : <DigitalBg />}
      <Screen glow={glow}>{children}</Screen>
      {extras}
      {order.map((s, i) => (
        <Character key={s} who={s} x={xs[i]} y={1040} scale={0.95} flip={i === 2} pose={poses?.[s] ?? (speaking === s ? "point" : "stand")} mood={moods?.[s] ?? "happy"} talking={speaking === s} phase={i * 17} />
      ))}
      {front}
      {tint ? <AbsoluteFill style={{ background: tint, pointerEvents: "none" }} /> : null}
    </AbsoluteFill>
  );
};

/* ---------- widget layar: moral, etika, inovasi ---------- */
export const CompassWidget: React.FC<{ p: number; frame: number }> = ({ p, frame }) => {
  const wob = Math.sin(frame * 0.17) * (1 - range(p, 0.3, 0.78)) * 135;
  const cx = 690;
  const cy = 305;
  return (
    <svg width={SCREEN.iw} height={SCREEN.ih} viewBox={`0 0 ${SCREEN.iw} ${SCREEN.ih}`}>
      <Txt x={cx} y={60} size={48} color="#fff">Moral = Kompas</Txt>
      <circle cx={cx} cy={cy} r={215} fill="#0c1b3d" stroke={C.sky} strokeWidth={10} />
      <circle cx={cx} cy={cy} r={188} fill="none" stroke={C.sky} strokeWidth={2} strokeDasharray="4 12" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={i} x1={cx} y1={cy - 188} x2={cx} y2={cy - (i % 6 === 0 ? 160 : 174)} stroke={C.sky} strokeWidth={i % 6 === 0 ? 5 : 2} transform={`rotate(${i * 15} ${cx} ${cy})`} />
      ))}
      <rect x={cx - 130} y={cy - 262} width={260} height={46} rx={23} fill={C.green} />
      <Txt x={cx} y={cy - 228} size={28}>Baik</Txt>
      <rect x={cx - 130} y={cy + 216} width={260} height={46} rx={23} fill={C.red} />
      <Txt x={cx} y={cy + 250} size={28}>Buruk</Txt>
      <g transform={`rotate(${wob} ${cx} ${cy})`}>
        <path d={`M${cx} ${cy - 175} L${cx + 26} ${cy} L${cx - 26} ${cy} Z`} fill={C.green} />
        <path d={`M${cx} ${cy + 175} L${cx + 26} ${cy} L${cx - 26} ${cy} Z`} fill={C.red} />
        <circle cx={cx} cy={cy} r={14} fill="#fff" />
      </g>
      <Txt x={150} y={290} size={34} anchor="start" color={C.lilac}>Pedoman</Txt>
      <Txt x={150} y={332} size={34} anchor="start" color={C.lilac}>internal</Txt>
      <Txt x={1230} y={290} size={34} anchor="end" color={C.lilac}>Arah tindakan</Txt>
      <Txt x={1230} y={332} size={34} anchor="end" color={C.lilac}>baik dan buruk</Txt>
    </svg>
  );
};

export const MapWidget: React.FC<{ p: number; frame: number }> = ({ p, frame }) => {
  const draw = range(p, 0.18, 0.78);
  const pin = range(p, 0.74, 0.9);
  return (
    <svg width={SCREEN.iw} height={SCREEN.ih} viewBox={`0 0 ${SCREEN.iw} ${SCREEN.ih}`}>
      <Txt x={690} y={60} size={48}>Etika = Peta</Txt>
      <rect x={270} y={90} width={840} height={440} rx={26} fill="#16315f" stroke={C.sky} strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => (<line key={`v${i}`} x1={270 + i * 120} y1={90} x2={270 + i * 120} y2={530} stroke="#2b4a86" strokeWidth={2} />))}
      {Array.from({ length: 4 }).map((_, i) => (<line key={`h${i}`} x1={270} y1={90 + i * 110} x2={1110} y2={90 + i * 110} stroke="#2b4a86" strokeWidth={2} />))}
      <path d="M270 420 Q480 330 700 410 T1110 330" stroke={C.teal} strokeWidth={26} fill="none" opacity={0.5} />
      {[[400, 190], [860, 470], [1000, 150]].map(([px, py], i) => (<circle key={i} cx={px} cy={py} r={42} fill={C.green} opacity={0.35} />))}
      <circle cx={400} cy={470} r={14} fill="#fff" />
      <Txt x={400} y={508} size={24}>Mulai</Txt>
      <path d="M400 470 L400 380 L600 380 L600 280 L800 280 L800 190 L980 190" pathLength={1} stroke={C.amber} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={1 - draw} />
      <g transform={`translate(980 ${190 - 10 * pin}) scale(${pin})`} opacity={pin}>
        <path d="M0 0 C-30 -40 -34 -80 0 -92 C34 -80 30 -40 0 0 Z" fill={C.red} />
        <circle cx={0} cy={-62} r={12} fill="#fff" />
      </g>
      <circle cx={400 + (draw > 0 ? 0 : 0)} cy={470} r={8 + Math.sin(frame * 0.2) * 2} fill={C.amber} />
      <Txt x={690} y={566} size={30} color={C.lilac} weight={600}>Refleksi kritis: mengapa dan ke mana tindakan harus diarahkan</Txt>
    </svg>
  );
};

export const BalanceWidget: React.FC<{ p: number; frame: number }> = ({ p, frame }) => {
  const ang = interpolate(p, [0, 0.1, 0.3, 0.42, 0.62, 0.74, 1], [0, -13, -13, 13, 13, 0, 0], CL) + (p > 0.76 ? Math.sin(frame * 0.2) * 0.8 : 0);
  const cx = 690;
  const cy = 190;
  const L = 300;
  const rad = (ang * Math.PI) / 180;
  const lx = cx - L * Math.cos(rad);
  const ly = cy - L * Math.sin(rad);
  const rx = cx + L * Math.cos(rad);
  const ry = cy + L * Math.sin(rad);
  const hang = 120;
  const caption = p < 0.36 ? ["Inovasi tanpa integritas = ancaman", C.red] : p < 0.7 ? ["Integritas tanpa inovasi = ketertinggalan", C.amber] : ["Seimbang: inovasi + integritas", C.green];
  const Pan: React.FC<{ x: number; y: number; label: string; icon: React.ReactNode }> = ({ x, y, label, icon }) => (
    <g>
      <line x1={x} y1={y} x2={x - 90} y2={y + hang} stroke="#cbd5e1" strokeWidth={4} />
      <line x1={x} y1={y} x2={x + 90} y2={y + hang} stroke="#cbd5e1" strokeWidth={4} />
      <path d={`M${x - 100} ${y + hang} H${x + 100} Q${x} ${y + hang + 56} ${x - 100} ${y + hang} Z`} fill={C.purple} />
      <foreignObject x={x - 45} y={y + hang - 92} width={90} height={90}>{icon as React.ReactElement}</foreignObject>
      <Txt x={x} y={y + hang + 100} size={32}>{label}</Txt>
    </g>
  );
  return (
    <svg width={SCREEN.iw} height={SCREEN.ih} viewBox={`0 0 ${SCREEN.iw} ${SCREEN.ih}`}>
      <rect x={cx - 10} y={cy} width={20} height={300} rx={8} fill="#cbd5e1" />
      <rect x={cx - 110} y={cy + 290} width={220} height={26} rx={12} fill="#94a3b8" />
      <g>
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#fff" strokeWidth={14} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={20} fill={C.teal} />
      </g>
      <Pan x={lx} y={ly} label="Inovasi" icon={<I.ChipIcon size={90} />} />
      <Pan x={rx} y={ry} label="Integritas" icon={<I.ShieldIcon size={90} check />} />
      <Txt x={cx} y={552} size={34} color={caption[1] as string}>{caption[0] as string}</Txt>
    </svg>
  );
};

/* ---------- bantuan umum ---------- */
export const Fade: React.FC<{ v: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ v, children, style }) => (
  <div style={{ position: "absolute", inset: 0, opacity: v, ...style }}>{children}</div>
);

export { mix, rnd, range, interpolate, CL };
