import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BGM_FILE, BGM_VOLUME, C, FONT, SHOW_SUBTITLES, SPEAKER_COLOR, USE_BGM } from "./config";
import { CL } from "./anim";
import type { SceneProps } from "./anim";
import type { TSeg, Timeline } from "./timeline";
import { Opening, Project } from "./scenes/part1";
import { Concept, Professions } from "./scenes/part2";
import { Violations, Integrity, Training } from "./scenes/part3";
import { Future, Closing, EndCard } from "./scenes/part4";

const SCENE_MAP: Record<string, React.FC<SceneProps>> = {
  opening: Opening,
  project: Project,
  concept: Concept,
  professions: Professions,
  violations: Violations,
  integrity: Integrity,
  training: Training,
  future: Future,
  closing: Closing,
  endcard: EndCard,
};

const Subtitle: React.FC<{ seg: TSeg }> = ({ seg }) => (
  <div
    style={{
      position: "absolute",
      left: 160,
      right: 160,
      bottom: 28,
      padding: "14px 28px",
      borderRadius: 22,
      background: "rgba(11,29,58,.82)",
      color: "#fff",
      fontFamily: FONT,
      fontSize: 34,
      lineHeight: 1.35,
      textAlign: "center",
      borderLeft: `10px solid ${SPEAKER_COLOR[seg.speaker]}`,
    }}
  >
    {seg.text}
  </div>
);

const Shell: React.FC<{ duration: number; segs: TSeg[]; children: React.ReactNode }> = ({ duration, segs, children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, duration - 12, duration], [0, 1, 1, 0], CL);
  const active = segs.find((s) => frame >= s.start && frame < s.start + s.duration);
  return (
    <AbsoluteFill style={{ opacity }}>
      {children}
      {SHOW_SUBTITLES && active ? <Subtitle seg={active} /> : null}
    </AbsoluteFill>
  );
};

export const VideoMain: React.FC<{ timeline: Timeline }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: C.navy, fontFamily: FONT }}>
    {timeline.scenes.map((sc) => {
      const Comp = SCENE_MAP[sc.id];
      return (
        <Sequence key={sc.id} from={sc.from} durationInFrames={sc.duration}>
          <Shell duration={sc.duration} segs={sc.segs}>
            <Comp segs={sc.segs} duration={sc.duration} />
          </Shell>
          {sc.segs.map((s) =>
            s.hasAudio ? (
              <Sequence key={s.id} from={s.start} durationInFrames={s.duration + 10}>
                <Audio src={staticFile(`audio/${s.id}.mp3`)} />
              </Sequence>
            ) : null
          )}
        </Sequence>
      );
    })}
    {USE_BGM ? <Audio src={staticFile(BGM_FILE)} volume={BGM_VOLUME} loop /> : null}
  </AbsoluteFill>
);
