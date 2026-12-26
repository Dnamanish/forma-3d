import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import Model from "./Model";

export default function Scene({
  modelUrl,
  backgroundColor,
  wireframe,
  resetSignal,
}) {
  const controlsRef = useRef();

  // Reset camera whenever resetSignal changes
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetSignal]);

  return (
    <Canvas camera={{ position: [4, 3, 5], fov: 50 }}>
      <color attach="background" args={[backgroundColor]} />

      <ambientLight intensity={0.8} />

      <directionalLight position={[5, 5, 5]} intensity={2} />

      <Suspense fallback={null}>
        <Model url={modelUrl} wireframe={wireframe} />
      </Suspense>

      <OrbitControls ref={controlsRef} makeDefault enableDamping />
    </Canvas>
  );
}
