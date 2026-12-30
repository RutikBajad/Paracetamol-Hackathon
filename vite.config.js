import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(process.cwd(), 'src'),
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'copy-hospital-navigation-assets',
      generateBundle() {
        const output = resolve(process.cwd(), 'dist', '3d_navigation');
        mkdirSync(output, { recursive: true });
        copyFileSync(
          resolve(process.cwd(), '3d_navigation', 'clinixai-medical-center.glb'),
          resolve(output, 'clinixai-medical-center.glb'),
        );
        copyFileSync(
          resolve(process.cwd(), '3d_navigation', 'clinixai-navigation.json'),
          resolve(output, 'clinixai-navigation.json'),
        );
      },
    },
  ],
});
