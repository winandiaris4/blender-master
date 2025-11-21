import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../data/api";
import useProductStore from "../stores/useProductStore";
import ModelViewer from "../components/professional/ModelViewer";
import DynamicConfigurator from "../components/professional/DynamicConfigurator";
import { Canvas } from "@react-three/fiber";

const ProductPage = () => {
  const { productId } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const setProduct = useProductStore((state) => state.setProduct);
  const { uiVisible, toggleUi } = useProductStore();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const productData = await fetchProductById(productId);
        setProduct(productData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [productId, setProduct]);

  const buttonStyle = {
    position: "absolute",
    top: "20px",
    right: "20px",
    zIndex: 1000,
    padding: "10px",
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    border: "none",
    color: "#333333",
    cursor: "pointer",
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="App">
      <button style={buttonStyle} onClick={toggleUi}>
        {uiVisible ? "Hide UI" : "Show UI"}
      </button>
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 60, position: [1, 0.5, 0] }}>
        <ModelViewer />
      </Canvas>
      <DynamicConfigurator />
    </div>
  );
};

export default ProductPage;
