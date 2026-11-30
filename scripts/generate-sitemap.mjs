import { writeFile } from 'node:fs/promises';
import { CATALOG_ITEMS } from '../src/categories/index.js';
import { DIVINE_STORE_ITEMS } from '../src/data/divineStore.js';

const baseUrl = 'https://adyaastrology.in';
const publicRoutes = [
  '/',
  '/about',
  '/alankara',
  '/books',
  '/divine-store',
  '/yantras',
  '/classes',
  '/announcements',
  '/contact',
  '/services/astrology',
  '/services/vastu',
  '/services/other',
  '/services/rituals/pooja',
  '/services/rituals/homa',
  '/services/rituals/parayana',
  '/services/rituals/shanti',
  '/services/consultations/horoscope',
  '/services/consultations/prashna',
  '/services/consultations/vastu',
  '/services/consultations/numerology',
  '/services/consultations/timing',
  '/privacy-policy',
  '/terms-and-conditions',
];

const seenTitles = new Set();
const uniqueBooks = CATALOG_ITEMS.filter(({ title }) => {
  const key = (title || '').trim();
  if (!key || seenTitles.has(key)) return false;
  seenTitles.add(key);
  return true;
});
const bookRoutes = uniqueBooks.map(({ id }) => `/books/${encodeURIComponent(id)}`);
const divineStoreRoutes = DIVINE_STORE_ITEMS.map(({ id }) => `/divine-store/${encodeURIComponent(id)}`);
const categoryRoutes = [
  ...new Set(CATALOG_ITEMS.map(({ category }) => category)),
].map((category) => `/books?category=${encodeURIComponent(category)}`);
const routes = [
  ...new Set([...publicRoutes, ...divineStoreRoutes, ...categoryRoutes, ...bookRoutes]),
];
const entries = routes
  .map((route) => `  <url><loc>${baseUrl}${route}</loc></url>`)
  .join('\n');

await writeFile(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
  'utf8'
);

console.log(
  `Generated sitemap with ${routes.length} URLs (${categoryRoutes.length} categories, ${bookRoutes.length} unique book listings).`
);
