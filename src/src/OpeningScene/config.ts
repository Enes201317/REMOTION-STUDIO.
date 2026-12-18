export const OPENING_SCENE_FPS = 30;
export const OPENING_SCENE_DURATION_IN_FRAMES = 10 * OPENING_SCENE_FPS; // 300
export const OPENING_SCENE_WIDTH = 3840;
export const OPENING_SCENE_HEIGHT = 2160;

export type OpeningSceneProps = {
  /** Video dosyası public/ altına yüklendikten sonra true yap. */
  useFootage: boolean;
  /** public/ klasörüne göre yol. */
  footageSrc: string;
  /** Klibin kaçıncı saniyesinden başlanacağı. */
  footageStartSeconds: number;

  /** Ses dosyası yüklendikten sonra true yap. */
  useAudio: boolean;
  audioSrc: string;
  audioVolume: number; // 0..1

  /** Kaçış noktası (perspektifin birleştiği nokta), yüzde olarak. */
  vanishingPointX: number;
  vanishingPointY: number;

  /** Toplam dijital itiş. 0.06 = %6 yakınlaşma. */
  pushInAmount: number;

  /** Hafif parlama (bloom). 4K'da ikinci video çözücü açar, render süresini artırır. */
  enableBloom: boolean;

  grainOpacity: number; // 0..1
  fadeInFrames: number;
  fadeOutFrames: number;
};

export const openingSceneDefaultProps: OpeningSceneProps = {
  useFootage: false,
  footageSrc: "footage/datacenter-corridor.mp4",
  footageStartSeconds: 0,

  useAudio: false,
  audioSrc: "audio/opening-ambience.wav",
  audioVolume: 0.8,

  vanishingPointX: 50,
  vanishingPointY: 50,

  pushInAmount: 0.06,
  enableBloom: false,
  grainOpacity: 0.07,
  fadeInFrames: 24,
  fadeOutFrames: 24,
};
