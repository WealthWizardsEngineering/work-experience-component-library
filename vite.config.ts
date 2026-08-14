import { isAbsolute, resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { libInjectCss } from "vite-plugin-lib-inject-css";

const external = (id: string) =>
  !id.startsWith(".") &&
  !id.startsWith("/") &&
  !id.startsWith("\0") &&
  !isAbsolute(id);

export default defineConfig({
  plugins: [react(), libInjectCss()],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      fileName: () => "index.js",
      formats: ["es"],
    },
    cssCodeSplit: true,
    rollupOptions: {
      external,
      output: {
        assetFileNames: "work-experience-component-library.css",
      },
    },
    emptyOutDir: true,
  },
  css: {
    modules: {
      generateScopedName: "WEX-[name]__[local]",
      localsConvention: "camelCase",
    },
  },
});
