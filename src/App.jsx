import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Generator from './pages/Generator';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';
import QrScannerModal from './components/QrScannerModal';
import MainLayout from './layouts/MainLayout';
import { trackSiteVisit } from './lib/trackSiteVisit';

const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const SharedQR = lazy(() => import('./pages/SharedQR'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const DynamicQRRedirect = lazy(() => import('./pages/DynamicQRRedirect'));
const SocialHubPage = lazy(() => import('./pages/SocialHubPage'));
const BulkQRGenerator = lazy(() => import('./pages/BulkQRGenerator'));
const GeneratorPage = lazy(() => import('./pages/GeneratorPage'));
const TemplatesMarketplace = lazy(() => import('./pages/TemplatesMarketplace'));
const InspirationGallery = lazy(() => import('./pages/InspirationGallery'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const WeddingRSVPPage = lazy(() => import('./pages/WeddingRSVPPage'));
const QrScannerPage = lazy(() => import('./pages/QrScannerPage'));
const DevelopersPage = lazy(() => import('./pages/DevelopersPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const BarcodeGeneratorPage = lazy(() => import('./pages/BarcodeGeneratorPage'));
const UtmBuilderPage = lazy(() => import('./pages/UtmBuilderPage'));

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
  if (loading) return <LoadingSpinner />;
  return user ? children : <Navigate to="/login" />;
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

/** Everything except the router, so the server entry can supply a StaticRouter. */
export function AppShell() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ScrollHandler />
        <div className="min-h-screen bg-canvas text-fg">
          <AppRoutes />
          <QrScannerModal />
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
