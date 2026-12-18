
import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";

import { OpeningScene } from "./OpeningScene/OpeningScene";
import {
  OPENING_SCENE_DURATION_IN_FRAMES,
  OPENING_SCENE_FPS,
  OPENING_SCENE_HEIGHT,
  OPENING_SCENE_WIDTH,
  openingSceneDefaultProps,
} from "./OpeningScene/config";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />

        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>

      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

      <Composition
        id="OpeningScene"
        component={OpeningScene}
        durationInFrames={OPENING_SCENE_DURATION_IN_FRAMES}
        fps={OPENING_SCENE_FPS}
        width={OPENING_SCENE_WIDTH}
        height={OPENING_SCENE_HEIGHT}
        defaultProps={openingSceneDefaultProps}
      />
    </>
  );
};
