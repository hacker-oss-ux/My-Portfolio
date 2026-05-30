import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

export function CameraRig() {
  const { camera, mouse } = useThree();

  const target = useRef({
    x: 0,
    y: 8,
  });

  useFrame(() => {
    target.current.x = mouse.x * 1.5;
    target.current.y = 8 + mouse.y * 0.8;

    camera.position.x +=
      (target.current.x - camera.position.x) * 0.03;

    camera.position.y +=
      (target.current.y - camera.position.y) * 0.03;

    camera.lookAt(0, -15, -20);
  });

  return null;
}