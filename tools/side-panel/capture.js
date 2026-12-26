// usage: node capture.js <theme id> <page path> <output folder>
// Photographs a draft theme page (desktop + phone) and lists its carousel pictures. Read-only: never adds to cart.
const { chromium } = require('playwright'), fs = require('fs');
const [theme, path, out] = process.argv.slice(2);
const url = 'https://blomar.store' + path + (path.includes('?') ? '&' : '?') + 'preview_theme_id=' + theme;
(async () => {
  const b = await chromium.launch(), info = { url, theme };
  await Promise.all([['desktop', 1100, 850], ['phone', 390, 844]].map(async ([n, w, h]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500, deviceScaleFactor: 2 });
    const p = await c.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message.slice(0, 140)));
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 }); await p.waitForTimeout(4000);
    await p.addStyleTag({ content: '#shopify-pc__banner,#preview-bar-iframe,#PBarNextFrameWrapper{display:none!important}' });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H + 1500; y += 600) { await p.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(200); }
    await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(1200);
    info[n] = await p.evaluate(() => ({
      theme: String(Shopify.theme.id), role: Shopify.theme.role, overflow: document.documentElement.scrollWidth - innerWidth,
      broken: [...document.images].filter(x => x.complete && !x.naturalWidth && x.src && x.getBoundingClientRect().width > 5).map(x => x.src.slice(-60)),
      carousel: [...document.querySelectorAll('.shop-thumbnail')].filter(t => getComputedStyle(t).display !== 'none').map(t => t.querySelector('img').src.replace(/_200x(@2x)?(?=\.)/, '_600x')) }));
    info[n].errors = errors; await p.screenshot({ path: `${out}/${n}.png`, fullPage: true }); await c.close();
  }));
  await b.close(); fs.writeFileSync(out + '/info.json', JSON.stringify(info));
  for (const n of ['desktop', 'phone']) { const { carousel, ...r } = info[n]; console.log(n, JSON.stringify(r), 'carousel pictures', carousel.length); }
  if (info.desktop.theme !== theme) { console.error('WRONG THEME'); process.exit(1); }
})();
