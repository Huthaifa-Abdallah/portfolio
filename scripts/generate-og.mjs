/**
 * Generates public/og.png (1200x630) for Open Graph / Twitter cards.
 * Cream-on-ink poster style. Run: npm run og
 */
import sharp from 'sharp';

const ink = '#161615';
const inkSoft = '#1e1d1b';
const cream = '#f2e3c4';
const creamMuted = '#a99d88';
const creamFaint = '#8d8470';
const lineSoft = 'rgb(242,227,196)';

const sans = `'Helvetica Neue', Helvetica, Arial, sans-serif`;

const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${ink}"/>

  <!-- hairline frame -->
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="${lineSoft}" stroke-opacity="0.25" stroke-width="1.5"/>

  <text x="80" y="128" font-family=${JSON.stringify(sans)} font-size="20" letter-spacing="6" font-weight="700" fill="${creamFaint}">HUTHIFA TABANJAH — PORTFOLIO</text>

  <text x="74" y="278" font-family=${JSON.stringify(sans)} font-size="108" font-weight="900" letter-spacing="-2" fill="${cream}">AMAZON PAYMENTS</text>
  <text x="74" y="392" font-family=${JSON.stringify(sans)} font-size="108" font-weight="900" letter-spacing="-2" fill="none" stroke="${cream}" stroke-width="2.5">INTERN.</text>

  <text x="80" y="452" font-family=${JSON.stringify(sans)} font-size="26" fill="${creamMuted}">Competitive programmer · Backend developer · Amman, Jordan</text>

  <!-- payment-flow motif -->
  <path d="M80 528 H 1120" stroke="${lineSoft}" stroke-opacity="0.35" stroke-width="1.5" fill="none"/>
  <g fill="${inkSoft}" stroke="${lineSoft}" stroke-opacity="0.5" stroke-width="1.5">
    <rect x="80"  y="506" width="160" height="44"/>
    <rect x="357" y="506" width="160" height="44"/>
    <rect x="634" y="506" width="160" height="44"/>
    <rect x="911" y="506" width="160" height="44"/>
  </g>
  <g font-family=${JSON.stringify(sans)} font-size="17" letter-spacing="2" fill="${creamMuted}" text-anchor="middle">
    <text x="160"  y="534">REQUEST</text>
    <text x="437"  y="534">VALIDATE</text>
    <text x="714"  y="534">AUTHORIZE</text>
    <text x="991" y="534">RECORD</text>
  </g>
  <circle cx="575" cy="528" r="9" fill="${cream}"/>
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
