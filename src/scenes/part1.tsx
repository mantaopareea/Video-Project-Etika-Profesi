import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { C, FONT, GROUP_NAME, TITLE } from "../config";
import { CL, mix, range, useScene } from "../anim";
import type { SceneProps } from "../anim";
import { CampusBg, LabBg } from "../Backgrounds";
import { Character } from "../Characters";
import type { Speaker } from "../timeline";
import { AppMock, CodeWin, Pill, Pop, TestCard, Txt, Workstation } from "../widgets";
import * as I from "../Icons";

const ORDER: Speaker[] = ["syifa", "talitha", "nadya"];

/* ============ 1. PEMBUKA: kampus -> lab komputer ============ */
export const Opening: React.FC<SceneProps> = ({ segs, duration }) => {
  const { frame, pop, speaking } = useScene(segs);
  const split = Math.round(duration * 0.56);
  const campus = interpolate(frame, [split - 18, split + 6], [1, 0], CL);
  const zoom = interpolate(frame, [0, split], [1, 1.32], CL);
  const prog = interpolate(frame, [10, split - 10], [0, 1], { ...CL, easing: Easing.inOut(Easing.quad) });
  const baseX = mix(520, 1230, prog);
  const titleOp = interpolate(frame, [6, 28, split - 24, split - 2], [0, 1, 1, 0], CL);
  const titleY = interpolate(frame, [6, 28], [-40, 0], CL);

  return (
    <AbsoluteFill>
      {/* bagian kampus: kamera mendekat perlahan */}
      <AbsoluteFill style={{ opacity: campus }}>
        <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "72% 78%" }}>
          <CampusBg />
          {ORDER.map((s, i) => (
            <Character key={s} who={s} x={baseX - (i === 0 ? 0 : i === 1 ? 190 : 380)} y={955} scale={0.95} pose={prog < 1 ? "walk" : "point"} mood="happy" talking={speaking === s} phase={i * 9} />
          ))}
        </AbsoluteFill>
        <div style={{ position: "absolute", left: 0, right: 0, top: 80, display: "flex", justifyContent: "center", opacity: titleOp, transform: `translateY(${titleY}px)` }}>
          <div style={{ padding: "26px 60px", borderRadius: 40, background: `linear-gradient(90deg, ${C.blue}, ${C.purple})`, color: "#fff", textAlign: "center", boxShadow: "0 18px 50px rgba(20,40,100,.35)", fontFamily: FONT }}>
            <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.12 }}>Peningkatan Profesionalisme</div>
            <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.12 }}>di Bidang TIK</div>
            <div style={{ fontSize: 28, fontWeight: 500, marginTop: 8, opacity: 0.9 }}>Video edukasi · {GROUP_NAME}</div>
          </div>
        </div>
      </AbsoluteFill>

      {/* bagian lab: mahasiswa memakai komputer dan laptop */}
      <AbsoluteFill style={{ opacity: 1 - campus }}>
        <LabBg />
        <Workstation x={380} y={900} kind={0} shirt="#7aa7ff" frame={frame} appear={pop(split + 4)} s={1.05} />
        <Workstation x={960} y={900} kind={1} shirt="#34d3b8" hijab="#c4b5fd" frame={frame} appear={pop(split + 18)} s={1.05} />
        <Workstation x={1540} y={900} kind={2} shirt="#f4a6c8" frame={frame} appear={pop(split + 32)} s={1.05} />
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: 380 + i * 580 - 130, top: 930, opacity: pop(split + 40 + i * 10) }}>
            <Pill text={["Pemrograman", "Basis data", "Desain antarmuka"][i]} color={[C.blue, C.teal, C.purple][i]} size={28} />
          </div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============ 2. PROYEK APLIKASI + teknis vs profesional ============ */
export const Project: React.FC<SceneProps> = ({ segs }) => {
  const { frame, pop, idx, p, speaking } = useScene(segs);
  const aOp = idx <= 0 ? 1 : interpolate(frame, [segs[1].start - 8, segs[1].start + 12], [1, 0], CL);
  const bOp = 1 - aOp;
  const xs = [360, 700, 1040];
  const pA = idx === 0 ? p : 1;
  const pB = idx === 1 ? p : 0;

  return (
    <AbsoluteFill>
      <LabBg />
      {/* hasil kerja masing-masing tokoh */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={pop(8)}><CodeWin x={190} y={150} w={340} h={300} reveal={range(frame, 20, 240)} title="aplikasi" /></g>
        <g opacity={pop(18)}><AppMock x={600} y={130} w={200} h={330} frame={frame} /></g>
        <g opacity={pop(28)}><TestCard x={870} y={150} w={340} h={300} frame={frame} /></g>
        <Txt x={360} y={500} size={26} color={C.ink}>Syifa menulis kode</Txt>
        <Txt x={700} y={500} size={26} color={C.ink}>Talitha memeriksa tampilan</Txt>
        <Txt x={1040} y={500} size={26} color={C.ink}>Nadya memeriksa hasil</Txt>
      </svg>
      {ORDER.map((s, i) => (
        <Character key={s} who={s} x={xs[i]} y={1100} scale={1.05} pose="type" mood="happy" talking={speaking === s} phase={i * 13} />
      ))}
      {/* meja + laptop di depan tokoh */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={0} y={985} width={1260} height={30} rx={10} fill="#c9a77c" />
        <rect x={0} y={1010} width={1260} height={80} fill="#a88860" />
        {xs.map((x) => (
          <g key={x}>
            <rect x={x - 80} y={895} width={160} height={92} rx={9} fill="#cbd5e1" stroke="#94a3b8" strokeWidth={3} />
            <circle cx={x} cy={941} r={9} fill="#fff" opacity={0.7} />
          </g>
        ))}
      </svg>

      {/* panel kanan: ilustrasi konsep */}
      <div style={{ position: "absolute", left: 1290, top: 130, width: 580, height: 760 }}>
        {/* A: hanya teknis vs profesional */}
        <div style={{ position: "absolute", inset: 0, opacity: aOp }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 36, background: "rgba(255,255,255,.82)", boxShadow: "0 16px 50px rgba(20,40,100,.25)" }} />
          <div style={{ position: "absolute", left: 24, top: 40, width: 240, textAlign: "center", opacity: pop(30), filter: "grayscale(.55)" }}>
            <I.ChipIcon size={84} color={C.gray} />
            <I.Person size={170} shirt="#94a3b8" />
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.ink }}>Hanya teknis</div>
          </div>
          <div style={{ position: "absolute", left: 306, top: 40, width: 250, textAlign: "center", opacity: pop(60) }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 4 }}>
              <I.ChipIcon size={60} />
              <I.ShieldIcon size={60} check color={C.teal} />
              <I.ScaleIcon size={60} />
            </div>
            <I.Person size={170} shirt={C.blue} style={{ filter: "drop-shadow(0 0 16px #14b8a6aa)" }} />
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.blue }}>Profesional TIK</div>
          </div>
          {["Kejujuran", "Integritas", "Tanggung jawab"].map((t, i) => (
            <div key={t} style={{ position: "absolute", left: 296, top: 440 + i * 76, opacity: pop(90 + i * 40) * pA, transform: `translateX(${(1 - pop(90 + i * 40)) * 40}px)` }}>
              <Pill text={t} color={[C.teal, C.blue, C.purple][i]} size={30} />
            </div>
          ))}
          <div style={{ position: "absolute", left: 24, top: 450, width: 240, opacity: pop(30) * 0.9 }}>
            <Pill text="Mampu memakai teknologi" color={C.gray} size={24} style={{ whiteSpace: "normal", textAlign: "center" }} />
          </div>
        </div>

        {/* B: kemampuan naik -> tanggung jawab ikut naik */}
        <div style={{ position: "absolute", inset: 0, opacity: bOp }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 36, background: "rgba(255,255,255,.82)", boxShadow: "0 16px 50px rgba(20,40,100,.25)" }} />
          <svg width={580} height={760} viewBox="0 0 580 760">
            {[0, 1].map((i) => {
              const h = 90 + 380 * range(pB, 0.05 + i * 0.05, 0.85);
              return (
                <g key={i}>
                  <rect x={90 + i * 250} y={110} width={140} height={470} rx={20} fill="#e2e8f0" />
                  <rect x={90 + i * 250} y={580 - h} width={140} height={h} rx={20} fill={i ? C.teal : C.blue} />
                  <Txt x={160 + i * 250} y={630} size={26} color={C.ink}>{i ? "Tanggung jawab" : "Kemampuan"}</Txt>
                </g>
              );
            })}
            <path d="M232 340 H318" stroke={C.purple} strokeWidth={8} strokeDasharray="12 10" />
            <Txt x={290} y={72} size={34} color={C.ink}>Naik bersama</Txt>
            <Txt x={290} y={690} size={28} color={C.blue}>Teknologi memberdayakan manusia</Txt>
            <foreignObject x={255} y={706} width={50} height={50}><I.CheckIcon size={44} /></foreignObject>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
