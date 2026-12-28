import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const publicDir = join(root, 'public');
const socialPages = ['home', 'genesis', 'cultivation', 'symbiosis', 'horizon'];

for (const page of socialPages) {
  await sharp(join(publicDir, 'og', `${page}.svg`))
    .resize(1200, 630)
    .png()
    .toFile(join(publicDir, 'og', `${page}.png`));
}

await sharp(join(publicDir, 'apple-icon.svg'))
  .resize(180, 180)
  .png()
  .toFile(join(publicDir, 'apple-icon.png'));

for (const size of [192, 512]) {
  await sharp(join(publicDir, 'icon.svg'))
    .resize(size, size)
    .png()
    .toFile(join(publicDir, `icon-${size}.png`));
}

console.log('Generated five 1200×630 social previews and PNG app icons.');
