import { Canvas } from "@react-three/fiber";
import { Scene } from "../three/Scene";

export default function Background() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
      }}
    >
      <Canvas
        camera={{
          position: [0, 8, 15],
          fov: 50,
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}