// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Cambiar por el dominio definitivo cuando se compre.
  // Habilita canonical y URLs absolutas en metadatos.
  site: 'https://centromedicodelaplanta.com.ar',
  integrations: [react()],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true
});
