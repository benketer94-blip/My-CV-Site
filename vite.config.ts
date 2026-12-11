import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  if (!process.env["GEMINI_API_KEY"] && env["GEMINI_API_KEY"]) {
    process.env["GEMINI_API_KEY"] = env["GEMINI_API_KEY"];
  }

  return {
    resolve: {
      tsconfigPaths: true,
    },
    optimizeDeps: {
      noDiscovery: true,
      exclude: ["@tanstack/react-store"],
    },
    server: {
      port: 5180,
      strictPort: true,
    },
    plugins: [
      // The custom SSR wrapper is kept for builds; the generated entry avoids dev SSR hangs.
      tanstackStart(command === "build" ? { server: { entry: "server" } } : {}),
      viteReact(),
      tailwindcss(),
    ],
  };
});
