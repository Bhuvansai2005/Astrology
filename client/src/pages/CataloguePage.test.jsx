import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CartContext, LanguageContext } from '../hooks';
import { translations } from '../locales';
import CataloguePage from './CataloguePage';

function renderCatalogue(path) {
  return renderToStaticMarkup(
    createElement(
      LanguageContext.Provider,
      { value: { lang: 'en', t: translations.en } },
      createElement(
        CartContext.Provider,
        { value: { addToCart: () => {} } },
        createElement(
          MemoryRouter,
          { initialEntries: [path] },
          createElement(
            Routes,
            null,
            createElement(Route, { path: '/books', element: createElement(CataloguePage) })
          )
        )
      )
    )
  );
}

describe('catalogue category links', () => {
  it('renders the selected category from a shareable query URL', () => {
    const html = renderCatalogue('/books?category=astrology');

    expect(html).toContain('href="/books?category=astrology"');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('Total 37 Books');
    expect(html).toContain('Astrology Books');
  });

  it('falls back to the full catalogue for an unknown category', () => {
    const html = renderCatalogue('/books?category=unknown');

    expect(html).toContain('Total 330 Books');
    expect(html).toContain('href="/books"');
    expect(html).toContain('aria-current="page"');
  });

  it('uses the search term supplied by the site search action', () => {
    const html = renderCatalogue('/books?q=30%20Dinadalli');

    expect(html).toContain('value="30 Dinadalli"');
    expect(html).toContain('Total 1 Books');
  });
});
