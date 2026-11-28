import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Speaker, TSeg } from "./timeline";

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type SceneProps = { segs: TSeg[]; duration: number };

/** 0..1 */
export const range = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => t * t * (3 - 2 * t);
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Hook bantu tiap adegan:
 * - idx / seg : narasi yang sedang aktif (tetap pada narasi terakhir setelah selesai)
 * - local     : frame sejak narasi aktif mulai
 * - p         : progres 0..1 di dalam narasi aktif
 * - speaking  : siapa yang sedang bicara (null saat jeda)
 * - pop(d)    : animasi muncul (spring) mulai frame d (relatif adegan)
 */
export const useScene = (segs: TSeg[]) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let idx = -1;
  segs.forEach((s, i) => {
    if (frame >= s.start) idx = i;
  });
  const seg = idx >= 0 ? segs[idx] : null;
  const local = seg ? frame - seg.start : 0;
  const p = seg ? range(local, 0, seg.duration) : 0;
  const speaking: Speaker | null = seg && local < seg.duration ? seg.speaker : null;
  const pop = (delay = 0, damping = 13) =>
    spring({ frame: frame - delay, fps, config: { damping, mass: 0.7, stiffness: 120 } });
  return { frame, fps, idx, seg, local, p, speaking, pop };
};

/** progres (0..1) narasi ke-i, dan opacity crossfade antar narasi dalam satu adegan */
export const segP = (frame: number, segs: TSeg[], i: number) => range(frame, segs[i].start, segs[i].start + segs[i].duration);
export const segOpacity = (frame: number, segs: TSeg[], i: number) => {
  const inn = i === 0 ? 1 : interpolate(frame, [segs[i].start - 6, segs[i].start + 8], [0, 1], CL);
  const out = i === segs.length - 1 ? 1 : interpolate(frame, [segs[i + 1].start - 6, segs[i + 1].start + 8], [1, 0], CL);
  return inn * out;
};
