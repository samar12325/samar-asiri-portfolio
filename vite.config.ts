import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "127.0.0.1",
    port: 3001,
  },
  plugins: [
    react(),
    {
      name: "preview-english-page",
      configurePreviewServer(server) {
        // Serve the prerendered page before Vite's SPA fallback handles /en.
        server.middlewares.use((req, _res, next) => {
          if (req.url?.split("?")[0] === "/en") {
            req.url = req.url.replace("/en", "/en/index.html");
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
