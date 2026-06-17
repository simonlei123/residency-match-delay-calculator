import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: process.env.GITHUB_PAGES_BASE ?? "/",
  build: {
    emptyOutDir: true,
    outDir: "../pages-dist",
    sourcemap: true,
  },
  plugins: [react()],
  publicDir: "../public",
  resolve: {
    alias: {
      "@": projectRoot,
    },
  },
  root: "pages",
});
