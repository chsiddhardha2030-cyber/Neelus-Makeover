
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Serves .CR2 files that hold JPEG image data with an image/jpeg MIME type in dev
 * and emits them as .jpeg assets during production builds.
 */
function cr2JpegAssetPlugin() {
  const virtualPrefix = '/@cr2-jpeg/';
  let isBuild = false;
  let rootDir = process.cwd();

  return {
    name: 'cr2-jpeg-asset',
    configResolved(config) {
      isBuild = config.command === 'build';
      rootDir = config.root;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith(virtualPrefix)) {
          return next();
        }
        const rawPath = req.url.slice(virtualPrefix.length).split('?')[0];
        const relPath = decodeURIComponent(rawPath);
        const absPath = path.resolve(rootDir, relPath);
        const servicesDir = path.resolve(rootDir, 'Services Images');

        if (!absPath.startsWith(servicesDir + path.sep) || !fs.existsSync(absPath)) {
          res.statusCode = 404;
          res.end('Not found');
          return;
        }

        res.setHeader('Content-Type', 'image/jpeg');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        fs.createReadStream(absPath).pipe(res);
      });
    },
    load(id) {
      const cleanId = id.split('?')[0];
      if (!cleanId.toLowerCase().endsWith('.cr2')) {
        return null;
      }

      if (isBuild) {
        const baseName = path.basename(cleanId, path.extname(cleanId));
        const refId = this.emitFile({
          type: 'asset',
          name: `${baseName}.jpeg`,
          source: fs.readFileSync(cleanId),
        });
        return `export default import.meta.ROLLUP_FILE_URL_${refId};`;
      }

      const relPath = path.relative(rootDir, cleanId).split(path.sep).join('/');
      return `export default ${JSON.stringify(virtualPrefix + encodeURIComponent(relPath))};`;
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cr2JpegAssetPlugin()],
  server: {
    allowedHosts: ['bullpen-yearly-greeting.ngrok-free.dev'],
  },
});
