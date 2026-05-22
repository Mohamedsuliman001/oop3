import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";
import { AuthProvider } from "./services/AuthContext";
import { ThemeProvider } from "./services/ThemeContext";
import { LanguageProvider } from "./services/LanguageContext";
import { ToastProvider } from "./services/ToastContext";
import { initializeAuthData } from "./services/authService";

initializeAuthData();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <AuthProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </AuthProvider>
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
