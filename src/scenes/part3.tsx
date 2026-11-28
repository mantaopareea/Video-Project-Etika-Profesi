import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, FONT } from "../config";
import { CL, ease, range, segOpacity, segP, useScene } from "../anim";
import type { SceneProps } from "../anim";
import { DiscussionStage, Pill, SCREEN, Txt, CodeWin } from "../widgets";
import * as I from "../Icons";

const Layer: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) => (
  <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>
);
const FO: React.FC<{ x: number; y: number; size: number; children: React.ReactNode }> = ({ x, y, size, children }) => (
  <foreignObject x={x} y={y} width={size} height={size}>{children}</foreignObject>
);
const Title: React.FC<{ text: string; color?: string }> = ({ text, color = "#fff" }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 44, color }}>{text}</div>
);
const SVGBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={SCREEN.iw} height={SCREEN.ih} viewBox={`0 0 ${SCREEN.iw} ${SCREEN.ih}`} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>
);

/* ---------- visual kebocoran data (dipakai 2 narasi) ---------- */
const LeakGroup: React.FC<{ cx: number; cy: number; leak: number; frame: number; s?: number }> = ({ cx, cy, leak, frame, s = 1 }) => (
  <g transform={`translate(${cx} ${cy}) scale(${s})`}>
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2 + 0.4;
      const dist = leak * (170 + (i % 4) * 60) + (leak > 0.3 ? Math.sin(frame * 0.1 + i) * 7 : 0);
      const x = Math.cos(a) * dist;
      const y = Math.sin(a) * dist * 0.75;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(i) * 14 * leak})`} opacity={Math.min(1, leak * 3)}>
          <rect x={-40} y={-25} width={80} height={50} rx={10} fill="#fff" stroke={C.red} strokeWidth={3} />
          <circle cx={-18} cy={-4} r={9} fill={C.blue} />
          <rect x={-3} y={-12} width={32} height={7} rx={3} fill="#94a3b8" />
          <rect x={-3} y={2} width={22} height={7} rx={3} fill="#cbd5e1" />
        </g>
      );
    })}
    <FO x={-95} y={-95} size={190}><I.DatabaseIcon size={190} color={leak > 0.1 ? "#64748b" : C.blue} /></FO>
    <g opacity={range(leak, 0.1, 0.4)}>
      <FO x={-170} y={-130} size={90}><I.LockIcon size={90} open color={C.red} /></FO>
      <FO x={80} y={-150} size={100}><I.WarningIcon size={100} style={{ opacity: 0.6 + 0.4 * Math.sin(frame * 0.3) }} /></FO>
    </g>
  </g>
);

const BARS_A = [140, 220, 180, 260, 200];
const BARS_B = [250, 120, 290, 110, 300];

/* ============ 5. PELANGGARAN ETIKA ============ */
export const Violations: React.FC<SceneProps> = ({ segs }) => {
  const { frame, idx, p, speaking } = useScene(segs);
  const worried = idx >= 2 || (idx === 1 && p > 0.5);
  const mood = worried ? "worried" : "neutral";
  const p0 = segP(frame, segs, 0);
  const p1 = segP(frame, segs, 1);
  const p2 = segP(frame, segs, 2);
  const a = 1 - range(p1, 0.42, 0.56);
  const m = ease(range(p1, 0.16, 0.4));
  const leak = ease(range(p1, 0.62, 0.95));
  const l2 = ease(range(p2, 0, 0.3));

  return (
    <DiscussionStage speaking={speaking} moods={{ syifa: mood, talitha: mood, nadya: mood }} tint={worried ? "rgba(239,68,68,.10)" : undefined} glow={C.red}>
      {/* a) plagiarisme */}
      <Layer o={segOpacity(frame, segs, 0)}>
        <Title text="Plagiarisme" />
        <SVGBox>
          <CodeWin x={70} y={110} w={520} h={340} reveal={1} title="karya orang lain" tint={C.teal} />
          <CodeWin x={790} y={110} w={520} h={340} reveal={range(p0, 0.15, 0.75)} title="salinan" tint={C.red} />
          {[0, 1, 2, 3, 4].map((k) => {
            const t = (frame * 0.025 + k / 5) % 1;
            return <rect key={k} x={600 + t * 170} y={160 + (k % 3) * 70} width={50} height={10} rx={5} fill={[C.teal, C.lilac, C.sky, C.amber, C.teal][k]} opacity={range(p0, 0.1, 0.2) * (1 - range(p0, 0.8, 0.9))} />;
          })}
          <FO x={640} y={220} size={110}><I.DocCopyIcon size={110} /></FO>
          <g transform="translate(1050 420) rotate(-8)" opacity={ease(range(p0, 0.6, 0.78))}>
            <rect x={-150} y={-34} width={300} height={68} rx={12} fill="none" stroke={C.red} strokeWidth={6} />
            <Txt x={0} y={14} size={36} color={C.red}>Tanpa atribusi</Txt>
          </g>
          <g opacity={ease(range(p0, 0.62, 0.8))}><FO x={1230} y={60} size={90}><I.WarningIcon size={90} /></FO></g>
          <Txt x={330} y={500} size={30} color={C.lilac}>Sumber asli</Txt>
          <Txt x={1050} y={500} size={30} color={C.lilac}>Disalin tanpa sumber</Txt>
        </SVGBox>
      </Layer>

      {/* b) manipulasi data, lalu kebocoran */}
      <Layer o={segOpacity(frame, segs, 1)}>
        <Layer o={a}>
          <Title text="Manipulasi data" />
          <SVGBox>
            <rect x={300} y={110} width={780} height={400} rx={22} fill="#0f1b3a" stroke={C.sky} strokeWidth={4} />
            <line x1={350} y1={470} x2={1040} y2={470} stroke={C.sky} strokeWidth={3} />
            <Txt x={690} y={104} size={26} color={C.sky}>Data pengujian</Txt>
            {BARS_A.map((h0, i) => {
              const h = h0 + (BARS_B[i] - h0) * m;
              const col = m > 0.5 ? C.red : C.teal;
              return <rect key={i} x={380 + i * 130} y={470 - h} width={80} height={h} rx={10} fill={col} />;
            })}
            {BARS_A.map((h0, i) => (<line key={`g${i}`} x1={380 + i * 130} x2={460 + i * 130} y1={470 - h0} y2={470 - h0} stroke="#fff" strokeWidth={3} strokeDasharray="6 6" opacity={m * 0.8} />))}
            <g transform={`translate(${380 + m * 4 * 130 + 40} ${470 - (BARS_A[0] + (BARS_B[0] - BARS_A[0]) * m) - 40})`} opacity={range(p1, 0.12, 0.2)}>
              <path d="M0 0 L0 46 L12 36 L22 58 L32 53 L22 32 L38 32 Z" fill="#fff" stroke="#0f1b3a" strokeWidth={3} />
            </g>
            <g opacity={ease(range(p1, 0.34, 0.46))}>
              <FO x={1100} y={150} size={100}><I.WarningIcon size={100} /></FO>
              <Txt x={1150} y={290} size={28} color={C.red}>Data diubah</Txt>
              <Txt x={1150} y={326} size={28} color={C.red}>sengaja</Txt>
            </g>
          </SVGBox>
        </Layer>
        <Layer o={1 - a}>
          <Title text="Kebocoran informasi" />
          <SVGBox>
            <LeakGroup cx={690} cy={310} leak={leak} frame={frame} />
            <g opacity={ease(range(leak, 0.5, 0.8))}>
              <rect x={440} y={500} width={500} height={52} rx={26} fill={C.red} />
              <Txt x={690} y={537} size={28}>Data pengguna dan rahasia perusahaan</Txt>
            </g>
          </SVGBox>
        </Layer>
      </Layer>

      {/* c) dampak */}
      <Layer o={segOpacity(frame, segs, 2)}>
        <Title text="Dampak pelanggaran" />
        <SVGBox>
          <LeakGroup cx={330} cy={320} leak={0.55 + 0.1 * l2} frame={frame} s={0.8} />
        </SVGBox>
        {[
          { t: "Kepercayaan pengguna hilang", icon: <I.HeartBrokenIcon size={86} /> },
          { t: "Kerugian hukum", icon: <I.LegalDocIcon size={86} /> },
          { t: "Kerugian finansial", icon: <I.CoinDownIcon size={86} /> },
        ].map((it, i) => {
          const k = ease(range(p2, 0.12 + i * 0.22, 0.28 + i * 0.22));
          return (
            <div key={it.t} style={{ position: "absolute", left: 640, top: 120 + i * 138, width: 680, height: 112, borderRadius: 28, background: "#fff", display: "flex", alignItems: "center", gap: 24, padding: "0 28px", boxSizing: "border-box", boxShadow: "0 10px 30px rgba(0,0,0,.35)", borderLeft: `14px solid ${C.red}`, opacity: k, transform: `translateX(${(1 - k) * 80}px)` }}>
              {it.icon}
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.ink }}>{it.t}</span>
            </div>
          );
        })}
      </Layer>
    </DiscussionStage>
  );
};

/* ============ 6. INTEGRITAS DATA + EVALUASI ETIS (niat, perbuatan, akibat) ============ */
const Badge: React.FC<{ x: number; y: number; v: number; label: string; icon: React.ReactNode }> = ({ x, y, v, label, icon }) => (
  <g transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * v})`} opacity={v}>
    <rect width={380} height={112} rx={56} fill="#fff" />
    <FO x={16} y={16} size={80}>{icon}</FO>
    <Txt x={112} y={68} size={31} color={C.ink} anchor="start">{label}</Txt>
  </g>
);

export const Integrity: React.FC<SceneProps> = ({ segs }) => {
  const { frame, speaking } = useScene(segs);
  const p0 = segP(frame, segs, 0);
  const p1 = segP(frame, segs, 1);
  const flow = (k: number, dir: number) => (frame * 0.022 + k / 4) % 1 * dir;
  const cards = [
    { t: "Niat", color: C.purple },
    { t: "Perbuatan", color: C.blue },
    { t: "Akibat", color: C.teal },
  ];

  return (
    <DiscussionStage speaking={speaking} poses={{ nadya: "present" }}>
      <Layer o={segOpacity(frame, segs, 0)}>
        <Title text="Integritas data" />
        <SVGBox>
          {/* perangkat kiri-kanan + aliran data */}
          {[500, 880].map((x, i) => (
            <g key={x}>
              <rect x={x - 62} y={262} width={124} height={86} rx={12} fill="#1b2a4a" stroke={C.sky} strokeWidth={4} />
              <rect x={x - 50} y={274} width={100} height={62} rx={6} fill="#0f1b3a" />
              <rect x={x - 38} y={286} width={50} height={8} rx={4} fill={C.teal} />
              <rect x={x - 38} y={304} width={70} height={8} rx={4} fill={C.lilac} />
              <rect x={x - 20} y={348} width={40} height={14} fill="#334155" />
            </g>
          ))}
          <line x1={564} y1={305} x2={600} y2={305} stroke={C.sky} strokeWidth={4} />
          <line x1={780} y1={305} x2={818} y2={305} stroke={C.sky} strokeWidth={4} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <circle cx={566 + 34 * flow(k, 1)} cy={305} r={7} fill={C.teal} />
              <circle cx={782 + 34 * flow(k, 1)} cy={305} r={7} fill={C.lilac} />
            </g>
          ))}
          {/* basis data dilindungi perisai dan gembok */}
          <g opacity={ease(range(p0, 0.02, 0.14))}>
            <FO x={535} y={150} size={310}><I.ShieldIcon size={310} color={C.blue} style={{ opacity: 0.55 }} /></FO>
            <FO x={600} y={230} size={180}><I.DatabaseIcon size={180} color={C.teal} /></FO>
            <FO x={720} y={330} size={90}><I.LockIcon size={90} /></FO>
          </g>
          <Badge x={30} y={130} v={ease(range(p0, 0.2, 0.32))} label="Informasi akurat" icon={<I.CheckIcon size={80} />} />
          <Badge x={30} y={400} v={ease(range(p0, 0.4, 0.52))} label="Keamanan sistem" icon={<I.ChipIcon size={80} />} />
          <Badge x={970} y={130} v={ease(range(p0, 0.6, 0.72))} label="Perlindungan data" icon={<I.ShieldIcon size={80} check />} />
          <Badge x={970} y={400} v={ease(range(p0, 0.8, 0.92))} label="Privasi pengguna" icon={<I.LockIcon size={80} />} />
        </SVGBox>
      </Layer>

      <Layer o={segOpacity(frame, segs, 1)}>
        <Title text="Evaluasi etis" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 86, display: "flex", justifyContent: "center", gap: 70 }}>
          {cards.map((c, i) => {
            const k = ease(range(p1, 0.04 + i * 0.22, 0.16 + i * 0.22));
            const active = p1 > 0.04 + i * 0.22 && p1 < 0.04 + (i + 1) * 0.22 + 0.05;
            return (
              <div key={c.t} style={{ position: "relative", width: 380, height: 360, borderRadius: 30, background: "#fff", borderTop: `14px solid ${c.color}`, boxShadow: `0 0 ${active ? 50 : 14}px ${c.color}${active ? "cc" : "55"}`, transform: `scale(${(0.7 + 0.3 * k) * (active ? 1.04 : 1)})`, opacity: k, textAlign: "center" }}>
                <div style={{ height: 250, position: "relative" }}>
                  {i === 0 && (
                    <div>
                      <svg width={380} height={250} viewBox="0 0 380 250" style={{ position: "absolute", left: 0, top: 0 }}>
                        <g fill={C.lilac}>
                          <circle cx={190} cy={90} r={70} /><circle cx={130} cy={110} r={46} /><circle cx={250} cy={112} r={46} />
                          <circle cx={170} cy={188} r={13} /><circle cx={150} cy={222} r={8} />
                        </g>
                        <FO x={140} y={42} size={100}><I.BulbIcon size={100} /></FO>
                      </svg>
                      <I.Person size={80} shirt={C.purple} style={{ position: "absolute", left: 90, top: 150 }} />
                    </div>
                  )}
                  {i === 1 && (
                    <div>
                      <I.Person size={140} shirt={C.blue} style={{ position: "absolute", left: 120, top: 20 }} />
                      <svg width={380} height={250} viewBox="0 0 380 250" style={{ position: "absolute", left: 0, top: 0 }}>
                        <rect x={80} y={140} width={220} height={90} rx={10} fill="#0f1b3a" />
                        {[0, 1, 2].map((j) => (<rect key={j} x={98} y={156 + j * 22} width={(80 + j * 40) * Math.min(1, (frame % 60) / 30 + 0.2)} height={9} rx={4} fill={[C.teal, C.lilac, C.amber][j]} />))}
                        <g transform={`translate(${260 + Math.sin(frame * 0.2) * 8} ${170 + Math.cos(frame * 0.2) * 6})`}><path d="M0 0 L0 30 L8 23 L15 38 L21 35 L14 21 L25 21 Z" fill="#fff" stroke="#0f1b3a" strokeWidth={2} /></g>
                      </svg>
                    </div>
                  )}
                  {i === 2 && (
                    <div>
                      <svg width={380} height={250} viewBox="0 0 380 250" style={{ position: "absolute", left: 0, top: 0 }}>
                        {[0, 1, 2].map((j) => (<circle key={j} cx={190} cy={110} r={40 + ((frame * 1.2 + j * 30) % 90)} fill="none" stroke={C.red} strokeWidth={3} opacity={1 - ((frame * 1.2 + j * 30) % 90) / 90} />))}
                      </svg>
                      {[0, 1, 2].map((j) => (<I.Person key={j} size={86} mood="sad" shirt={[C.sky, C.teal, "#f4a6c8"][j]} hijab={j === 1 ? "#a78bfa" : undefined} style={{ position: "absolute", left: 40 + j * 100, top: 70 + (j === 1 ? -10 : 10) }} />))}
                      <div style={{ position: "absolute", left: 150, top: 8 }}><I.WarningIcon size={64} /></div>
                    </div>
                  )}
                </div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: c.color }}>{c.t}</div>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", opacity: ease(range(p1, 0.78, 0.9)) }}>
          <Pill text="Niat baik saja tidak cukup jika tindakannya merugikan orang lain" color={C.red} size={27} />
        </div>
      </Layer>
    </DiscussionStage>
  );
};

/* ============ 7. PELATIHAN, ORGANISASI, KOMUNITAS PROFESI ============ */
const NetNodes = [[0, -150], [143, -46], [88, 121], [-88, 121], [-143, -46]];

export const Training: React.FC<SceneProps> = ({ segs }) => {
  const { frame, speaking } = useScene(segs);
  const p0 = segP(frame, segs, 0);
  const p1 = segP(frame, segs, 1);

  const extras = (
    <>
      {/* mahasiswa lain di belakang meja diskusi */}
      <div style={{ position: "absolute", left: 470, top: 790 }}><I.Person size={150} shirt="#7aa7ff" /></div>
      <div style={{ position: "absolute", left: 1300, top: 790 }}><I.Person size={150} shirt="#f4a6c8" hijab="#7c3aed" /></div>
      <div style={{ position: "absolute", left: 1450, top: 800 }}><I.Person size={140} shirt="#34d3b8" /></div>
      <div style={{ position: "absolute", left: 330, top: 800 }}><I.Person size={140} shirt="#fbbf24" hijab="#334155" /></div>
      <div style={{ position: "absolute", left: 250, top: 960, width: 1420, height: 130, borderRadius: 24, background: "#c9a77c", boxShadow: "0 -6px 20px rgba(0,0,0,.15)" }} />
    </>
  );
  const front = (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <rect x={620} y={915} width={160} height={92} rx={9} fill="#cbd5e1" stroke="#94a3b8" strokeWidth={3} />
      <circle cx={700} cy={961} r={9} fill="#fff" opacity={0.7} />
    </svg>
  );

  return (
    <DiscussionStage speaking={speaking} extras={extras} front={front} poses={{ syifa: "type", talitha: "point", nadya: "present" }}>
      {/* narasi 1: dukungan organisasi */}
      <Layer o={segOpacity(frame, segs, 0)}>
        <Title text="Dukungan organisasi" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center", gap: 36 }}>
          {[
            { t: "Pelatihan etika", icon: <I.BookIcon size={170} />, color: C.blue },
            { t: "Kode etik internal", icon: <I.ChecklistIcon size={170} />, color: C.purple },
            { t: "Lingkungan kerja yang mendukung integritas", icon: <I.ShieldIcon size={170} check color={C.teal} />, color: C.teal },
          ].map((c, i) => {
            const k = ease(range(p0, 0.16 + i * 0.26, 0.3 + i * 0.26));
            return (
              <div key={c.t} style={{ width: 390, height: 400, borderRadius: 30, background: "#fff", borderTop: `14px solid ${c.color}`, textAlign: "center", boxShadow: "0 12px 34px rgba(0,0,0,.35)", opacity: k, transform: `translateY(${(1 - k) * 60}px)` }}>
                <div style={{ marginTop: 40 }}>{c.icon}</div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 33, color: C.ink, padding: "14px 22px 0", lineHeight: 1.2 }}>{c.t}</div>
              </div>
            );
          })}
        </div>
      </Layer>

      {/* narasi 2: individu dan komunitas */}
      <Layer o={segOpacity(frame, segs, 1)}>
        <div style={{ position: "absolute", left: 40, top: 30, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.sky }}>Individu</div>
        <div style={{ position: "absolute", left: 40, top: 100 }}>
          {[
            { t: "Terus belajar", icon: <I.BookIcon size={80} /> },
            { t: "Bertindak sesuai kode etik", icon: <I.CheckIcon size={80} /> },
            { t: "Berani melaporkan pelanggaran", icon: <I.FlagIcon size={80} /> },
          ].map((r, i) => {
            const k = ease(range(p1, 0.06 + i * 0.12, 0.18 + i * 0.12));
            return (
              <div key={r.t} style={{ display: "flex", alignItems: "center", gap: 20, width: 620, height: 120, marginBottom: 22, padding: "0 24px", boxSizing: "border-box", borderRadius: 28, background: "#fff", opacity: k, transform: `translateX(${(1 - k) * -60}px)`, boxShadow: "0 8px 24px rgba(0,0,0,.3)" }}>
                {r.icon}
                <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.2 }}>{r.t}</span>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 760, top: 30, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.sky }}>Komunitas profesi</div>
        <SVGBox>
          <g transform="translate(1050 330)" opacity={ease(range(p1, 0.44, 0.56))}>
            {NetNodes.map(([x, y], i) => NetNodes.slice(i + 1).map(([x2, y2], j) => (<line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={C.sky} strokeWidth={3} opacity={0.6} />)))}
            {NetNodes.map(([x, y], i) => (<FO key={i} x={x - 38} y={y - 38} size={76}><I.PersonIcon size={76} color={[C.teal, C.blue, C.purple, C.amber, "#f472b6"][i]} /></FO>))}
            {[0, 1, 2].map((k) => {
              const a = NetNodes[k];
              const b = NetNodes[(k + 2) % 5];
              const t = (frame * 0.02 + k / 3) % 1;
              return <g key={k} transform={`translate(${a[0] + (b[0] - a[0]) * t - 18} ${a[1] + (b[1] - a[1]) * t - 18})`}><FO x={0} y={0} size={36}><I.BookIcon size={36} /></FO></g>;
            })}
            <g transform={`rotate(${Math.sin(frame * 0.3) * 12} 0 0)`}><FO x={-34} y={-34} size={68}><I.BellIcon size={68} /></FO></g>
          </g>
        </SVGBox>
        {["Berbagi pengetahuan", "Saling mengingatkan", "Berkembang bersama"].map((t, i) => {
          const k = ease(range(p1, 0.56 + i * 0.12, 0.68 + i * 0.12));
          return (
            <div key={t} style={{ position: "absolute", left: 760 + i * 200, top: 520, width: 190, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>
              <Pill text={t} color={[C.teal, C.amber, C.purple][i]} size={19} style={{ whiteSpace: "normal", padding: "6px 12px" }} />
            </div>
          );
        })}
      </Layer>
    </DiscussionStage>
  );
};
