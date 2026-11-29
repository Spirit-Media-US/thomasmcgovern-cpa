import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import inline from '@playform/inline';
// Amazon Associates tag on every Amazon link (Kevin 2026-11-29 L3395 + L3397). Vendored copy of the master in
// /home/deploy/bin/smp-amazon-link — refresh with `smp-amazon-link install .`, never edit it here.
import smpAmazonAssociates from "./scripts/smp-amazon-link/astro.mjs";

export default defineConfig({
  site: 'https://thomasmcgovern.cpa',
  integrations: [smpAmazonAssociates(), 
    sitemap(),
    // Beasties: extract above-fold critical CSS, inline it, async-load the rest.
    inline(),
  ],
  build: {
    // Let Beasties handle critical inlining; keep auto for the rest.
    inlineStylesheets: 'auto',
  },
  vite: {
    server: { allowedHosts: ['preview.spiritmediapublishing.com'] },
    plugins: [tailwindcss()],
  },
});
