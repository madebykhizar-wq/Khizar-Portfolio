// @ts-check
import { defineConfig } from 'astro/config';

// Static-first build. Vercel serves `dist/` and the root-level `api/` folder
// as Vercel Functions (Studio OS, admin, packaging brief, contact).
export default defineConfig({
  site: 'https://www.madebykhizar.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  image: {
    // Remote project media is served from Supabase Storage and Behance's CDN;
    // free-licence stock photos (src/data/stock.ts) come from Unsplash.
    domains: ['ahmmjhubfwhazewptrad.supabase.co', 'mir-s3-cdn-cf.behance.net', 'images.unsplash.com'],
  },
  devToolbar: { enabled: false },
});
