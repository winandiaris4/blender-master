// configurator/src/components/ExperienceDiningChair.jsx

import {
  MeshReflectorMaterial,
  PresentationControls,
  Stage,
} from "@react-three/drei";
import DiningChair from "./DiningChair";

const ExperienceDiningChair = () => {
  return (
    <>
      <PresentationControls
        speed={3}
        global
        polar={[-0.2, Math.PI / 4]}
        rotation={[Math.PI / 8, Math.PI / 4, 0]}
      >
        {/* <Stage intensity={0} environment="city"> */}
          <DiningChair />
          {/* 1. Key Light */}
        <spotLight
          castShadow
          position={[5, 5, 5]}
          intensity={0.7}
          color="#ffffff"
        />

        {/* 2. Fill Light */}
        <spotLight
          position={[-5, 5, 5]}
          intensity={0.7}
          color="#ffffff"
        />

        {/* 3. Front Light / Rim Light */}
        <spotLight
          castShadow
          position={[0, 5, -5]}
          intensity={0.7}
          color="#ffffff"
        />

        {/* Optional: Ambient light for base illumination */}
        <ambientLight intensity={0.2} />
        {/* </Stage> */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position-y={-1}>

          <MeshReflectorMaterial
            blur={[0, 0]}
            resolution={2048}
            mixBlur={1}
            mixStrength={40}
            roughness={1}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#101010"
            metalness={0.5}
          />
        </mesh>
      </PresentationControls>
    </>
  );
};

export default ExperienceDiningChair;
