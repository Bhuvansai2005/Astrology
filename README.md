# Adya Pustaka Bhandara (ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ)
### Adya Jyothirvijnana Samshodhana Kendra (ಆದ್ಯ ಜ್ಯೋತಿರ್ವಿಜ್ಞಾನ ಸಂಶೋಧನಾ ಕೇಂದ್ರ)

> High-performance, serverless React application with Tailwind CSS and Vite, dedicated to authentic Vedic literature, astrology, Vastu Shastra, rituals, and classical Sanskrit texts. Features complete bilingual support (Kannada & English) and direct WhatsApp ordering.

---

## Architecture Overview

```text
Adya Pustaka Bhandara/
├── public/                               # Static assets, images, favicons, sitemap, manifest
│   └── images/                           # 12 organized category image directories
│       ├── astrology/
│       ├── brand/
│       ├── dharmashastra/
│       ├── numerology/
│       ├── pooja-homa/
│       ├── prashna/
│       ├── puranas-upanishads/
│       ├── remedies-shanti/
│       ├── sacred-articles/
│       ├── tantra-mantra/
│       ├── vastu/
│       ├── vedas-agamas/
│       └── yoga-ayurveda/
├── src/                                  # React application source
│   ├── categories/                       # 12 modular book category data files + index.js
│   ├── components/                       # Reusable UI, Layout, Header, Footer, CartDrawer, SEO
│   ├── data/                             # Spiritual products & store data (divineStore.js)
│   ├── locales/                          # Kannada (kn.js) and English (en.js) dictionaries
│   ├── pages/                            # Home, Catalogue, BookDetails, Cart, Checkout, etc.
│   ├── App.jsx                           # Application routing & lazy code-split routes
│   ├── config.js                         # Business contacts, WhatsApp desk, social links
│   ├── hooks.js                          # Custom hooks (useCart, useLanguage, useRevealOnScroll)
│   ├── index.css                         # Global styles, Tailwind theme, accessibility & typography
│   └── main.jsx                          # Client application entry point
├── scripts/                              # Build scripts (sitemap generator, image optimizer)
├── index.html                            # HTML template, preloads, and JSON-LD schema
├── package.json                          # Project scripts & dependencies
├── vercel.json                           # Vercel deployment, security headers & caching
└── vite.config.js                        # Vite bundler & manual chunk splitting configuration
```

---

## Getting Started

### 1. Installation
```bash
npm install
```

### 2. Development
```bash
npm run dev
```

### 3. Production Build
```bash
npm run build
```

### 4. Code Quality
```bash
npm run lint
```

---

## Features
- **Curated Catalogue**: 226 authentic editions categorized across 12 classical disciplines.
- **WhatsApp Integration**: Instant checkout generating order references (`APB-XXXX-XXXX`) and direct WhatsApp messaging to the order desk.
- **Bilingual Interface**: Seamless switching between Kannada (ಕನ್ನಡ) and English.
- **Performance Optimized**: Sub-50kB initial JS entry chunk, on-demand route splitting, WebP imagery, preconnects, and JSON-LD structured data.
- **Serverless & Fast**: 100% static client-side application deployable on Vercel, Netlify, or Cloudflare Pages with zero server maintenance.
