// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://0xpatti.dev',
  // 'preserve' maps src/pages/posts/[slug].astro -> /posts/<slug>.html and
  // src/pages/about/index.astro -> /about/index.html, so every URL from the
  // hand-built site keeps working without redirects.
  build: { format: 'preserve' },
  // Astro 7 defaults to 'jsx' whitespace rules; keep the classic behaviour so
  // spaces between inline elements render exactly like the old HTML.
  compressHTML: true,
  integrations: [
    sitemap({
      // The sitemap integration emits extensionless URLs (/about, /posts/x).
      // Rewrite them to the real, canonical URLs that 'preserve' produces.
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname.startsWith('/posts/') && !url.pathname.endsWith('.html')) {
          url.pathname += '.html';
        } else if (!url.pathname.endsWith('/') && !/\.[a-z]+$/i.test(url.pathname)) {
          url.pathname += '/';
        }
        item.url = url.href;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
