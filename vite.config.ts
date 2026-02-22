import { defineConfig } from 'vite';

export default defineConfig({
  base: '/games/flappy-bird/',
  test: {
    environment: 'node',
    include: ['tests/**/*.spec.ts']
  }
});
