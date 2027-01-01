import { defineConfig, triggers } from "cf/config";

// A plain static site: `npm run build` fills dist/, `npm run deploy` uploads it and makes it public.
// Both names already have DNS records from before this site (a registrar's landing page), and
// Cloudflare won't take over a name that has one. A route answers before that record's own
// address is contacted, so the records can stay as they are.
const home = "stored.net";

export default defineConfig({
  worker: {
    name: "stored-datacenter",
    compatibilityDate: "2026-12-26",
    triggers: [home, `www.${home}`].map((name) => triggers.fetch({ pattern: `${name}/*`, zone: home })),
    assets: { notFoundHandling: "404-page" },
    // Only those names serve the site; the spare workers.dev address is switched off.
    workersDev: false,
  },
});
