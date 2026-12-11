import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The React dev server (port 5173) forwards every /api request to the existing
// Express backend (port 5000). Because the browser only talks to 5173, no CORS
// changes are needed on the backend.
const backend = { "/api": { target: "http://localhost:5000", changeOrigin: true } };

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: backend },
  preview: { port: 4173, proxy: backend },
});
