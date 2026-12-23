import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "jfh-2025",
    compatibilityDate: "2026-02-26",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
