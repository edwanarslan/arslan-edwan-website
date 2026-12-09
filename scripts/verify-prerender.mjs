/**
 * Fail CI if route snapshots, their canonical tags, or linked fleet assets
 * are missing. This does not replace on-device staging/browser testing.
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const out = join(process.cwd(), 'dist');
const sitemap = await readFile(join(out, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length < 40) throw new Error('Expected all DFW city, service, and guide routes in sitemap');
const seen = new Set();
for (const url of locs) {
  if (seen.has(url)) throw new Error('Duplicate sitemap URL: ' + url);
  seen.add(url);
  const u = new URL(url);
  if (u.origin !== 'https://www.arslanedwan.com') throw new Error('Unexpected sitemap origin: ' + url);
  const relative = u.pathname === '/' ? 'index.html' : u.pathname.slice(1) + '/index.html';
  const html = await readFile(join(out, relative), 'utf8');
  if (!/<h1(?:\s|>)/i.test(html)) throw new Error('Missing crawlable h1: ' + url);
  if (!/<main(?:\s|>)/i.test(html)) throw new Error('Missing crawlable main content: ' + url);
  if (!/<div id="root"><main/i.test(html)) throw new Error('Missing static root content: ' + url);
  if (!html.includes('<link rel="canonical" href="' + url + '"')) {
    throw new Error('Canonical mismatch: ' + url);
  }
  if (!/<meta name="description" content="[^"]{30,}"/i.test(html)) {
    throw new Error('Missing meaningful page description: ' + url);
  }
}
const main = await readFile(join(out, 'index.html'), 'utf8');
for (const name of [
  'Cadillac Escalade', 'Executive Black SUV', 'Mercedes-Benz Sprinter',
  '55 Passenger Bus', 'Mercedes-Benz Maybach', 'BMW 7 Series 2026',
  'Rolls-Royce', 'Lamborghini', 'McLaren', 'Hummer H2',
  'Luxury Sedan', 'Stretch Limousine',
]) {
  if (!main.includes(name)) throw new Error('Fleet option omitted from static homepage: ' + name);
}
const assets = await readdir(join(out, 'assets'));
const imageAssets = assets.filter((file) => /\.(png|webp|jpe?g)$/i.test(file));
if (imageAssets.length < 8) {
  throw new Error('Unexpectedly few compiled fleet image assets: ' + imageAssets.length);
}
for (const image of imageAssets) {
  if ((await stat(join(out, 'assets', image))).size < 500) throw new Error('Empty image: ' + image);
}
const robots = await readFile(join(out, 'robots.txt'), 'utf8');
if (['staging', 'preview'].includes((process.env.SITE_ENV || process.env.VITE_SITE_ENV || '').toLowerCase())) {
  if (!robots.includes('Disallow: /')) throw new Error('Staging must block indexing');
} else if (!robots.includes('Sitemap: https://www.arslanedwan.com/sitemap.xml')) {
  throw new Error('Production robots.txt missing sitemap');
}
console.log('Verified ' + locs.length + ' crawlable routes and ' + imageAssets.length + ' compiled vehicle assets');
