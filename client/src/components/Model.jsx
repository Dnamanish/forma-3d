
import { useGLTF, Center } from "@react-three/drei";
import { useEffect } from "react";

export default function Model({ url, wireframe }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        const materials = Array.isArray(child.material)
          ? child.material
          : [child.material];

        materials.forEach((material) => {
          material.wireframe = wireframe;
          material.needsUpdate = true;
        });
      }
    });
  }, [scene, wireframe]);

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}
