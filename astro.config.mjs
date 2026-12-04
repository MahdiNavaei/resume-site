import { defineConfig } from 'astro/config';

const site = process.env.PORTFOLIO_SITE_URL || 'https://mahdinavaei.github.io';
const base = process.env.PORTFOLIO_BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
