import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

const apiTarget = process.env.VITE_API_PROXY_TARGET ?? "http://127.0.0.1:3000";

/** Vercel sets VERCEL=1 during builds; Cloudflare uses CF_PAGES or explicit NITRO_PRESET. */
const nitroPreset =
  process.env.NITRO_PRESET ??
  (process.env.VERCEL ? "vercel" : process.env.CF_PAGES ? "cloudflare_module" : undefined);

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
    }),
    viteReact(),
    nitro({
      ...(nitroPreset ? { preset: nitroPreset } : {}),
      devProxy: {
        "/api/v1": apiTarget,
      },
    }),
  ],
  server: {
    proxy: {
      "/api/v1": {
        target: apiTarget,
        changeOrigin: true,
      },
    },
  },
});
