// @ts-check
import { defineConfig } from "astro/config";

// Static output: deploy `dist/` to any static host.
// SITE_URL env overrides canonical origin (e.g. preview deploys).
export default defineConfig({
  site: process.env.SITE_URL ?? "https://wishlist.graysn.com",
  output: "static",
  trailingSlash: "ignore",
});
