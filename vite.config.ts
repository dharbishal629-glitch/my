import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const port = Number(process.env.PORT || "3000");

export default defineConfig({
  base: "/",
  define: {
    "import.meta.env.VITE_API_BASE_URL":   JSON.stringify(process.env.VITE_API_BASE_URL   || ""),
    "import.meta.env.VITE_WORKER_API_KEY": JSON.stringify(process.env.VITE_WORKER_API_KEY || ""),
    "import.meta.env.VITE_ADMIN_KEY":      JSON.stringify(process.env.VITE_ADMIN_KEY      || ""),
    "import.meta.env.VITE_TOTP_SECRET":    JSON.stringify(process.env.VITE_TOTP_SECRET    || ""),
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
    dedupe: ["react", "react-dom"],
  },
  build: { outDir: "dist", emptyOutDir: true },
  server:  { port, host: "0.0.0.0", allowedHosts: true },
  preview: { port, host: "0.0.0.0", allowedHosts: true },
});
