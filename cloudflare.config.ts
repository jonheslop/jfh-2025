import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "jfh-2025",
    compatibilityDate: "2026-08-04",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
