import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: { modulePreload: { polyfill: false }, rollupOptions: { output: {
    entryFileNames(chunk) {
      const name = chunk.name === "index" ? "main" : chunk.name;
      return `assets/${name}.js`;
    },
    chunkFileNames: "assets/[name].js",
    assetFileNames: "assets/[name][extname]",
  } } },
});
