import { writeFile } from 'node:fs/promises';
import { CATALOG_ITEMS } from '../src/categories/index.js';
import { DIVINE_STORE_ITEMS } from '../src/data/divineStore.js';
import { DIGITAL_BOOKS } from '../src/data/digitalBooks.js';

const baseUrl = 'https://adyaastrology.in';
const publicRoutes = [
  '/',
  '/about',
  '/alankara',
  '/books',
  '/divine-store',
  '/digital-books',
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

const divineStoreRoutes = DIVINE_STORE_ITEMS.map(({ id }) => `/divine-store/${encodeURIComponent(id)}`);
const digitalBookRoutes = DIGITAL_BOOKS.map(({ id }) => `/digital-books/${encodeURIComponent(id)}`);
const categoryRoutes = [
  ...new Set(
    CATALOG_ITEMS.flatMap((book) =>
      Array.isArray(book.categories) && book.categories.length > 0
        ? book.categories
        : [book.category].filter(Boolean)
    )
  ),
].map((category) => `/books?category=${encodeURIComponent(category)}`);
const routes = [
  ...new Set([...publicRoutes, ...divineStoreRoutes, ...digitalBookRoutes, ...categoryRoutes]),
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
  `Generated sitemap with ${routes.length} URLs (${publicRoutes.length} pages, ${divineStoreRoutes.length} store items, ${categoryRoutes.length} categories).`
);
