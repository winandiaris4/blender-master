import { createContext, useContext, useState } from "react";

// Option 1 (frame)
const finishColors = [
  {
    // color: "#f5b55f",
    color: "#c0a076",
    name: "Natural",
  },
  {
    color: "#b2a59c",
    name: "Weathered",
  },
];

// Option 2 (Cushion)
const cushionColors = [
  {
    color: "#83a6a0",
    name: "green",
  },
  {
    color: "#437282",
    name: "blue",
  },
  {
    color: "#59555b",
    name: "grey",
  },
  {
    color: "#222222",
    name: "black",
  },
  {
    color: "#ececec",
    name: "white",
  },
];

const CustomizationContext = createContext({});

export const CustomizationProvider = (props) => {
  const [material, setMaterial] = useState("leather");

  const [finishColor, setFinishColor] = useState(finishColors[0]);
  const [cushionColor, setCushionColor] = useState(cushionColors[0]);

  return (
    <CustomizationContext.Provider
      value={{
        // material,
        // setMaterial,
        finishColors,
        finishColor,
        setFinishColor,
        cushionColors,
        cushionColor,
        setCushionColor,
      }}
    >
      {props.children}
    </CustomizationContext.Provider>
  );
};

export const useCustomization = () => {
  const context = useContext(CustomizationContext);
  return context;
};
