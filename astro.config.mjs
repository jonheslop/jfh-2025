// @ts-check

import cloudflare from "@astrojs/cloudflare";
import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import varlockAstroIntegration from "@varlock/astro-integration";
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://jonheslop.com",
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
  adapter: cloudflare({
    imageService: "compile",
  }),
  fonts: [
    {
      provider: fontProviders.local(),
      name: "soehne",
      cssVariable: "--font-soehne",
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/fonts/soehne-web-buch.woff2"],
          },
          {
            weight: 400,
            style: "italic",
            src: ["./src/fonts/soehne-web-buch-kursiv.woff2"],
          },
          {
            weight: 600,
            style: "normal",
            src: ["./src/fonts/soehne-halbfett.woff2"],
          },
        ],
      },
    },
  ],
  markdown: {
    processor: satteri({
      features: { directive: true },
    }),
  },
  integrations: [mdx(), varlockAstroIntegration()],
});
