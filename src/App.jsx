import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, CartProvider } from './components/Providers';
import Layout from './components/Layout';

// Lazy-loaded routes for code splitting and minimum initial bundle size
const HomePage = lazy(() => import('./pages/HomePage'));
const AlankaraPage = lazy(() => import('./pages/AlankaraPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CataloguePage = lazy(() => import('./pages/CataloguePage'));
const BookDetailsPage = lazy(() => import('./pages/BookDetailsPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const AstrologyServicesPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.AstrologyServicesPage }))
);
const VastuServicesPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.VastuServicesPage }))
);
const OtherServicesPage = lazy(() =>
  import('./pages/ServicePages').then((m) => ({ default: m.OtherServicesPage }))
);
const RitualServicesPage = lazy(() => import('./pages/RitualServicesPage'));
const ConsultancyServicePage = lazy(() => import('./pages/ConsultancyServicePage'));
const DivineStorePage = lazy(() => import('./pages/DivineStorePage'));
const DigitalBooksPage = lazy(() => import('./pages/DigitalBooksPage'));
const YantrasPage = lazy(() => import('./pages/YantrasPage'));
const ClassesPage = lazy(() => import('./pages/ClassesPage'));
const AnnouncementsPage = lazy(() => import('./pages/AnnouncementsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsAndConditionsPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.TermsAndConditionsPage }))
);

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[50vh] flex flex-col items-center justify-center p-8 bg-paper animate-fade-in"
      role="status"
      aria-live="polite"
    >
      <div className="w-9 h-9 border-3 border-gold border-t-maroon rounded-full animate-spin mb-3" />
      <span className="text-xs font-serif text-maroon font-medium tracking-wide">
        ಲೋಡ್ ಆಗುತ್ತಿದೆ...
      </span>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <ScrollToTopOnRouteChange />
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/alankara" element={<AlankaraPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/books" element={<CataloguePage />} />
              <Route path="/books/:slug" element={<BookDetailsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order/:orderRef" element={<OrderConfirmationPage />} />
              <Route path="/services/astrology" element={<AstrologyServicesPage />} />
              <Route path="/services/vastu" element={<VastuServicesPage />} />
              <Route path="/services/other" element={<OtherServicesPage />} />
              <Route path="/services/rituals/:type" element={<RitualServicesPage />} />
              <Route path="/services/consultations/:type" element={<ConsultancyServicePage />} />
              <Route path="/divine-store" element={<DivineStorePage />} />
              <Route path="/divine-store/:item" element={<DivineStorePage />} />
              <Route path="/digital-books" element={<DigitalBooksPage />} />
              <Route path="/digital-books/:bookId" element={<DigitalBooksPage />} />
              <Route path="/yantras" element={<YantrasPage />} />
              <Route path="/classes" element={<ClassesPage />} />
              <Route path="/announcements" element={<AnnouncementsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </CartProvider>
    </LanguageProvider>
  );
}
