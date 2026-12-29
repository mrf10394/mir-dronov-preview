import { defineConfig } from 'vite';

export default defineConfig({
  base: '/mir-dronov/',
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: { input: { main: 'index.html', lab: 'lab.html' } }
  }
});
