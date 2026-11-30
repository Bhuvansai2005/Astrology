import { Outlet, useLocation } from 'react-router-dom';
import Header, { TopStrip } from './Header';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import SEO from './SEO';
import { BackToTop, CommunityCard, Container } from './UI';
import { WhatsAppIcon, TelegramIcon } from './SocialIcons';
import { useCart, useLanguage, useRevealOnScroll } from '../hooks';
import { BUSINESS } from '../config';

export function FloatingCartButton() {
  const { totalItems, openCart, isCartOpen } = useCart();
  const { t } = useLanguage();

  if (isCartOpen) return null;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={t.nav.cart || 'Cart'}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-[0_6px_22px_rgba(49,17,17,0.4)] hover:shadow-[0_10px_30px_rgba(49,17,17,0.6)] hover:-translate-y-0.5 border-2 border-gold/70 cursor-pointer active:scale-95 transition-all duration-300 group"
    >
      <div className="relative flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:scale-110 transition-transform duration-300"
        >
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>

        {totalItems > 0 && (
          <span
            key={totalItems}
            className="absolute -top-2.5 -right-3 min-w-[20px] h-[20px] px-1 rounded-full bg-saffron text-white text-[11px] font-bold flex items-center justify-center shadow-xs animate-scale-in"
          >
            {totalItems}
          </span>
        )}
      </div>

      <span className="hidden sm:inline font-semibold text-xs tracking-wide">
        {t.nav.cart}
      </span>
      {totalItems > 0 && (
        <span className="hidden sm:inline text-gold-light text-xs font-bold">
          ({totalItems})
        </span>
      )}
    </button>
  );
}

export function TopProgressBar() {
  const location = useLocation();

  return (
    <div
      key={location.pathname}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[9999] h-[2.5px] bg-gradient-to-r from-gold via-saffron to-maroon animate-route-progress pointer-events-none"
    />
  );
}

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink font-sans">
      <TopProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-maroon focus:text-white focus:font-semibold focus:shadow-xl focus:border-2 focus:border-gold focus:rounded-sm focus:outline-none"
      >
        ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ / Skip to main content
      </a>
      <SEO />
      <TopStrip />
      <Header />
      <main id="main-content" tabIndex="-1" className="flex-1 focus:outline-none">
        <div key={location.pathname} className="animate-page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <FloatingCartButton />
      <BackToTop />
    </div>
  );
}

export function CommunitySection() {
  const { t } = useLanguage();

  return (
    <section className="bg-cream-warm py-[72px] md:py-[105px]">
      <Container className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <CommunityCard
          icon={<WhatsAppIcon className="w-6 h-6 text-[#25D366]" />}
          badge={t.communities.whatsappBadge}
          title={t.communities.whatsappTitle}
          description={t.communities.whatsappDesc}
          linkText={t.communities.whatsappBtn}
          href={BUSINESS.whatsappGroup}
          variant="whatsapp"
        />
        <CommunityCard
          icon={<TelegramIcon className="w-6 h-6 text-[#229ED9]" />}
          badge={t.communities.telegramBadge}
          title={t.communities.telegramTitle}
          description={t.communities.telegramDesc}
          linkText={t.communities.telegramBtn}
          href={BUSINESS.telegram}
          variant="telegram"
        />
      </Container>
    </section>
  );
}

export function LocationSection() {
  const [ref, isVisible] = useRevealOnScroll(0.05);
  const { lang } = useLanguage();
  const isKn = lang === 'kn';

  return (
    <section id="location" className="bg-cream py-[60px] md:py-[85px] border-t border-gold/15">
      <Container>
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'animate-reveal-up' : 'opacity-0 translate-y-[25px]'
            }`}
        >
          {/* Header row: LOCATION badge pill + Title on left, Open in Maps on right */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-800 border border-blue-200 mb-2 font-sans">
                {isKn ? 'ಸ್ಥಳ' : 'LOCATION'}
              </span>
              <h2 className="m-0 font-serif text-2xl font-bold leading-tight text-maroon sm:text-3xl lg:text-4xl">
                {isKn ? 'ನಮ್ಮನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ಹುಡುಕಿ' : 'Find Us On Map'}
              </h2>
            </div>

            <a
              href={BUSINESS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={isKn ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ನಮ್ಮ ವಿಳಾಸವನ್ನು ವೀಕ್ಷಿಸಿ' : 'View Adya Pustaka Bhandara location on Google Maps'}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950 transition-colors shrink-0 font-sans group"
            >
              <span>{isKn ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ವೀಕ್ಷಿಸಿ' : 'Open in Maps'}</span>
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>

          {/* Map Frame with Floating Card */}
          <div className="relative h-[420px] sm:h-[480px] md:h-[520px] w-full overflow-hidden rounded-2xl border-2 border-line bg-cream-warm shadow-md">
            {/* Google Map iframe */}
            <iframe
              title={isKn ? 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ ನಕ್ಷೆ' : 'Adya Pustaka Bhandara Location Map'}
              src={`https://maps.google.com/maps?q=12.4236252,77.223731&hl=${isKn ? 'kn' : 'en'}&z=16&output=embed`}
              className="h-full w-full border-0"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Location Card (Top-Left overlay matching user screenshot) */}
            <div className="absolute left-3 top-3 z-10 w-[calc(100%-1.5rem)] max-w-[310px] rounded-xl border border-line bg-white/95 p-4 shadow-xl backdrop-blur-md transition-all sm:left-5 sm:top-5 sm:w-[320px]">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 border border-blue-200/60 shadow-xs">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="m-0 font-serif text-sm font-bold leading-tight text-maroon">
                    {isKn ? BUSINESS.name.kn : BUSINESS.name.en}
                  </h3>
                  <p className="m-0 mt-0.5 truncate text-[11px] text-muted font-sans">
                    {isKn ? BUSINESS.centre.kn : BUSINESS.centre.en}
                  </p>
                </div>
              </div>

              <p className="mb-2 mt-2.5 text-xs leading-relaxed text-muted font-sans">
                {isKn ? 'ಮಂಡ್ಯ, ಕರ್ನಾಟಕ 571401' : 'Mandya, Karnataka 571401'}
              </p>

              <div className="mb-3 flex items-center gap-1.5 text-xs">
                <span className="font-bold text-amber-600">4.9 ★</span>
                <span className="text-muted text-[11px] font-sans">
                  {isKn ? '(ದೃಢೀಕೃತ ವಿಳಾಸ)' : '(Verified Location)'}
                </span>
                <span className="text-muted text-[11px]" title="Information">ⓘ</span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={BUSINESS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isKn ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ವಿಳಾಸ ತೆರೆಯಿರಿ' : 'Open location in Google Maps app'}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1a73e8] px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1557b0]"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  <span>{isKn ? 'ಮ್ಯಾಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' : 'Open in Maps'}</span>
                </a>

                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=12.4236252,77.223731"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-[#1a73e8] transition-colors hover:bg-blue-100 shadow-xs"
                  title={isKn ? 'ಮಾರ್ಗಸೂಚಿ' : 'Get Directions'}
                  aria-label={isKn ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ಮಾರ್ಗಸೂಚಿ ಪಡೆಯಿರಿ' : 'Get driving directions to Adya Pustaka Bhandara on Google Maps'}
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M21.71 11.29l-9-9a1 1 0 0 0-1.42 0l-9 9a1 1 0 0 0 0 1.42l9 9a1 1 0 0 0 1.42 0l9-9a1 1 0 0 0 0-1.42zm-8.71 5.71V13h-4v-2h4V8l4 4.5-4 4.5z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

