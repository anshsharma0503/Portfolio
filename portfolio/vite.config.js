import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { brandSprite } from './scripts/brand-sprite.js';

export default defineConfig({ plugins: [react(), tailwindcss(), brandSprite()] });
