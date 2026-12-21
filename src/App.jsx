import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, matchPath, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Generator from './pages/Generator';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';
import QrScannerHost from './components/QrScannerHost';
import MainLayout from './layouts/MainLayout';
import { trackSiteVisit } from './lib/trackSiteVisit';

/**
 * lazy() with a preload hook. Once preloaded, the page renders directly
 * instead of suspending, so hydrating pre-rendered HTML never swaps it for
 * the loading spinner (that swap caused a large layout shift).
 */
function lazyPage(factory) {
  let Loaded = null;
  const Lazy = lazy(factory);
  function Page(props) {
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
  }
  Page.preload = () =>
    factory().then((mod) => {
      Loaded = mod.default;
      return mod;
    });
  return Page;
}

const Login = lazyPage(() => import('./pages/Login'));
const Register = lazyPage(() => import('./pages/Register'));
const Dashboard = lazyPage(() => import('./pages/Dashboard'));
const SharedQR = lazyPage(() => import('./pages/SharedQR'));
const AboutPage = lazyPage(() => import('./pages/AboutPage'));
const FaqPage = lazyPage(() => import('./pages/FaqPage'));
const PrivacyPolicyPage = lazyPage(() => import('./pages/PrivacyPolicyPage'));
const DeleteAccountPage = lazyPage(() => import('./pages/DeleteAccountPage'));
const ContactPage = lazyPage(() => import('./pages/ContactPage'));
const Blog = lazyPage(() => import('./pages/Blog'));
const BlogPost = lazyPage(() => import('./pages/BlogPost'));
const DynamicQRRedirect = lazyPage(() => import('./pages/DynamicQRRedirect'));
const SocialHubPage = lazyPage(() => import('./pages/SocialHubPage'));
const BulkQRGenerator = lazyPage(() => import('./pages/BulkQRGenerator'));
const GeneratorPage = lazyPage(() => import('./pages/GeneratorPage'));
const TemplatesMarketplace = lazyPage(() => import('./pages/TemplatesMarketplace'));
const InspirationGallery = lazyPage(() => import('./pages/InspirationGallery'));
const PricingPage = lazyPage(() => import('./pages/PricingPage'));
const FeaturesPage = lazyPage(() => import('./pages/FeaturesPage'));
const WeddingRSVPPage = lazyPage(() => import('./pages/WeddingRSVPPage'));
const QrScannerPage = lazyPage(() => import('./pages/QrScannerPage'));
const DevelopersPage = lazyPage(() => import('./pages/DevelopersPage'));
const NotFound = lazyPage(() => import('./pages/NotFound'));
const TermsPage = lazyPage(() => import('./pages/TermsPage'));
const ForgotPasswordPage = lazyPage(() => import('./pages/ForgotPasswordPage'));
const ResetPasswordPage = lazyPage(() => import('./pages/ResetPasswordPage'));
const BarcodeGeneratorPage = lazyPage(() => import('./pages/BarcodeGeneratorPage'));
const UtmBuilderPage = lazyPage(() => import('./pages/UtmBuilderPage'));

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function PageLayout({ children, showHeader = true }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-canvas"
      >
        Skip to content
      </a>
      {showHeader && <Header />}
      <main id="main" className="flex flex-1 flex-col">
        <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
      </main>
      <Footer />
    </div>
  );
}

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <LoadingSpinner />;
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}

// Public pages render immediately (and can be pre-rendered); only private
// routes wait for the auth session to resolve.
function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PageLayout><Login /></PageLayout>} />
      <Route path="/register" element={<PageLayout><Register /></PageLayout>} />
      <Route path="/qr/:qrId" element={<PageLayout><SharedQR /></PageLayout>} />
      <Route path="/about" element={<PageLayout><AboutPage /></PageLayout>} />
      <Route path="/r/:shortId" element={<PageLayout showHeader={false}><DynamicQRRedirect /></PageLayout>} />
      <Route path="/hub/:shortId" element={<PageLayout showHeader={false}><SocialHubPage /></PageLayout>} />
      <Route path="/faq" element={<PageLayout><FaqPage /></PageLayout>} />
      <Route path="/privacy-policy" element={<PageLayout><PrivacyPolicyPage /></PageLayout>} />
      <Route path="/terms" element={<PageLayout><TermsPage /></PageLayout>} />
      <Route path="/delete-account" element={<PageLayout><DeleteAccountPage /></PageLayout>} />
      <Route path="/forgot-password" element={<PageLayout><ForgotPasswordPage /></PageLayout>} />
      <Route path="/reset-password" element={<PageLayout><ResetPasswordPage /></PageLayout>} />
      <Route path="/barcode-generator" element={<PageLayout><BarcodeGeneratorPage /></PageLayout>} />
      <Route path="/utm-builder" element={<PageLayout><UtmBuilderPage /></PageLayout>} />
      <Route path="/pricing" element={<PageLayout><PricingPage /></PageLayout>} />
      <Route path="/wedding-rsvp-qr-code-generator" element={<PageLayout><WeddingRSVPPage /></PageLayout>} />
      <Route path="/features" element={<PageLayout><FeaturesPage /></PageLayout>} />
      <Route path="/contact" element={<PageLayout><ContactPage /></PageLayout>} />
      <Route path="/qr-scanner" element={<PageLayout><QrScannerPage /></PageLayout>} />
      <Route path="/developers" element={<PageLayout><DevelopersPage /></PageLayout>} />
      <Route path="/" element={<PageLayout><Generator /></PageLayout>} />

      <Route element={<PrivateRoute><MainLayout /></PrivateRoute>}>
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<LoadingSpinner />}>
              <Dashboard />
            </Suspense>
          }
        />
      </Route>

      <Route path="/inspiration" element={<PageLayout><InspirationGallery /></PageLayout>} />
      <Route path="/templates" element={<PageLayout><TemplatesMarketplace /></PageLayout>} />
      <Route path="/generator/:slug" element={<PageLayout><GeneratorPage /></PageLayout>} />
      <Route path="/blog" element={<PageLayout><Blog /></PageLayout>} />
      <Route path="/blog/:slug" element={<PageLayout><BlogPost /></PageLayout>} />
      <Route path="/bulk" element={<PageLayout><BulkQRGenerator /></PageLayout>} />
      <Route path="*" element={<PageLayout><NotFound /></PageLayout>} />
    </Routes>
  );
}

// Path patterns for every lazily loaded page, most specific first. Keep in
// sync with <AppRoutes>; '*' is the fallback.
const PRELOADS = [
  ['/login', Login], ['/register', Register], ['/qr/:qrId', SharedQR], ['/about', AboutPage],
  ['/r/:shortId', DynamicQRRedirect], ['/hub/:shortId', SocialHubPage], ['/faq', FaqPage],
  ['/privacy-policy', PrivacyPolicyPage], ['/terms', TermsPage], ['/delete-account', DeleteAccountPage], ['/forgot-password', ForgotPasswordPage],
  ['/reset-password', ResetPasswordPage], ['/barcode-generator', BarcodeGeneratorPage], ['/utm-builder', UtmBuilderPage],
  ['/pricing', PricingPage], ['/wedding-rsvp-qr-code-generator', WeddingRSVPPage], ['/features', FeaturesPage],
  ['/contact', ContactPage], ['/qr-scanner', QrScannerPage], ['/developers', DevelopersPage], ['/dashboard', Dashboard],
  ['/inspiration', InspirationGallery], ['/templates', TemplatesMarketplace], ['/generator/:slug', GeneratorPage],
  ['/blog', Blog], ['/blog/:slug', BlogPost], ['/bulk', BulkQRGenerator],
];

/** Load the code for the page at `pathname` (no-op for the eager home page). */
export function preloadRoute(pathname) {
  if (pathname === '/') return Promise.resolve();
  const hit = PRELOADS.find(([pattern]) => matchPath(pattern, pathname));
  return (hit ? hit[1] : NotFound).preload().catch(() => {});
}

/** Everything except the router, so the server entry can supply a StaticRouter. */
export function AppShell() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ScrollHandler />
        <div className="min-h-screen bg-canvas text-fg">
          <AppRoutes />
          <QrScannerHost />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

function App() {
  useEffect(() => {
    trackSiteVisit();
  }, []);

  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
