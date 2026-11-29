import { Button, Container, SectionKicker } from '../components/UI';
import OptimizedImage from '../components/OptimizedImage';
import SEO from '../components/SEO';
import { useLanguage } from '../hooks';
import { BUSINESS } from '../config';

export default function AboutPage() {
  const { t } = useLanguage();
  const ap = t.aboutPage;

  return (
    <div className="py-[72px] md:py-[105px] bg-paper">
      <SEO title={ap.title} description={ap.subtitle} />
      <Container>
        <div className="mb-12">
          <SectionKicker number={ap.kickerNumber} label={ap.kickerLabel} />
          <h1 className="font-serif font-medium text-[clamp(34px,5vw,65px)] leading-[1.1] text-maroon mt-3 mb-4">
            {ap.title}
          </h1>
          <p className="text-muted text-[17px] max-w-[700px] leading-relaxed">{ap.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {ap.centres.map((c) => (
            <div
              key={c.title}
              className="bg-white border border-line p-8 md:p-10 flex flex-col justify-between shadow-sm"
            >
              <div>
                <span className="mb-3 block font-serif text-2xl text-gold select-none leading-none" aria-hidden="true">
                  ॐ
                </span>
                <h2 className="font-serif font-semibold text-2xl text-maroon mb-1">{c.title}</h2>
                <small className="block text-[10px] tracking-[0.2em] text-gold font-bold uppercase mb-4">
                  {c.tag}
                </small>
                <p className="text-muted text-[15px] leading-relaxed mb-6">{c.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-cream border border-line p-8 md:p-12 mb-16">
          <div className="grid items-start gap-8 md:grid-cols-[200px_minmax(0,1fr)]">
            <OptimizedImage
              src="/images/brand/chandrashekar-adya.jpeg"
              alt={ap.scholarName}
              width="200"
              height="200"
              loading="lazy"
              decoding="async"
              pictureClassName="mx-auto block h-44 w-44 md:mx-0 md:h-[200px] md:w-[200px]"
              className="h-full w-full rounded-full border-4 border-gold object-cover shadow-sm"
            />
            <div className="max-w-3xl">
              <SectionKicker number={ap.scholarKickerNum} label={ap.scholarRoleLabel} />
              <h2 className="font-serif font-medium text-[32px] md:text-[40px] text-maroon mt-2 mb-4">
                {ap.scholarName}
              </h2>
              <p className="text-muted text-[15px] leading-relaxed mb-6">{ap.scholarBio}</p>

              <h3 className="text-maroon font-serif font-medium text-lg mb-3">
                {ap.qualificationsHeading}
              </h3>
              <div className="flex flex-wrap gap-2.5 mb-8">
                {ap.qualifications.map((cred) => (
                  <span
                    key={cred}
                    className="inline-flex items-center px-3.5 py-1.5 bg-white border border-line text-maroon text-[12px] font-semibold tracking-wide"
                  >
                    {cred}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 flex-wrap">
                <Button variant="primary" href={BUSINESS.whatsapp}>
                  {ap.contactBtn} <span>↗</span>
                </Button>
                <Button variant="outline-dark" href="/contact">
                  {t.nav.contact}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

