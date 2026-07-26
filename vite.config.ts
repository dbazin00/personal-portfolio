import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    cssMinify: "lightningcss",
    emptyOutDir: true,
    outDir: "dist",
    target: "es2022",
  },
});
