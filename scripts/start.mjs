import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const standalone = join(root, '.next', 'standalone');
const server = join(standalone, 'server.js');

if (!existsSync(server)) {
  console.error('Production build missing. Run npm run build before npm run start.');
  process.exit(1);
}

// Replace generated assets so repeated starts neither nest directories nor serve
// files removed since the previous build. These paths are build output only.
for (const relativePath of ['public', '.next/static']) {
  const source = join(root, relativePath);
  const target = join(standalone, relativePath);
  if (!existsSync(source)) {
    console.error(`Production assets missing: ${relativePath}. Run npm run build.`);
    process.exit(1);
  }
  rmSync(target, { recursive: true, force: true });
  mkdirSync(dirname(target), { recursive: true });
  cpSync(source, target, { recursive: true });
}

await import(pathToFileURL(server).href);
