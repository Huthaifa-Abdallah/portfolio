/**
 * Generates public/og.png (1200x630) for Open Graph / Twitter cards.
 * Run: npm run og
 */
import sharp from 'sharp';

const zinc950 = '#09090b';
const zinc900 = '#18181b';
const zinc700 = '#3f3f46';
const zinc400 = '#a1a1aa';
const zinc50 = '#fafafa';
const amber400 = '#fbbf24';

const fontStack = `'Helvetica Neue', Helvetica, Arial, sans-serif`;

const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${zinc950}"/>

  <text x="80" y="135" font-family=${JSON.stringify(fontStack)} font-size="32" font-weight="700" fill="${amber400}">huthifa.</text>

  <text x="78" y="300" font-family=${JSON.stringify(fontStack)} font-size="78" font-weight="700" fill="${zinc50}">Huthifa Tabanjah</text>
  <text x="80" y="365" font-family=${JSON.stringify(fontStack)} font-size="31" fill="${zinc400}">Amazon Payments intern · Competitive programmer · Backend developer</text>

  <!-- payment-flow motif -->
  <path d="M80 505 H 1120" stroke="${zinc700}" stroke-width="2" fill="none"/>
  <g fill="${zinc900}" stroke="${zinc700}" stroke-width="2">
    <rect x="80"  y="481" width="170" height="48" rx="11"/>
    <rect x="360" y="481" width="170" height="48" rx="11"/>
    <rect x="640" y="481" width="170" height="48" rx="11"/>
    <rect x="920" y="481" width="170" height="48" rx="11"/>
  </g>
  <g font-family=${JSON.stringify(fontStack)} font-size="19" fill="${zinc400}" text-anchor="middle">
    <text x="165"  y="512">Request</text>
    <text x="445"  y="512">Validate</text>
    <text x="725"  y="512">Authorize</text>
    <text x="1005" y="512">Record</text>
  </g>
  <circle cx="585" cy="505" r="10" fill="${amber400}"/>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
await sharp(png).toFile('public/og.png');

// Sanity check: if fonts failed to resolve, the headline region is flat background.
const { channels } = await sharp(png)
  .extract({ left: 80, top: 230, width: 1000, height: 100 })
  .greyscale()
  .stats();
const stdev = channels[0].stdev;
console.log(
  `og.png written (1200x630). Headline region stdev=${stdev.toFixed(1)} — ${
    stdev > 5 ? 'text rendered OK' : 'WARNING: text may not have rendered'
  }`
);
