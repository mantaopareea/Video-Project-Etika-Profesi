import React from "react";
import { Composition, staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { FPS, HEIGHT, WIDTH } from "./config";
import { DurationMap, SEGMENTS, computeTimeline } from "./timeline";
import { VideoMain } from "./Video";

export const RemotionRoot: React.FC = () => {
  const defaultTimeline = computeTimeline({});
  return (
    <Composition
      id="Profesionalisme"
      component={VideoMain}
      width={WIDTH}
      height={HEIGHT}
      fps={FPS}
      durationInFrames={defaultTimeline.total}
      defaultProps={{ timeline: defaultTimeline }}
      calculateMetadata={async () => {
        // Durasi tiap adegan mengikuti panjang audio voice-over yang sebenarnya.
        const dur: DurationMap = {};
        for (const s of SEGMENTS) {
          try {
            const sec = await getAudioDurationInSeconds(staticFile(`audio/${s.id}.mp3`));
            dur[s.id] = { sec, ok: true };
          } catch {
            // audio belum dibuat -> pakai perkiraan, video tetap bisa dipreview tanpa suara
          }
        }
        const timeline = computeTimeline(dur);
        return { durationInFrames: timeline.total, props: { timeline } };
      }}
    />
  );
};
