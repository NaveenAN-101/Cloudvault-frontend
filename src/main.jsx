import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  responsiveFontSizes,
} from "@mui/material";
import SnackbarProvider from "./components/common/SnackbarProvider.jsx";

let theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#006D5B" }, // Dark Jade Green
    secondary: { main: "#8A2BE2" }, // Purple
    background: { default: "#F6F7FB", paper: "#FFFFFF" },
    success: { main: "#4CAF50" },
    error: { main: "#F44336" },
    info: { main: "#651FFF" },
  },
  typography: {
    fontFamily: "'Poppins', 'Inter', sans-serif",
    h3: { fontWeight: 800, letterSpacing: "-0.5px" },
    h5: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
});

theme = responsiveFontSizes(theme);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider>
        <App />
      </SnackbarProvider>
    </ThemeProvider>
  </React.StrictMode>
);
