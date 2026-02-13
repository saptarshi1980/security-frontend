import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/security/",
  plugins: [react()],
  server: {
    proxy: {
      // proxy all /security/api requests to your backend
      '/security/api': {
        target:  'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/security\/api/, '/api'), 
        // removes /security/api prefix when forwarding to backend
      },
    },
  },
});
