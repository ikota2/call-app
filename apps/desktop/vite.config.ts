import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig({
  plugins: [svelte()],

  resolve: {
    alias: {
      "@app": "/src/app",
      "@pages": "/src/pages",
      "@widgets": "/src/widgets",
      "@features": "/src/features",
      "@entities": "/src/entities",
      "@shared": "/src/shared",
    },
  },

  // Tauri expects a fixed port in dev mode
  server: {
    port: 1420,
    strictPort: true,
  },

  // Produce output for Tauri to bundle
  build: {
    target: "esnext",
    outDir: "dist",
  },
});
