// @ts-check

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

/**
 * Mantle UI は package.json に exports が無く、`@mantle-ui/react/api` のような
 * ディレクトリ import を使う。Node の ESM では解決できないため、SSR 系の環境でも Vite にバンドルさせる。
 */
const bundleMantleUi = {
  name: 'bundle-mantle-ui',
  configEnvironment() {
    return { resolve: { noExternal: ['@mantle-ui/react'] } };
  },
};

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss(), bundleMantleUi],
  },

  integrations: [mdx(), react()],
});
