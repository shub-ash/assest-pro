import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@asset_pro/ui/src/index.css";`,
      },
    },
  },

  resolve: {
    alias: {
      "@asset_pro/ui": path.resolve(__dirname, "../../packages/ui/src"),
    },
  },
  optimizeDeps: {
    include: ["@asset_pro/ui"],
  },
  server: {
    fs: {
      allow: [".."], // Allow access to parent folders
    },
  },
});
