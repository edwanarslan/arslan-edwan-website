/**
 * Adds route-specific HTML snapshots to a Vite SPA build. React still owns the
 * interactive site once JavaScript loads; the snapshots provide honest, readable
 * content, links and metadata to search engines and visitors without JavaScript.
 *
 * No remote service, secrets, credentials or booking/payment integrations.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import ts from 'typescript';

const out = join(process.cwd(), 'dist');
const origin = 'https://www.arslanedwan.com';
const isStaging = ['staging', 'preview'].includes((process.env.SITE_ENV || process.env.VITE_SITE_ENV || '').toLowerCase());
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));
const link = (url, title) => '<a href="' + esc(url) + '">' + esc(title) + '</a>';
const list = (items) => '<ul>' + items.map((item) => '<li>' + esc(item) + '</li>').join('') + '</ul>';
const section = (title, contents) => '<section><h2>' + esc(title) + '</h2>' + contents + '</section>';

async function importData(relativePath) {
  const source = await readFile(join(process.cwd(), relativePath), 'utf8');
  const output = ts.transpileModule(source, {
    fileName: relativePath,
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(output).toString('base64'));
}

const { CITIES } = await importData('src/lib/cities.ts');
const { SERVICE_PAGES } = await importData('src/lib/services.ts');
const blogSource = await readFile(join(process.cwd(), 'src/pages/Blog.tsx'), 'utf8');
const blogMatch = blogSource.match(/export const posts\s*=\s*(\[[\s\S]*?\]);/);
if (!blogMatch) throw new Error('Cannot locate the existing travel-guide post data');
const posts = JSON.parse(blogMatch[1]);
const fleet = [
  'Cadillac Escalade', 'Executive Black SUV', 'Mercedes-Benz Sprinter',
  '55 Passenger Bus', 'Mercedes-Benz Maybach', 'BMW 7 Series 2026',
  'Rolls-Royce', 'Lamborghini', 'McLaren', 'Hummer H2',
  'Luxury Sedan', 'Stretch Limousine',
];

const pages = [];
pages.push({
  path: '/',
  title: 'Arslan Edwan Limousine | Dallas–Fort Worth Black Car & Airport Transportation',
  description: 'Request premium chauffeured transport for DFW Airport, Dallas Love Field, corporate trips, events and group travel across Dallas–Fort Worth.',
  heading: 'Dallas–Fort Worth Luxury Black Car & Limousine Service',
  content: '<p>Request a written quote for private airport transfers, executive travel, hourly charters and special events. Vehicle availability and rates are confirmed individually.</p>' +
    section('Our Luxury Fleet', '<p>Illustrative vehicle options, subject to confirmation of the actual vehicle and availability.</p>' +
      '<ul>' + fleet.map((name) => '<li>' + link('/book?vehicle=' + encodeURIComponent(name), 'Request a Quote — ' + name) + '</li>').join('') + '</ul>') +
    section('Transportation Services', '<ul>' + SERVICE_PAGES.map((s) => '<li>' + link('/services/' + s.slug, s.title) + '</li>').join('') + '</ul>') +
    section('Communities We Serve', '<ul>' + CITIES.map((c) => '<li>' + link('/limo-service/' + c.slug, c.name + ', Texas') + '</li>').join('') + '</ul>') +
    section('Plan Your Trip', link('/blog', 'Read DFW transportation guides') + ' · ' + link('/book', 'Request your personal quote')),
});
pages.push({
  path: '/book',
  title: 'Request a Limousine Quote | Arslan Edwan Limousine',
  description: 'Request a quote for Dallas–Fort Worth airport transfers, black SUV service, luxury sedans, Sprinters, and hourly chauffeured transportation.',
  heading: 'Request Your Quote',
  content: '<p>Tell us your pickup and destination, preferred date and time, passenger and luggage counts, vehicle preference, flight details and accessibility requirements.</p>' +
    '<p>This is an email inquiry, not a confirmed reservation. With JavaScript enabled, the form opens your email application and you must send the composed message.</p>' +
    '<p>' + link('mailto:info@arslanedwan.com', 'Email our reservations team') + ' · ' + link('tel:+17184967602', 'Call (718) 496-7602') + '</p>',
});
pages.push({
  path: '/blog',
  title: 'DFW Airport & Chauffeur Travel Guides | Arslan Edwan Limousine',
  description: 'Helpful airport pickup planning and luxury transportation guides for Dallas, Fort Worth and North Texas.',
  heading: 'Airport & Black Car Guides',
  content: '<p>Useful trip-planning information for Dallas–Fort Worth travelers.</p>' +
    '<ul>' + posts.map((p) => '<li><h2>' + link('/blog/' + p.slug, p.title) + '</h2><p>' + esc(p.lead) + '</p></li>').join('') + '</ul>',
});
for (const p of posts) {
  pages.push({
    path: '/blog/' + p.slug,
    title: p.title + ' | Arslan Edwan Limousine',
    description: p.lead,
    heading: p.title,
    content: '<p>' + esc(p.lead) + '</p>' +
      section('What to know before you reserve', '<p>' + esc(p.detail) + ' Confirm your itinerary, availability, and written quote before travel.</p>') +
      section('Request a personal quote', '<p>Share pickup details, party size, bags and any flight or event information. ' + link('/book', 'Request a quote') + '.</p>') +
      '<p>' + link('/blog', 'Browse all guides') + '</p>',
  });
}
for (const city of CITIES) {
  pages.push({
    path: '/limo-service/' + city.slug,
    title: 'Limo & Car Service in ' + city.name + ', TX | Arslan Edwan Limousine',
    description: 'Request chauffeured airport transfers, black SUVs and group transportation in ' + city.name + ', Texas. Vehicle availability and prices require confirmation.',
    heading: 'Limousine & Black Car Service in ' + city.name,
    content: '<p>' + esc(city.intro) + '</p>' +
      section('Around ' + city.name, list(city.highlights)) +
      section('Popular Trip Requests', list(city.occasions)) +
      '<p>Routes to DFW International Airport and Dallas Love Field are available for inquiry. Meeting details and pricing must be confirmed.</p>' +
      '<p>' + link('/book', 'Request a written quote') + '</p>',
  });
}
for (const service of SERVICE_PAGES) {
  pages.push({
    path: '/services/' + service.slug,
    title: service.title + ' | Arslan Edwan Limousine',
    description: service.seoDescription,
    heading: service.title,
    content: '<p>' + esc(service.intro) + '</p>' +
      section('Details to Share', list(service.bulletPoints)) +
      section('Before Your Trip', list(service.tips)) +
      '<p>Service and vehicle availability are subject to written confirmation. ' + link('/book', 'Request a quote') + '.</p>',
  });
}
const template = await readFile(join(out, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('Expected React root missing from built HTML');
const setMeta = (html, marker, value) => {
  const search = new RegExp('(<meta ' + marker + ' content=")[^"]*(")', 'i');
  if (!search.test(html)) throw new Error('Missing HTML metadata field: ' + marker);
  return html.replace(search, (_, prefix, suffix) => prefix + esc(value) + suffix);
};
const seen = new Set();
for (const page of pages) {
  if (seen.has(page.path)) throw new Error('Duplicate route: ' + page.path);
  seen.add(page.path);
  if (page.path !== '/' && !/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]+$/.test(page.path)) {
    throw new Error('Unsafe route: ' + page.path);
  }
  const canonical = origin + page.path;
  const links = '<nav aria-label="Main navigation">' +
    link('/', 'Home') + ' · ' + link('/blog', 'Travel Guides') + ' · ' +
    link('/book', 'Request a Quote') + '</nav>';
  const visible = '<main style="max-width:68rem;margin:auto;padding:5rem 1.25rem;color:#f4f0e8;font-family:Arial,sans-serif;line-height:1.65">' +
    links + '<h1 style="color:#d5b462;font-size:2.2rem;line-height:1.2">' + esc(page.heading) + '</h1>' +
    page.content +
    '<footer><hr><p>Arslan Edwan Limousine · Dallas–Fort Worth Metroplex</p>' +
    '<p>' + link('tel:+17184967602', '(718) 496-7602') + ' · ' +
    link('mailto:info@arslanedwan.com', 'info@arslanedwan.com') + '</p>' +
    '<p>Wheelchair accessible vehicles available upon request. To report a complaint to the City of Dallas, dial 3-1-1.</p>' +
    '<p>' + link('/#rates-policies', 'Rates & Policies') + '</p></footer></main>';
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + esc(page.title) + '</title>');
  html = setMeta(html, 'name="description"', page.description);
  html = setMeta(html, 'property="og:title"', page.title);
  html = setMeta(html, 'property="og:description"', page.description);
  html = setMeta(html, 'property="og:url"', canonical);
  html = setMeta(html, 'name="twitter:title"', page.title);
  html = setMeta(html, 'name="twitter:description"', page.description);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/i, (_, a, b) => a + esc(canonical) + b);
  if (isStaging) html = setMeta(html, 'name="robots"', 'noindex, nofollow');
  if (page.path !== '/') {
    const schema = {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: page.heading, item: canonical },
      ],
    };
    html = html.replace('</head>', '<script type="application/ld+json">' +
      JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>\n</head>');
  }
  html = html.replace('<div id="root"></div>', '<div id="root">' + visible + '</div>');
  const target = page.path === '/' ? join(out, 'index.html') :
    join(out, page.path.slice(1), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
if (isStaging) {
  await writeFile(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
}
console.log('Created ' + pages.length + ' route-specific HTML files' +
  (isStaging ? ' (staging noindex)' : ' (production indexable)'));
