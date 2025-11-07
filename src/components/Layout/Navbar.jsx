import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

export default function Navbar({ onLogout }) {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        top: 0,
        left: 0,
        right: 0,
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(15px)",
        boxShadow: "0 4px 30px rgba(0,0,0,0.15)",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
        px: { xs: 2, md: 5 },
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: 70,
        }}
      >
        {/* Logo */}
        <Typography
          variant="h5"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 900,
            color: "#009879",
            textShadow: "0 2px 10px rgba(0,0,0,0.25)",
            cursor: "pointer",
          }}
        >
          CloudVault
        </Typography>

        {/* Navigation Links */}
        <Box sx={{ display: "flex", gap: 3 }}>
          {["My Files", "Upload", "Profile"].map((link) => (
            <Button
              key={link}
              color="inherit"
              sx={{
                color: "white",
                fontWeight: 500,
                textTransform: "none",
                "&:hover": {
                  color: "#00ff9c",
                },
              }}
            >
              {link}
            </Button>
          ))}
        </Box>

        {/* Logout */}
        <Button
          variant="outlined"
          startIcon={<LogoutIcon />}
          onClick={onLogout}
          sx={{
            borderRadius: 5,
            fontWeight: 600,
            fontSize: "0.95rem",
            color: "#fff",
            borderColor: "rgba(255,255,255,0.6)",
            "&:hover": {
              borderColor: "#00ff9c",
              backgroundColor: "rgba(0,255,156,0.1)",
            },
          }}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
