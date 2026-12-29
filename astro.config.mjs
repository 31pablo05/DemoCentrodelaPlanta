// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { PENDIENTE } from './src/data/sitio.js';

// https://astro.build/config
// Mientras falten datos reales, la demo usa la URL que le da Vercel: así la
// imagen de vista previa funciona al compartir el link por WhatsApp.
const hostDemo =
  process.env.VERCEL_ENV === 'preview'
    ? process.env.VERCEL_BRANCH_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  // Cambiar por el dominio definitivo cuando se compre.
  // Habilita canonical y URLs absolutas en metadatos.
  site:
    PENDIENTE && hostDemo
      ? `https://${hostDemo}`
      : 'https://centromedicodelaplanta.com.ar',
  integrations: [react()],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true
});
