import { Link, useParams } from 'react-router-dom';
import { Button, Container, SectionKicker } from '../components/UI';
import SEO from '../components/SEO';
import OptimizedImage from '../components/OptimizedImage';
import { WhatsAppIcon, PhoneIcon } from '../components/SocialIcons';
import { useLanguage } from '../hooks';
import { BUSINESS } from '../config';
import { DIGITAL_BOOKS } from '../data/digitalBooks';
import NotFoundPage from './NotFoundPage';

export default function DigitalBooksPage() {
  const { bookId } = useParams();
  const { lang } = useLanguage();
  const isKn = lang === 'kn';

  const activeBook = bookId
    ? DIGITAL_BOOKS.find((book) => book.id === bookId)
    : DIGITAL_BOOKS[0];

  if (bookId && !activeBook) {
    return <NotFoundPage />;
  }

  const title = isKn ? activeBook.titleKn : activeBook.titleEn;
  const secondaryTitle = isKn ? activeBook.titleEn : activeBook.titleKn;
  const subtitle = isKn ? activeBook.subtitleKn : activeBook.subtitleEn;
  const author = isKn ? activeBook.authorKn : activeBook.authorEn;
  const publisher = isKn ? activeBook.publisherKn : activeBook.publisherEn;
  const whatsappUrl = `${BUSINESS.whatsapp}?text=${encodeURIComponent(
    isKn ? activeBook.whatsappMsgKn : activeBook.whatsappMsgEn
  )}`;

  return (
    <section className="bg-paper py-[72px] md:py-[105px]">
      <SEO title={title} description={subtitle} image={activeBook.image} />
      <Container>
        <SectionKicker
          number="07"
          label={isKn ? 'ಡಿಜಿಟಲ್ ಪುಸ್ತಕಗಳು' : 'DIGITAL EDITIONS'}
        />

        <div className="mb-8 mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="m-0 font-serif text-[clamp(32px,5vw,56px)] font-medium leading-tight text-maroon">
              {isKn ? 'ಡಿಜಿಟಲ್ ಪುಸ್ತಕಗಳು' : 'Digital Books'}
            </h1>
            <p className="mb-0 mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {isKn
                ? 'ಚಂದ್ರಶೇಖರ ಆದ್ಯ ವಿರಚಿತ ಹಾಗೂ ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ ಪ್ರಕಟಿತ ೪ ಶಾಸ್ತ್ರೀಯ, ಪೌರಾಣಿಕ ಮತ್ತು ಸಂಶೋಧನಾತ್ಮಕ ಡಿಜಿಟಲ್ ಗ್ರಂಥಗಳು.'
                : 'Authentic shastric, Puranic, and research digital editions authored by Chandrashekar Adya and published by Adya Pustaka Bhandara.'}
            </p>
          </div>
          <Button variant="outline-dark" href="/">
            {isKn ? 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ' : 'Back to Home'} <span>←</span>
          </Button>
        </div>

        {/* Digital Book Switcher Tabs */}
        <nav
          className="mb-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          aria-label={isKn ? 'ಡಿಜಿಟಲ್ ಪುಸ್ತಕಗಳು' : 'Digital books navigation'}
        >
          {DIGITAL_BOOKS.map((book) => {
            const isActive = activeBook.id === book.id;
            return (
              <Link
                key={book.id}
                to={`/digital-books/${book.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`grid min-h-14 place-items-center border px-3 py-2 text-center font-serif text-sm font-semibold transition-all duration-200 active:scale-[0.98] sm:text-base ${
                  isActive
                    ? 'border-maroon bg-maroon text-white shadow-sm'
                    : 'border-gold/70 bg-white/70 text-maroon hover:bg-maroon hover:text-white hover:-translate-y-0.5'
                }`}
              >
                {isKn ? book.titleKn : book.titleEn}
              </Link>
            );
          })}
        </nav>

        {/* Active Digital Book Detail Card */}
        <div className="border-2 border-maroon bg-cream-light p-1.5 shadow-sm">
          <div className="border border-gold bg-cream-light p-5 sm:p-8 md:p-10">
            <div className="mb-6 text-center">
              <p className="m-0 text-xs tracking-[0.3em] text-maroon" aria-hidden="true">
                {activeBook.sanskritLabel}
              </p>
              <span className="mt-2 inline-block border border-gold/80 bg-maroon px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cream-light">
                {isKn ? 'ಡಿಜಿಟಲ್ ಆವೃತ್ತಿ (ಇ-ಬುಕ್ / PDF)' : 'Digital Edition (E-Book / PDF)'}
              </span>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              {/* Cover Image */}
              <div className="flex justify-center md:col-span-5">
                {activeBook.isBannerCover ? (
                  <div className="flex aspect-[3/4] w-full max-w-[320px] flex-col justify-between border-2 border-gold/80 bg-gradient-to-b from-[#19227a] via-[#222f9e] to-[#171f6b] p-4 text-center shadow-md">
                    <div className="pt-2 text-xs font-medium tracking-wide text-gold/90">
                      ॥ ಶ್ರೀ ಗುರುಭ್ಯೋ ನಮಃ ॥ ॐ ॥
                    </div>
                    <OptimizedImage
                      src={activeBook.image}
                      alt={title}
                      width={activeBook.width}
                      height={activeBook.height}
                      decoding="async"
                      pictureClassName="my-auto block w-full"
                      className="h-auto w-full rounded-sm object-contain shadow-md"
                    />
                    <div className="border-t border-gold/40 pt-3 text-xs font-medium text-white/90">
                      <p className="font-serif font-semibold text-gold">
                        {isKn ? activeBook.chaptersKn : activeBook.chaptersEn}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/80">{author}</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full max-w-[320px] overflow-hidden border-2 border-gold/80 bg-white p-1.5 shadow-md">
                    <OptimizedImage
                      src={activeBook.image}
                      alt={title}
                      width={activeBook.width}
                      height={activeBook.height}
                      decoding="async"
                      pictureClassName="block aspect-[3/4] w-full overflow-hidden"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}
              </div>

              {/* Book Details & Enquire CTA */}
              <div className="md:col-span-7">
                <h2 className="m-0 font-serif text-2xl font-bold leading-snug text-maroon sm:text-3xl md:text-4xl">
                  {title}
                </h2>
                <p className="mt-1 font-serif text-base font-medium text-gold-deep sm:text-lg">
                  {secondaryTitle}
                </p>

                <div className="my-4 flex items-center gap-3 text-gold" aria-hidden="true">
                  <span className="h-px max-w-[120px] flex-1 bg-gold/60" />
                  <span className="text-xs">◆</span>
                  <span className="h-px max-w-[120px] flex-1 bg-gold/60" />
                </div>

                <p className="text-sm leading-relaxed text-ink sm:text-base">
                  {subtitle}
                </p>

                <dl className="mt-5 space-y-2 border border-gold/50 bg-white/75 p-4 text-sm">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                    <dt className="font-semibold text-maroon">
                      {isKn ? 'ಲೇಖಕರು:' : 'Author:'}
                    </dt>
                    <dd className="m-0 text-ink">{author}</dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                    <dt className="font-semibold text-maroon">
                      {isKn ? 'ಪ್ರಕಾಶನ:' : 'Publisher:'}
                    </dt>
                    <dd className="m-0 text-ink">{publisher}</dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                    <dt className="font-semibold text-maroon">
                      {isKn ? 'ಲಭ್ಯತೆ:' : 'Format:'}
                    </dt>
                    <dd className="m-0 text-ink">
                      {isKn
                        ? 'ಡಿಜಿಟಲ್ ಆವೃತ್ತಿ — WhatsApp ಮೂಲಕ ಖರೀದಿ ಹಾಗೂ ವಿತರಣೆ'
                        : 'Digital Edition — Instant purchase enquiry & delivery via WhatsApp'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-maroon bg-maroon px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:bg-maroon-dark hover:shadow-sm active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>{isKn ? 'ಖರೀದಿಗೆ ವಿಚಾರಿಸಿ' : 'Enquire to Buy'}</span>
                  </a>

                  <a
                    href={BUSINESS.phoneLinks[0]}
                    className="inline-flex items-center justify-center gap-2 border border-maroon/40 bg-white px-5 py-3 text-sm font-semibold text-maroon transition-all duration-200 hover:border-maroon hover:bg-cream-warm active:scale-[0.98]"
                  >
                    <PhoneIcon className="h-4 w-4 shrink-0" />
                    <span>{BUSINESS.phone[0]}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
