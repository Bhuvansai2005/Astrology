import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageContext } from '../hooks';
import { translations } from '../locales';
import HomePage from './HomePage';
import DivineStorePage from './DivineStorePage';

function renderAppRoute(path = '/', lang = 'en') {
  return renderToStaticMarkup(
    createElement(
      LanguageContext.Provider,
      { value: { lang, t: translations[lang] } },
      createElement(
        MemoryRouter,
        { initialEntries: [path] },
        createElement(
          Routes,
          null,
          createElement(Route, { path: '/', element: createElement(HomePage) }),
          createElement(Route, { path: '/divine-store', element: createElement(DivineStorePage) }),
          createElement(Route, { path: '/divine-store/:item', element: createElement(DivineStorePage) })
        )
      )
    )
  );
}

describe('HomePage Divine Store section', () => {
  it('renders all 5 sacred item names with links on home page like other blocks', () => {
    const html = renderAppRoute('/', 'en');

    expect(html).toContain('id="divine-store-section"');
    expect(html).toContain('Adya Divine Store');
    expect(html).toContain('04 • SACRED SPIRITUAL ARTICLES');

    // Check all 5 article names and links
    expect(html).toContain('href="/divine-store/rudraksha"');
    expect(html).toContain('Rudraksha Malas &amp; Beads');

    expect(html).toContain('href="/divine-store/spatika"');
    expect(html).toContain('Spatika Malas (Quartz Crystal)');

    expect(html).toContain('href="/divine-store/navaratna"');
    expect(html).toContain('Navaratnas (Nine Sacred Gems)');

    expect(html).toContain('href="/divine-store/bracelets"');
    expect(html).toContain('Divine Energy Bracelets');

    expect(html).toContain('href="/divine-store/karungali"');
    expect(html).toContain('Karungali Malas (Ebony Wood)');

    // Check explore button
    expect(html).toContain('href="/divine-store"');
  });

  it('renders in Kannada with accurate Kannada names on home page', () => {
    const html = renderAppRoute('/', 'kn');

    expect(html).toContain('ಆದ್ಯ ಡಿವೈನ್ ಸ್ಟೋರ್');
    expect(html).toContain('04 • ಪವಿತ್ರ ಧಾರ್ಮಿಕ ಪರಿಕರಗಳು');
    expect(html).toContain('ರುದ್ರಾಕ್ಷಿಗಳು');
    expect(html).toContain('ಸ್ಪಟಿಕ ಮಾಲೆಗಳು');
    expect(html).toContain('ನವರತ್ನಗಳು');
    expect(html).toContain('ಬ್ರಾಸ್ಲೈಟ್ಗಳು');
    expect(html).toContain('ಕರಂಗುಲಿ ಮಾಲೆಗಳು');
  });
});

describe('Separate DivineStorePage', () => {
  it('renders dedicated page with product image, pricing tiers, and notes for Rudraksha', () => {
    const html = renderAppRoute('/divine-store/rudraksha', 'kn');

    expect(html).toContain('ಆದ್ಯ ಡಿವೈನ್ ಸ್ಟೋರ್');
    expect(html).toContain('/images/sacred-articles/rudrakshi-mala-6-mm.webp');
    expect(html).toContain('RUDRAKSHA');
    expect(html).toContain('ಇದು ಐದು ಮುಖದ ರುದ್ರಾಕ್ಷಿಗಳು. ನಿಮಗೆ ಮತ್ತೆ ಬೇರೆ ರುದ್ರಾಕ್ಷಿಗಳು ಬೇಕಾಗಿದ್ದಲ್ಲಿ ಸಂಪರ್ಕಿಸಬಹುದು.');

    // Check 3 pricing tiers
    expect(html).toContain('6 mm');
    expect(html).toContain('1,000');
    expect(html).toContain('8 mm');
    expect(html).toContain('600');
    expect(html).toContain('10 mm');
    expect(html).toContain('500');
  });

  it('renders bracelets page with all 19 natural crystal variants', () => {
    const html = renderAppRoute('/divine-store/bracelets', 'en');

    expect(html).toContain('/images/sacred-articles/bracelets.jpg');
    expect(html).toContain('KANKANA');
    expect(html).toContain('19 Natural Crystal Bracelets');

    const expectedCrystals = [
      'Citrine', 'Green Aventurine', 'Black Tourmaline', 'Pyrite', 'Tiger Eye',
      'Rose Quartz', 'Bloodstone', 'Amethyst', 'Multi Fluorite', 'Red Jasper',
      '7 Chakra', 'Om Mani Padme Hum', 'Moonstone', 'Sunstone', 'Black Obsidian',
      'Turquoise', 'Kunzite', 'Howlite', 'Lapis Lazuli'
    ];

    for (const name of expectedCrystals) {
      expect(html).toContain(name);
    }
  });

  it('renders spatika malas page with custom size notice and image', () => {
    const html = renderAppRoute('/divine-store/spatika', 'kn');

    expect(html).toContain('/images/sacred-articles/spatika-mala.jpg');
    expect(html).toContain('SPATIKA');
    expect(html).toContain('ನೀವು ಕೇಳುವ ಅಳತೆಯ ಮೇಲೆ ಇದರ ಬೆಲೆ ನಿರ್ಧಾರವಾಗುತ್ತದೆ ಸಂಪರ್ಕಿಸಿ.');
  });

  it('renders navaratna page with raw materials and per-carat notice', () => {
    const html = renderAppRoute('/divine-store/navaratna', 'kn');

    expect(html).toContain('/images/sacred-articles/navaratna.jpg');
    expect(html).toContain('NAVARATNA');
    expect(html).toContain('ಪ್ರತಿಯೊಂದು ರತ್ನಗಳು ಬೇರೆ ಬೇರೆಯಾಗಿ ಸಿಗುತ್ತದೆ ಇದರ ಬೆಲೆ ಕ್ಯಾರೆಟ್ ಮೇಲೆ ನಿರ್ಧಾರವಾಗುತ್ತದೆ ಹಾಗೂ ನಿಮಗೆ ನವರತ್ನಗಳ ರಾ ಮೆಟೀರಿಯಲ್ಗಳು ದೊರೆಯುತ್ತದೆ.');
  });
});
