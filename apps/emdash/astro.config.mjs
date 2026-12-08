import { fileURLToPath } from "node:url";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
  output: "server",
  adapter: cloudflare({ configPath: "../../wrangler.jsonc", imageService: "passthrough" }),
  vite: {
    resolve: {
      alias: { "@": fileURLToPath(new URL("../../src", import.meta.url)) },
      dedupe: ["react", "react-dom"],
    },
  },
  integrations: [
    react(),
    emdash({
      ...(process.argv.includes("worker-preview") && { siteUrl: "http://localhost:8788" }),
      fonts: false,
      admin: { locales: ["en"] },
      database: d1({ binding: "DB", session: "auto", coalesce: true }),
      storage: r2({ binding: "MEDIA" }),
      plugins: [{
        id: "venmail-blog-policy",
        version: "1.0.0",
        entrypoint: fileURLToPath(new URL("./src/blog/policy.ts", import.meta.url)),
        format: "standard",
        capabilities: ["hooks.content-policy:register"],
      }],
    }),
  ],
  devToolbar: { enabled: false },
});
