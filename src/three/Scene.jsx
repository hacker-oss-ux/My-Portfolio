import { TerrainLayer } from "./TerrainLayer";
import { CameraRig } from "./CameraRig";

export function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />

      <TerrainLayer
        depth={-10}
        speed={1}
        amplitude={0.10}
        color="#141414"
      />

      <TerrainLayer
        depth={-14}
        speed={0.7}
        amplitude={0.25}
        color="#101010"
      />

      <TerrainLayer
        depth={-18}
        speed={0.4}
        amplitude={0.55}
        color="#080808"
      />

      <CameraRig />
    </>
  );
}