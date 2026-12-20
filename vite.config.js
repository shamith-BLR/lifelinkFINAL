import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative asset paths work on both GitHub project pages and custom domains.
  base: "./",
  plugins: [react()],
  server: {
    port: 5173,
    // Optional: forward /api calls to FastAPI during development.
    proxy: { "/api": "http://127.0.0.1:8000" },
  },
});
