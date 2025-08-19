import React, { useContext } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import ToggleButton from "./ToggleButton";
import { HeaderContext } from "../../context/HeaderContext";

export default function Header() {
  const { isBlack } = useContext(HeaderContext);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundColor: isBlack ? "black" : "white", // Only header changes
          color: isBlack ? "white" : "black",
          boxShadow: "none",
          borderBottom: "2px solid #ddd",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* LEFT: Logo + Avatar */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              component="img"
              src="https://www.intervaledu.com/static/web/images/logo/logo-dark.png"
              alt="Logo"
              sx={{
                 height: { xs: 24, sm: 32, md: 40 },
                  width: 'auto',
               }}
            />
            <Tooltip title="Open settings">
              <Avatar
                alt="Remy Sharp"
                src="https://portal.teaminterval.net/static/media/map.7dd1ec7c87cddefd09e4.gif"
                sx={{
                   width: { xs: 24, sm: 32, md: 40 },
                   height: { xs: 24, sm: 32, md: 40 },
                   marginBottom:{ xs: 0, sm: 0, md: 0.5}
                }}
              />
            </Tooltip>
          </Box>

          {/* RIGHT: Toggle */}
          <ToggleButton />
        </Toolbar>
      </AppBar>
    </Box>
  );
}
