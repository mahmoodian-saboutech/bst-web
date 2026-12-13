import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(root, "docs");

function spaFromAppHtml() {
  return {
    name: "spa-from-app-html",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === "/" || req.url?.startsWith("/index.html")) {
          req.url = "/app.html";
        }
        next();
      });
    },
    closeBundle() {
      const from = path.join(outDir, "app.html");
      const to = path.join(outDir, "index.html");
      if (fs.existsSync(from)) {
        fs.renameSync(from, to);
      }
      fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), spaFromAppHtml()],
  base: "./",
  build: {
    outDir: "docs",
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(root, "app.html"),
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(root, "src"),
    },
  },
});
