import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import authService from "../../services/auth";

export default function Login() {
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (!email) return alert("Enter your email!");
    authService.login(email);
    window.location.href = "/dashboard";
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #7f00ff 0%, #00ff9c 50%, #009879 100%)",
        backgroundSize: "400% 400%",
        animation: "gradientShift 10s ease infinite",
      }}
    >
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <Container maxWidth="xs">
        <Card
          elevation={5}
          sx={{
            borderRadius: 4,
            backdropFilter: "blur(12px)",
            background: "rgba(255,255,255,0.2)",
            boxShadow: "0 8px 40px rgba(0,152,121,0.3)",
            border: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          <CardContent sx={{ textAlign: "center", py: 5 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                mb: 1,
                fontFamily: "'Poppins', sans-serif",
                background: "linear-gradient(90deg, #7f00ff, #00ff9c, #009879)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              CloudVault
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{
                color: "rgba(255,255,255,0.9)",
                mb: 4,
                fontWeight: 500,
              }}
            >
              Secure your world, one file at a time
            </Typography>

            <TextField
              fullWidth
              label="Enter your email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "rgba(255,255,255,0.9)",
                  borderRadius: "10px",
                },
              }}
            />

            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleLogin}
              sx={{
                py: 1.3,
                fontWeight: 600,
                fontSize: "1rem",
                borderRadius: "10px",
                background:
                  "linear-gradient(90deg, #009879, #00ff9c, #7f00ff)",
                color: "#fff",
                boxShadow: "0 6px 20px rgba(0,152,121,0.4)",
                "&:hover": {
                  background:
                    "linear-gradient(90deg, #00b386, #00e6a8, #9b30ff)",
                },
              }}
            >
              Continue
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
