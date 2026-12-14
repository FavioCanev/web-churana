import { defineConfig } from 'astro/config';

// Sitio estático de Churana. ASTRO_BASE se usa solo en la vista previa temporal de GitHub Pages.
export default defineConfig({
  output: 'static',
  ...(process.env.ASTRO_BASE ? { base: process.env.ASTRO_BASE } : {}),
});
