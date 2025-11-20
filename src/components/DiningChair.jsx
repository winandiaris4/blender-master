// configurator/src/components/DiningChair.jsx

import React, { useEffect, useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";

import * as THREE from "three";
import { useCustomization } from "../contexts/Customization";

/*
 ** CHAIR MATERIALS
 */

function DiningChair(props) {
  const { nodes, materials } = useGLTF("./models/VENTO-DC/VENTO-DC.gltf");
  const { material, finishColor, cushionColor } = useCustomization();

  const finishTextureProps = useTexture({
    normalMap: "./models/VENTO-DC/texture/finish.jpg",
  });

  const fabricTextureProps = useTexture({
    normalMap: "./models/VENTO-DC/texture/normal.jpg",
  });

  fabricTextureProps.normalMap.repeat.set(1, 1);
  fabricTextureProps.normalMap.wrapS = fabricTextureProps.normalMap.wrapT = THREE.RepeatWrapping;

  finishTextureProps.normalMap.repeat.set(1, 1);
  finishTextureProps.normalMap.wrapS = finishTextureProps.normalMap.wrapT = THREE.RepeatWrapping;

  return (
    <group {...props} dispose={null}>
      <mesh 
        geometry={nodes.object7.geometry} 
        castShadow>
        <meshStandardMaterial
          {...finishTextureProps}
          color={finishColor.color}
        />
      </mesh>

      <mesh 
        rotation={[1.6, 0, 0]}
        geometry={nodes.cushion1.geometry}
        position={[0, 0.08, 0.025]}
        castShadow>
        <meshStandardMaterial
          {...fabricTextureProps}
          color={cushionColor.color}
        />
      </mesh>
    </group>
  );
}

export default DiningChair;
useGLTF.preload("./models/VENTO-DC/VENTO-DC.gltf");
