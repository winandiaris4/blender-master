import {
  useGLTF,
  useTexture,
  OrbitControls,
  Environment,
  Center,
  ContactShadows,
  PerformanceMonitor,
  Stats,
} from "@react-three/drei";
import {
  EffectComposer,
  BrightnessContrast,
  HueSaturation,
  Vignette,
  Bloom,
} from "@react-three/postprocessing";
import useProductStore from "../../stores/useProductStore";
import * as THREE from "three";
import { useLayoutEffect, useState } from "react";

// This component correctly renders a single mesh with a dynamic material.
const CustomMesh = ({ node, customizationOption, overrideProps = {} }) => {
  const texturesToLoad = {};
  if (customizationOption?.mapUrl) {
    texturesToLoad.map = customizationOption.mapUrl;
  }
  if (customizationOption?.normalMapUrl) {
    texturesToLoad.normalMap = customizationOption.normalMapUrl;
  }
  const textureProps = useTexture(texturesToLoad);

  if (textureProps.map) {
    textureProps.map.repeat.set(1, 1);
    textureProps.map.wrapS = textureProps.map.wrapT = THREE.RepeatWrapping;
  }

  if (textureProps.normalMap) {
    textureProps.normalMap.repeat.set(1, 1);
    textureProps.normalMap.wrapS = textureProps.normalMap.wrapT =
      THREE.RepeatWrapping;
  }

  return (
    <mesh
      geometry={node.geometry}
      position={overrideProps.position || node.position}
      rotation={overrideProps.rotation || node.rotation}
      scale={overrideProps.scale || node.scale}
      castShadow
    >
      <meshStandardMaterial
        key={customizationOption.name}
        {...textureProps}
        color={customizationOption?.color}
      />
    </mesh>
  );
};

const DynamicModel = (props) => {
  const { nodes, product } = props;
  const customization = useProductStore((state) => state.customization);
  useLayoutEffect(() => {
    Object.values(nodes).forEach(
      (node) => node.isMesh && (node.receiveShadow = node.castShadow = true)
    );
  }, [nodes]);

  const allCustomizableMeshes = Object.keys(product.meshMapping)
    .flatMap((property) =>
      product.meshMapping[property].map((props) => ({
        ...props,
        property, // Add the property name (e.g., 'cushion', 'finish') to each mesh info
        node: nodes[props.name],
      }))
    )
    .filter((item) => item.node);

  const allCustomizableNames = allCustomizableMeshes.map((m) => m.name);

  return (
    <group {...props}>
      {/* Render all non-customizable meshes */}
      {Object.values(nodes)
        .filter((n) => n.isMesh && !allCustomizableNames.includes(n.name))
        .map((mesh) => (
          <primitive key={mesh.uuid} object={mesh} />
        ))}

      {/* Render all customizable meshes */}
      {allCustomizableMeshes.map(
        ({ node, property, ...overrideProps }, index) => (
          <CustomMesh
            key={`${node.uuid}-${index}`}
            node={node}
            customizationOption={customization[property]} // Use the dynamic property
            overrideProps={overrideProps}
          />
        )
      )}
    </group>
  );
};

const ModelViewer = () => {
  const {
    product,
    environmentUrl,
    showBackground,
    isAutoRotating,
    shadowOpacity,
    shadowBlur,
    showStats,
    bloomIntensity,
    brightness,
    contrast,
    saturation,
  } = useProductStore();

  const [degraded, degrade] = useState(false);

  // Safeguard against rendering when the product is not yet loaded.
  if (!product) {
    return null;
  }

  const { nodes } = useGLTF(product.modelUrl);


  return (
    <>
      <OrbitControls
        autoRotate={isAutoRotating}
        autoRotateSpeed={0.5}
        minDistance={0.1}
        maxDistance={5}
      />
      {showStats && <Stats />}
      <Environment
        key={environmentUrl}
        files={environmentUrl}
        background={showBackground}
        resolution={degraded ? 128 : 256}
      />
      <Center>
        <DynamicModel nodes={nodes} product={product} />
      </Center>
      <ContactShadows
        position={[0, -0.4, 0]}
        opacity={shadowOpacity}
        scale={10}
        blur={shadowBlur}
        far={0.8}
      />

      <PerformanceMonitor onDecline={() => degrade(true)} onReturn={() => degrade(false)} />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.75}
          mipmapBlur
          luminanceSmoothing={0.0}
          intensity={bloomIntensity}
        />
        <BrightnessContrast brightness={brightness} contrast={contrast} />
        <HueSaturation hue={0} saturation={saturation} />
        <Vignette eskil={false} offset={0.1} darkness={0.8} />
      </EffectComposer>
    </>
  );
};

export default ModelViewer;
