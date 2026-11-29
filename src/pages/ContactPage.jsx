import { Button, Container, SectionKicker } from '../components/UI';
import OptimizedImage from '../components/OptimizedImage';
import SEO from '../components/SEO';
import { LocationSection } from '../components/Layout';
import {
  WhatsAppIcon,
  TelegramIcon,
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
} from '../components/SocialIcons';
import { useLanguage } from '../hooks';
import { BUSINESS } from '../config';

const INQUIRY_TOPICS = [
  {
    id: 'books',
    icon: '📚',
    labelKn: 'ಗ್ರಂಥಗಳ ಆರ್ಡರ್ & ಲಭ್ಯತೆ',
    labelEn: 'Book Orders & Editions',
    subKn: 'ವೇದ, ಜ್ಯೋತಿಷ್ಯ, ವಾಸ್ತು ಗ್ರಂಥಗಳು',
    subEn: 'Vedas, Astrology & Vastu texts',
    msgKn: 'ನಮಸ್ಕಾರ, ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರದಿಂದ ಗ್ರಂಥಗಳ ಲಭ್ಯತೆ ಮತ್ತು ಖರೀದಿಯ ಕುರಿತು ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.',
    msgEn: 'Hello, I would like to inquire about book availability and orders from Adya Pustaka Bhandara.',
  },
  {
    id: 'horoscope',
    icon: 'ॐ',
    labelKn: 'ಜಾತಕ ವಿಮರ್ಶೆ ಸಮಾಲೋಚನೆ',
    labelEn: 'Horoscope Consultation',
    subKn: 'ಶ್ರೀ ಚಂದ್ರಶೇಖರ ಆದ್ಯ ಅವರೊಂದಿಗೆ',
    subEn: 'With Sri Chandrashekar Adya',
    msgKn: 'ನಮಸ್ಕಾರ, ಶ್ರೀ ಚಂದ್ರಶೇಖರ ಆದ್ಯ ಅವರೊಂದಿಗೆ ಜಾತಕ ವಿಮರ್ಶೆಗೆ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕಾಯ್ದಿರಿಸಲು ಇಚ್ಛಿಸುತ್ತೇನೆ.',
    msgEn: 'Hello, I would like to book an appointment with Sri Chandrashekar Adya for Horoscope Consultation.',
  },
  {
    id: 'vastu',
    icon: '🏛',
    labelKn: 'ವಾಸ್ತು ಸಲಹೆ & ಪರಿಹಾರ',
    labelEn: 'Vastu Consultation & Remedies',
    subKn: 'ಗೃಹ & ಕಚೇರಿ ಆಯ ನಿರ್ಣಯ',
    subEn: 'Residential & Commercial Vastu',
    msgKn: 'ನಮಸ್ಕಾರ, ಗೃಹ / ಕಚೇರಿ ವಾಸ್ತು ಸಲಹೆ ಹಾಗೂ ಸಮಾಲೋಚನೆಗಾಗಿ ಸಮಯ ನಿಗದಿಪಡಿಸಲು ಬಯಸುತ್ತೇನೆ.',
    msgEn: 'Hello, I would like to schedule a consultation for Home/Office Vastu guidance and remedies.',
  },
  {
    id: 'rituals',
    icon: '🪔',
    labelKn: 'ಪೂಜೆ, ಹೋಮ, ಶಾಂತಿ ಕಾರ್ಯಗಳು',
    labelEn: 'Vedic Rituals & Homas',
    subKn: 'ಮುಹೂರ್ತ & ಶಾಸ್ತ್ರೋಕ್ತ ವಿಧಿ',
    subEn: 'Auspicious Muhurtha & Ceremonies',
    msgKn: 'ನಮಸ್ಕಾರ, ಪೂಜೆ, ಹೋಮ ಅಥವಾ ಶಾಂತಿ ಕಾರ್ಯಗಳ ಮುಹೂರ್ತ ಹಾಗೂ ವಿಧಿ-ವಿಧಾನಗಳ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶನ ಬೇಕಾಗಿದೆ.',
    msgEn: 'Hello, I would like guidance on dates, muhurtha and procedures for Pooja, Homa, or Shanti rituals.',
  },
];

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const isKn = lang === 'kn';
  const cp = t.contactPage;

  return (
    <div className="bg-paper py-8 md:py-14">
      <SEO
        title={cp.heading || (isKn ? 'ಸಂಪರ್ಕಿಸಿ' : 'Contact Us')}
        description={cp.subheading}
      />
      <Container>
        {/* 1. Traditional Institution Header Card */}
        <div className="mx-auto max-w-4xl border-2 border-maroon bg-cream-light p-1.5 shadow-sm mb-12">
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
            <SectionKicker
              number={cp.kickerNumber}
              label={cp.kickerLabel}
              className="justify-center mt-2"
            />
            <div className="mx-auto my-3 flex max-w-sm items-center gap-3 text-gold" aria-hidden="true">
              <span className="h-px flex-1 bg-gold/60" />
              <span className="text-sm">◆</span>
              <span className="h-px flex-1 bg-gold/60" />
            </div>
            <h1 className="m-0 font-serif text-3xl font-semibold leading-tight text-maroon sm:text-4xl md:text-5xl">
              {isKn ? 'ಸಂಪರ್ಕಿಸಿ & ಭೇಟಿ ನೀಡಿ' : 'Contact Us & Direct Channels'}
            </h1>
            <p className="mx-auto mb-0 mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {cp.subtitle}
            </p>
          </div>
        </div>

        {/* 2. Direct Channels (4 Primary Action Cards) */}
        <div className="mb-14">
          <div className="mb-6 text-center sm:text-left">
            <p className="m-0 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
              {isKn ? 'ನೇರ ಸಂಪರ್ಕ ಮಾರ್ಗಗಳು' : 'INSTANT DIRECT CHANNELS'}
            </p>
            <h2 className="m-0 font-serif text-2xl font-bold text-maroon mt-1">
              {cp.directHeading}
            </h2>
            <p className="m-0 text-xs text-muted mt-1">
              {cp.directDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Phone Call Card */}
            <div className="flex flex-col justify-between border border-gold/70 bg-white p-5 shadow-xs transition-all duration-300 hover:border-maroon hover:shadow-card-hover hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-maroon text-lg border border-gold/40">
                    <PhoneIcon className="w-5 h-5" />
                  </span>
                  <span className="rounded-full bg-cream-warm px-2 py-0.5 text-[10px] font-bold text-gold-dark uppercase tracking-wider">
                    {isKn ? 'ದೂರವಾಣಿ' : 'Voice'}
                  </span>
                </div>
                <h3 className="m-0 font-serif text-base font-bold text-maroon">
                  {t.contact.callUs}
                </h3>
                <p className="m-0 text-lg font-bold text-maroon mt-1 font-serif">
                  {BUSINESS.phone[0]}
                </p>
                <p className="m-0 text-xs text-muted mt-1 leading-snug">
                  {isKn ? 'ಕಚೇರಿ ಸಮಯದಲ್ಲಿ ಕರೆ ಮಾಡಿ' : 'Mon–Sat (9:30 AM – 7:30 PM)'}
                </p>
              </div>
              <a
                href={BUSINESS.phoneLinks[0]}
                className="mt-4 inline-flex items-center justify-center gap-2 bg-maroon hover:bg-maroon-dark text-white px-3 py-2 text-xs font-bold rounded-xs transition-all duration-200 active:scale-95"
              >
                <PhoneIcon className="w-3.5 h-3.5" />
                <span>{isKn ? 'ಈಗಲೇ ಕರೆ ಮಾಡಿ' : 'Call Office'}</span>
                <span>↗</span>
              </a>
            </div>

            {/* WhatsApp Card */}
            <div className="flex flex-col justify-between border border-gold/70 bg-white p-5 shadow-xs transition-all duration-300 hover:border-maroon hover:shadow-card-hover hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-green-50 text-green-600 text-lg border border-green-200">
                    <WhatsAppIcon className="w-6 h-6" />
                  </span>
                  <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-700 uppercase tracking-wider">
                    {isKn ? 'ತ್ವರಿತ' : 'Fast'}
                  </span>
                </div>
                <h3 className="m-0 font-serif text-base font-bold text-maroon">
                  {t.contact.messageUs}
                </h3>
                <p className="m-0 text-lg font-bold text-maroon mt-1 font-serif">
                  +91 {BUSINESS.phone[0]}
                </p>
                <p className="m-0 text-xs text-muted mt-1 leading-snug">
                  {isKn ? 'ತ್ವರಿತ ಸಂದೇಶ & ಗ್ರಂಥಗಳ ವಿಚಾರಣೆ' : 'Direct order desk & general queries'}
                </p>
              </div>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-dark text-white px-3 py-2 text-xs font-bold rounded-xs transition-all duration-200 active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{isKn ? 'ವಾಟ್ಸಾಪ್ ಸಂದೇಶ' : 'Chat on WhatsApp'}</span>
                <span>↗</span>
              </a>
            </div>

            {/* Appointment Consultation Card */}
            <div className="flex flex-col justify-between border border-gold/70 bg-white p-5 shadow-xs transition-all duration-300 hover:border-maroon hover:shadow-card-hover hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-maroon text-lg border border-gold/40 font-serif">
                    ॐ
                  </span>
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 uppercase tracking-wider">
                    {isKn ? 'ಸಮಾಲೋಚನೆ' : 'Consult'}
                  </span>
                </div>
                <h3 className="m-0 font-serif text-base font-bold text-maroon">
                  {isKn ? 'ಜ್ಯೋತಿಷ್ಯ & ವಾಸ್ತು ಸಮಾಲೋಚನೆ' : 'Vedic Consultations'}
                </h3>
                <p className="m-0 text-sm font-bold text-gold-dark mt-1 font-serif">
                  {isKn ? 'ಮುಂಗಡ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್' : 'Prior Appointment Required'}
                </p>
                <p className="m-0 text-xs text-muted mt-1 leading-snug">
                  {isKn ? 'ಶ್ರೀ ಚಂದ್ರಶೇಖರ ಆದ್ಯ ಅವರೊಂದಿಗೆ' : 'With Sri Chandrashekar Adya'}
                </p>
              </div>
              <a
                href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(
                  isKn
                    ? 'ನಮಸ್ಕಾರ, ಶ್ರೀ ಚಂದ್ರಶೇಖರ ಆದ್ಯ ಅವರೊಂದಿಗೆ ಜ್ಯೋತಿಷ್ಯ / ವಾಸ್ತು ಸಮಾಲೋಚನೆಗೆ ಸಮಯ ನಿಗದಿಪಡಿಸಲು ಇಚ್ಛಿಸುತ್ತೇನೆ.'
                    : 'Hello, I would like to book an appointment with Sri Chandrashekar Adya for Astrology/Vastu consultation.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 border border-maroon bg-white text-maroon hover:bg-maroon hover:text-white px-3 py-2 text-xs font-bold rounded-xs transition-all duration-200 active:scale-95"
              >
                <span>{isKn ? 'ಸಮಯ ಕಾಯ್ದಿರಿಸಿ' : 'Book Appointment'}</span>
                <span>↗</span>
              </a>
            </div>

            {/* Telegram Channel Card */}
            <div className="flex flex-col justify-between border border-gold/70 bg-white p-5 shadow-xs transition-all duration-300 hover:border-maroon hover:shadow-card-hover hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-blue-50 text-blue-500 text-lg border border-blue-200">
                    <TelegramIcon className="w-6 h-6 text-[#229ED9]" />
                  </span>
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700 uppercase tracking-wider">
                    {isKn ? 'ಚಾನಲ್' : 'Alerts'}
                  </span>
                </div>
                <h3 className="m-0 font-serif text-base font-bold text-maroon">
                  {t.communities.telegramTitle}
                </h3>
                <p className="m-0 text-sm font-bold text-maroon mt-1 font-serif">
                  Adya Pustaka Bhandara
                </p>
                <p className="m-0 text-xs text-muted mt-1 leading-snug">
                  {isKn ? 'ಹೊಸ ಗ್ರಂಥ ಪ್ರಕಟಣೆಗಳ ತ್ವರಿತ ಅಪ್ಡೇಟ್ಸ್' : 'Receive instant book release alerts'}
                </p>
              </div>
              <a
                href={BUSINESS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 bg-[#229ED9] hover:bg-[#1b80b0] text-white px-3 py-2 text-xs font-bold rounded-xs transition-all duration-200 active:scale-95"
              >
                <TelegramIcon className="w-4 h-4" />
                <span>{isKn ? 'ಚಾನಲ್ ಸೇರಿ' : 'Join Telegram'}</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3. One-Tap Quick Inquiries (Topic Selector Strip) */}
        <div className="mb-14 rounded-xs border border-gold/50 bg-cream-light p-6 md:p-8">
          <div className="mb-4 text-center sm:text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">
              {isKn ? 'ತ್ವರಿತ ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆಗಳು' : 'ONE-TAP DIRECT INQUIRIES'}
            </span>
            <h2 className="m-0 font-serif text-xl sm:text-2xl font-bold text-maroon mt-0.5">
              {isKn ? 'ನಿಮ್ಮ ಅಪೇಕ್ಷಿತ ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'What would you like to inquire about?'}
            </h2>
            <p className="m-0 text-xs text-muted mt-1">
              {isKn
                ? 'ಯಾವುದೇ ವಿಷಯದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಪೂರ್ವಸಿದ್ಧ ಸಂದೇಶದೊಂದಿಗೆ ನೇರವಾಗಿ ಮಾತನಾಡಿ.'
                : 'Click any topic below to open WhatsApp with a tailored pre-filled inquiry.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INQUIRY_TOPICS.map((topic) => (
              <a
                key={topic.id}
                href={`${BUSINESS.whatsapp}?text=${encodeURIComponent(
                  isKn ? topic.msgKn : topic.msgEn
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 border border-gold/60 bg-white p-3.5 transition-all hover:border-maroon hover:shadow-xs"
              >
                <span className="text-xl" aria-hidden="true">
                  {topic.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="m-0 font-serif text-sm font-bold text-maroon group-hover:text-gold-dark leading-snug">
                    {isKn ? topic.labelKn : topic.labelEn}
                  </p>
                  <p className="m-0 text-[11px] text-muted truncate mt-0.5">
                    {isKn ? topic.subKn : topic.subEn}
                  </p>
                </div>
                <span className="text-xs font-bold text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 4. Office Hours & Guidelines */}
        <div className="mb-14 border border-line bg-white p-6 sm:p-8 md:p-10 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <span className="inline-block rounded-full bg-cream-warm px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-maroon border border-gold/40 mb-2 font-sans">
                {isKn ? 'ಕಚೇರಿ ವೇಳೆ' : 'TIMINGS'}
              </span>
              <h2 className="m-0 font-serif text-2xl font-bold text-maroon">
                {cp.hoursHeading}
              </h2>
              <p className="m-0 text-xs sm:text-sm text-muted mt-2 leading-relaxed">
                {cp.hoursDesc}
              </p>
              <div className="mt-4 p-3 bg-cream-warm border-l-4 border-maroon text-xs leading-relaxed text-maroon font-medium">
                {isKn
                  ? 'ಸೂಚನೆ: ಜ್ಯೋತಿಷ್ಯ ಮತ್ತು ವಾಸ್ತು ಸಮಾಲೋಚನೆಗಳಿಗೆ ಮುಂಗಡ ಸಮಯ ಕಾಯ್ದಿರಿಸುವುದು ಅನಿವಾರ್ಯ.'
                  : 'Notice: Consultations with Sri Chandrashekar Adya are strictly by prior appointment.'}
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="space-y-3.5 text-sm">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="font-serif font-bold text-maroon">{cp.monSat}</span>
                  <span className="font-semibold text-ink bg-cream px-3 py-1 rounded-xs border border-line/60">
                    {cp.monSatTime}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="font-serif font-bold text-maroon">{cp.sunday}</span>
                  <span className="font-semibold text-ink bg-cream px-3 py-1 rounded-xs border border-line/60">
                    {cp.sundayTime}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="font-serif font-bold text-maroon">{cp.modeHeading}</span>
                  <span className="font-semibold text-gold-dark">
                    {cp.modeValue}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* 5. Modern Map with Floating Info Card */}
      <LocationSection />

      {/* 6. Communities & Social Networks Hub */}
      <section className="py-12 md:py-16 bg-paper border-t border-line">
        <Container>
          <div className="mb-8 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
              {isKn ? 'ಸಾಮಾಜಿಕ ಸಂಪರ್ಕ ವೇದಿಕೆಗಳು' : 'COMMUNITY & SOCIAL NETWORKS'}
            </span>
            <h2 className="m-0 font-serif text-2xl sm:text-3xl font-bold text-maroon mt-1">
              {isKn ? 'ನಮ್ಮ ಬಳಗದೊಂದಿಗೆ ಸಂಪರ್ಕದಲ್ಲಿರಿ' : 'Stay Connected With Us'}
            </h2>
            <p className="mx-auto m-0 mt-1.5 max-w-lg text-xs sm:text-sm text-muted">
              {isKn
                ? 'ಪ್ರತಿನಿತ್ಯದ ಧಾರ್ಮಿಕ ಮಾಹಿತಿ, ಗ್ರಂಥ ಪರಿಚಯ ಹಾಗೂ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳ ಅಪ್ಡೇಟ್ಸ್ ಪಡೆಯಿರಿ.'
                : 'Follow our official channels for daily shastric insights, edition updates, and event notifications.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* WhatsApp Community */}
            <div className="flex flex-col justify-between border border-gold/50 bg-white p-5 hover:border-maroon hover:shadow-md transition-all">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600 mb-3 border border-green-200">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <h3 className="m-0 font-serif text-base font-bold text-maroon">
                  {t.communities.whatsappTitle}
                </h3>
                <p className="m-0 text-xs text-muted mt-1 leading-relaxed">
                  {t.communities.whatsappDesc}
                </p>
              </div>
              <Button
                variant="outline-dark"
                href={BUSINESS.whatsappGroup}
                className="mt-4 justify-center text-xs py-2 px-3"
              >
                <span>{t.communities.whatsappBtn}</span> <span>↗</span>
              </Button>
            </div>

            {/* Telegram Channel */}
            <div className="flex flex-col justify-between border border-gold/50 bg-white p-5 hover:border-maroon hover:shadow-md transition-all">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-[#229ED9] mb-3 border border-blue-200">
                  <TelegramIcon className="w-5 h-5" />
                </div>
                <h3 className="m-0 font-serif text-base font-bold text-maroon">
                  {t.communities.telegramTitle}
                </h3>
                <p className="m-0 text-xs text-muted mt-1 leading-relaxed">
                  {t.communities.telegramDesc}
                </p>
              </div>
              <Button
                variant="outline-dark"
                href={BUSINESS.telegram}
                className="mt-4 justify-center text-xs py-2 px-3"
              >
                <span>{t.communities.telegramBtn}</span> <span>↗</span>
              </Button>
            </div>

            {/* Facebook */}
            <div className="flex flex-col justify-between border border-gold/50 bg-white p-5 hover:border-maroon hover:shadow-md transition-all">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-[#1877F2] mb-3 border border-blue-200">
                  <FacebookIcon className="w-5 h-5" />
                </div>
                <h3 className="m-0 font-serif text-base font-bold text-maroon">
                  {t.social.title}
                </h3>
                <p className="m-0 text-xs text-muted mt-1 leading-relaxed">
                  {isKn
                    ? 'ಫೇಸ್‌ಬುಕ್ ಪುಟದಲ್ಲಿ ಧಾರ್ಮಿಕ ಲೇಖನಗಳು ಹಾಗೂ ಪ್ರವಚನಗಳ ಮಾಹಿತಿ.'
                    : 'Institutional updates, scholarly articles, and Facebook posts.'}
                </p>
              </div>
              <Button
                variant="outline-dark"
                href={BUSINESS.facebook}
                className="mt-4 justify-center text-xs py-2 px-3"
              >
                <span>{t.social.button}</span> <span>↗</span>
              </Button>
            </div>

            {/* Instagram */}
            <div className="flex flex-col justify-between border border-gold/50 bg-white p-5 hover:border-maroon hover:shadow-md transition-all">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white mb-3 shadow-xs">
                  <InstagramIcon className="w-5 h-5 text-white" />
                </div>
                <h3 className="m-0 font-serif text-base font-bold text-maroon">
                  {t.social.instagramTitle}
                </h3>
                <p className="m-0 text-xs text-ink-soft font-mono mt-0.5">
                  {BUSINESS.instagramHandle}
                </p>
                <p className="m-0 text-xs text-muted mt-1 leading-relaxed">
                  {isKn
                    ? 'ಚಿತ್ರಗಳು, ಕಿರು ವಿಡಿಯೋಗಳು ಮತ್ತು ದೈನಂದಿನ ಆಧ್ಯಾತ್ಮಿಕ ಪೋಸ್ಟ್‌ಗಳು.'
                    : 'Visual highlights, reels, and daily spiritual quotes.'}
                </p>
              </div>
              <Button
                variant="outline-dark"
                href={BUSINESS.instagram}
                className="mt-4 justify-center text-xs py-2 px-3"
              >
                <span>{t.social.instagramButton}</span> <span>↗</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
