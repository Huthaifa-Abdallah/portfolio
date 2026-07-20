/**
 * Generates public/og.png (1200x630) for Open Graph / Twitter cards.
 * Graphite × signal-orange industrial style. Run: npm run og
 */
import sharp from 'sharp';

const graphite = '#0b0f0d';
const porcelain = '#e8ece8';
const muted = '#9caba0';
const faint = '#8a9a8e';
const orange = '#d9b36c';
const line = 'rgb(232,236,232)';

const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`;

const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${graphite}"/>

  <!-- hairline frame + registration ticks -->
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="${line}" stroke-opacity="0.18" stroke-width="1.5"/>
  <path d="M40 40 h26 M40 40 v26" stroke="${orange}" stroke-width="4" fill="none"/>
  <path d="M1160 590 h-26 M1160 590 v-26" stroke="${orange}" stroke-width="4" fill="none"/>

  <text x="84" y="130" font-family=${JSON.stringify(sans)} font-size="20" letter-spacing="6" font-weight="700" fill="${faint}"><tspan fill="${orange}">//</tspan> SOFTWARE ENGINEER — AMMAN, JORDAN</text>

  <text x="80" y="280" font-family=${JSON.stringify(sans)} font-size="106" font-weight="900" letter-spacing="-2" fill="${porcelain}">HUTHIFA</text>
  <text x="80" y="394" font-family=${JSON.stringify(sans)} font-size="106" font-weight="900" letter-spacing="-2" fill="none" stroke="${orange}" stroke-width="3">TABNJA.</text>

  <text x="84" y="454" font-family=${JSON.stringify(sans)} font-size="26" fill="${muted}">Backend · Payments · Competitive Programming — trained at Amazon</text>

  <!-- nameplate -->
  <path d="M80 502 H 1120" stroke="${line}" stroke-opacity="0.18" stroke-width="1.5" fill="none"/>
  <text x="84" y="548" font-family=${JSON.stringify(sans)} font-size="17" letter-spacing="3" font-weight="700" fill="${faint}"><tspan fill="${orange}">▪</tspan> MODEL: BACKEND-SDE   S/N: AMM-2026   QC: 600+ PROBLEMS ACCEPTED   <tspan fill="${orange}">STATUS: OPERATIONAL</tspan></text>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
await sharp(png).toFile('public/og.png');

// Sanity check: if fonts failed to resolve, the headline region is flat background.
const { channels } = await sharp(png)
  .extract({ left: 80, top: 190, width: 1000, height: 100 })
  .greyscale()
  .stats();
const stdev = channels[0].stdev;
console.log(
  `og.png written (1200x630). Headline region stdev=${stdev.toFixed(1)} — ${
    stdev > 5 ? 'text rendered OK' : 'WARNING: text may not have rendered'
  }`
);
