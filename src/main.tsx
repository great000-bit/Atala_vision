import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./index.css";

// Ensure the app always renders something
const renderApp = () => {
  const rootElement = document.getElementById("root");

  if (rootElement) {
    const root = createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>
    );
  } else {
    // Fallback: Create root element if missing
    const fallbackRoot = document.createElement("div");
    fallbackRoot.id = "root";
    document.body.appendChild(fallbackRoot);
    const root = createRoot(fallbackRoot);
    root.render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>
    );
  }
};

// Execute render
try {
  renderApp();
} catch (error) {
  console.error("Critical render error:", error);
  document.body.innerHTML = `
    <div style="min-height:100vh;background:#000d1d;color:white;display:flex;align-items:center;justify-content:center;padding:20px;text-align:center;">
      <div>
        <h1 style="font-size:24px;margin-bottom:16px;">Loading Atlantic Creators...</h1>
        <p style="color:#888;margin-bottom:24px;">Please refresh the page if this persists.</p>
        <button onclick="window.location.reload()" style="padding:12px 24px;background:#ed5041;color:white;border:none;border-radius:8px;cursor:pointer;">
          Refresh Page
        </button>
      </div>
    </div>
  `;
}