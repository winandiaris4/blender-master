// configurator/src/components/ExperienceSectional.jsx

import {
    MeshReflectorMaterial,
    PresentationControls,
    Stage,
  } from "@react-three/drei";
  import Sectional from "./Sectional.jsx";
  
  const ExperienceSectional = () => {
    return (
      <>
        <PresentationControls
          speed={3}
          global
          polar={[-0.2, Math.PI / 4]}
          rotation={[Math.PI / 8, Math.PI / 4, 0]}
        >
          <Stage environment="city" intensity={0} castShadow={false}>
            <Sectional />
          </Stage>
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
  
  export default ExperienceSectional;
  