import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function Footer() {
  // State to track footer color toggle
  const [isGreen, setIsGreen] = useState(true);

  const handleToggle = () => {
    setIsGreen((prev) => !prev);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          top: "auto",
          bottom: 0,
          backgroundColor: isGreen ? "green" : "red",
          color: "white",
          boxShadow: "none",
          paddingY: 1,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Empty Box for left spacing (to center heading visually) */}
          <Box sx={{ width: "33%" }} />

          {/* Center Heading */}
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            Footer
          </Typography>

          {/* Toggle Button on Right */}
          <Box sx={{ width: "33%", display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              onClick={handleToggle}
              sx={{
                backgroundColor: isGreen ? "red" : "green",
                "&:hover": {
                  backgroundColor: isGreen ? "#cc0000" : "#006400",
                },
                color: "white",
              }}
            >
              {isGreen ? "Red" : "Green"}
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
