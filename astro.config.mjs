import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://tcu572.com',
  // "file" genera /about/tcu.html (en vez de /about/tcu/index.html),
  // así todas las URLs actuales del sitio siguen funcionando igual.
  build: { format: 'file' },
  trailingSlash: 'never',
});
