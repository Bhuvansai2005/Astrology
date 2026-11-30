import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks';

const BASE_URL = 'https://adyaastrology.in';
const DEFAULT_IMAGE = `${BASE_URL}/images/brand/adya-logo.jpeg`;

export default function SEO({
  title,
  description,
  canonical,
  image = DEFAULT_IMAGE,
  type = 'website',
  structuredData,
}) {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const isKn = lang === 'kn';

  const defaultTitle = isKn
    ? 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ | Adya Pustaka Bhandara'
    : 'Adya Pustaka Bhandara | Vedic & Spiritual Book Store';

  const defaultDesc = isKn
    ? 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ ಹಾಗೂ ಆದ್ಯ ಜ್ಯೋತಿರ್ವಿಜ್ಞಾನ ಸಂಶೋಧನಾ ಕೇಂದ್ರ — ವೇದ, ಆಗಮ, ಜ್ಯೋತಿಷ್ಯ, ವಾಸ್ತು, ಪುರಾಣ, ಉಪನಿಷತ್, ತಂತ್ರ-ಮಂತ್ರಗಳ ಅಧಿಕೃತ ಪುಸ್ತಕಗಳು ಹಾಗೂ ಶಾಸ್ತ್ರೋಕ್ತ ಸೇವೆಗಳು.'
    : 'Adya Pustaka Bhandara & Adya Jyothirvijnana Samshodhana Kendra — Authentic publications on Vedas, Agamas, Astrology, Vastu, Puranas, Tantra-Mantra and ritual consultations.';

  const pageTitle = title ? `${title} | ${defaultTitle}` : defaultTitle;
  const pageDesc = description || defaultDesc;
  const canonicalUrl = canonical || `${BASE_URL}${pathname}`;
  const ogImage = image.startsWith('http') ? image : `${BASE_URL}${image}`;

  useEffect(() => {
    // 1. Title
    document.title = pageTitle;

    // Helper to update or create meta tags
    const setMetaTag = (attribute, attrValue, content) => {
      let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Meta
    setMetaTag('name', 'description', pageDesc);

    // 3. Open Graph
    setMetaTag('property', 'og:title', pageTitle);
    setMetaTag('property', 'og:description', pageDesc);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:site_name', 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ | Adya Pustaka Bhandara');
    setMetaTag('property', 'og:locale', isKn ? 'kn_IN' : 'en_IN');

    // 4. Twitter Cards
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', pageTitle);
    setMetaTag('name', 'twitter:description', pageDesc);
    setMetaTag('name', 'twitter:image', ogImage);

    // 5. Canonical Link
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);
  }, [pageTitle, pageDesc, canonicalUrl, ogImage, type, isKn]);

  if (!structuredData) return null;

  const serializedStructuredData = JSON.stringify(structuredData)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
    />
  );
}
