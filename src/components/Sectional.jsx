// configurator/src/components/Sectional.jsx

import React, { useEffect, useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";

import * as THREE from "three";
import { useCustomization } from "../contexts/Customization";

/*
 ** SECTIONAL MATERIALS
 */

function Sectional(props) {
  const { nodes, materials } = useGLTF("./models/BRIE-SEC-01/BRIE-SEC-01.gltf");
  const { material, finishColor, cushionColor } = useCustomization();

  const finishTextureProps = useTexture({
    normalMap: "./models/BRIE-SEC-01/texture/finish.jpg",
  });

  const fabricTextureProps = useTexture({
    normalMap: "./models/BRIE-SEC-01/texture/normal.jpg",
  });

  fabricTextureProps.normalMap.repeat.set(1, 1);
  fabricTextureProps.normalMap.wrapS = fabricTextureProps.normalMap.wrapT = THREE.RepeatWrapping;
  
  finishTextureProps.normalMap.repeat.set(1, 1);
  finishTextureProps.normalMap.wrapS = finishTextureProps.normalMap.wrapT = THREE.RepeatWrapping;

  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes.BRIE_Sec5_Finish.geometry} castShadow
        rotation={[2, 2, 2]}
        position={[-0.265, -0.37, 0.29]}
      >
        <meshStandardMaterial
          {...finishTextureProps}
          color={finishColor.color}
        />
      </mesh>

      <mesh 
        rotation={[0, 0, 0]}
        geometry={nodes.BRIE_Sec5_Cushion.geometry}
        castShadow
      >
        <meshStandardMaterial
          {...fabricTextureProps}
          color={cushionColor.color}
        />
      </mesh>

    </group>
  );
}

export default Sectional;
useGLTF.preload("./models/BRIE-SEC-01/BRIE-SEC-01.gltf");
