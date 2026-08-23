import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Register Service Worker for PWA (disabled in development to avoid caching issues)
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("Service Worker registered successfully:", registration.scope);
        
        // Check for updates every hour
        setInterval(() => {
          registration.update();
        }, 3600000); // 1 hour
      })
      .catch((error) => {
        console.log("Service Worker registration failed:", error);
      });
  });
} else if ("serviceWorker" in navigator && import.meta.env.DEV) {
  // Unregister service worker in development
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => {
      registration.unregister();
      console.log("Service Worker unregistered for development");
    });
  });
}

createRoot(document.getElementById("root")!).render(<App />);
