import script from "./script.json";
import { FPS } from "./config";

export type Speaker = "syifa" | "talitha" | "nadya";
export type SegmentDef = { id: string; speaker: Speaker; scene: string; text: string };
export const SEGMENTS = script as SegmentDef[];

export type TSeg = SegmentDef & { start: number; duration: number; hasAudio: boolean };
export type TScene = { id: string; from: number; duration: number; segs: TSeg[] };
export type Timeline = { scenes: TScene[]; total: number };
export type DurationMap = Record<string, { sec: number; ok: boolean }>;

type SceneCfg = { id: string; lead: number; tail: number; fixed?: number };

// Urutan adegan. lead = jeda sebelum narasi pertama, tail = jeda setelah narasi terakhir (frame).
export const SCENES: SceneCfg[] = [
  { id: "opening", lead: 75, tail: 20 },
  { id: "project", lead: 20, tail: 20 },
  { id: "concept", lead: 20, tail: 20 },
  { id: "professions", lead: 20, tail: 20 },
  { id: "violations", lead: 20, tail: 25 },
  { id: "integrity", lead: 20, tail: 20 },
  { id: "training", lead: 20, tail: 20 },
  { id: "future", lead: 20, tail: 20 },
  { id: "closing", lead: 20, tail: 50 },
  { id: "endcard", lead: 0, tail: 0, fixed: 210 },
];

const GAP = 14; // jeda antar narasi dalam satu adegan (frame)

// Perkiraan durasi bila file audio belum dibuat (agar preview tetap jalan)
export const estimateSeconds = (text: string) => text.trim().split(/\s+/).length / 2.4 + 0.4;

export const computeTimeline = (dur: DurationMap): Timeline => {
  let from = 0;
  const scenes: TScene[] = SCENES.map((cfg) => {
    const defs = SEGMENTS.filter((s) => s.scene === cfg.id);
    let cursor = cfg.lead;
    const segs: TSeg[] = defs.map((d) => {
      const info = dur[d.id] ?? { sec: estimateSeconds(d.text), ok: false };
      const duration = Math.ceil(info.sec * FPS);
      const seg: TSeg = { ...d, start: cursor, duration, hasAudio: info.ok };
      cursor += duration + GAP;
      return seg;
    });
    const duration = cfg.fixed ?? cursor - (defs.length ? GAP : 0) + cfg.tail;
    const scene: TScene = { id: cfg.id, from, duration, segs };
    from += duration;
    return scene;
  });
  return { scenes, total: from };
};
