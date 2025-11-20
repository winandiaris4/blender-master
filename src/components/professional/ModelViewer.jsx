import {
  useGLTF,
  useTexture,
  OrbitControls,
  Stage,
} from "@react-three/drei";
import {
  EffectComposer,
  BrightnessContrast,
  HueSaturation,
  Vignette,
} from "@react-three/postprocessing";
import useProductStore from "../../stores/useProductStore";
import * as THREE from "three";

// This hook creates a material, which is a JSX element.
// It must be used inside a component.
const useCustomMaterial = (option) => {
  const texturesToLoad = {};
  if (option?.mapUrl) {
    texturesToLoad.map = option.mapUrl;
  }
  if (option?.normalMapUrl) {
    texturesToLoad.normalMap = option.normalMapUrl;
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

  return <meshStandardMaterial {...textureProps} color={option?.color} />;
};

// This component correctly renders a single mesh with a dynamic material.
const CustomMesh = ({ node, customizationOption, overrideProps = {} }) => {
  const material = useCustomMaterial(customizationOption);

  return (
    <mesh
      geometry={node.geometry}
      position={overrideProps.position || node.position}
      rotation={overrideProps.rotation || node.rotation}
      scale={overrideProps.scale || node.scale}
      castShadow
    >
      {/* The material must be a CHILD of the mesh, not a prop. */}
      {material}
    </mesh>
  );
};

const DynamicModel = ({ nodes, product }) => {
  const customization = useProductStore((state) => state.customization);

  const allCustomizableMeshes = Object.keys(product.meshMapping).flatMap(
    (property) =>
      product.meshMapping[property].map((props) => ({
        ...props,
        property, // Add the property name (e.g., 'cushion', 'finish') to each mesh info
        node: nodes[props.name],
      }))
  );

  const allCustomizableNames = allCustomizableMeshes.map((m) => m.name);

  return (
    <group>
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
    brightness,
    contrast,
    saturation,
  } = useProductStore();

  // Safeguard against rendering when the product is not yet loaded.
  if (!product) {
    return null;
  }

  const { nodes } = useGLTF(product.modelUrl);

  return (
    <>
      <OrbitControls autoRotate={isAutoRotating} />

      <Stage
        key={environmentUrl}
        intensity={1}
        shadows={{
          type: "contact",
          opacity: shadowOpacity,
          blur: shadowBlur,
        }}
        environment={{
          files: environmentUrl,
          background: showBackground,
        }}
      >
        <DynamicModel nodes={nodes} product={product} />
      </Stage>

      <EffectComposer>
        <BrightnessContrast brightness={brightness} contrast={contrast} />
        <HueSaturation hue={0} saturation={saturation} />
        <Vignette eskil={false} offset={0.1} darkness={0.8} />
      </EffectComposer>
    </>
  );
};

export default ModelViewer;
