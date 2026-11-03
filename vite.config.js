import { defineConfig } from "vite";
import { resolve } from "path";

// two pages: website (index.html) + dashboard (dashboard.html)
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        dashboard: resolve(__dirname, "dashboard.html")
      }
    }
  }
});