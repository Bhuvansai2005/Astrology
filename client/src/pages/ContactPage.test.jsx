import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageContext } from '../hooks';
import { translations } from '../locales';
import ContactPage from './ContactPage';

function renderContactPage(lang = 'en') {
  return renderToStaticMarkup(
    createElement(
      LanguageContext.Provider,
      { value: { lang, t: translations[lang] } },
      createElement(
        MemoryRouter,
        { initialEntries: ['/contact'] },
        createElement(
          Routes,
          null,
          createElement(Route, { path: '/contact', element: createElement(ContactPage) })
        )
      )
    )
  );
}

describe('ContactPage Map & Location section', () => {
  it('renders Find Us On Map layout with embedded map iframe and floating card in English', () => {
    const html = renderContactPage('en');

    // Header elements
    expect(html).toContain('LOCATION');
    expect(html).toContain('Find Us On Map');
    expect(html).toContain('Open in Maps');

    // Google Maps iframe
    expect(html).toContain('maps.google.com/maps?q=12.4236252,77.223731');
    expect(html).toContain('Adya Pustaka Bhandara Location Map');

    // Floating info card
    expect(html).toContain('Adya Pustaka Bhandara');
    expect(html).toContain('Mandya, Karnataka 571401');
    expect(html).toContain('4.9 ★');
    expect(html).toContain('(Verified Location)');
  });

  it('renders localized map section in Kannada', () => {
    const html = renderContactPage('kn');

    expect(html).toContain('ಸ್ಥಳ');
    expect(html).toContain('ನಮ್ಮನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ಹುಡುಕಿ');
    expect(html).toContain('ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ವೀಕ್ಷಿಸಿ');
    expect(html).toContain('ಮಂಡ್ಯ, ಕರ್ನಾಟಕ 571401');
    expect(html).toContain('ಮ್ಯಾಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ');
  });
});
