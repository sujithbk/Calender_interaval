import React, { useContext } from "react";
import IconButton from "@mui/material/IconButton";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import SunnyIcon from "@mui/icons-material/Sunny";
import { HeaderContext } from "../../context/HeaderContext";

const ToggleButton = () => {
  const { isBlack, toggleHeaderColor } = useContext(HeaderContext);

  return (
    <IconButton
      onClick={toggleHeaderColor}
      sx={{
        display: "flex",
        alignItems: "center",
        borderRadius: "9999px",
        border: "1px solid #ccc",
        padding: "4px 8px",
        gap: 1,
        backgroundColor: "white",
      }}
    >
      {isBlack ? (
        <SunnyIcon color="primary" />
      ) : (
        <NightsStayIcon color="primary" />
      )}
    </IconButton>
  );
};

export default ToggleButton;
