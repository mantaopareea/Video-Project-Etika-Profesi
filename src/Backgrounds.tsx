import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "./config";
import { rnd } from "./anim";

const Windows: React.FC<{ x: number; y: number; cols: number; rows: number; w: number; h: number; gx: number; gy: number; fill: string; lit: string }> = ({ x, y, cols, rows, w, h, gx, gy, fill, lit }) => (
  <g>
    {Array.from({ length: cols * rows }).map((_, i) => (
      <rect key={i} x={x + (i % cols) * (w + gx)} y={y + Math.floor(i / cols) * (h + gy)} width={w} height={h} rx={5} fill={rnd(i + 3) > 0.7 ? lit : fill} />
    ))}
  </g>
);

const Tree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-9} y={-10} width={18} height={80} rx={7} fill="#8b6b4a" />
    <circle cx={0} cy={-50} r={58} fill="#34b27b" />
    <circle cx={-40} cy={-18} r={40} fill="#2fa56f" />
    <circle cx={40} cy={-22} r={42} fill="#3cc48a" />
  </g>
);

const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 0 L34 0 L26 70 L-26 70 Z" fill={C.purple} />
    {[-50, -25, 0, 25, 50].map((a, i) => (
      <ellipse key={i} cx={a * 0.9} cy={-50 - (i % 2) * 22} rx={16} ry={52} fill={i % 2 ? "#34b27b" : "#2fa56f"} transform={`rotate(${a} ${a * 0.4} 0)`} />
    ))}
  </g>
);

/** Kampus modern pada siang hari */
export const CampusBg: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb0ff" />
            <stop offset="1" stopColor="#e6f4ff" />
          </linearGradient>
          <linearGradient id="cGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5ee0d2" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#cSky)" />
        <circle cx={1650} cy={170} r={72} fill="#fff4c2" opacity={0.95} />
        {[0, 1, 2].map((i) => {
          const cx = ((i * 760 + frame * 0.7) % 2400) - 300;
          return (
            <g key={i} transform={`translate(${cx} ${110 + i * 80})`} opacity={0.92}>
              <ellipse cx={0} cy={0} rx={110} ry={34} fill="#fff" />
              <ellipse cx={-60} cy={10} rx={60} ry={24} fill="#fff" />
              <ellipse cx={70} cy={12} rx={70} ry={26} fill="#fff" />
            </g>
          );
        })}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={i * 290 - 40} y={600 - rnd(i) * 140} width={230} height={400} fill="#c5d7f2" opacity={0.7} />
        ))}
        {/* gedung kiri */}
        <rect x={110} y={430} width={470} height={380} rx={12} fill="#f6f4ff" />
        <rect x={90} y={400} width={510} height={44} rx={10} fill={C.purple} />
        <Windows x={150} y={480} cols={5} rows={3} w={60} h={72} gx={26} gy={30} fill="#9ec5ff" lit="#fff3b0" />
        {/* gedung utama */}
        <rect x={900} y={290} width={700} height={520} rx={14} fill="#f8fbff" />
        <rect x={880} y={262} width={740} height={50} rx={12} fill={C.blue} />
        <text x={1250} y={297} fontSize={26} fontWeight={700} fill="#fff" textAnchor="middle" fontFamily="'Poppins','Segoe UI',Arial,sans-serif">Fakultas Teknologi Informasi</text>
        <rect x={930} y={340} width={640} height={230} rx={10} fill="url(#cGlass)" opacity={0.88} />
        <Windows x={950} y={356} cols={8} rows={3} w={60} h={58} gx={18} gy={16} fill="#ffffff55" lit="#ffffffaa" />
        <line x1={1560} y1={262} x2={1560} y2={170} stroke="#475569" strokeWidth={6} />
        <circle cx={1560} cy={166} r={9} fill={frame % 40 < 20 ? C.red : "#fca5a5"} />
        <Windows x={950} y={600} cols={3} rows={1} w={90} h={150} gx={30} gy={0} fill="#9ec5ff" lit="#cfe3ff" />
        {/* pintu & papan nama lab */}
        <rect x={1290} y={585} width={290} height={52} rx={12} fill={C.purple} />
        <text x={1435} y={622} fontSize={30} fontWeight={700} fill="#fff" textAnchor="middle" fontFamily="'Poppins','Segoe UI',Arial,sans-serif">Lab Komputer</text>
        <rect x={1370} y={650} width={130} height={160} rx={10} fill="#5ee0d2" opacity={0.85} />
        <line x1={1435} y1={650} x2={1435} y2={810} stroke="#fff" strokeWidth={4} />
        {/* tanah */}
        <rect y={800} width={1920} height={280} fill="#d7e4f3" />
        <path d="M0 880 H1920 V1000 H0 Z" fill="#eef4fb" />
        {Array.from({ length: 12 }).map((_, i) => (<rect key={i} x={i * 170 + 20} y={936} width={90} height={8} rx={4} fill="#d7e4f3" />))}
        <Tree x={40} y={800} s={1.1} />
        <Tree x={690} y={800} />
        <Tree x={800} y={810} s={0.8} />
        <Tree x={1760} y={800} s={1.2} />
      </svg>
    </AbsoluteFill>
  );
};

/** Laboratorium komputer */
export const LabBg: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="lWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf2ff" />
            <stop offset="1" stopColor="#cfe0ff" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#lWall)" />
        <rect y={760} width={1920} height={320} fill="#b8c7e6" />
        <rect y={750} width={1920} height={14} fill="#9fb2d9" />
        {[0, 1, 2, 3].map((i) => (<rect key={i} x={140 + i * 480} y={0} width={300} height={26} rx={10} fill="#fff" opacity={0.95} />))}
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={110 + i * 400} y={90} width={340} height={250} rx={14} fill="#8ec9f5" stroke="#fff" strokeWidth={10} />
            <line x1={280 + i * 400} y1={90} x2={280 + i * 400} y2={340} stroke="#fff" strokeWidth={8} />
            <circle cx={200 + i * 400} cy={160} r={30} fill="#fff7c9" />
          </g>
        ))}
        <rect x={1260} y={90} width={520} height={260} rx={14} fill="#fff" stroke={C.blue} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => (<rect key={i} x={1300 + i * 90} y={310 - (40 + rnd(i + 9) * 130)} width={56} height={40 + rnd(i + 9) * 130} rx={8} fill={[C.teal, C.blue, C.purple, C.lilac, C.sky][i]} />))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={60 + i * 310} y={560} width={250} height={14} rx={6} fill="#a88860" />
            <rect x={110 + i * 310} y={470} width={150} height={90} rx={9} fill="#1b2a4a" />
            <rect x={118 + i * 310} y={478} width={134} height={74} rx={5} fill={(frame + i * 11) % 90 < 70 ? "#1f4f8f" : "#2563b8"} />
            <rect x={130 + i * 310} y={490} width={60 + rnd(i) * 40} height={7} rx={3} fill={C.teal} />
            <rect x={130 + i * 310} y={506} width={80 + rnd(i + 4) * 30} height={7} rx={3} fill={C.lilac} />
            <rect x={130 + i * 310} y={522} width={50 + rnd(i + 7) * 50} height={7} rx={3} fill={C.sky} />
          </g>
        ))}
        <Plant x={1840} y={700} s={0.9} />
      </svg>
    </AbsoluteFill>
  );
};

/** Ruang diskusi modern */
export const RoomBg: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <defs>
        <linearGradient id="rWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efeaff" />
          <stop offset="1" stopColor="#dbe8ff" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#rWall)" />
      <rect y={780} width={1920} height={300} fill="#cdd6ee" />
      <rect y={770} width={1920} height={14} fill="#b5c1e2" />
      <rect x={300} y={0} width={1320} height={22} rx={10} fill="#fff" />
      <rect x={60} y={120} width={150} height={600} rx={14} fill="#e0d9ff" />
      {[0, 1, 2, 3].map((i) => (<rect key={i} x={76} y={140 + i * 140} width={118} height={110} rx={10} fill={[C.teal, C.blue, C.purple, C.sky][i]} opacity={0.55} />))}
      <rect x={1710} y={120} width={150} height={600} rx={14} fill="#e0d9ff" />
      {[0, 1, 2, 3].map((i) => (<rect key={i} x={1726} y={140 + i * 140} width={118} height={110} rx={10} fill={[C.sky, C.purple, C.teal, C.blue][i]} opacity={0.55} />))}
      <Plant x={250} y={720} />
      <Plant x={1670} y={720} />
    </svg>
  </AbsoluteFill>
);

/** Dunia digital futuristik */
export const DigitalBg: React.FC<{ glow?: number }> = ({ glow = 1 }) => {
  const frame = useCurrentFrame();
  const off = (frame * 0.012) % 1;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="dG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#070f2b" />
            <stop offset="0.6" stopColor="#1c1050" />
            <stop offset="1" stopColor="#35176f" />
          </linearGradient>
          <radialGradient id="dTeal"><stop offset="0" stopColor={C.teal} stopOpacity={0.45 * glow} /><stop offset="1" stopColor={C.teal} stopOpacity={0} /></radialGradient>
          <radialGradient id="dPurple"><stop offset="0" stopColor={C.purple} stopOpacity={0.5 * glow} /><stop offset="1" stopColor={C.purple} stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#dG)" />
        <circle cx={420} cy={300} r={520} fill="url(#dTeal)" />
        <circle cx={1500} cy={260} r={560} fill="url(#dPurple)" />
        {Array.from({ length: 13 }).map((_, k) => {
          const t = (k + off) / 13;
          return <line key={k} x1={0} x2={1920} y1={600 + t * t * 480} y2={600 + t * t * 480} stroke={C.sky} strokeOpacity={0.12 + t * 0.25} strokeWidth={2} />;
        })}
        {Array.from({ length: 17 }).map((_, i) => (
          <line key={i} x1={960} y1={600} x2={(i - 8) * 360 + 960} y2={1080} stroke={C.sky} strokeOpacity={0.18} strokeWidth={2} />
        ))}
        {Array.from({ length: 46 }).map((_, i) => (
          <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 600} r={1.5 + rnd(i + 99) * 3} fill={i % 3 ? C.sky : C.lilac} opacity={0.35 + 0.45 * Math.abs(Math.sin(frame * 0.05 + i))} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
