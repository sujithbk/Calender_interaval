
import React, { createContext, useState } from "react";

// Create Context
export const HeaderContext = createContext();

// Provider Component
export const HeaderProvider = ({ children }) => {
  const [isBlack, setIsBlack] = useState(false); // false = default, true = black

  // Toggle between black and default
  const toggleHeaderColor = () => {
    setIsBlack((prev) => !prev);
  };

  return (
    <HeaderContext.Provider value={{ isBlack, toggleHeaderColor }}>
      {children}
    </HeaderContext.Provider>
  );
};

