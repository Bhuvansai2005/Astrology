// Unified Books & Sacred Articles Catalogue
import { allBooks } from './books.js';
import { sacredArticlesBooks } from './sacred-articles.js';

export const CATALOG_ITEMS = [...allBooks, ...sacredArticlesBooks];

export const BOOKS_BY_CATEGORY = CATALOG_ITEMS.reduce((acc, item) => {
  const cats =
    Array.isArray(item.categories) && item.categories.length > 0
      ? item.categories
      : [item.category].filter(Boolean);
  for (const cat of cats) {
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
  }
  return acc;
}, {});

export { allBooks, sacredArticlesBooks };
export default CATALOG_ITEMS;
