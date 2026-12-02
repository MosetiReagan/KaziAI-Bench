import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Resolve assets beside index.html when served from a GitHub Pages project path.
  base: "./",
  server: {
    port: 3000,
    host: "0.0.0.0",
  },
});
