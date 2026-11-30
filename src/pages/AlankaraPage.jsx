import { Link } from 'react-router-dom';
import { Button, Container, SectionKicker } from '../components/UI';
import SEO from '../components/SEO';
import { BUSINESS } from '../config';
import { useLanguage } from '../hooks';

const DECOR_IMAGES = Array.from({ length: 20 }, (_, index) => `/images/decor/decor-${index + 1}.webp`);

export default function AlankaraPage() {
  const { lang } = useLanguage();
  const isKn = lang === 'kn';
  const title = isKn ? 'ಕಳಶ ಹಾಗೂ ವಿಗ್ರಹಗಳ ವಿಶೇಷ ಅಲಂಕಾರ' : 'Special Alankara for Kalashas and Deities';
  const description = isKn
    ? 'ನಮ್ಮಲ್ಲಿ ಕಳಶಗಳಿಗೆ, ವಿಗ್ರಹಗಳಿಗೆ ಹಾಗೂ ದೇವಾಲಯದ ವಿಗ್ರಹಗಳಿಗೆ ವಿಶೇಷವಾಗಿ ಅಲಂಕಾರಗಳನ್ನು ಮಾಡಿಕೊಡಲಾಗುತ್ತದೆ.'
    : 'We create special decorations for Kalashas, deities, and temple idols.';

  return (
    <section className="bg-paper py-[72px] md:py-[105px]">
      <SEO title={title} description={description} />
      <Container>
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionKicker
              number="03"
              label={isKn ? 'ಅಲಂಕಾರ ಸೇವೆಗಳು' : 'ALANKARA SERVICES'}
            />
            <h1 className="mb-4 mt-3 font-serif text-[clamp(34px,5vw,60px)] font-medium leading-tight text-maroon">
              {title}
            </h1>
            <p className="max-w-[700px] leading-relaxed text-muted">{description}</p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-semibold text-maroon hover:text-saffron"
          >
            {isKn ? 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ' : 'Back to Home'} <span aria-hidden="true">←</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {DECOR_IMAGES.map((image, index) => (
            <a
              key={image}
              href={image}
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden border border-line bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              aria-label={isKn ? `ಅಲಂಕಾರದ ಚಿತ್ರ ${index + 1} ತೆರೆಯಿರಿ` : `Open decoration photo ${index + 1}`}
            >
              <img
                src={image}
                alt={isKn ? 'ಕಳಶ ಮತ್ತು ವಿಗ್ರಹಗಳ ಹೂವಿನ ಅಲಂಕಾರ' : 'Floral decoration for Kalashas and deities'}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            variant="primary"
            href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(
              'ನಮಸ್ಕಾರ, ಕಳಶ ಹಾಗೂ ವಿಗ್ರಹಗಳ ಅಲಂಕಾರ ಸೇವೆಯ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.'
            )}`}
          >
            {isKn ? 'ಅಲಂಕಾರ ಸೇವೆಗಾಗಿ ವಿಚಾರಿಸಿ' : 'Enquire About Alankara'} <span>→</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
