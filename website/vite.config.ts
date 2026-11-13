import path from "path";
import { defineConfig } from "vite";

// Plugins:
import tailwindcss from "@tailwindcss/vite";
import devtoolsJson from "vite-plugin-devtools-json";
import { reactRouter } from "@react-router/dev/vite";

const dirname = import.meta.dirname;

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(dirname, "app"),
      "@react-symbols/icons": path.resolve(dirname, "../library/src"),
      "@react-symbols/icons/utils": path.resolve(
        dirname,
        "../library/src/utils",
      ),
    },
  },
  plugins: [reactRouter(), tailwindcss(), devtoolsJson()],
});
