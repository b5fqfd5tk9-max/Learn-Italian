/* Draws icons/*.png: a speech bubble saying Sì. node tools/icons.js   (needs Playwright) */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const font = fs.readFileSync(path.join(ROOT, 'css/fonts/josefin-700.woff2')).toString('base64');
const svg = (k, dark) => `<svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block"><rect width="100" height="100" fill="${dark ? '#0b1812' : '#ffffff'}"/><g transform="translate(50 50) scale(${k}) translate(-50 -51)"><path d="M26 14 H74 A14 14 0 0 1 88 28 V60 A14 14 0 0 1 74 74 H48 L30 90 V74 H26 A14 14 0 0 1 12 60 V28 A14 14 0 0 1 26 14Z" fill="${dark ? '#13804a' : '#0a6b3c'}"/><text x="50" y="62" text-anchor="middle" font-family="J" font-size="50" fill="#fff">S<tspan dx="3.5">ì</tspan></text></g></svg>`;
(async () => {
  const b = await chromium.launch();
  for (const [n, s, k, dark] of [['icon-180', 180, 1], ['icon-180-dark', 180, 1, true], ['icon-192', 192, 1], ['icon-512', 512, 1], ['icon-maskable', 512, .78]]) {   // the last keeps clear of round masks; the dark one is for an iPhone in dark mode
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<style>@font-face{font-family:J;src:url(data:font/woff2;base64,${font})}body{margin:0;width:${s}px;height:${s}px}</style>${svg(k, dark)}`); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(ROOT, 'icons', n + '.png') }); await p.close();
  }
  await b.close();
})();
