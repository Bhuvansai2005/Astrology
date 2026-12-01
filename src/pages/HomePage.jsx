import {
  Button,
  Container,
} from '../components/UI';
import OptimizedImage from '../components/OptimizedImage';
import { Link } from 'react-router-dom';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useLanguage, useRevealOnScroll } from '../hooks';
import { BUSINESS, HERO_IMAGES } from '../config';
import { DIVINE_STORE_ITEMS } from '../data/divineStore';

const OTHER_FACILITIES = [
  {
    id: 'horoscope',
    category: 'ಜಾತಕ ವಿಮರ್ಶೆ',
    enCategory: 'Horoscope Consultation',
    icon: 'ॐ',
  },
  {
    id: 'prashna',
    category: 'ಪ್ರಶ್ನಾ ಶಾಸ್ತ್ರ',
    enCategory: 'Prashna Shastra',
    icon: '❂',
  },
  {
    id: 'vastu',
    category: 'ವಾಸ್ತು ಸೇವೆಗಳು & ಪರಿಹಾರ',
    enCategory: 'Vastu Shastra & Remedies',
    icon: '🏛',
  },
  {
    id: 'numerology',
    category: 'ಸಂಖ್ಯಾ ಭವಿಷ್ಯ',
    enCategory: 'Numerology Consultations',
    icon: '🔢',
  },
  {
    id: 'timing',
    category: 'ಶುಭ ಹಾಗೂ ಅಶುಭ ನಿರ್ಣಯ',
    enCategory: 'Property & Deal Timing',
    icon: '⚖',
  }
];

const DIGITAL_BOOKS = [
  {
    id: 'magha-masada-mahatme',
    image: '/images/digital-books/magha-masada-mahatme.webp',
    width: 308,
    height: 423,
    isBannerCover: false,
    titleKn: 'ಮಾಘ ಮಾಸದ ಮಹಾತ್ಮೆ',
    titleEn: 'Magha Masada Mahatme',
    subtitleKn:
      'ಶಾಸ್ತ್ರೋಕ್ತ ಮಹಾತ್ಮೆ, ಪೌರಾಣಿಕ ಕಥೆಗಳು, ಮಾಘ ಸ್ನಾನದ ವಿಧಿ-ವಿಧಾನ, ವ್ರತಗಳು ಮತ್ತು ವೈಜ್ಞಾನಿಕ ವಿಶ್ಲೇಷಣೆಯ ಸಮಗ್ರ ಕೈಪಿಡಿ',
    subtitleEn:
      'Comprehensive guide covering shastric significance, Puranic stories, Magha Snana rituals, vratas, and scientific analysis.',
    authorKn: 'ಚಂದ್ರಶೇಖರ್ ಆದ್ಯ (ಜ್ಯೋತಿಷಿಗಳು ಹಾಗೂ ವಾಸ್ತು ತಜ್ಞರು, ಹಲಗೂರು)',
    authorEn: 'Chandrashekar Adya (Astrologer & Vastu Expert, Halaguru)',
    publisherKn: 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ, ಹಲಗೂರು',
    publisherEn: 'Adya Pustaka Bhandara, Halaguru',
    whatsappMsgKn:
      'ನಮಸ್ಕಾರ, "ಮಾಘ ಮಾಸದ ಮಹಾತ್ಮೆ" ಡಿಜಿಟಲ್ ಪುಸ್ತಕದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಮತ್ತು ಖರೀದಿಸಲು ವಿವರಗಳನ್ನು ತಿಳಿಸಿ.',
    whatsappMsgEn:
      'Namaste, I would like to enquire and buy the digital book "Magha Masada Mahatme" by Chandrashekar Adya.',
  },
  {
    id: 'drishti-badhe-samagra-pustaka',
    image: '/images/digital-books/drishti-badhe.webp',
    width: 874,
    height: 274,
    isBannerCover: true,
    chaptersKn: '೧೨ ಅಧ್ಯಾಯಗಳ ಸಮಗ್ರ ಸಂಶೋಧನಾತ್ಮಕ ಕೈಪಿಡಿ',
    chaptersEn: '12-Chapter Research Handbook',
    titleKn: 'ದೃಷ್ಟಿ ಬಾಧೆ — ಸಮಗ್ರ ಪುಸ್ತಕ',
    titleEn: 'Drishti Badhe — Samagra Pustaka',
    subtitleKn:
      'ತತ್ವ, ವೈಜ್ಞಾನಿಕ ದೃಷ್ಟಿಕೋನ, ಲಕ್ಷಣಗಳು, ಪರಿಹಾರೋಪಾಯಗಳು ಹಾಗೂ ದೃಷ್ಟಿ ಮಹದೇವರ ಸ್ತೋತ್ರಗಳ ಸಮಗ್ರ ಸಂಶೋಧನಾತ್ಮಕ ಕೈಪಿಡಿ (೧೨ ಅಧ್ಯಾಯಗಳು)',
    subtitleEn:
      'Comprehensive research handbook on principles, scientific perspective, symptoms, remedies, and Drishti Mahadeva stotras (12 chapters).',
    authorKn: 'ಚಂದ್ರಶೇಖರ ಆದ್ಯ',
    authorEn: 'Chandrashekar Adya',
    publisherKn: 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ ಹಲಗೂರು, ಬೆಂಗಳೂರು',
    publisherEn: 'Adya Pustaka Bhandara, Halaguru & Bengaluru',
    whatsappMsgKn:
      'ನಮಸ್ಕಾರ, "ದೃಷ್ಟಿ ಬಾಧೆ — ಸಮಗ್ರ ಪುಸ್ತಕ" ಡಿಜಿಟಲ್ ಪುಸ್ತಕದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಮತ್ತು ಖರೀದಿಸಲು ವಿವರಗಳನ್ನು ತಿಳಿಸಿ.',
    whatsappMsgEn:
      'Namaste, I would like to enquire and buy the digital book "Drishti Badhe — Samagra Pustaka" by Chandrashekar Adya.',
  },
  {
    id: 'shivaratriya-mahatme',
    image: '/images/digital-books/shivaratriya-mahatme.webp',
    width: 314,
    height: 401,
    isBannerCover: false,
    titleKn: 'ಶಿವರಾತ್ರಿಯ ಮಹಾತ್ಮೆ',
    titleEn: 'Shivaratriya Mahatme',
    subtitleKn:
      'ಪುರಾಣ ಕಥೆಗಳು, ಪೂಜಾ ವಿಧಾನ, ವೈಜ್ಞಾನಿಕ ಮಹತ್ವ ಮತ್ತು ಪವಿತ್ರ ಅಷ್ಟಕಗಳ ಸಂಪೂರ್ಣ ಕೈಪಿಡಿ',
    subtitleEn:
      'Complete guide covering Puranic stories, pooja procedures, scientific significance, and sacred ashtakas.',
    authorKn: 'ಚಂದ್ರಶೇಖರ ಆದ್ಯ',
    authorEn: 'Chandrashekar Adya',
    publisherKn: 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ, ಹಲಗೂರು',
    publisherEn: 'Adya Pustaka Bhandara, Halaguru',
    whatsappMsgKn:
      'ನಮಸ್ಕಾರ, "ಶಿವರಾತ್ರಿಯ ಮಹಾತ್ಮೆ" ಡಿಜಿಟಲ್ ಪುಸ್ತಕದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಮತ್ತು ಖರೀದಿಸಲು ವಿವರಗಳನ್ನು ತಿಳಿಸಿ.',
    whatsappMsgEn:
      'Namaste, I would like to enquire and buy the digital book "Shivaratriya Mahatme" by Chandrashekar Adya.',
  },
  {
    id: 'sri-dhanurmasa-mahatme',
    image: '/images/digital-books/sri-dhanurmasa-mahatme.webp',
    width: 310,
    height: 407,
    isBannerCover: false,
    titleKn: 'ಶ್ರೀ ಧನುರ್ಮಾಸ ಮಹಾತ್ಮೆ',
    titleEn: 'Sri Dhanurmasa Mahatme',
    subtitleKn:
      'ಪುರಾಣ, ಜ್ಯೋತಿಷ್ಯ, ವೈಜ್ಞಾನಿಕ ವಿಶ್ಲೇಷಣೆ, ಪೂಜಾ ವಿಧಾನ ಹಾಗೂ ನಿತ್ಯ ಸ್ತೋತ್ರಗಳ ಸಮಗ್ರ ಕೈಪಿಡಿ',
    subtitleEn:
      'Comprehensive guide covering Puranic lore, astrology, scientific analysis, pooja procedures, and daily stotras.',
    authorKn: 'ಚಂದ್ರಶೇಖರ ಆದ್ಯ',
    authorEn: 'Chandrashekar Adya',
    publisherKn: 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ, ಹಲಗೂರು',
    publisherEn: 'Adya Pustaka Bhandara, Halaguru',
    whatsappMsgKn:
      'ನಮಸ್ಕಾರ, "ಶ್ರೀ ಧನುರ್ಮಾಸ ಮಹಾತ್ಮೆ" ಡಿಜಿಟಲ್ ಪುಸ್ತಕದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಮತ್ತು ಖರೀದಿಸಲು ವಿವರಗಳನ್ನು ತಿಳಿಸಿ.',
    whatsappMsgEn:
      'Namaste, I would like to enquire and buy the digital book "Sri Dhanurmasa Mahatme" by Chandrashekar Adya.',
  },
];

export default function HomePage() {
  const { t, lang } = useLanguage();

  const [digitalBooksRef, isDigitalBooksVisible] = useRevealOnScroll(0.1);
  const [ritualsRef, isRitualsVisible] = useRevealOnScroll(0.1);
  const [yantrasRef, isYantrasVisible] = useRevealOnScroll(0.1);
  const [divineRef, isDivineVisible] = useRevealOnScroll(0.1);
  const [facilitiesRef, isFacilitiesVisible] = useRevealOnScroll(0.1);
  const [classesRef, isClassesVisible] = useRevealOnScroll(0.1);

  const isKn = lang === 'kn';

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative min-h-[650px] flex items-center overflow-hidden bg-maroon-dark"
      >
        <picture className="absolute inset-0 block h-full w-full">
          <source media="(max-width: 700px)" srcSet={HERO_IMAGES.heroMobile} type="image/webp" />
          <img
            src={HERO_IMAGES.hero}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            width="640"
            height="650"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(49,17,17,.92) 0%, rgba(49,17,17,.63) 45%, rgba(49,17,17,.26))',
          }}
        />
        <Container className="relative z-10">
          <div className="relative text-white py-[70px] md:py-[82px]">
            <p className="text-[10px] tracking-[0.2em] font-bold text-gold-light uppercase flex items-center gap-[10px] m-0">
              <span className="inline-block w-[34px] h-[1px] bg-current" aria-hidden="true" />
              {t.hero.eyebrow}
            </p>

            <h1 className="font-serif font-medium text-[36px] sm:text-[46px] md:text-[clamp(44px,5.6vw,74px)] leading-[1.12] tracking-[-0.02em] my-[25px] mb-4">
              {t.hero.title1}
              <br />
              <em className="not-italic text-gold-light">{t.hero.title2}</em>
            </h1>

            <p className="font-serif font-normal text-[19px] md:text-[23px] text-gold-light m-0 mb-2.5">
              {t.hero.subtitle}
            </p>

            <p className="font-serif font-normal text-[15px] md:text-[17px] leading-[1.9] text-hero-desc max-w-[530px] m-0">
              {t.hero.description}
            </p>

            <div className="flex gap-[13px] mt-[30px] flex-wrap">
              <Button variant="primary" href="/books">
                {t.hero.exploreBtn} <span>↗</span>
              </Button>
              <Button variant="outline" href={BUSINESS.whatsapp} className="inline-flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t.hero.whatsappBtn}</span>
              </Button>
            </div>

            <div className="mt-[70px] text-[10px] tracking-[0.13em] uppercase text-gold-muted flex items-center">
              <span className="text-gold-light text-[18px] mr-2">✺</span>
              {t.hero.note}
            </div>
          </div>
        </Container>

        <div
          className="absolute right-[4%] md:right-[9%] bottom-[7%] md:bottom-[8%] z-10 text-gold-ornament font-serif text-[100px] md:text-[180px] select-none pointer-events-none leading-none animate-float"
          aria-hidden="true"
        >
          ॐ
        </div>
      </section>

      {/* 2. Vedic Ritual Services (Pooja, Homa, Parayana, Shanti) */}
      <section id="rituals-section" className="py-6 md:py-8 bg-paper border-b border-line">
        <Container>
          <div
            ref={ritualsRef}
            className={`transition-all duration-700 ${isRitualsVisible ? 'animate-reveal-up' : 'opacity-0 translate-y-[25px]'
              }`}
          >
            <div className="mx-auto max-w-4xl border-2 border-maroon bg-cream-light p-1.5 shadow-sm">
              <div className="border border-gold px-5 py-8 text-center sm:px-10 md:py-10">
                <p className="m-0 text-xs tracking-[0.3em] text-maroon" aria-hidden="true">
                  ॥ ॐ ॥
                </p>
                <OptimizedImage
                  src="/images/brand/adya-logo.jpeg"
                  alt={isKn ? 'ಆದ್ಯ ಜ್ಯೋತಿರ್ವಿಜ್ಞಾನ ಸಂಶೋಧನಾ ಕೇಂದ್ರ' : 'Adya Jyothirvijnana Samshodhana Kendra'}
                  width="192"
                  height="128"
                  loading="lazy"
                  decoding="async"
                  pictureClassName="mx-auto my-3 block h-24 w-36 sm:h-32 sm:w-48"
                  className="h-full w-full object-contain"
                />
                <p className="m-0 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  {isKn ? '02 • ಧಾರ್ಮಿಕ ಆಚರಣೆಗಳು' : '02 • VEDIC RITUAL SERVICES'}
                </p>
                <div className="mx-auto my-4 flex max-w-sm items-center gap-3 text-gold" aria-hidden="true">
                  <span className="h-px flex-1 bg-gold/60" />
                  <span className="text-sm">◆</span>
                  <span className="h-px flex-1 bg-gold/60" />
                </div>
                <h2 className="m-0 font-serif text-2xl font-semibold leading-snug text-maroon sm:text-3xl">
                  {isKn ? 'ಆದ್ಯ ವೈದಿಕ ಸೇವೆಗಳು' : 'Vedic Rituals for Every Occasion'}
                </h2>
                <p className="mx-auto mb-6 mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {isKn
                    ? 'ಗೃಹ, ದೇವಾಲಯ ಹಾಗೂ ಕಚೇರಿಗಳಲ್ಲಿ ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ, ಶ್ರದ್ಧಾಭಕ್ತಿಯಿಂದ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ.'
                    : 'Traditional ceremonies conducted with devotion in homes, temples, and workplaces.'}
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                  {[
                    { id: 'pooja', label: isKn ? 'ಪೂಜೆ' : 'Pooja' },
                    { id: 'homa', label: isKn ? 'ಹೋಮ' : 'Homa' },
                    { id: 'parayana', label: isKn ? 'ಪಾರಾಯಣ' : 'Parayana' },
                    { id: 'shanti', label: isKn ? 'ಶಾಂತಿ' : 'Shanti' },
                    { id: 'alankara', label: isKn ? 'ಅಲಂಕಾರ' : 'Alankara' },
                  ].map((tab) => (
                    tab.id === 'alankara' ? (
                      <Link
                        key={tab.id}
                        to="/alankara"
                        className="grid min-h-12 place-items-center border border-gold/70 bg-white/70 px-3 py-2 font-serif text-base font-semibold text-maroon transition-all duration-200 hover:bg-maroon hover:text-white hover:-translate-y-0.5 hover:shadow-xs active:scale-[0.98]"
                      >
                        {tab.label}
                      </Link>
                    ) : (
                      <Link
                        key={tab.id}
                        to={`/services/rituals/${tab.id}`}
                        className="grid min-h-12 place-items-center border border-gold/70 bg-white/70 px-3 py-2 font-serif text-base font-semibold text-maroon transition-all duration-200 hover:bg-maroon hover:text-white hover:-translate-y-0.5 hover:shadow-xs active:scale-[0.98]"
                      >
                        {tab.label}
                      </Link>
                    )
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-4 bg-maroon px-6 py-5 text-center text-white sm:flex-row sm:text-left">
              <div>
                <p className="m-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                  {isKn ? 'ಬುಕಿಂಗ್‌ಗಾಗಿ ವಾಟ್ಸಾಪ್ ಮಾಡಿ' : 'BOOKINGS & ENQUIRIES'}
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
                  'ನಮಸ್ಕಾರ, ಪೂಜೆ, ಹೋಮ, ಪಾರಾಯಣ ಹಾಗೂ ಶಾಂತಿ ಕಾರ್ಯಗಳ ದಿನಾಂಕ, ಮುಹೂರ್ತ ಹಾಗೂ ವಿಧಿ-ವಿಧಾನಗಳ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶನ ಬೇಕಾಗಿದೆ.'
                )}`}
                className="inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{isKn ? 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ' : 'Enquire on WhatsApp'}</span>
                <span>↗</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Sacred Yantras */}
      <section id="yantras-section" className="py-6 md:py-8 bg-cream-warm border-b border-line">
        <Container>
          <div
            ref={yantrasRef}
            className={`transition-all duration-700 ${isYantrasVisible ? 'animate-reveal-up' : 'opacity-0 translate-y-[25px]'
              }`}
          >
            <div className="mx-auto max-w-4xl border-2 border-maroon bg-cream-light p-1.5 shadow-sm">
              <div className="border border-gold px-5 py-8 text-center sm:px-10 md:py-10">
                <p className="m-0 text-xs tracking-[0.3em] text-maroon" aria-hidden="true">
                  ॥ ॐ ॥
                </p>
                <OptimizedImage
                  src="/images/brand/adya-logo.jpeg"
                  alt={isKn ? 'ಆದ್ಯ ಜ್ಯೋತಿರ್ವಿಜ್ಞಾನ ಸಂಶೋಧನಾ ಕೇಂದ್ರ' : 'Adya Jyothirvijnana Samshodhana Kendra'}
                  width="160"
                  height="96"
                  loading="lazy"
                  decoding="async"
                  pictureClassName="mx-auto my-3 block h-20 w-32 sm:h-24 sm:w-40"
                  className="h-full w-full object-contain"
                />
                <p className="m-0 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  {isKn ? '03 • ಸಿದ್ಧ ಯಂತ್ರಗಳು' : '03 • SACRED YANTRAS'}
                </p>
                <div className="mx-auto my-4 flex max-w-sm items-center gap-3 text-gold" aria-hidden="true">
                  <span className="h-px flex-1 bg-gold/60" />
                  <span className="text-sm">◆</span>
                  <span className="h-px flex-1 bg-gold/60" />
                </div>
                <h2 className="m-0 font-serif text-2xl font-semibold leading-snug text-maroon sm:text-3xl">
                  {isKn ? 'ಸಿದ್ಧ ಹಾಗೂ ಪ್ರಭಾವಿ ಯಂತ್ರಗಳು' : 'Consecrated Sacred Yantras'}
                </h2>
                <p className="mx-auto mb-6 mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {isKn
                    ? 'ಸಂಪೂರ್ಣ ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ ಮಂತ್ರ ಪೂಜಿತಗೊಳಿಸಿ ನೀಡಲಾಗುವ ಸಿದ್ಧ ಯಂತ್ರಗಳು.'
                    : 'Authenticated, energized sacred yantras customized to traditional Vedic geometry and rituals.'}
                </p>
                <Button variant="primary" href="/yantras">
                  {isKn ? 'ಎಲ್ಲಾ ಯಂತ್ರಗಳನ್ನು ವೀಕ್ಷಿಸಿ' : 'Explore Sacred Yantras'} <span>→</span>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Adya Divine Store (Sacred Spiritual Articles) */}
      <section id="divine-store-section" className="py-6 md:py-8 bg-paper border-b border-line">
        <Container>
          <div
            ref={divineRef}
            className={`transition-all duration-700 ${isDivineVisible ? 'animate-reveal-up' : 'opacity-0 translate-y-[25px]'
              }`}
          >
            <div className="mx-auto max-w-4xl border-2 border-maroon bg-cream-light p-1.5 shadow-sm">
              <div className="border border-gold px-5 py-8 text-center sm:px-10 md:py-10">
                <p className="m-0 text-xs tracking-[0.3em] text-maroon" aria-hidden="true">
                  ॥ ॐ ॥
                </p>
                <OptimizedImage
                  src="/images/brand/adya-logo.jpeg"
                  alt={isKn ? 'ಆದ್ಯ ಜ್ಯೋತಿರ್ವಿಜ್ಞಾನ ಸಂಶೋಧನಾ ಕೇಂದ್ರ' : 'Adya Jyothirvijnana Samshodhana Kendra'}
                  width="192"
                  height="128"
                  loading="lazy"
                  decoding="async"
                  pictureClassName="mx-auto my-3 block h-24 w-36 sm:h-32 sm:w-48"
                  className="h-full w-full object-contain"
                />
                <p className="m-0 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  {isKn ? '04 • ಪವಿತ್ರ ಧಾರ್ಮಿಕ ಪರಿಕರಗಳು' : '04 • SACRED SPIRITUAL ARTICLES'}
                </p>
                <div className="mx-auto my-4 flex max-w-sm items-center gap-3 text-gold" aria-hidden="true">
                  <span className="h-px flex-1 bg-gold/60" />
                  <span className="text-sm">◆</span>
                  <span className="h-px flex-1 bg-gold/60" />
                </div>
                <h2 className="m-0 font-serif text-2xl sm:text-3xl font-semibold leading-snug text-maroon">
                  {isKn ? 'ಆದ್ಯ ಡಿವೈನ್ ಸ್ಟೋರ್' : 'Adya Divine Store'}
                </h2>
                <p className="mx-auto mb-6 mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {isKn
                    ? 'ರುದ್ರಾಕ್ಷಿಗಳು, ಸ್ಪಟಿಕ ಮಾಲೆಗಳು, ನವರತ್ನಗಳು, ಪವಿತ್ರ ಬ್ರಾಸ್ಲೈಟ್‌ಗಳು ಹಾಗೂ ಅಸಲಿ ಕರಂಗೋಲಿ ಮಾಲೆಗಳ ಪವಿತ್ರ ಸಂಗ್ರಹ.'
                    : 'Consecrated Rudraksha beads, pure Spatika quartz malas, certified Navaratnas, sacred energy bracelets, and genuine Karungali malas.'}
                </p>

                {/* Just show names on home like other blocks */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                  {DIVINE_STORE_ITEMS.map((item) => (
                    <Link
                      key={item.id}
                      to={`/divine-store/${item.id}`}
                      className="grid min-h-[72px] place-items-center border border-gold/70 bg-white/70 px-3 py-2 font-serif text-sm font-semibold leading-tight text-maroon transition-all duration-200 hover:bg-maroon hover:text-white hover:-translate-y-1 hover:shadow-xs active:scale-[0.98] sm:text-base"
                    >
                      {isKn ? item.title : item.enTitle}
                    </Link>
                  ))}
                </div>

                <div className="mt-6">
                  <Button variant="primary" href="/divine-store">
                    {isKn ? 'ಸಂಪೂರ್ಣ ಡಿವೈನ್ ಸ್ಟೋರ್ ವೀಕ್ಷಿಸಿ' : 'Explore Full Divine Store'} <span>→</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Expert Consultancy Services */}
      <section id="facilities-section" className="py-6 md:py-8 bg-cream-warm border-b border-line">
        <Container>
          <div
            ref={facilitiesRef}
            className={`transition-all duration-700 ${isFacilitiesVisible ? 'animate-reveal-up' : 'opacity-0 translate-y-[25px]'
              }`}
          >
            <div className="mx-auto max-w-4xl border-2 border-maroon bg-cream-light p-1.5 shadow-sm">
              <div className="border border-gold px-5 py-8 text-center sm:px-10 md:py-10">
                <p className="m-0 text-xs tracking-[0.3em] text-maroon" aria-hidden="true">
                  ॥ ॐ ॥
                </p>
                <OptimizedImage
                  src="/images/brand/adya-logo.jpeg"
                  alt={isKn ? 'ಆದ್ಯ ಜ್ಯೋತಿರ್ವಿಜ್ಞಾನ ಸಂಶೋಧನಾ ಕೇಂದ್ರ' : 'Adya Jyothirvijnana Samshodhana Kendra'}
                  width="160"
                  height="96"
                  loading="lazy"
                  decoding="async"
                  pictureClassName="mx-auto my-3 block h-20 w-32 sm:h-24 sm:w-40"
                  className="h-full w-full object-contain"
                />
                <p className="m-0 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  {isKn ? '05 • ಸಮಗ್ರ ಸೌಲಭ್ಯಗಳು' : '05 • EXPERT CONSULTANCY SERVICES'}
                </p>
                <div className="mx-auto my-4 flex max-w-sm items-center gap-3 text-gold" aria-hidden="true">
                  <span className="h-px flex-1 bg-gold/60" />
                  <span className="text-sm">◆</span>
                  <span className="h-px flex-1 bg-gold/60" />
                </div>
                <h2 className="m-0 font-serif text-2xl font-semibold leading-snug text-maroon sm:text-3xl">
                  {isKn ? 'ಆದ್ಯ ಜ್ಯೋತಿರ್ವಿಜ್ಞಾನ ಸಂಶೋಧನಾ ಕೇಂದ್ರದ ಇತರ ಸೌಲಭ್ಯಗಳು' : 'Specialized Vedic Consultations'}
                </h2>
                <p className="mx-auto mb-6 mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {isKn
                    ? 'ಜಾತಕ ವಿಮರ್ಶೆ, ಪ್ರಶ್ನಾ ಶಾಸ್ತ್ರ, ವಾಸ್ತು ವಿಮರ್ಶೆ, ಸಂಖ್ಯಾ ಭವಿಷ್ಯ ಹಾಗೂ ಸ್ಥಿರಾಸ್ತಿ ವ್ಯವಹಾರಗಳ ಶುಭ-ಅಶುಭ ನಿರ್ಣಯ ಸೇವೆಗಳು.'
                    : 'Comprehensive consultation in Vedic Astrology, Horary Questioning, Vastu Analysis, Numerology and Property Deals.'}
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                  {OTHER_FACILITIES.map((facility) => (
                    <Link
                      key={facility.id}
                      to={`/services/consultations/${facility.id}`}
                      className="group flex min-h-[96px] flex-col items-center justify-center border border-gold/70 bg-white/70 p-3 text-center transition-all duration-250 hover:bg-maroon hover:text-white hover:-translate-y-1 hover:shadow-xs active:scale-[0.98]"
                    >
                      <span className="text-xl text-gold transition-all duration-250 group-hover:text-gold-light group-hover:scale-110" aria-hidden="true">
                        {facility.icon}
                      </span>
                      <span className="mt-1 font-serif text-sm font-semibold text-maroon group-hover:text-white leading-tight">
                        {isKn ? facility.category : facility.enCategory}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Classes & Academic Courses */}
      <section id="classes-section" className="py-6 md:py-8 bg-paper border-b border-line">
        <Container>
          <div
            ref={classesRef}
            className={`transition-all duration-700 ${isClassesVisible ? 'animate-reveal-up' : 'opacity-0 translate-y-[25px]'
              }`}
          >
            <div className="mx-auto max-w-4xl border-2 border-maroon bg-cream-light p-1.5 shadow-sm">
              <div className="border border-gold px-5 py-8 text-center sm:px-10 md:py-10">
                <p className="m-0 text-xs tracking-[0.3em] text-maroon" aria-hidden="true">
                  ॥ ॐ ॥
                </p>
                <OptimizedImage
                  src="/images/brand/adya-logo.jpeg"
                  alt={isKn ? 'ಆದ್ಯ ಜ್ಯೋತಿರ್ವಿಜ್ಞಾನ ಸಂಶೋಧನಾ ಕೇಂದ್ರ' : 'Adya Jyothirvijnana Samshodhana Kendra'}
                  width="160"
                  height="96"
                  loading="lazy"
                  decoding="async"
                  pictureClassName="mx-auto my-3 block h-20 w-32 sm:h-24 sm:w-40"
                  className="h-full w-full object-contain"
                />
                <p className="m-0 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  {isKn ? '06 • ಜ್ಞಾನ ಬೋಧನೆ' : '06 • ACADEMIC COURSES'}
                </p>
                <div className="mx-auto my-4 flex max-w-sm items-center gap-3 text-gold" aria-hidden="true">
                  <span className="h-px flex-1 bg-gold/60" />
                  <span className="text-sm">◆</span>
                  <span className="h-px flex-1 bg-gold/60" />
                </div>
                <h2 className="m-0 font-serif text-2xl font-semibold leading-snug text-maroon sm:text-3xl">
                  {isKn ? 'ನಮ್ಮ ತರಗತಿಗಳು ಮತ್ತು ಅಧ್ಯಯನ' : 'Classes & Traditional Study'}
                </h2>
                <p className="mx-auto mb-6 mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {isKn
                    ? 'ಚಂದ್ರಶೇಖರ್ ಆದ್ಯ ಅವರಿಂದ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ, ವಾಸ್ತು, ವೇದ, ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಹಾಗೂ ಪ್ರಶ್ನ ಶಾಸ್ತ್ರಗಳ ವ್ಯವಸ್ಥಿತ ತರಗತಿಗಳು.'
                    : 'Structured traditional instruction in Vedic Astrology, Vastu Shastra, Vedas, Numerology and Prashna Shastra.'}
                </p>

                <div className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {t.classesPage.courses.map((course) => (
                    <Link
                      key={course.title}
                      to="/classes"
                      className="grid min-h-[72px] place-items-center border border-gold/70 bg-white/70 px-3 py-2 font-serif text-sm font-semibold leading-tight text-maroon transition-all duration-200 hover:bg-maroon hover:text-white hover:-translate-y-1 hover:shadow-xs active:scale-[0.98] sm:text-base"
                    >
                      {course.title}
                    </Link>
                  ))}
                </div>

                <Button variant="primary" href="/classes">
                  {isKn ? 'ಸಂಪೂರ್ಣ ತರಗತಿಗಳ ಪುಟ ವೀಕ್ಷಿಸಿ' : 'View Full Classes Page'} <span>→</span>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Digital Books (Enquire to Buy) */}
      <section id="digital-books-section" className="py-8 md:py-10 bg-cream-warm border-b border-line">
        <Container>
          <div
            ref={digitalBooksRef}
            className={`transition-all duration-700 ${isDigitalBooksVisible ? 'animate-reveal-up' : 'opacity-0 translate-y-[25px]'
              }`}
          >
            <div className="mb-6 text-center">
              <div className="mb-1.5 inline-flex items-center gap-2 border border-gold/70 bg-cream-light px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-maroon shadow-xs">
                <span>{isKn ? '07 • ಡಿಜಿಟಲ್ ಪುಸ್ತಕಗಳು' : '07 • DIGITAL BOOKS'}</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-maroon sm:text-3xl">
                {isKn ? 'ಲಭ್ಯವಿರುವ ಡಿಜಿಟಲ್ ಗ್ರಂಥಗಳು' : 'Available Digital Editions'}
              </h2>
              <p className="mx-auto mt-1.5 max-w-2xl text-sm text-ink-muted">
                {isKn
                  ? 'ಚಂದ್ರಶೇಖರ ಆದ್ಯ ವಿರಚಿತ ಮತ್ತು ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ ಪ್ರಕಟಿತ ೪ ಶಾಸ್ತ್ರೀಯ ಹಾಗೂ ಸಂಶೋಧನಾತ್ಮಕ ಡಿಜಿಟಲ್ ಪುಸ್ತಕಗಳು — ಖರೀದಿಗೆ ನೇರವಾಗಿ ವಿಚಾರಿಸಿ.'
                  : 'Four authentic Puranic, shastric, and research digital editions authored by Chandrashekar Adya — enquire directly to purchase.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DIGITAL_BOOKS.map((book) => {
                const title = isKn ? book.titleKn : book.titleEn;
                const secondaryTitle = isKn ? book.titleEn : book.titleKn;
                const subtitle = isKn ? book.subtitleKn : book.subtitleEn;
                const author = isKn ? book.authorKn : book.authorEn;
                const publisher = isKn ? book.publisherKn : book.publisherEn;
                const whatsappUrl = `${BUSINESS.whatsapp}?text=${encodeURIComponent(
                  isKn ? book.whatsappMsgKn : book.whatsappMsgEn
                )}`;

                return (
                  <article
                    key={book.id}
                    className="group flex flex-col border-2 border-maroon/25 bg-cream-light p-1.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-maroon/70 hover:shadow-md"
                  >
                    <div className="flex flex-1 flex-col border border-gold/60 bg-white/85 p-3.5">
                      <div
                        className={`relative mb-3 overflow-hidden border border-gold/50 aspect-[3/4] ${
                          book.isBannerCover
                            ? 'flex flex-col justify-between bg-gradient-to-b from-[#19227a] via-[#222f9e] to-[#171f6b] p-3 text-center'
                            : 'bg-paper'
                        }`}
                      >
                        <span className="absolute right-2 top-2 z-10 border border-gold/80 bg-maroon/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cream-light shadow-xs">
                          {isKn ? 'ಡಿಜಿಟಲ್ ಪುಸ್ತಕ' : 'Digital Book'}
                        </span>

                        {book.isBannerCover ? (
                          <>
                            <div className="pt-6 text-[11px] font-medium tracking-wide text-gold/90">
                              ॥ ಶ್ರೀ ಗುರುಭ್ಯೋ ನಮಃ ॥ ॐ ॥
                            </div>
                            <OptimizedImage
                              src={book.image}
                              alt={title}
                              width={book.width}
                              height={book.height}
                              loading="lazy"
                              decoding="async"
                              pictureClassName="my-auto block w-full"
                              className="h-auto w-full rounded-sm object-contain shadow-md transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="border-t border-gold/40 pt-2 text-[11px] font-medium text-white/90">
                              <p className="font-serif font-semibold text-gold">
                                {isKn ? book.chaptersKn : book.chaptersEn}
                              </p>
                              <p className="mt-0.5 text-[10px] text-white/75">{author}</p>
                            </div>
                          </>
                        ) : (
                          <OptimizedImage
                            src={book.image}
                            alt={title}
                            width={book.width}
                            height={book.height}
                            loading="lazy"
                            decoding="async"
                            pictureClassName="block h-full w-full"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>

                      <h3 className="font-serif text-base font-bold leading-snug text-maroon">
                        {title}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium text-gold-deep">
                        {secondaryTitle}
                      </p>

                      <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-muted">
                        {subtitle}
                      </p>

                      <div className="mt-3 space-y-1 border-t border-gold/30 pt-2.5 text-[11px] text-ink-muted">
                        <p>
                          <span className="font-semibold text-ink">
                            {isKn ? 'ಲೇಖಕರು:' : 'Author:'}
                          </span>{' '}
                          {author}
                        </p>
                        <p>
                          <span className="font-semibold text-ink">
                            {isKn ? 'ಪ್ರಕಾಶನ:' : 'Publisher:'}
                          </span>{' '}
                          {publisher}
                        </p>
                      </div>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3.5 inline-flex w-full items-center justify-center gap-2 border border-maroon bg-maroon px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:bg-maroon-dark hover:shadow-sm active:scale-[0.98]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{isKn ? 'ಖರೀದಿಗೆ ವಿಚಾರಿಸಿ' : 'Enquire to Buy'}</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
