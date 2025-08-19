import React, { createContext, useState } from "react";

// Create Context
export const FooterContext = createContext();

// Provider Component
export const FooterProvider = ({ children }) => {
  // Manage color state here
  const [isGreen, setIsGreen] = useState(true);

  // Toggle Color
  const toggleFooterColor = () => {
    setIsGreen((prev) => !prev);
  };

  return (
    <FooterContext.Provider value={{ isGreen, toggleFooterColor }}>
      {children}
    </FooterContext.Provider>
  );
};
