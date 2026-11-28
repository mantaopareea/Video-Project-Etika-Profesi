import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, FONT, GROUP_NAME } from "../config";
import { CL, ease, range, segOpacity, segP, useScene } from "../anim";
import type { SceneProps } from "../anim";
import { CampusBg, DigitalBg } from "../Backgrounds";
import { Character, NameTag } from "../Characters";
import type { Speaker } from "../timeline";
import { Pill, Txt } from "../widgets";
import * as I from "../Icons";

const FO: React.FC<{ x: number; y: number; size: number; children: React.ReactNode }> = ({ x, y, size, children }) => (
  <foreignObject x={x} y={y} width={size} height={size}>{children}</foreignObject>
);
const Card: React.FC<{ left: number; top: number; w: number; h: number; k: number; children: React.ReactNode; accent?: string }> = ({ left, top, w, h, k, children, accent = C.teal }) => (
  <div style={{ position: "absolute", left, top, width: w, height: h, borderRadius: 34, background: "rgba(255,255,255,.1)", border: `3px solid ${accent}`, boxShadow: `0 0 50px ${accent}66`, backdropFilter: "blur(6px)", opacity: k, transform: `translateY(${(1 - k) * 70}px) scale(${0.9 + 0.1 * k})`, overflow: "hidden" }}>{children}</div>
);
const ORDER: Speaker[] = ["syifa", "talitha", "nadya"];

/* ============ 8. KONSEKUENSI + TANTANGAN MASA DEPAN ============ */
export const Future: React.FC<SceneProps> = ({ segs }) => {
  const { frame } = useScene(segs);
  const p0 = segP(frame, segs, 0);
  const p1 = segP(frame, segs, 1);
  const t1 = segs[1].start;
  const camera = ease(range(frame, t1 - 24, t1 + 30)); // kamera masuk ke dunia digital
  const rep = interpolate(p0, [0.08, 0.7], [0.92, 0.08], CL);
  const bgScale = 1 + camera * 0.18;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${bgScale})` }}><DigitalBg /></AbsoluteFill>

      {/* a) konsekuensi pelanggaran */}
      <AbsoluteFill style={{ opacity: 1 - camera, transform: `scale(${1 + camera * 0.6})`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 46, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: "#fff" }}>Konsekuensi pelanggaran etika</div>
        {/* tokoh yang kehilangan reputasi */}
        <div style={{ position: "absolute", left: 140, top: 190, width: 640, height: 760, borderRadius: 40, background: "rgba(255,255,255,.1)", border: `3px solid ${C.red}` }}>
          <div style={{ textAlign: "center", marginTop: 30, position: "relative", height: 340 }}>
            <I.Person size={240} mood="sad" shirt="#94a3b8" style={{ filter: "grayscale(.4)" }} />
            <div style={{ position: "absolute", left: 392, top: 20, transform: `rotate(${Math.sin(frame * 0.2) * 5}deg)`, opacity: ease(range(p0, 0.45, 0.6)) }}><I.WarningIcon size={110} /></div>
          </div>
          <div style={{ padding: "0 56px" }}>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 38, color: "#fff", marginBottom: 14 }}>Reputasi</div>
            <div style={{ height: 52, borderRadius: 26, background: "rgba(255,255,255,.2)", overflow: "hidden" }}>
              <div style={{ width: `${rep * 100}%`, height: "100%", borderRadius: 26, background: rep > 0.5 ? C.green : rep > 0.25 ? C.amber : C.red }} />
            </div>
            <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 30, color: C.lilac, marginTop: 20 }}>Kepercayaan pengguna rusak dalam jangka panjang</div>
          </div>
        </div>
        {[
          { t: "Teguran", s: "Peringatan resmi", icon: <I.EnvelopeWarnIcon size={130} /> },
          { t: "Sanksi hukum", s: "Pidana dan ganti rugi", icon: <I.LegalDocIcon size={130} /> },
          { t: "Kerugian finansial", s: "Biaya dan denda membengkak", icon: <I.CoinDownIcon size={130} /> },
        ].map((it, i) => {
          const k = ease(range(p0, 0.2 + i * 0.2, 0.34 + i * 0.2));
          return (
            <div key={it.t} style={{ position: "absolute", left: 900, top: 200 + i * 250, width: 880, height: 214, borderRadius: 34, background: "#fff", display: "flex", alignItems: "center", gap: 36, padding: "0 44px", boxSizing: "border-box", borderLeft: `18px solid ${C.red}`, boxShadow: "0 14px 40px rgba(0,0,0,.4)", opacity: k, transform: `translateX(${(1 - k) * 120}px)` }}>
              {it.icon}
              <div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.ink }}>{it.t}</div>
                <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 32, color: "#475569" }}>{it.s}</div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>

      {/* b) dunia digital futuristik: AI, IoT, keamanan siber */}
      <AbsoluteFill style={{ opacity: camera, transform: `scale(${0.8 + 0.2 * camera})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: "#fff" }}>Tantangan etika di masa depan</div>

        {/* AI */}
        <Card left={70} top={150} w={540} h={800} k={ease(range(p1, 0.06, 0.2))} accent={C.purple}>
          <div style={{ textAlign: "center", marginTop: 26 }}><Pill text="Kecerdasan Buatan" color={C.purple} size={34} /></div>
          <svg width={540} height={640} viewBox="0 0 540 640" style={{ position: "absolute", left: 0, top: 120 }}>
            {[0, 1, 2, 3].map((k) => {
              const t = (frame * 0.02 + k / 4) % 1;
              return <rect key={k} x={40 + t * 150} y={120 + (k % 2) * 40} width={36} height={10} rx={5} fill={[C.teal, C.sky, C.lilac, C.amber][k]} opacity={1 - t * 0.5} />;
            })}
            <FO x={190} y={50} size={200}><I.RobotIcon size={200} /></FO>
            <circle cx={290} cy={150} r={130 + Math.sin(frame * 0.1) * 6} fill="none" stroke={C.purple} strokeWidth={3} strokeDasharray="10 12" opacity={0.7} />
            {/* timbangan miring = bias */}
            <g transform="translate(270 470) rotate(-10)">
              <line x1={-140} y1={0} x2={140} y2={0} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
              <circle cx={0} cy={0} r={14} fill={C.teal} />
              <circle cx={-140} cy={50} r={44} fill={C.blue} />
              <circle cx={140} cy={-30} r={22} fill="#f472b6" />
            </g>
            <FO x={400} y={380} size={90}><I.WarningIcon size={90} /></FO>
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 28, textAlign: "center" }}><Pill text="Bias algoritma" color={C.red} size={32} /></div>
        </Card>

        {/* IoT */}
        <Card left={690} top={150} w={540} h={800} k={ease(range(p1, 0.36, 0.5))} accent={C.teal}>
          <div style={{ textAlign: "center", marginTop: 26 }}><Pill text="Internet of Things" color={C.tealDark} size={34} /></div>
          <svg width={540} height={640} viewBox="0 0 540 640" style={{ position: "absolute", left: 0, top: 120 }}>
            {[[270, 120], [110, 230], [430, 230], [160, 400], [380, 400]].map(([x, y], i) => (
              <g key={i}>
                <line x1={270} y1={290} x2={x} y2={y} stroke={C.sky} strokeWidth={4} strokeDasharray="8 8" strokeDashoffset={-frame * 1.5} />
                <rect x={x - 46} y={y - 46} width={92} height={92} rx={22} fill="#fff" />
                {i === 0 && <circle cx={x} cy={y} r={26} fill="none" stroke={C.blue} strokeWidth={8} />}
                {i === 1 && <rect x={x - 26} y={y - 18} width={52} height={36} rx={6} fill={C.purple} />}
                {i === 2 && <path d={`M${x - 24} ${y + 20} L${x} ${y - 24} L${x + 24} ${y + 20} Z`} fill={C.amber} />}
                {i === 3 && <circle cx={x} cy={y} r={20} fill={C.teal} />}
                {i === 4 && <rect x={x - 18} y={y - 26} width={36} height={52} rx={8} fill={C.blue} />}
              </g>
            ))}
            <circle cx={270} cy={290} r={58} fill={C.teal} />
            <FO x={230} y={250} size={80}><I.WifiIcon size={80} color="#fff" /></FO>
            <FO x={420} y={440} size={96}><I.LockIcon size={96} open color={C.red} style={{ opacity: 0.7 + 0.3 * Math.sin(frame * 0.25) }} /></FO>
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 28, textAlign: "center" }}><Pill text="Kebocoran privasi" color={C.red} size={32} /></div>
        </Card>

        {/* Keamanan siber */}
        <Card left={1310} top={150} w={540} h={800} k={ease(range(p1, 0.66, 0.8))} accent={C.blue}>
          <div style={{ textAlign: "center", marginTop: 26 }}><Pill text="Keamanan Siber" color={C.blue} size={34} /></div>
          <svg width={540} height={640} viewBox="0 0 540 640" style={{ position: "absolute", left: 0, top: 120 }}>
            {[[110, 150], [430, 150], [110, 440], [430, 440]].map(([x, y], i) => (
              <g key={i}>
                <line x1={270} y1={300} x2={x} y2={y} stroke={C.sky} strokeWidth={3} opacity={0.7} />
                <circle cx={x} cy={y} r={26} fill={C.teal} />
              </g>
            ))}
            <FO x={190} y={220} size={160}><I.ShieldIcon size={160} check /></FO>
            {[0, 1, 2].map((k) => {
              const t = (frame * 0.03 + k / 3) % 1;
              const ang = [-0.5, 0.2, 0.9][k];
              const sx = 270 + Math.cos(ang) * 330;
              const sy = 300 - Math.sin(ang) * 260;
              return (
                <g key={k} opacity={1 - range(t, 0.85, 1)}>
                  <line x1={sx} y1={sy} x2={sx + (270 + Math.cos(ang) * 90 - sx) * t} y2={sy + (300 - Math.sin(ang) * 70 - sy) * t} stroke={C.red} strokeWidth={8} strokeLinecap="round" />
                  <circle cx={sx + (270 + Math.cos(ang) * 90 - sx) * t} cy={sy + (300 - Math.sin(ang) * 70 - sy) * t} r={12} fill={C.red} />
                </g>
              );
            })}
            <FO x={410} y={20} size={90}><I.WarningIcon size={90} /></FO>
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 28, textAlign: "center" }}><Pill text="Serangan siber" color={C.red} size={32} /></div>
        </Card>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============ 9. PENUTUP: tiga simbol ============ */
const win = (v: number, a: number, b: number) => range(v, a, a + 0.1) * (1 - range(v, b - 0.1, b));

export const Closing: React.FC<SceneProps> = ({ segs }) => {
  const { frame, speaking } = useScene(segs);
  const p0 = segP(frame, segs, 0);
  const p1 = segP(frame, segs, 1);
  const all = range(p1, 0.82, 0.96);
  const sym = [
    { x: 330, op: Math.max(win(p0, 0, 0.5), all), label: "Kemampuan teknis", color: C.blue, icon: <I.ChipIcon size={210} /> },
    { x: 960, op: Math.max(win(p0, 0.5, 1.02), all), label: "Integritas", color: C.teal, icon: <I.ShieldIcon size={210} check color={C.teal} /> },
    { x: 1590, op: Math.max(win(p1, 0, 0.88), all), label: "Komitmen berkelanjutan", color: C.purple, icon: <I.GrowthIcon size={210} /> },
  ];
  const xs = [660, 960, 1260];

  return (
    <AbsoluteFill>
      <CampusBg />
      <AbsoluteFill style={{ opacity: 0.88, WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 50%, transparent 88%)", maskImage: "linear-gradient(to bottom, #000 0%, #000 50%, transparent 88%)" }}>
        <DigitalBg />
      </AbsoluteFill>
      {sym.map((s, i) => (
        <div key={i} style={{ position: "absolute", left: s.x - 170, top: i === 1 ? 150 : 250, width: 340, textAlign: "center", opacity: s.op, transform: `translateY(${(1 - s.op) * 40}px) scale(${0.85 + 0.15 * s.op})` }}>
          <div style={{ width: 280, height: 280, margin: "0 auto", borderRadius: 140, background: `radial-gradient(circle, ${s.color}aa 0%, ${s.color}00 70%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.icon}</div>
          <Pill text={s.label} color={s.color} size={30} />
        </div>
      ))}
      {ORDER.map((s, i) => (
        <Character key={s} who={s} x={xs[i]} y={1040} scale={1.2} pose="stand" mood="happy" talking={speaking === s} phase={i * 21} />
      ))}
    </AbsoluteFill>
  );
};

/* ============ 10. KARTU PENUTUP ============ */
export const EndCard: React.FC<SceneProps> = () => {
  const { pop } = useScene([]);
  const t1 = pop(6);
  const t2 = pop(30);
  const t3 = pop(52);
  return (
    <AbsoluteFill>
      <DigitalBg />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: FONT, color: "#fff", transform: `scale(${0.8 + 0.2 * t1})`, opacity: Math.min(1, t1 * 1.5) }}>
        <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.15 }}>Profesionalisme TIK:</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.2, background: `linear-gradient(90deg, ${C.sky}, ${C.lilac}, ${C.teal})`, WebkitBackgroundClip: "text", color: "transparent", display: "inline-block" }}>Keahlian, Integritas, dan Tanggung Jawab</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", opacity: Math.min(1, t2 * 1.5), transform: `translateY(${(1 - t2) * 30}px)` }}>
        <Pill text={GROUP_NAME} color={C.purple} size={54} style={{ padding: "12px 56px" }} />
      </div>
      {ORDER.map((s, i) => (
        <div key={s} style={{ opacity: Math.min(1, t3 * 1.5) }}>
          <Character who={s} x={760 + i * 200} y={1000} scale={0.62} pose="stand" mood="happy" phase={i * 15} />
          <NameTag who={s} x={760 + i * 200} y={1012} size={24} />
        </div>
      ))}
    </AbsoluteFill>
  );
};
