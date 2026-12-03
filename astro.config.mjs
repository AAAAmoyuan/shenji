import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL;
const base = process.env.BASE_PATH || '/';
const isBuild =
  process.env.npm_lifecycle_event === 'build' || process.argv.includes('build');

if (isBuild && !site) {
  throw new Error(
    'SITE_URL is required for production builds. Example: SITE_URL="https://example.com" npm run build',
  );
}

export default defineConfig({
  site: site ?? 'http://localhost:4321',
  base,
  output: 'static',
  build: {
    format: 'directory',
  },
  trailingSlash: 'ignore',
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
});
