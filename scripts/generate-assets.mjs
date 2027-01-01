import { dirname, join } from 'node:path';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const publicDir = join(root, 'public');

const ogCards = [
  {
    slug: 'home',
    kicker: 'INNVT · QUANTUM REALM TO UNIVERSE',
    title: 'Innvt — Build Beyond',
    subtitle: 'An abstract living journey across four evolutionary phases showcasing our sovereign product ecosystem.',
    accent: '#D4AF37',
  },
  {
    slug: 'technology',
    kicker: 'CORE INTELLIGENCE & OS SUBSTRATE',
    title: 'Ava Core · Ava · Omega OS · Framework',
    subtitle: '56+ offline specialist models, 5-zone MemKernel, Firecrawl Rust port, and shared spatial runtime.',
    accent: '#9D82FF',
  },
  {
    slug: 'products',
    kicker: 'INNVT PHASE ECOSYSTEM · 10 SOVEREIGN BRANDS',
    title: 'Ten Sovereign Brands. One Foundation.',
    subtitle: 'Tapal · Kanakkupilla · Aquavelle · Brahmand · Rashtreeya · Palma · Godha · Folium · MinistersOfState · Veillumina',
    accent: '#D4AF37',
  },
  {
    slug: 'vision',
    kicker: 'MASTER VISION · FOUR EVOLUTIONARY PHASES',
    title: 'Vision — Build Beyond',
    subtitle: 'From Atomic Genesis through Molecular Cultivation, Solar Symbiosis, and Galactic Horizon.',
    accent: '#D4AF37',
  },
  {
    slug: 'genesis',
    kicker: 'PHASE 01 · ATOMIC SCALE · NOW TO 10 YEARS',
    title: 'Genesis — Innvt',
    subtitle: 'First spark: active Rust substrate, ten canonical brands, Godha Connect partner, and R&D shelf.',
    accent: '#34D399',
  },
  {
    slug: 'cultivation',
    kicker: 'PHASE 02 · MOLECULAR SCALE · 5 TO 8 YEARS',
    title: 'Cultivation — Innvt',
    subtitle: 'Root system: Project Vidya, Project Economy, Project Habitat, and Project Care.',
    accent: '#9D82FF',
  },
  {
    slug: 'symbiosis',
    kicker: 'PHASE 03 · SOLAR SCALE · 10 TO 20 YEARS',
    title: 'Symbiosis — Innvt',
    subtitle: 'Living system: Brahmand Solar System bridge, Innvt Transit, Hydrogen Energy, and Agri.',
    accent: '#3B82F6',
  },
  {
    slug: 'horizon',
    kicker: 'PHASE 04 · GALACTIC SCALE · FUTURE',
    title: 'Horizon — Innvt',
    subtitle: 'Brahmand Omniverse Engine, Project Expansion beyond Earth, and Project Commune.',
    accent: '#D4AF37',
  },
  {
    slug: 'about',
    kicker: 'INSTITUTION & ETHOS',
    title: 'About Innvt',
    subtitle: 'Five founding institutional disciplines and local-first operating principles built to compound.',
    accent: '#DCE2EE',
  },
  {
    slug: 'trust',
    kicker: 'PRIVACY, SECURITY & APACHE-2.0 POSTURE',
    title: 'Trust at Innvt',
    subtitle: 'Local-first sovereignty, zero third-party CDN trackers, hardened CSP + HSTS, and CNSA 2.0.',
    accent: '#34D399',
  },
  {
    slug: 'contact',
    kicker: 'VERIFIED CHANNELS · PARAMETERIZED CONFIG',
    title: 'Contact Innvt',
    subtitle: 'Verified institutional, security disclosure, and community channels managed transparently.',
    accent: '#D4AF37',
  },
];

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function wrapSubtitle(text, maxChars = 76) {
  if (text.length <= maxChars) return [text, ''];
  const cut = text.lastIndexOf(' ', maxChars);
  const idx = cut > 20 ? cut : maxChars;
  return [text.slice(0, idx).trim(), text.slice(idx).trim()];
}

function renderOgSvg(card) {
  const [line1, line2] = wrapSubtitle(card.subtitle, 74);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <radialGradient id="g1" cx="76%" cy="22%" r="52%">
      <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="20%" cy="84%" r="48%">
      <stop offset="0%" stop-color="${card.accent}" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="goldTitle" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D4AF37"/>
      <stop offset="100%" stop-color="#F4E4C1"/>
    </linearGradient>
    <linearGradient id="ml" x1="120" y1="100" x2="260" y2="480" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F1F4FA"/><stop offset="40%" stop-color="#A8B0C2"/><stop offset="100%" stop-color="#272B38"/></linearGradient>
    <linearGradient id="mr" x1="244" y1="36" x2="408" y2="476" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="40%" stop-color="#B9C1D4"/><stop offset="100%" stop-color="#232735"/></linearGradient>
    <linearGradient id="pv" x1="160" y1="100" x2="365" y2="420" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F4E4C1"/><stop offset="50%" stop-color="#D4AF37"/><stop offset="100%" stop-color="#F4E4C1"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#000000"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <circle cx="940" cy="210" r="148" stroke="#D4AF37" stroke-opacity="0.22" stroke-width="1.2"/>
  <ellipse cx="940" cy="210" rx="220" ry="74" transform="rotate(-18 940 210)" stroke="#F4E4C1" stroke-opacity="0.22" stroke-width="1.2"/>
  <ellipse cx="940" cy="210" rx="190" ry="56" transform="rotate(24 940 210)" stroke="${card.accent}" stroke-opacity="0.26" stroke-width="1.2"/>
  <circle cx="940" cy="210" r="12" fill="#F4E4C1" fill-opacity="0.88"/>
  <rect x="48" y="48" width="1104" height="534" rx="24" fill="#06070B" fill-opacity="0.72" stroke="${card.accent}" stroke-opacity="0.42" stroke-width="1.5"/>
  <g transform="translate(92 96) scale(0.18)">
    <path d="M 226 100 C 148 136, 110 200, 120 278 C 129 348, 178 416, 244 486 L 244 440 C 192 380, 156 320, 152 258 C 148 198, 176 142, 226 100 Z" fill="url(#ml)"/>
    <path d="M 245 34 L 410 246 L 244 486 L 244 440 L 372 246 L 268 112 L 245 34 Z" fill="url(#mr)"/>
    <path d="M 245 34 L 276 148 L 242 276 L 245 34 Z" fill="#E5E9F2"/>
    <path d="M 218 112 C 174 156, 156 206, 160 256 C 164 312, 198 368, 244 422 L 358 246 L 272 134 L 244 252" stroke="url(#pv)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="192" y="140" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">Innvt</text>
  <text x="192" y="166" font-family="ui-monospace, monospace" font-size="14" font-weight="600" letter-spacing="2" fill="#F4E4C1">BUILD BEYOND</text>
  <text x="92" y="262" font-family="ui-monospace, monospace" font-size="17" font-weight="600" letter-spacing="2" fill="${card.accent}">${escapeXml(card.kicker)}</text>
  <text x="92" y="344" font-family="system-ui, -apple-system, sans-serif" font-size="50" font-weight="800" fill="url(#goldTitle)">${escapeXml(card.title)}</text>
  <text x="92" y="420" font-family="system-ui, -apple-system, sans-serif" font-size="23" fill="#D4D8E2">${escapeXml(line1)}</text>
  <text x="92" y="456" font-family="system-ui, -apple-system, sans-serif" font-size="23" fill="#D4D8E2">${escapeXml(line2)}</text>
  <text x="92" y="534" font-family="ui-monospace, monospace" font-size="16" fill="#9AA3B5">innvt.in · Quantum Realm → Phases → Universe · Local-First Sovereign Ecosystem</text>
</svg>
`;
}

for (const card of ogCards) {
  const svgPath = join(publicDir, 'og', `${card.slug}.svg`);
  const pngPath = join(publicDir, 'og', `${card.slug}.png`);
  const svg = renderOgSvg(card);
  await writeFile(svgPath, svg, 'utf8');
  await sharp(Buffer.from(svg)).resize(1200, 630).png().toFile(pngPath);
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

console.log(`Generated ${ogCards.length} 1200×630 Deep-Space Cosmic social previews and PNG app icons.`);
