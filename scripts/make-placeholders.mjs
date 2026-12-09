/**
 * Generates the placeholder artwork in public/images.
 * Everything is authored SVG line art: no stock photography, no licensing risk.
 * Run: node scripts/make-placeholders.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const IMAGES = join(ROOT, 'public/images');

const PALETTE = {
  ink: '#14213d',
  brass: '#b8893f',
  paper: '#f6f1e6',
  paperDeep: '#eee6d6',
};

const CATEGORIES = [
  { slug: 'food-drink', color: '#b45309', motif: 'cup' },
  { slug: 'activities', color: '#0e7490', motif: 'ball' },
  { slug: 'wellbeing', color: '#be185d', motif: 'leaf' },
  { slug: 'real-estate', color: '#1f4e79', motif: 'house' },
  { slug: 'finance-insurance', color: '#065f46', motif: 'graph' },
  { slug: 'shopping', color: '#7c3aed', motif: 'bag' },
  { slug: 'family', color: '#c2410c', motif: 'people' },
  { slug: 'culture', color: '#4338ca', motif: 'book' },
  { slug: 'community', color: '#0f766e', motif: 'hands' },
  { slug: 'generic', color: '#3d4a66', motif: 'pin' },
];

function motifPaths(motif, color) {
  const stroke = `stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  switch (motif) {
    case 'cup':
      return `<g ${stroke}><path d="M18 26h26v12a13 13 0 0 1-13 13h0a13 13 0 0 1-13-13z"/><path d="M44 29h5a6 6 0 0 1 0 12h-5"/><path d="M24 18c0-3 3-3 3-6M32 18c0-3 3-3 3-6"/></g>`;
    case 'ball':
      return `<g ${stroke}><circle cx="34" cy="30" r="15"/><path d="M34 15v30M19 30h30M23 19c7 7 7 15 0 22M45 19c-7 7-7 15 0 22"/></g>`;
    case 'leaf':
      return `<g ${stroke}><path d="M22 40c0-12 9-21 22-22 1 13-7 23-19 24z"/><path d="M22 41c4-6 8-10 14-13"/></g>`;
    case 'house':
      return `<g ${stroke}><path d="M18 30 34 17l16 13"/><path d="M23 28v15h22V28"/><path d="M31 43v-9h6v9"/></g>`;
    case 'graph':
      return `<g ${stroke}><path d="M20 41V25M29 41V19M38 41V28M47 41V22"/><path d="M18 44h30"/><path d="m21 20 8 4 8-7 8 5"/></g>`;
    case 'bag':
      return `<g ${stroke}><path d="M23 26h22l-2 17H25z"/><path d="M28 26v-3a6 6 0 0 1 12 0v3"/></g>`;
    case 'people':
      return `<g ${stroke}><circle cx="28" cy="23" r="5"/><circle cx="41" cy="24" r="4"/><path d="M18 42c0-6 4-10 10-10s10 4 10 10"/><path d="M40 42c0-4 2-7 6-8"/></g>`;
    case 'book':
      return `<g ${stroke}><path d="M20 19h13a5 5 0 0 1 5 5v19a4 4 0 0 0-4-4H20z"/><path d="M48 19H36a5 5 0 0 0-5 5v19a4 4 0 0 1 4-4h13z"/></g>`;
    case 'hands':
      return `<g ${stroke}><path d="M18 34l6-6 5 4 4-2 4 2 5-4 6 6"/><path d="M18 34v8h30v-8"/></g>`;
    default:
      return `<g ${stroke}><path d="M34 44s-11-7-11-15a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 8-11 15-11 15z"/><circle cx="34" cy="26" r="2" fill="${color}" stroke="none"/></g>`;
  }
}

function placeholder({ color, motif }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${PALETTE.paper}"/>
      <stop offset="1" stop-color="${PALETTE.paperDeep}"/>
    </linearGradient>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M20 0H0v20" fill="none" stroke="${PALETTE.ink}" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="320" height="200" fill="url(#bg)"/>
  <rect width="320" height="200" fill="url(#grid)"/>
  <circle cx="160" cy="100" r="52" fill="#fff" fill-opacity="0.55"/>
  <circle cx="160" cy="100" r="52" fill="none" stroke="${color}" stroke-opacity="0.28" stroke-width="1.4"/>
  <g transform="translate(126 66)">${motifPaths(motif, color)}</g>
  <path d="M40 178h240" stroke="${PALETTE.brass}" stroke-opacity="0.35" stroke-width="1"/>
</svg>
`;
}

/** Line-art skyline of Place du Luxembourg, used as the home hero. */
const HERO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" role="img">
  <title>Place du Luxembourg, European Quarter, Brussels</title>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7f2e8"/>
      <stop offset="0.62" stop-color="#efe4cf"/>
      <stop offset="1" stop-color="#e5d8bd"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2c4a74" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#1f4e79" stop-opacity="0.12"/>
    </linearGradient>
  </defs>

  <rect width="800" height="500" fill="url(#sky)"/>
  <circle cx="648" cy="104" r="46" fill="#e9c98a" fill-opacity="0.55"/>

  <!-- distant institutional blocks -->
  <g fill="#14213d" fill-opacity="0.09">
    <rect x="38" y="176" width="118" height="164" rx="3"/>
    <rect x="166" y="150" width="86" height="190" rx="3"/>
    <rect x="596" y="162" width="96" height="178" rx="3"/>
    <rect x="700" y="190" width="66" height="150" rx="3"/>
  </g>

  <!-- Berlaymont-style cross building -->
  <g transform="translate(268 92)">
    <path d="M0 210V64h64V36h120v28h64v146z" fill="#14213d" fill-opacity="0.14" stroke="#14213d" stroke-opacity="0.32" stroke-width="1.6"/>
    <path d="M64 64h120v146H64z" fill="url(#glass)"/>
    <g stroke="#14213d" stroke-opacity="0.22" stroke-width="1">
      ${Array.from({ length: 8 }, (_, i) => `<path d="M${72 + i * 15} 64v146"/>`).join('')}
      ${Array.from({ length: 9 }, (_, i) => `<path d="M64 ${78 + i * 15}h120"/>`).join('')}
    </g>
    <path d="M128 36v28" stroke="#b8893f" stroke-width="2.4"/>
  </g>

  <!-- parliament hemicycle roofline -->
  <g transform="translate(470 210)">
    <path d="M0 92h150" stroke="#14213d" stroke-opacity="0.35" stroke-width="1.8"/>
    <path d="M10 92a65 65 0 0 1 130 0" fill="none" stroke="#14213d" stroke-opacity="0.3" stroke-width="2"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${26 + i * 17} 92V${52 - i * 1.2}" stroke="#14213d" stroke-opacity="0.18" stroke-width="1.2"/>`).join('')}
  </g>

  <!-- terrace awnings and café tables -->
  <g stroke="#14213d" stroke-opacity="0.3" stroke-width="1.4" fill="none">
    <path d="M60 340h180"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${72 + i * 30} 318v22"/>`).join('')}
    <path d="M60 318h180l-10-16H70z" fill="#b8893f" fill-opacity="0.22"/>
    <circle cx="110" cy="364" r="9"/><path d="M110 373v14"/>
    <circle cx="176" cy="364" r="9"/><path d="M176 373v14"/>
  </g>

  <!-- square with the statue plinth -->
  <g stroke="#14213d" stroke-opacity="0.28" stroke-width="1.6" fill="none">
    <path d="M0 390h800"/>
    <rect x="392" y="330" width="20" height="60"/>
    <rect x="382" y="322" width="40" height="10" rx="2"/>
    <circle cx="402" cy="308" r="9"/>
  </g>

  <!-- trees -->
  <g fill="#2f6f6a" fill-opacity="0.22" stroke="#2f6f6a" stroke-opacity="0.35" stroke-width="1.4">
    <circle cx="700" cy="352" r="26"/><path d="M700 378v18" stroke-width="2"/>
    <circle cx="748" cy="362" r="18"/><path d="M748 380v16" stroke-width="2"/>
  </g>

  <rect y="392" width="800" height="108" fill="#14213d" fill-opacity="0.06"/>
  <g stroke="#b8893f" stroke-opacity="0.5" stroke-width="1.2">
    <path d="M0 430h800M0 462h800"/>
  </g>
</svg>
`;

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="14" fill="#14213d"/>
  <circle cx="32" cy="32" r="18" fill="none" stroke="#e6d3ae" stroke-width="1.6" stroke-opacity="0.5"/>
  ${Array.from({ length: 12 }, (_, i) => {
    const angle = (i * Math.PI) / 6;
    return `<circle cx="${(32 + Math.cos(angle) * 18).toFixed(2)}" cy="${(32 + Math.sin(angle) * 18).toFixed(2)}" r="2.1" fill="#b8893f"/>`;
  }).join('\n  ')}
  <circle cx="32" cy="32" r="4" fill="#f6f1e6"/>
</svg>
`;

function maskableIcon(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="${size}" height="${size}">
  <rect width="512" height="512" fill="#14213d"/>
  <circle cx="256" cy="256" r="150" fill="none" stroke="#e6d3ae" stroke-width="12" stroke-opacity="0.45"/>
  ${Array.from({ length: 12 }, (_, i) => {
    const angle = (i * Math.PI) / 6;
    return `<circle cx="${(256 + Math.cos(angle) * 150).toFixed(1)}" cy="${(256 + Math.sin(angle) * 150).toFixed(1)}" r="16" fill="#b8893f"/>`;
  }).join('\n  ')}
  <circle cx="256" cy="256" r="34" fill="#f6f1e6"/>
</svg>
`;
}

await mkdir(join(IMAGES, 'placeholders'), { recursive: true });
await mkdir(join(IMAGES, 'icons'), { recursive: true });

await writeFile(join(IMAGES, 'hero.svg'), HERO, 'utf8');
await writeFile(join(IMAGES, 'favicon.svg'), FAVICON, 'utf8');
await writeFile(join(IMAGES, 'icons/icon-192.svg'), maskableIcon(192), 'utf8');
await writeFile(join(IMAGES, 'icons/icon-512.svg'), maskableIcon(512), 'utf8');

for (const category of CATEGORIES) {
  await writeFile(join(IMAGES, 'placeholders', `${category.slug}.svg`), placeholder(category), 'utf8');
}

console.log(`Wrote ${CATEGORIES.length + 3} images to ${IMAGES}`);
