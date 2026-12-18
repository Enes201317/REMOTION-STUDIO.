
export const OPENING_SCENE_FPS = 30;
export const OPENING_SCENE_DURATION_IN_FRAMES = 10 * OPENING_SCENE_FPS;
export const OPENING_SCENE_WIDTH = 3840;
export const OPENING_SCENE_HEIGHT = 2160;

export type OpeningSceneProps = {
  useFootage: boolean;
  footageSrc: string;
  footageStartSeconds: number;
  useAudio: boolean;
  audioSrc: string;
  audioVolume: number;
  vanishingPointX: number;
  vanishingPointY: number;
  pushInAmount: number;
  enableBloom: boolean;
  grainOpacity: number;
  fadeInFrames: number;
  fadeOutFrames: number;
};

export const openingSceneDefaultProps: OpeningSceneProps = {
  useFootage: true,
  footageSrc: "footage/factory.mp4",
  footageStartSeconds: 0,

  useAudio: false,
  audioSrc: "audio/opening-ambience.wav",
  audioVolume: 0.8,

  vanishingPointX: 50,
  vanishingPointY: 50,

  pushInAmount: 0.06,
  enableBloom: false,
  grainOpacity: 0.035,
  fadeInFrames: 24,
  fadeOutFrames: 24,
};
