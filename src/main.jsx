import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import { DeveloperProvider } from "./context/DeveloperContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { AppSettingsProvider } from "./context/AppSettingsContext";
import { AdminAuthProvider } from "./context/AdminAuthContext";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppSettingsProvider>
        <AdminAuthProvider>
          <FavoritesProvider>
            <DeveloperProvider>
              <App />
            </DeveloperProvider>
          </FavoritesProvider>
        </AdminAuthProvider>
      </AppSettingsProvider>
    </BrowserRouter>
  </React.StrictMode>
);