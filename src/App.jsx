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
              <Canvas dpr={[1, 2]} camera={{fov: 50}}>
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
      </Routes>
    </CustomizationProvider>
  );
}

export default App;
