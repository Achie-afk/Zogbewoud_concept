import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

function resolvePublicSiteUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.pathname !== '/' ||
      url.search ||
      url.hash
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const publicSiteUrl = resolvePublicSiteUrl(env.PUBLIC_SITE_URL);
  const isPreview = env.VERCEL_ENV === 'preview';

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'public-seo-artifacts',
        apply: 'build',
        transformIndexHtml(html: string): string {
          if (isPreview) {
            return html.replace(
              '</head>',
              '    <meta name="robots" content="noindex, nofollow" />\n  </head>'
            );
          }
          if (!publicSiteUrl) return html;
          return html.replace(
            '</head>',
            `    <link rel="canonical" href="${publicSiteUrl}/" />\n    <meta property="og:url" content="${publicSiteUrl}/" />\n  </head>`
          );
        },
        closeBundle(): void {
          const distDir = path.resolve(import.meta.dirname, 'dist');
          if (!fs.existsSync(distDir)) return;
          if (isPreview) {
            fs.writeFileSync(
              path.join(distDir, 'robots.txt'),
              'User-agent: *\nDisallow: /\n'
            );
            return;
          }
          if (!publicSiteUrl) {
            if (env.VERCEL_ENV === 'production') {
              console.warn('PUBLIC_SITE_URL is missing or invalid; canonical URL and sitemap.xml were not generated.');
            }
            return;
          }
          fs.writeFileSync(
            path.join(distDir, 'sitemap.xml'),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${publicSiteUrl}/</loc></url>\n</urlset>\n`
          );
          fs.writeFileSync(
            path.join(distDir, 'robots.txt'),
            `User-agent: *\nAllow: /\nSitemap: ${publicSiteUrl}/sitemap.xml\n`
          );
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'motion/react', 'lucide-react'],
    },
    server: {
      // Allow AI Studio preview proxy hosts (ais-dev-*.run.app) in Vite 8+
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
