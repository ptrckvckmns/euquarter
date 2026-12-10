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
  ink: '#1d2421',
  green: '#5da53e',
  paper: '#f5f5f0',
  paperDeep: '#e6e6dc',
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
  <path d="M40 178h240" stroke="${PALETTE.green}" stroke-opacity="0.35" stroke-width="1"/>
</svg>
`;
}

await mkdir(join(IMAGES, 'placeholders'), { recursive: true });

for (const category of CATEGORIES) {
  await writeFile(join(IMAGES, 'placeholders', `${category.slug}.svg`), placeholder(category), 'utf8');
}

console.log(`Wrote ${CATEGORIES.length} images to ${IMAGES}`);
