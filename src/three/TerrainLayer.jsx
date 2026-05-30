import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export function TerrainLayer({
  depth,
  speed,
  amplitude = 0.4,
  color = "#080808",
}) {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (!meshRef.current) return;

    const time = clock.getElapsedTime();

    const geometry = meshRef.current.geometry;
    const positions = geometry.attributes.position.array;

    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const y = positions[i + 1];

      positions[i + 2] =
        Math.sin(x * 0.15 + time * speed) * amplitude +
        Math.cos(y * 0.12 + time * speed * 0.6) * amplitude +
        Math.sin((x + y) * 0.08 + time * speed * 0.4) *
          amplitude *
          0.5;
    }

    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-1.25, 0, 0]}
      position={[0, depth, 0]}
    >
      <planeGeometry args={[80, 80, 250, 250]} />

      <meshBasicMaterial
        wireframe
        color={color}
      />
    </mesh>
  );
}