
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FilmGrain } from "./FilmGrain";
import { OpeningSceneProps, openingSceneDefaultProps } from "./config";

const GRADE_FILTER = "contrast(1.08) saturate(0.85) brightness(0.96)";

export const OpeningScene: React.FC<Partial<OpeningSceneProps>> = (rawProps) => {
  const props: OpeningSceneProps = {
    ...openingSceneDefaultProps,
    ...rawProps,
  };

  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const clamp = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  } as const;

  const push = interpolate(
    frame,
    [0, durationInFrames],
    [1, 1 + props.pushInAmount],
    {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    },
  );

  const driftX = Math.sin(frame * 0.011) * 5;
  const driftY = Math.cos(frame * 0.008) * 4;

  const cameraTransform = `translate(${driftX}px, ${driftY}px) scale(${push})`;
  const origin = `${props.vanishingPointX}% ${props.vanishingPointY}%`;

  const fade = interpolate(
    frame,
    [
      0,
      props.fadeInFrames,
      durationInFrames - props.fadeOutFrames,
      durationInFrames - 1,
    ],
    [0, 1, 1, 0],
    clamp,
  );

  const hazeAlpha = 0.09 + Math.sin(frame * 0.02) * 0.015;

  const startFrom = Math.round(props.footageStartSeconds * fps);
  const videoSrc = staticFile(props.footageSrc);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020305" }}>
      <AbsoluteFill style={{ opacity: fade }}>
        <AbsoluteFill
          style={{
            transform: cameraTransform,
            transformOrigin: origin,
          }}
        >
          {props.useFootage ? (
            <>
              <OffthreadVideo
                src={videoSrc}
                startFrom={startFrom}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: GRADE_FILTER,
                }}
              />

              {props.enableBloom ? (
                <OffthreadVideo
                  src={videoSrc}
                  startFrom={startFrom}
                  muted
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "blur(36px) brightness(1.25) contrast(1.1)",
                    mixBlendMode: "screen",
                    opacity: 0.22,
                  }}
                />
              ) : null}
            </>
          ) : (
            <AbsoluteFill
              style={{
                background:
                  "radial-gradient(ellipse at 50% 50%, #0b1118 0%, #030507 75%)",
              }}
            />
          )}
        </AbsoluteFill>

        <AbsoluteFill
          style={{
            background: "rgba(8, 20, 34, 0.18)",
            mixBlendMode: "soft-light",
          }}
        />

        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse 45% 40% at ${props.vanishingPointX}% ${props.vanishingPointY}%, rgba(150, 180, 210, ${hazeAlpha}) 0%, rgba(0, 0, 0, 0) 70%)`,
            mixBlendMode: "screen",
          }}
        />

        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)",
          }}
        />

        <FilmGrain opacity={props.grainOpacity} />
      </AbsoluteFill>

      {props.useAudio ? (
        <Audio
          src={staticFile(props.audioSrc)}
          volume={(f) =>
            interpolate(
              f,
              [0, 45, durationInFrames - 45, durationInFrames - 1],
              [0, props.audioVolume, props.audioVolume, 0],
              clamp,
            )
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
