// Loads every page of the production build in a real browser (jsdom, used by the unit tests,
// cannot see layout) and fails when
// - text sticks out past the right edge of the screen, on phone widths in DE, IT and EN;
// - a page shows an image that is missing from the build, or whose file name is not plain
//   ASCII (macOS stores umlauts differently, so such names break between machines).
//
// Usage: npm run build && node scripts/check-pages.mjs [--shots <dir>] [--widths 375,1280] [--routes /,/3]
//   --shots   also save a full-page screenshot of every page there, for a visual check by eye
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const ROOT = 'dist/musikmeile/browser';
const ROUTES = arg('routes', '/,/1,/2,/3,/4,/5,/6,/imprint').split(',');
const WIDTHS = arg('widths', '320,375').split(',').map(Number);
const LOCALES = { de: 'de-DE', it: 'it-IT', en: 'en-GB' }; // the app picks its language from the browser
const SHOTS = arg('shots');

if (!existsSync(join(ROOT, 'index.html'))) {
  console.error(`No build in ${ROOT}. Run \`npm run build\` first.`);
  process.exit(2);
}

const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
};

// Static server with the same SPA fallback as GitHub Pages (unknown paths serve index.html).
const server = createServer((req, res) => {
  let file = join(ROOT, normalize(decodeURIComponent(req.url.split('?')[0])));
  if (!existsSync(file) || statSync(file).isDirectory()) file = join(ROOT, 'index.html');
  res.writeHead(200, {
    'content-type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
  });
  res.end(readFileSync(file));
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const browser = await chromium.launch();
const failures = [];
const images = new Map(); // image path -> first page that shows it
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

for (const [lang, locale] of Object.entries(LOCALES)) {
  for (const width of WIDTHS) {
    const context = await browser.newContext({
      locale,
      viewport: { width, height: 800 },
      serviceWorkers: 'block',
    });
    const page = await context.newPage();
    for (const route of ROUTES) {
      await page.goto(base + route, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const clipped = (el) => {
          for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
            if (
              getComputedStyle(a).overflowX !== 'visible' &&
              a.getBoundingClientRect().right <= vw + 0.5
            )
              return true;
          }
          return false;
        };
        const culprits = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let t = walker.nextNode(); t; t = walker.nextNode()) {
          if (!t.textContent.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(t);
          const right = Math.max(0, ...[...range.getClientRects()].map((r) => r.right));
          const e = t.parentElement;
          if (right > vw + 0.5 && !clipped(e)) {
            culprits.push(
              `<${e.tagName.toLowerCase()} class="${e.className}"> "${t.textContent.trim().slice(0, 40)}" ` +
                `${Math.round(right - vw)}px too wide`,
            );
          }
        }
        return {
          scroll: document.documentElement.scrollWidth - vw,
          culprits: [...new Set(culprits)],
        };
      });
      if (overflow.scroll > 0 || overflow.culprits.length) {
        failures.push(
          `${route} ${lang} ${width}px: text wider than the screen, page scrolls sideways by ${overflow.scroll}px` +
            overflow.culprits.map((c) => `\n    ${c}`).join(''),
        );
      }
      for (const src of await page.evaluate(() => [
        ...[...document.querySelectorAll('img')].map((i) => i.getAttribute('src')),
        ...[...document.querySelectorAll('[style*="url("]')].flatMap((e) =>
          [...e.getAttribute('style').matchAll(/url\(["']?([^"')]+)/g)].map((m) => m[1]),
        ),
      ])) {
        if (src && !src.startsWith('data:') && !images.has(src)) images.set(src, route);
      }
      if (SHOTS) {
        const name = `${route === '/' ? 'home' : route.slice(1)}-${lang}-${width}.png`;
        await page.screenshot({ path: join(SHOTS, name), fullPage: true });
      }
    }
    await context.close();
  }
}

await browser.close();
server.close();

for (const [src, route] of images) {
  const path = decodeURIComponent(new URL(src, base + '/').pathname);
  if (!/^[\x20-\x7e]*$/.test(path))
    failures.push(`${route}: image name is not plain ASCII, rename the file: ${path}`);
  else if (!existsSync(join(ROOT, path)))
    failures.push(`${route}: image missing from the build: ${path}`);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(
  `No overflow on ${ROUTES.length} pages × ${WIDTHS.join('/')}px × DE/IT/EN; all ${images.size} images present with plain names.`,
);
