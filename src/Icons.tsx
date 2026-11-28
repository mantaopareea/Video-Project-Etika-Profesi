import React from "react";
import { C } from "./config";

type IP = { size?: number; color?: string; style?: React.CSSProperties };

const Svg: React.FC<{ size: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ size, style, children }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    {children}
  </svg>
);

export const CheckIcon: React.FC<IP> = ({ size = 100, color = C.green, style }) => (
  <Svg size={size} style={style}>
    <circle cx={50} cy={50} r={44} fill={color} />
    <path d="M27 52 L44 68 L73 34" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ChecklistIcon: React.FC<IP> = ({ size = 100, color = C.blue, style }) => (
  <Svg size={size} style={style}>
    <rect x={20} y={14} width={60} height={78} rx={9} fill="#fff" stroke={color} strokeWidth={5} />
    <rect x={36} y={8} width={28} height={15} rx={5} fill={color} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <path d={`M28 ${42 + i * 18} l5 5 l9 -10`} stroke={C.green} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={48} y={39 + i * 18} width={26} height={6} rx={3} fill="#cbd5e1" />
      </g>
    ))}
  </Svg>
);

export const LockIcon: React.FC<IP & { open?: boolean }> = ({ size = 100, color = C.teal, open = false, style }) => (
  <Svg size={size} style={style}>
    <path d={open ? "M34 46 V30 a16 16 0 0 1 30 -7" : "M34 46 V32 a16 16 0 0 1 32 0 V46"} stroke="#334155" strokeWidth={9} fill="none" strokeLinecap="round" />
    <rect x={22} y={44} width={56} height={44} rx={10} fill={color} />
    <circle cx={50} cy={62} r={6.5} fill="#fff" />
    <rect x={46.5} y={62} width={7} height={15} rx={3.5} fill="#fff" />
  </Svg>
);

export const ShieldIcon: React.FC<IP & { check?: boolean }> = ({ size = 100, color = C.blue, check = false, style }) => (
  <Svg size={size} style={style}>
    <path d="M50 6 L88 20 V50 C88 74 70 88 50 95 C30 88 12 74 12 50 V20 Z" fill={color} />
    <path d="M50 14 L80 25 V50 C80 69 66 80 50 86 Z" fill="#fff" opacity={0.16} />
    {check ? <path d="M32 50 L45 63 L69 37" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
  </Svg>
);

export const ScaleIcon: React.FC<IP> = ({ size = 100, color = C.purple, style }) => (
  <Svg size={size} style={style}>
    <rect x={46} y={16} width={8} height={66} rx={3} fill={color} />
    <rect x={28} y={80} width={44} height={9} rx={4} fill={color} />
    <rect x={12} y={20} width={76} height={7} rx={3.5} fill={color} />
    <path d="M20 26 L8 56 M20 26 L32 56 M80 26 L68 56 M80 26 L92 56" stroke={color} strokeWidth={3} fill="none" />
    <path d="M5 56 H35 Q20 76 5 56 Z" fill={color} />
    <path d="M65 56 H95 Q80 76 65 56 Z" fill={color} />
  </Svg>
);

export const WarningIcon: React.FC<IP> = ({ size = 100, color = C.red, style }) => (
  <Svg size={size} style={style}>
    <path d="M50 8 L94 86 H6 Z" fill={color} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
    <rect x={46} y={34} width={8} height={30} rx={4} fill="#fff" />
    <circle cx={50} cy={75} r={5} fill="#fff" />
  </Svg>
);

export const ChipIcon: React.FC<IP> = ({ size = 100, color = C.blue, style }) => (
  <Svg size={size} style={style}>
    {[34, 50, 66].map((v) => (
      <g key={v} stroke={color} strokeWidth={5} strokeLinecap="round">
        <line x1={v} y1={10} x2={v} y2={26} />
        <line x1={v} y1={74} x2={v} y2={90} />
        <line x1={10} y1={v} x2={26} y2={v} />
        <line x1={74} y1={v} x2={90} y2={v} />
      </g>
    ))}
    <rect x={24} y={24} width={52} height={52} rx={9} fill={color} />
    <rect x={37} y={37} width={26} height={26} rx={5} fill="#fff" opacity={0.92} />
  </Svg>
);

export const GrowthIcon: React.FC<IP> = ({ size = 100, color = C.teal, style }) => (
  <Svg size={size} style={style}>
    <rect x={14} y={62} width={16} height={26} rx={4} fill={color} />
    <rect x={40} y={46} width={16} height={42} rx={4} fill={color} />
    <rect x={66} y={28} width={16} height={60} rx={4} fill={color} />
    <path d="M12 44 L36 28 L52 34 L84 10" stroke={C.purple} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M68 10 H85 V27" stroke={C.purple} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const DocCopyIcon: React.FC<IP> = ({ size = 100, color = C.blue, style }) => (
  <Svg size={size} style={style}>
    <rect x={28} y={8} width={52} height={68} rx={7} fill="#cbd5e1" />
    <rect x={14} y={22} width={52} height={68} rx={7} fill="#fff" stroke={color} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={24} y={36 + i * 12} width={i % 2 ? 24 : 32} height={6} rx={3} fill={color} opacity={0.55} />
    ))}
  </Svg>
);

export const DatabaseIcon: React.FC<IP> = ({ size = 100, color = C.blue, style }) => (
  <Svg size={size} style={style}>
    <rect x={16} y={20} width={68} height={60} fill={color} />
    <ellipse cx={50} cy={80} rx={34} ry={12} fill={color} />
    <ellipse cx={50} cy={20} rx={34} ry={12} fill="#fff" opacity={0.85} />
    <path d="M16 40 Q50 58 84 40 M16 58 Q50 76 84 58" stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} />
  </Svg>
);

export const RobotIcon: React.FC<IP> = ({ size = 100, color = C.purple, style }) => (
  <Svg size={size} style={style}>
    <line x1={50} y1={6} x2={50} y2={20} stroke={color} strokeWidth={4} />
    <circle cx={50} cy={6} r={5} fill={C.teal} />
    <rect x={20} y={20} width={60} height={42} rx={14} fill={color} />
    <circle cx={37} cy={40} r={8} fill="#fff" />
    <circle cx={63} cy={40} r={8} fill="#fff" />
    <circle cx={37} cy={40} r={4} fill={C.teal} />
    <circle cx={63} cy={40} r={4} fill={C.teal} />
    <rect x={40} y={52} width={20} height={5} rx={2.5} fill="#fff" opacity={0.8} />
    <rect x={10} y={32} width={8} height={18} rx={4} fill={C.lilac} />
    <rect x={82} y={32} width={8} height={18} rx={4} fill={C.lilac} />
    <rect x={30} y={66} width={40} height={28} rx={9} fill={C.blue} />
  </Svg>
);

export const BookIcon: React.FC<IP> = ({ size = 100, color = C.blue, style }) => (
  <Svg size={size} style={style}>
    <path d="M8 20 Q30 12 50 24 Q70 12 92 20 V80 Q70 72 50 84 Q30 72 8 80 Z" fill="#fff" stroke={color} strokeWidth={4} strokeLinejoin="round" />
    <line x1={50} y1={24} x2={50} y2={84} stroke={color} strokeWidth={3} />
    {[0, 1, 2].map((i) => (
      <g key={i} opacity={0.5}>
        <rect x={16} y={34 + i * 11} width={26} height={4} rx={2} fill={color} />
        <rect x={58} y={34 + i * 11} width={26} height={4} rx={2} fill={color} />
      </g>
    ))}
  </Svg>
);

export const LegalDocIcon: React.FC<IP> = ({ size = 100, color = C.navy, style }) => (
  <Svg size={size} style={style}>
    <rect x={18} y={8} width={60} height={82} rx={8} fill="#fff" stroke={color} strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={28} y={22 + i * 11} width={i === 3 ? 22 : 40} height={5} rx={2.5} fill={color} opacity={0.5} />
    ))}
    <circle cx={64} cy={72} r={13} fill={C.red} />
    <circle cx={64} cy={72} r={7} fill="none" stroke="#fff" strokeWidth={2.5} />
  </Svg>
);

export const CoinDownIcon: React.FC<IP> = ({ size = 100, style }) => (
  <Svg size={size} style={style}>
    <circle cx={44} cy={44} r={34} fill={C.amber} stroke="#b45309" strokeWidth={4} />
    <circle cx={44} cy={44} r={24} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} />
    <text x={44} y={55} fontSize={30} fontWeight={800} textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif">Rp</text>
    <path d="M78 52 V88 M64 76 L78 90 L92 76" stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const BellIcon: React.FC<IP> = ({ size = 100, color = C.amber, style }) => (
  <Svg size={size} style={style}>
    <path d="M50 10 C32 10 24 24 24 42 V58 L14 72 H86 L76 58 V42 C76 24 68 10 50 10 Z" fill={color} />
    <circle cx={50} cy={82} r={9} fill="#b45309" />
  </Svg>
);

export const FlagIcon: React.FC<IP> = ({ size = 100, color = C.red, style }) => (
  <Svg size={size} style={style}>
    <rect x={22} y={10} width={7} height={82} rx={3} fill="#475569" />
    <path d="M29 14 H84 L70 34 L84 54 H29 Z" fill={color} />
  </Svg>
);

export const BulbIcon: React.FC<IP> = ({ size = 100, color = C.amber, style }) => (
  <Svg size={size} style={style}>
    <path d="M50 8 C30 8 20 24 24 40 C26 50 34 54 36 64 H64 C66 54 74 50 76 40 C80 24 70 8 50 8 Z" fill={color} />
    <rect x={36} y={68} width={28} height={8} rx={4} fill="#94a3b8" />
    <rect x={40} y={80} width={20} height={8} rx={4} fill="#64748b" />
    <path d="M42 36 Q50 28 58 36" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
  </Svg>
);

export const HeartBrokenIcon: React.FC<IP> = ({ size = 100, color = C.red, style }) => (
  <Svg size={size} style={style}>
    <path d="M50 88 C10 58 8 28 28 20 C40 15 48 22 50 30 C52 22 60 15 72 20 C92 28 90 58 50 88 Z" fill={color} />
    <path d="M52 22 L44 44 L56 54 L46 76" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const EnvelopeWarnIcon: React.FC<IP> = ({ size = 100, color = C.amber, style }) => (
  <Svg size={size} style={style}>
    <rect x={8} y={22} width={78} height={56} rx={9} fill="#fff" stroke={color} strokeWidth={5} />
    <path d="M10 26 L47 54 L84 26" stroke={color} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <path d="M78 46 L96 80 H60 Z" fill={C.red} stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
    <rect x={76.5} y={55} width={3} height={13} rx={1.5} fill="#fff" />
    <circle cx={78} cy={73} r={2.2} fill="#fff" />
  </Svg>
);

export const PersonIcon: React.FC<IP> = ({ size = 100, color = C.blue, style }) => (
  <Svg size={size} style={style}>
    <circle cx={50} cy={30} r={18} fill={color} />
    <path d="M14 92 Q14 54 50 54 Q86 54 86 92 Z" fill={color} />
  </Svg>
);

export const WifiIcon: React.FC<IP> = ({ size = 100, color = C.teal, style }) => (
  <Svg size={size} style={style}>
    <path d="M10 38 Q50 4 90 38 M24 54 Q50 32 76 54 M38 70 Q50 60 62 70" stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={50} cy={84} r={6} fill={color} />
  </Svg>
);

/** Orang generik (bukan tokoh utama): pekerja, mahasiswa lain, dan warga terdampak */
export const Person: React.FC<{
  size?: number;
  shirt?: string;
  hair?: string;
  skin?: string;
  hijab?: string;
  mood?: "happy" | "sad";
  style?: React.CSSProperties;
}> = ({ size = 120, shirt = "#6aa5ff", hair = "#2b2b3a", skin = "#f0c8a0", hijab, mood = "happy", style }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={style}>
    <path d="M10 120 Q10 74 50 74 Q90 74 90 120 Z" fill={shirt} />
    {hijab ? <path d="M14 120 Q12 70 24 50 Q28 12 50 10 Q72 12 76 50 Q88 70 86 120 Z" fill={hijab} /> : null}
    <circle cx={50} cy={44} r={23} fill={skin} />
    {hijab ? (
      <path d="M26 42 Q28 18 50 18 Q72 18 74 42 Q64 28 50 28 Q36 28 26 42 Z" fill={hijab} />
    ) : (
      <path d="M26 40 Q26 16 50 16 Q74 16 74 40 Q62 26 50 28 Q38 26 26 40 Z" fill={hair} />
    )}
    <circle cx={42} cy={46} r={2.6} fill="#2a1b17" />
    <circle cx={58} cy={46} r={2.6} fill="#2a1b17" />
    <path d={mood === "happy" ? "M42 56 Q50 63 58 56" : "M42 61 Q50 54 58 61"} stroke="#7a3b3b" strokeWidth={2.6} fill="none" strokeLinecap="round" />
  </svg>
);
