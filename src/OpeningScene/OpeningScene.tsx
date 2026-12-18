
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const ServerRack: React.FC<{
  x: number;
  z: number;
  index: number;
}> = ({ x, z, index }) => {
  const frame = useCurrentFrame();

  return (
    <group position={[x, 1.35, z]}>
      {/* Main rack body */}
      <mesh>
        <boxGeometry args={[1.12, 2.65, 1.05]} />
        <meshStandardMaterial
          color="#111820"
          metalness={0.8}
          roughness={0.34}
        />
      </mesh>

      {/* Front frame */}
      <mesh position={[0, 0, 0.54]}>
        <boxGeometry args={[1.04, 2.55, 0.035]} />
        <meshStandardMaterial
          color="#202a35"
          metalness={0.65}
          roughness={0.38}
        />
      </mesh>

      {Array.from({ length: 9 }).map((_, i) => {
        const blink = 0.45 + 0.55 * Math.sin(frame * 0.09 + i + index);

        return (
          <group key={i} position={[0, 1.02 - i * 0.255, 0.58]}>
            {/* Server unit */}
            <mesh>
              <boxGeometry args={[0.91, 0.205, 0.055]} />
              <meshStandardMaterial
                color="#080d13"
                metalness={0.45}
                roughness={0.5}
              />
            </mesh>

            {/* Status lights */}
            <mesh position={[-0.34, 0, 0.035]}>
              <boxGeometry args={[0.035, 0.035, 0.012]} />
              <meshStandardMaterial
                color="#45d9ff"
                emissive="#159acb"
                emissiveIntensity={blink * 2}
              />
            </mesh>

            <mesh position={[-0.25, 0, 0.035]}>
              <boxGeometry args={[0.025, 0.025, 0.012]} />
              <meshStandardMaterial
                color="#55d99b"
                emissive="#159b62"
                emissiveIntensity={blink}
              />
            </mesh>

            {/* Ventilation slots */}
            {Array.from({ length: 5 }).map((_, j) => (
              <mesh key={j} position={[0.08 + j * 0.085, 0, 0.034]}>
                <boxGeometry args={[0.045, 0.075, 0.012]} />
                <meshStandardMaterial color="#35404b" />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* Rack side details */}
      <mesh position={[-0.56, 0, 0]}>
        <boxGeometry args={[0.035, 2.65, 1.08]} />
        <meshStandardMaterial color="#303b46" metalness={0.7} />
      </mesh>

      <mesh position={[0.56, 0, 0]}>
        <boxGeometry args={[0.035, 2.65, 1.08]} />
        <meshStandardMaterial color="#303b46" metalness={0.7} />
      </mesh>
    </group>
  );
};

const DataCenter: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const progress = interpolate(
    frame,
    [0, durationInFrames],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const cameraMove = progress * 2.2;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{
        position: [0, 1.8, 8],
        fov: 57,
        near: 0.1,
        far: 100,
      }}
      gl={{ antialias: false, alpha: false }}
    >
      <color attach="background" args={["#05080d"]} />
      <fog attach="fog" args={["#05080d", 9, 36]} />

      <ambientLight intensity={0.48} />

      <pointLight
        position={[0, 4, -7]}
        intensity={90}
        color="#b8d9ff"
        distance={18}
      />

      <pointLight
        position={[0, 3.5, -19]}
        intensity={65}
        color="#4d8fc9"
        distance={16}
      />

      <pointLight
        position={[-2, 2.5, 1]}
        intensity={18}
        color="#6caaff"
        distance={8}
      />

      {/* Animated environment */}
      <group position={[0, 0, cameraMove]}>
        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -12]}>
          <planeGeometry args={[7, 55]} />
          <meshStandardMaterial
            color="#111820"
            metalness={0.5}
            roughness={0.35}
          />
        </mesh>

        {/* Ceiling */}
        <mesh position={[0, 3.2, -12]}>
          <boxGeometry args={[7, 0.18, 55]} />
          <meshStandardMaterial color="#101720" />
        </mesh>

        {/* Side walls */}
        {[-3.25, 3.25].map((x) => (
          <mesh key={x} position={[x, 1.6, -12]}>
            <boxGeometry args={[0.15, 3.2, 55]} />
            <meshStandardMaterial color="#0b1118" />
          </mesh>
        ))}

        {/* Ceiling light strips */}
        {Array.from({ length: 10 }).map((_, i) => (
          <group key={i} position={[0, 3.08, -i * 4]}>
            <mesh>
              <boxGeometry args={[0.12, 0.025, 1.5]} />
              <meshStandardMaterial
                color="#b8dcff"
                emissive="#7ebaff"
                emissiveIntensity={2}
              />
            </mesh>
          </group>
        ))}

        {/* Server rows */}
        {Array.from({ length: 7 }).map((_, i) => (
          <React.Fragment key={i}>
            <ServerRack x={-2.15} z={-2 - i * 4} index={i} />
            <ServerRack x={2.15} z={-2 - i * 4} index={i + 10} />
          </React.Fragment>
        ))}
      </group>
    </ThreeCanvas>
  );
};

export const OpeningScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05080d" }}>
      <DataCenter />

      {/* Cinematic vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.58) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export default OpeningScene;
