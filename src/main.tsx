import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initCacheManager } from "./utils/cacheManager";

const bootApp = () => {
  const container = document.getElementById("root");
  if (container) {
    createRoot(container).render(<App />);
  }
};

// Clear stale caches on new deployments, then boot the app.
// We use .finally() to ensure the app is rendered even if initCacheManager fails or throws.
initCacheManager()
  .catch((err) => {
    console.error("[Boot] Cache manager initialization failed:", err);
  })
  .finally(() => {
    bootApp();
  });
