import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import { defineConfig, Plugin } from "vite";
import { resolve } from "path";
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import { splitVendorChunkPlugin } from 'vite';

const htmlPlugin = (): Plugin => {
  return {
    name: 'html-transform',
    transformIndexHtml(html) {
      return html;
    }
  };
};

export default defineConfig({
  plugins: [
    react(),
    htmlPlugin(),
    splitVendorChunkPlugin(),
    ViteImageOptimizer({
      png: {
        quality: 80,
        compressionLevel: 9,
      },
      jpg: {
        quality: 80,
      },
      jpeg: {
        quality: 80,
      },
      webp: {
        quality: 80,
        lossless: false,
        effort: 6,
      },
    }),
  ],
  base: "/",
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
  build: {
    minify: 'esbuild',
    cssMinify: true,
    target: 'esnext',
    assetsInlineLimit: 4096,
    modulePreload: {
      polyfill: false
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: false,
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-accordion'],
          analytics: ['./src/utils/analytics.ts'],
          forms: ['./src/utils/hubspotLoader.ts']
        }
      },
      input: {
        main: resolve(__dirname, 'index.html')
      },
    },
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    copyPublicDir: true,
    chunkSizeWarningLimit: 1500,
    reportCompressedSize: false
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom']
  }
});
