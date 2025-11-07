import React, { useEffect, useState } from "react";
import {
  Container,
  Box,
  Card,
  CardContent,
} from "@mui/material";
import authService from "../../services/auth";
import FileUpload from "./FileUpload";
import FileList from "./FileList";
import Navbar from "../Layout/Navbar"; // 👈 New navbar component

export default function Dashboard() {
  const [userId, setUserId] = useState(null);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const id = authService.getUserId();
    if (!id) window.location.href = "/";
    else setUserId(id);
  }, []);

  const handleLogout = () => {
    authService.logout();
    window.location.href = "/";
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #7f00ff 0%, #00ff9c 50%, #009879 100%)",
        backgroundSize: "300% 300%",
        animation: "gradientShift 12s ease infinite",
        py: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: "inset 0 0 250px rgba(0,152,121,0.2)",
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

      {/* Floating Navbar */}
      <Navbar onLogout={handleLogout} />

      <Container
        maxWidth="md"
        sx={{
          mt: 12, // space below navbar
          position: "relative",
        }}
      >
        {/* Upload Section */}
        <Card
          sx={{
            borderRadius: 5,
            mb: 5,
            p: 2,
            boxShadow:
              "0 8px 35px rgba(0,0,0,0.25), inset 0 0 10px rgba(127,0,255,0.1)",
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.85), rgba(250,255,255,0.65))",
            border: "1px solid rgba(0,152,121,0.25)",
          }}
        >
          <CardContent>
            <FileUpload onUploadSuccess={() => setRefresh(!refresh)} />
          </CardContent>
        </Card>

        {/* Files Section */}
        <Card
          sx={{
            borderRadius: 5,
            px: 2,
            py: 1,
            boxShadow:
              "0 8px 35px rgba(0,0,0,0.25), inset 0 0 10px rgba(0,152,121,0.1)",
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(250,255,255,0.7))",
            border: "1px solid rgba(0,152,121,0.25)",
          }}
        >
          <CardContent>
            <FileList key={refresh} userId={userId} />
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
