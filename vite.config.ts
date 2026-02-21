import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  server: {
    host: "0.0.0.0",
    allowedHosts: ["spacescanner.murraygrov.es", "starscanner.murrax.dev"],
  },
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
});
