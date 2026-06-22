// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// IMPORTANT: change `site` to your real domain before deploying.
// It drives canonical URLs, Open Graph URLs, and the sitemap.
export default defineConfig({
  site: "https://your-domain.com",
  integrations: [sitemap()],
});
