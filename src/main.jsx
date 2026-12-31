// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./router";
import ContentProtection from "@/components/ContentProtection";
import { AppLoaderProvider } from "@/context/AppLoaderContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContentProtection />
    <AppLoaderProvider>
      <RouterProvider router={router} />
    </AppLoaderProvider>
  </StrictMode>
);
