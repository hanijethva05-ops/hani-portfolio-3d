import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/hani-portfolio-3d/",
  build: {
    chunkSizeWarningLimit: 1200,
  },
});