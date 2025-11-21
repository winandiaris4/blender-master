import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";
import { Canvas } from "@react-three/fiber";
import ExperienceDiningChair from "./components/ExperienceDiningChair";
import ExperienceSectional from "./components/ExperienceSectional";
import Configurator from "./components/Configurator";
import { CustomizationProvider } from "./contexts/Customization";
import { Routes, Route } from "react-router-dom";
import React, { useRef } from 'react';
import ProductPage from "./pages/ProductPage";
// import { CameraControls } from '@react-three/drei';
// import { OrbitControls } from "@react-three/drei";

function App() {
  return (
    <CustomizationProvider>
      <Routes>
        <Route
            path="/"
            element={
              <div className="App">
                <h2>New Data-Driven Pages</h2>
                <ul>
                    <li><a href="/product/vento-dining-chair">Dining Chair (New)</a></li>
                    <li><a href="/product/brie-sectional">Sectional Chair (New)</a></li>
                    <li><a href="/product/artisan-dining-chair">Artisan Dining Chair (New)</a></li>
                    <li><a href="/product/vento-dining-chair-alu">Vento Dining Chair (Alu)</a></li>

                </ul>
                <hr />
                <h2>Old Static Components</h2>
                <ul>
                    <li><a href="/chair">Dining Chair</a></li>
                    <li><a href="/sectional">Sectional Chair</a></li>
                </ul>
              </div>
            }
        />
        <Route
          path="/chair"
          element={
            <div className="App">
              <Canvas dpr={[1, 2]} camera={{fov: 15}}>
                <ExperienceDiningChair />
              </Canvas>
              <Configurator />
            </div>
          }
        />
        <Route
          path="/sectional"
          element={
            <div className="App">
              <Canvas dpr={[1, 2]} camera={{fov: 50}}>
                <ExperienceSectional />
              </Canvas>
              <Configurator />
            </div>
          }
        />
        <Route path="/product/:productId" element={<ProductPage />} />
      </Routes>
    </CustomizationProvider>
  );
}

export default App;
