import { Link, useParams } from 'react-router-dom';
import { Button, Container, SectionKicker } from '../components/UI';
import SEO from '../components/SEO';
import OptimizedImage from '../components/OptimizedImage';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useLanguage } from '../hooks';
import { BUSINESS } from '../config';
import { DIVINE_STORE_ITEMS } from '../data/divineStore';

export default function DivineStorePage() {
  const { item: itemParam } = useParams();
  const { lang } = useLanguage();
  const isKn = lang === 'kn';

  // If item parameter matches, select that item; otherwise default to first item
  const activeItem =
    DIVINE_STORE_ITEMS.find((it) => it.id === itemParam) || DIVINE_STORE_ITEMS[0];

  return (
    <section className="bg-paper py-[72px] md:py-[105px]">
      <SEO
        title={isKn ? activeItem.title : activeItem.enTitle}
        description={isKn ? activeItem.noteKn : activeItem.noteEn}
        image={activeItem.imageUrl}
      />
      <Container>
        <SectionKicker
          number="04"
          label={isKn ? 'ಪವಿತ್ರ ಧಾರ್ಮಿಕ ಪರಿಕರಗಳು' : 'SACRED SPIRITUAL ARTICLES'}
        />

        <div className="mb-8 mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="m-0 font-serif text-[clamp(32px,5vw,56px)] font-medium leading-tight text-maroon">
              {isKn ? 'ಆದ್ಯ ಡಿವೈನ್ ಸ್ಟೋರ್' : 'Adya Divine Store'}
            </h1>
            <p className="mb-0 mt-3 max-w-2xl text-muted text-sm sm:text-base leading-relaxed">
              {isKn
                ? 'ರುದ್ರಾಕ್ಷಿಗಳು, ಸ್ಪಟಿಕ ಮಾಲೆಗಳು, ನವರತ್ನಗಳು, ನೈಸರ್ಗಿಕ ಶಕ್ತಿ ಬ್ರಾಸ್ಲೈಟ್‌ಗಳು ಹಾಗೂ ಅಸಲಿ ಕರಂಗುಲಿ ಮಾಲೆಗಳ ಪವಿತ್ರ ಸಂಗ್ರಹ.'
                : 'Consecrated Rudraksha beads, pure Spatika quartz malas, certified Navaratnas, healing crystal bracelets, and genuine Karungali malas.'}
            </p>
          </div>
          <Button variant="outline-dark" href="/">
            {isKn ? 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ' : 'Back to Home'} <span>←</span>
          </Button>
        </div>

        {/* Category Navigation Tabs */}
        <nav
          className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
          aria-label="Divine store categories"
        >
          {DIVINE_STORE_ITEMS.map((item) => {
            const isActive = activeItem.id === item.id;
            return (
              <Link
                key={item.id}
                to={`/divine-store/${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`grid min-h-12 place-items-center border px-3 py-2 text-center font-serif text-sm font-semibold transition-all duration-200 active:scale-[0.98] sm:text-base ${isActive
                  ? 'border-maroon bg-maroon text-white shadow-sm'
                  : 'border-gold/70 bg-white/70 text-maroon hover:bg-maroon hover:text-white hover:-translate-y-0.5'
                  }`}
              >
                {isKn ? item.title : item.enTitle}
              </Link>
            );
          })}
        </nav>

        {/* Active Product Detailed Showcase */}
        <div className="border-2 border-maroon bg-cream-light p-1.5 shadow-sm">
          <div className="border border-gold bg-cream-light p-5 sm:p-8">
            <div className="text-center mb-4">
              <p className="m-0 text-xs tracking-[0.3em] text-maroon" aria-hidden="true">
                ॥ ॐ ॥
              </p>
              <p className="m-0 text-[10px] font-bold uppercase tracking-[0.2em] text-gold mt-1">
                {activeItem.sanskritLabel}
              </p>
            </div>

            {/* Product Image and Description Hero */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-8">
              <div className="md:col-span-5 flex justify-center">
                <div className="relative aspect-square w-full max-w-sm overflow-hidden border-2 border-gold/70 bg-paper-gold/20 shadow-md">
                  <OptimizedImage
                    src={activeItem.imageUrl}
                    alt={isKn ? activeItem.title : activeItem.enTitle}
                    width="600"
                    height="600"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                    pictureClassName="absolute inset-0 block h-full w-full"
                  />
                  <span className="absolute bottom-2 left-2 border border-gold/40 bg-cream-light/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-maroon">
                    {activeItem.sanskritLabel}
                  </span>
                </div>
              </div>

              <div className="md:col-span-7">
                <h2 className="m-0 font-serif text-2xl sm:text-3xl font-bold text-maroon">
                  {isKn ? activeItem.title : activeItem.enTitle}
                </h2>
                <p className="m-0 text-xs sm:text-sm text-gold-dark font-medium mt-1">
                  {isKn ? activeItem.enTitle : activeItem.title}
                </p>

                {/* Highlighted Note Card */}
                <div className="my-4 rounded-xs border-l-4 border-maroon bg-cream-warm p-4 shadow-xs">
                  <p className="m-0 text-sm leading-relaxed text-maroon font-medium">
                    {isKn ? activeItem.noteKn : activeItem.noteEn}
                  </p>
                  {!isKn && activeItem.noteKn && (
                    <p className="m-0 text-xs text-muted mt-1.5 italic font-serif">
                      {activeItem.noteKn}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-gold-dark bg-white border border-gold/40 px-2.5 py-1">
                    ✓ {isKn ? 'ಅಧಿಕೃತ ಹಾಗೂ ಪೂಜಿತ' : 'Certified & Energized'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-gold-dark bg-white border border-gold/40 px-2.5 py-1">
                    ✓ {isKn ? 'ನೇರ ಪೂರೈಕೆ' : 'Direct Dispatch'}
                  </span>
                </div>
              </div>
            </div>

            {/* Sizing & Pricing: Rudraksha & Karungali (6 mm, 8 mm, 10 mm) */}
            {activeItem.sizes && (
              <div className="my-6 border-t border-gold/40 pt-6">
                <h3 className="m-0 text-center font-serif text-lg font-bold text-maroon mb-1">
                  {isKn ? 'ಲಭ್ಯವಿರುವ ಅಳತೆಗಳು ಮತ್ತು ನಿಗದಿತ ಬೆಲೆಗಳು' : 'Available Sizes & Fixed Pricing'}
                </h3>
                <p className="m-0 text-center text-xs text-muted mb-5">
                  {isKn
                    ? 'ನಿಮಗೆ ಬೇಕಾದ ಅಳತೆಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ ಸುಲಭವಾಗಿ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಆರ್ಡರ್ ಮಾಡಿ.'
                    : 'Select your preferred diameter to place an instant order on WhatsApp.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {activeItem.sizes.map((s) => {
                    const whatsappMsg = isKn
                      ? `ನಮಸ್ಕಾರ, ಆದ್ಯ ಡಿವೈನ್ ಸ್ಟೋರ್‌ನಿಂದ ${activeItem.title} (${s.size} - ₹${s.price.toLocaleString('en-IN')}) ಬಗ್ಗೆ ಮಾಹಿತಿ ಮತ್ತು ಖರೀದಿಸಲು ಇಚ್ಛಿಸುತ್ತೇನೆ.`
                      : `Hello, I would like to order/enquire about ${activeItem.enTitle} (${s.size} - ₹${s.price.toLocaleString('en-IN')}) from Adya Divine Store.`;

                    return (
                      <div
                        key={s.size}
                        className="border border-gold/70 bg-white p-4 flex flex-col justify-between text-center hover:border-maroon hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                      >
                        <div>
                          <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted bg-cream-warm border border-gold/30 mb-2">
                            {isKn ? 'ಅಳತೆ / ವ್ಯಾಸ' : 'Size / Diameter'}
                          </span>
                          <p className="m-0 font-serif text-lg font-bold text-maroon">
                            {s.size}
                          </p>
                          <p className="m-0 text-2xl font-bold text-gold-dark mt-2 font-serif">
                            ₹{s.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <a
                          href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-dark text-white px-3 py-2 text-xs font-bold rounded-xs transition-colors shadow-xs"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>{isKn ? 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ' : 'Order on WhatsApp'}</span>
                        </a>
                      </div>
                    );
                  })}
                </div>

                {activeItem.contactForOther && (
                  <div className="mt-4 p-3.5 bg-white border border-gold/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                    <div>
                      <p className="m-0 text-xs font-bold text-maroon">
                        {isKn ? activeItem.contactForOther.kn : activeItem.contactForOther.en}
                      </p>
                      <p className="m-0 text-[11px] text-muted mt-0.5">
                        {isKn
                          ? 'ವಿಶೇಷ ಅವಶ್ಯಕತೆ ಅಥವಾ ಇತರ ಮುಖಿ ರುದ್ರಾಕ್ಷಿಗಳಿಗಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.'
                          : 'Contact our Kendra for special requests, custom counts, or other mukhis.'}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(
                        isKn ? activeItem.contactForOther.messageKn : activeItem.contactForOther.messageEn
                      )}`}
                      className="inline-flex items-center gap-1.5 text-xs shrink-0"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>{isKn ? 'ವಿಚಾರಣೆ ಮಾಡಿ' : 'Enquire Now'}</span>
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Spatika Malas Custom Order Section */}
            {activeItem.id === 'spatika' && (
              <div className="my-6 border-t border-gold/40 pt-6">
                <div className="border border-gold/60 bg-white p-6 text-center max-w-xl mx-auto">
                  <span className="text-2xl text-gold" aria-hidden="true">
                    ✦
                  </span>
                  <h3 className="m-0 font-serif text-lg font-bold text-maroon mt-2">
                    {isKn ? 'ಕಸ್ಟಮ್ ಅಳತೆಯ ಸ್ಪಟಿಕ ಮಾಲೆಗಳು' : 'Custom Spatika Quartz Malas'}
                  </h3>
                  <p className="mx-auto mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                    {isKn ? activeItem.customOrderNoticeKn : activeItem.customOrderNoticeEn}
                  </p>
                  <a
                    href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(
                      isKn ? activeItem.enquiryTextKn : activeItem.enquiryTextEn
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-dark text-white px-5 py-2.5 text-sm font-bold rounded-xs transition-colors shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{isKn ? 'ಅಳತೆ ತಿಳಿಸಿ ದರ ಪಡೆಯಿರಿ' : 'Enquire with Required Size'}</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            )}

            {/* Navaratna Per-Carat and Raw Materials Section */}
            {activeItem.id === 'navaratna' && (
              <div className="my-6 border-t border-gold/40 pt-6">
                <div className="border border-gold/60 bg-white p-6 text-center max-w-xl mx-auto">
                  <span className="text-2xl text-gold" aria-hidden="true">
                    💎
                  </span>
                  <h3 className="m-0 font-serif text-lg font-bold text-maroon mt-2">
                    {isKn ? 'ನವರತ್ನಗಳು' : 'Navaratna Gems'}
                  </h3>
                  <p className="mx-auto mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                    {isKn ? activeItem.customOrderNoticeKn : activeItem.customOrderNoticeEn}
                  </p>
                  <a
                    href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(
                      isKn ? activeItem.enquiryTextKn : activeItem.enquiryTextEn
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-dark text-white px-5 py-2.5 text-sm font-bold rounded-xs transition-colors shadow-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{isKn ? 'ಕ್ಯಾರೆಟ್ ಬೆಲೆ ಮತ್ತು ಲಭ್ಯತೆ ವಿಚಾರಿಸಿ' : 'Enquire Pricing & Raw Materials'}</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            )}

            {/* Divine Energy Bracelets: 19 Stones Grid */}
            {activeItem.bracelets && (
              <div className="my-6 border-t border-gold/40 pt-6">
                <div className="text-center mb-5">
                  <h3 className="m-0 font-serif text-lg font-bold text-maroon">
                    {isKn ? '19 ನೈಸರ್ಗಿಕ ಹರಳುಗಳ ರಕ್ಷಾ ಬ್ರಾಸ್ಲೈಟ್‌ಗಳು' : '19 Natural Crystal Bracelets'}
                  </h3>
                  <p className="m-0 text-xs text-muted mt-1">
                    {isKn
                      ? 'ನಿಮಗೆ ಬೇಕಾದ ಹರಳಿನ ಬ್ರಾಸ್ಲೈಟ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ವಿಚಾರಿಸಿ.'
                      : 'Click any crystal bracelet below to enquire or place an order via WhatsApp.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {activeItem.bracelets.map((b, idx) => {
                    const whatsappMsg = isKn
                      ? `ನಮಸ್ಕಾರ, ಆದ್ಯ ಡಿವೈನ್ ಸ್ಟೋರ್‌ನಿಂದ ${b.knName} (${b.name}) ಬ್ರಾಸ್ಲೈಟ್‌ನ ಬೆಲೆ ಮತ್ತು ಲಭ್ಯತೆಯ ವಿವರ ತಿಳಿಸಿ.`
                      : `Hello, I would like to enquire about the ${b.name} crystal bracelet from Adya Divine Store.`;

                    return (
                      <a
                        key={b.id}
                        href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col justify-between border border-gold/50 bg-white overflow-hidden hover:border-maroon hover:bg-cream-warm hover:-translate-y-1 hover:shadow-md transition-all duration-200 active:scale-[0.98]"
                      >
                        <div>
                          {b.imageUrl && (
                            <div className="relative aspect-square w-full overflow-hidden border-b border-gold/30 bg-paper-gold/20">
                              <OptimizedImage
                                src={b.imageUrl}
                                alt={isKn ? `${b.knName} (${b.name})` : b.name}
                                width="320"
                                height="320"
                                loading="lazy"
                                decoding="async"
                                pictureClassName="block h-full w-full"
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <span className="absolute top-1.5 left-1.5 bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-maroon border border-gold/40">
                                #{String(idx + 1).padStart(2, '0')}
                              </span>
                            </div>
                          )}
                          <div className="p-3 pb-1.5">
                            <p className="m-0 font-serif text-sm font-bold text-maroon group-hover:text-gold-dark leading-snug">
                              {isKn ? b.knName : b.name}
                            </p>
                            <p className="m-0 text-[10px] text-muted mt-0.5">
                              {isKn ? b.name : b.knName}
                            </p>
                          </div>
                        </div>
                        <div className="px-3 pb-3 pt-1.5 mt-1 flex items-center justify-between text-[11px] font-bold text-green-700 border-t border-gold/20">
                          <span>{isKn ? 'ಆರ್ಡರ್' : 'Order'}</span>
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Explore Other Articles Grid */}
        <div className="mt-12">
          <h3 className="m-0 font-serif text-xl font-bold text-maroon text-center mb-6">
            {isKn ? 'ಡಿವೈನ್ ಸ್ಟೋರ್‌ನ ಇತರ ಪವಿತ್ರ ಪರಿಕರಗಳು' : 'Other Sacred Articles in Divine Store'}
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {DIVINE_STORE_ITEMS.filter((it) => it.id !== activeItem.id).map((other) => (
              <Link
                key={other.id}
                to={`/divine-store/${other.id}`}
                className="group border border-gold/60 bg-white p-3 text-left transition-all hover:border-maroon hover:shadow-md"
              >
                <div className="aspect-square w-full overflow-hidden border border-gold/30 bg-paper-gold/20 mb-2">
                  <OptimizedImage
                    src={other.imageUrl}
                    alt={isKn ? other.title : other.enTitle}
                    width="240"
                    height="240"
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    pictureClassName="block h-full w-full"
                  />
                </div>
                <p className="m-0 font-serif text-sm font-bold text-maroon group-hover:text-gold-dark line-clamp-1">
                  {isKn ? other.title : other.enTitle}
                </p>
                <p className="m-0 text-[11px] text-gold-dark mt-0.5 line-clamp-1">
                  {isKn ? other.priceHint : other.enPriceHint}
                </p>
                <span className="mt-2 inline-block text-[10px] font-bold uppercase tracking-wider text-maroon">
                  {isKn ? 'ವೀಕ್ಷಿಸಿ' : 'View'} →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Contact & Helpline Banner */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 bg-maroon px-6 py-5 text-center text-white sm:flex-row sm:text-left">
          <div>
            <p className="m-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light">
              {isKn ? 'ಆದ್ಯ ಡಿವೈನ್ ಸ್ಟೋರ್ ನೇರ ಸಂಪರ್ಕ' : 'ADYA DIVINE STORE DIRECT CONTACT'}
            </p>
            <a
              href={BUSINESS.phoneLinks[0]}
              className="mt-1 inline-block font-serif text-xl font-semibold text-white hover:text-gold-light"
            >
              {BUSINESS.phone[0]}
            </a>
          </div>
          <Button
            variant="outline"
            href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(
              isKn
                ? 'ನಮಸ್ಕಾರ, ಆದ್ಯ ಡಿವೈನ್ ಸ್ಟೋರ್‌ನಿಂದ ಧಾರ್ಮಿಕ ಪರಿಕರಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.'
                : 'Hello, I would like to enquire about sacred articles from Adya Divine Store.'
            )}`}
            className="inline-flex items-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{isKn ? 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ' : 'Enquire on WhatsApp'}</span>
            <span>↗</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
