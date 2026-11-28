import React from "react";
import { C, FONT } from "../config";
import { ease, range, segOpacity, segP, useScene } from "../anim";
import type { SceneProps } from "../anim";
import { BalanceWidget, CompassWidget, DiscussionStage, MapWidget, Pill, SCREEN, Txt } from "../widgets";
import * as I from "../Icons";

const Layer: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) => (
  <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>
);

/* ============ 3. MORAL = KOMPAS, ETIKA = PETA, KESEIMBANGAN INOVASI ============ */
export const Concept: React.FC<SceneProps> = ({ segs }) => {
  const { frame, speaking } = useScene(segs);
  return (
    <DiscussionStage speaking={speaking}>
      <Layer o={segOpacity(frame, segs, 0)}><CompassWidget p={segP(frame, segs, 0)} frame={frame} /></Layer>
      <Layer o={segOpacity(frame, segs, 1)}><MapWidget p={segP(frame, segs, 1)} frame={frame} /></Layer>
      <Layer o={segOpacity(frame, segs, 2)}><BalanceWidget p={segP(frame, segs, 2)} frame={frame} /></Layer>
    </DiscussionStage>
  );
};

/* ---------- kartu profesi ---------- */
const ProCard: React.FC<{ kind: 0 | 1 | 2; v: number; frame: number; label: string; color: string }> = ({ kind, v, frame, label, color }) => (
  <div style={{ width: 410, height: 450, borderRadius: 32, background: "#fff", boxShadow: "0 14px 40px rgba(0,0,0,.35)", transform: `translateY(${(1 - v) * 60}px) scale(${0.85 + 0.15 * v})`, opacity: Math.min(1, v * 1.5), overflow: "hidden", position: "relative" }}>
    <div style={{ height: 14, background: color }} />
    <div style={{ position: "relative", height: 320 }}>
      <I.Person size={150} shirt={color} hijab={kind === 1 ? "#334155" : undefined} style={{ position: "absolute", left: 130, top: 20 }} />
      <svg width={410} height={320} viewBox="0 0 410 320" style={{ position: "absolute", left: 0, top: 0 }}>
        {kind === 0 && (
          <g>
            <rect x={80} y={170} width={250} height={110} rx={12} fill="#0f1b3a" />
            {[0, 1, 2, 3].map((i) => (<rect key={i} x={100 + (i % 2) * 14} y={186 + i * 22} width={(60 + i * 38) * Math.min(1, Math.max(0.2, (frame % 120) / 40 - i * 0.15))} height={9} rx={4} fill={[C.teal, C.lilac, C.sky, C.amber][i]} />))}
            <Txt x={300} y={150} size={44} color={C.blue}>{"</>"}</Txt>
          </g>
        )}
        {kind === 1 && (
          <g>
            <rect x={70} y={170} width={270} height={120} rx={12} fill="#0f1b3a" />
            <circle cx={150} cy={230} r={46} fill="none" stroke={C.green} strokeWidth={3} />
            <circle cx={150} cy={230} r={26} fill="none" stroke={C.green} strokeWidth={2} opacity={0.6} />
            <line x1={150} y1={230} x2={150 + 46 * Math.cos(frame * 0.12)} y2={230 + 46 * Math.sin(frame * 0.12)} stroke={C.green} strokeWidth={4} />
            <circle cx={176} cy={208} r={5} fill={C.red} opacity={0.5 + 0.5 * Math.sin(frame * 0.2)} />
            <g transform="translate(240 190)"><foreignObject width={80} height={80}><I.ShieldIcon size={72} color={C.teal} check /></foreignObject></g>
          </g>
        )}
        {kind === 2 && (
          <g>
            <rect x={70} y={160} width={270} height={130} rx={12} fill="#0f1b3a" />
            {[[110, 200], [200, 180], [290, 205], [160, 260], [250, 262]].map(([x, y], i, arr) => (
              <g key={i}>
                {arr.slice(i + 1).filter((_, j) => (i + j) % 2 === 0).map(([x2, y2], j) => (<line key={j} x1={x} y1={y} x2={x2} y2={y2} stroke={C.sky} strokeWidth={2} opacity={0.7} />))}
                <circle cx={x} cy={y} r={11 + Math.sin(frame * 0.1 + i) * 1.5} fill={[C.teal, C.purple, C.blue, C.amber, C.teal][i]} />
              </g>
            ))}
          </g>
        )}
        <rect x={0} y={288} width={410} height={10} rx={5} fill="#c9a77c" />
      </svg>
    </div>
    <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 31, color: C.ink, lineHeight: 1.2, padding: "0 14px" }}>{label}</div>
  </div>
);

const VALUES = [
  { t: "Kejujuran", s: "Menyampaikan informasi apa adanya", color: C.green, icon: <I.CheckIcon size={150} /> },
  { t: "Tanggung jawab", s: "Mengakui kesalahan", color: C.blue, icon: <I.ChecklistIcon size={150} /> },
  { t: "Kerahasiaan", s: "Menjaga data tetap aman", color: C.teal, icon: <I.LockIcon size={150} /> },
  { t: "Keadilan", s: "Perlakuan yang objektif", color: C.purple, icon: <I.ScaleIcon size={150} /> },
];

/* ============ 4. PROFESI TIK, NILAI INTI, KODE ETIK (ACM & IEEE) ============ */
export const Professions: React.FC<SceneProps> = ({ segs }) => {
  const { frame, speaking, pop } = useScene(segs);
  const p0 = segP(frame, segs, 0);
  const p1 = segP(frame, segs, 1);
  const p2 = segP(frame, segs, 2);
  const labels = ["Pengembang perangkat lunak", "Analis keamanan siber", "Arsitek jaringan"];
  return (
    <DiscussionStage speaking={speaking}>
      {/* narasi 1: tiga profesi */}
      <Layer o={segOpacity(frame, segs, 0)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 24, display: "flex", justifyContent: "center", gap: 28 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ marginTop: 6 }}>
              <ProCard kind={i as 0 | 1 | 2} v={pop(segs[0].start + 6 + i * 30)} frame={frame} label={labels[i]} color={[C.blue, C.teal, C.purple][i]} />
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center", opacity: ease(range(p0, 0.72, 0.85)) }}>
          <Pill text="Setiap profesi punya standar dan tanggung jawab kepada masyarakat" color={C.purple} size={27} />
        </div>
      </Layer>

      {/* narasi 2: empat nilai inti */}
      <Layer o={segOpacity(frame, segs, 1)}>
        <Txt2 text="Empat nilai inti profesionalisme" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", gap: 26 }}>
          {VALUES.map((v, i) => {
            const k = ease(range(p1, 0.08 + i * 0.22, 0.2 + i * 0.22));
            return (
              <div key={v.t} style={{ width: 300, height: 410, borderRadius: 30, background: "#fff", textAlign: "center", boxShadow: "0 12px 34px rgba(0,0,0,.35)", transform: `scale(${0.7 + 0.3 * k})`, opacity: k, borderTop: `14px solid ${v.color}` }}>
                <div style={{ marginTop: 34 }}>{v.icon}</div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.ink, marginTop: 14 }}>{v.t}</div>
                <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 24, color: "#475569", marginTop: 8, padding: "0 18px", lineHeight: 1.25 }}>{v.s}</div>
              </div>
            );
          })}
        </div>
      </Layer>

      {/* narasi 3: kode etik ACM & IEEE */}
      <Layer o={segOpacity(frame, segs, 2)}>
        <Txt2 text="Kode etik profesi" />
        <div style={{ position: "absolute", left: 120, top: 130, width: 440, textAlign: "center", opacity: ease(range(p2, 0.04, 0.2)), transform: `scale(${0.8 + 0.2 * ease(range(p2, 0.04, 0.2))})` }}>
          <I.BookIcon size={300} />
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: "#fff", marginTop: 6 }}>Kode Etik Profesional</div>
        </div>
        {["ACM", "IEEE"].map((n, i) => {
          const k = ease(range(p2, 0.28 + i * 0.2, 0.42 + i * 0.2));
          return (
            <div key={n} style={{ position: "absolute", left: 650 + i * 330, top: 150, width: 290, height: 210, borderRadius: 30, background: i ? C.teal : C.blue, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 84, letterSpacing: 2, boxShadow: "0 12px 34px rgba(0,0,0,.4)", transform: `scale(${0.7 + 0.3 * k})`, opacity: k }}>
              {n}
            </div>
          );
        })}
        {["Keputusan secara bertanggung jawab", "Menjaga kepercayaan masyarakat"].map((t, i) => {
          const k = ease(range(p2, 0.62 + i * 0.14, 0.76 + i * 0.14));
          return (
            <div key={t} style={{ position: "absolute", left: 650, top: 400 + i * 84, display: "flex", alignItems: "center", gap: 18, opacity: k, transform: `translateX(${(1 - k) * 40}px)` }}>
              <I.CheckIcon size={58} />
              <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 35, color: "#fff" }}>{t}</span>
            </div>
          );
        })}
      </Layer>
    </DiscussionStage>
  );
};

const Txt2: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 46, color: "#fff" }}>{text}</div>
);

export { SCREEN };
