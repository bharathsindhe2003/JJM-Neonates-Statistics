import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import "./index.css";
import App from "./App.jsx";

const theme = createTheme({
    palette: {
        primary: { main: "rgb(0, 69, 139)", dark: "#003B78", light: "#4D82B8" },
        secondary: { main: "#4D82B8" },
        background: { default: "#EEF4FA", paper: "#FFFFFF" },
        text: { primary: "#18324A", secondary: "#60758A" },
    },
    typography: {
        fontFamily: '"Segoe UI", Inter, Arial, sans-serif',
    },
    shape: { borderRadius: 12 },
});

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
        </ThemeProvider>
    </StrictMode>,
);
