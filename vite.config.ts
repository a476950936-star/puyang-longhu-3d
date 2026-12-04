import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

/** 构建时从 dist 中移除未被引用的本地参考图目录 public/refs */
function excludeRefsFromDist(): Plugin {
  let rootDir = process.cwd();
  let outDir = 'dist';
  return {
    name: 'exclude-refs-from-dist',
    apply: 'build',
    configResolved(config) {
      rootDir = config.root;
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      rmSync(resolve(rootDir, outDir, 'refs'), { recursive: true, force: true });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [excludeRefsFromDist()],
  server: {
    host: true,
    port: 5173,
    strictPort: false,
  },
  build: {
    target: 'esnext',
    chunkSizeWarningLimit: 1200,
  },
});
