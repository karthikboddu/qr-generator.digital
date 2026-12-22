import React, { Suspense, lazy, useState, useEffect, useMemo } from 'react';
import { createEvent } from 'ics';
import QRCode from 'qrcode';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Palette, Sparkles, Package, LayoutGrid, History, Trash2 } from 'lucide-react';
import ContentTypeSelector from '../components/ContentTypeSelector';
import ContentInput from '../components/ContentInput';
import CustomizeDesign from '../components/CustomizeDesign';
import InfoSection from '../components/InfoSection';
import QrCodePreview from '../components/QrCodePreview';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import SeoDirectorySection from '../components/landing/SeoDirectorySection';
import { HOME_FAQS, HOW_IT_WORKS_STEPS } from '../data/landing';
import { contentTypes } from '../data/contentTypes';
import { GENERATOR_GUIDES } from '../data/generatorGuides';
import GuideSection from '../components/landing/GuideSection';
import CtaSection from '../components/landing/CtaSection';
import CompareSection from '../components/landing/CompareSection';
import FaqSection from '../components/landing/FaqSection';
import { Container } from '../components/ui';

const AIPromptBox = lazy(() => import('../components/AIPromptBox'));
// Only shown for the Dynamic QR and Social Hub types, so loaded on demand.
const DynamicQRCreator = lazy(() => import('../components/DynamicQRCreator'));
const SocialHubBuilder = lazy(() => import('../components/SocialHubBuilder'));
import Seo from '../components/Seo';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';
import { QR_TYPES } from '../constants';
import { generateShortId } from '../lib/dynamicQR';

const ROUTE_TO_TAB = {
  'bank-account-qr-generator': 'bank-account',
  'file-qr-generator': 'file',
  'dynamic-qr-generator': 'dynamic',
  'social-hub-qr-generator': 'social-hub',
  'social-media-qr-code-generator': 'social-hub',
  'phone-qr-code-generator': 'phone',
  'buy-now-qr-code-generator': 'url',
  'amazon-qr-code-generator': 'url',
  'shopify-qr-code-generator': 'url',
  'menu-qr-code-generator': 'menu',
  'google-review-qr-code-generator': 'google-review',
  'resume-qr-code-generator': 'resume',
  'upi-qr-code-generator': 'upi',
  'vcard-qr-code-generator': 'vcard',
  'youtube-qr-code-generator': 'youtube',
  'event-qr-code-generator': 'event',
  'pdf-qr-code-generator': 'file',
  'app-store-qr-code-generator': 'app-store',
  'wifi-qr-code-generator': 'wifi',
  'whatsapp-qr-code-generator': 'whatsapp',
  'instagram-qr-code-generator': 'instagram',
};

const TAB_TO_ROUTE = {
  'bank-account': 'bank-account-qr-generator',
  dynamic: 'dynamic-qr-generator',
  'social-hub': 'social-media-qr-code-generator',
  phone: 'phone-qr-code-generator',
  menu: 'menu-qr-code-generator',
  'google-review': 'google-review-qr-code-generator',
  resume: 'resume-qr-code-generator',
  upi: 'upi-qr-code-generator',
  vcard: 'vcard-qr-code-generator',
  youtube: 'youtube-qr-code-generator',
  event: 'event-qr-code-generator',
  file: 'pdf-qr-code-generator',
  'app-store': 'app-store-qr-code-generator',
  wifi: 'wifi-qr-code-generator',
  whatsapp: 'whatsapp-qr-code-generator',
  instagram: 'instagram-qr-code-generator',
};

function getInitialTab(initialContentType) {
  if (!initialContentType || initialContentType === 'url') return 'url';
  return ROUTE_TO_TAB[initialContentType] || initialContentType.replace(/-qr-generator$/, '');
}

const escapeWifi = (value = '') => value.replace(/([\\;,:"])/g, '\\$1');
const escapeVcard = (value = '') => value.replace(/([\\;,])/g, '\\$1');

function Generator({ initialContentType = 'url', disableSeo = false }) {
  const startingTab = getInitialTab(initialContentType);
  const routeGuide = GENERATOR_GUIDES[initialContentType];
  const [contentType, setContentType] = useState(startingTab);
  const [qrDataURL, setQrDataURL] = useState('');
  const [activeTab, setActiveTab] = useState(startingTab);
  const [featureQrValue, setFeatureQrValue] = useState('');
  const [qrStyleType, setQrStyleType] = useState('custom');
  const navigate = useNavigate();
  const location = useLocation();

  const [text, setText] = useState('');

  // Other tools (e.g. the UTM builder) can hand a ready link to the studio.
  useEffect(() => {
    const incoming = location.state?.initialText;
    if (incoming) {
      setActiveTab('url');
      setContentType('url');
      setText(incoming);
    }
  }, [location.state]);

  useEffect(() => {
    const nextTab = getInitialTab(initialContentType);
    setContentType(nextTab);
    setActiveTab(nextTab);
  }, [initialContentType]);

  useEffect(() => {
    const queryTab = new URLSearchParams(location.search).get('tab');
    if (queryTab && QR_TYPES.some((type) => type.id === queryTab)) {
      setContentType(queryTab);
      setActiveTab(queryTab);
    }
  }, [location.search]);

  const currentQrType = QR_TYPES.find((type) => type.id === activeTab) || QR_TYPES[0];
  // "Dynamic QR" → "Dynamic", so headings don't read "Dynamic QR QR code".
  const typeLabel = currentQrType.name.replace(/\s*QR$/i, '');
  const generatorRoute = TAB_TO_ROUTE[activeTab] || `${activeTab}-qr-generator`;
  const generatorPath = activeTab === 'url' ? '/' : `/generator/${generatorRoute}`;
  const isHome = activeTab === 'url' && location.pathname === '/';
  // Benefit headline, only on that type's own page (templates share the same tabs).
  const pageHeading =
    location.pathname.replace(/\/+$/, '') === generatorPath
      ? contentTypes.find((type) => type.id === generatorRoute)?.heading
      : undefined;

  const generatorTitle = isHome
    ? 'Free QR Code Generator with Logo & Colors | QR Gen'
    : `${typeLabel} QR Code Generator | QR Gen`;
  const generatorDescription = isHome
    ? 'Create free custom QR codes with your logo and brand colors. Export print-ready SVG or PNG, no sign-up or watermark. Dynamic QR codes with scan analytics.'
    : `Create a custom ${typeLabel} QR code online. Customize brand colors, embed logos, and export high-resolution PNG or SVG instantly.`;

  const handleContentTypeSelect = (newContentType) => {
    setContentType(newContentType);
    if (newContentType === 'url') {
      navigate('/');
    } else {
      navigate(`/generator/${TAB_TO_ROUTE[newContentType] || `${newContentType}-qr-generator`}`);
    }
  };

  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiEncryption, setWifiEncryption] = useState('WPA');
  const [vcardName, setVcardName] = useState('');
  const [vcardPhone, setVcardPhone] = useState('');
  const [vcardEmail, setVcardEmail] = useState('');
  const [smsTo, setSmsTo] = useState('');
  const [smsBody, setSmsBody] = useState('');
  const [whatsappTo, setWhatsappTo] = useState('');
  const [whatsappBody, setWhatsappBody] = useState('');
  const [mapLat, setMapLat] = useState('');
  const [mapLon, setMapLon] = useState('');
  const [upiPa, setUpiPa] = useState('');
  const [upiPn, setUpiPn] = useState('');
  const [upiAm, setUpiAm] = useState('');
  const [bankBeneficiaryName, setBankBeneficiaryName] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [bankIfsc, setBankIfsc] = useState('');
  const [bbankName, setBBankName] = useState('');
  const [eventTitle, setEventTitle] = useState('');
  const [eventStart, setEventStart] = useState('');
  const [eventEnd, setEventEnd] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [cryptoCoin, setCryptoCoin] = useState('bitcoin');
  const [cryptoAddress, setCryptoAddress] = useState('');
  const [cryptoAmount, setCryptoAmount] = useState('');

  const qrValue = useMemo(() => {
    switch (activeTab) {
      case 'url':
      case 'text':
      case 'facebook':
      case 'twitter':
      case 'instagram':
      case 'youtube':
      case 'app-store':
      case 'file':
      case 'menu':
      case 'google-review':
      case 'resume':
        return text;
      case 'dynamic':
      case 'social-hub':
        return featureQrValue;
      case 'email':
        return text ? `mailto:${text}` : '';
      case 'phone':
        return text ? `tel:${text}` : '';
      case 'sms':
        if (!smsTo) return '';
        return `smsto:${smsTo}:${smsBody}`;
      case 'whatsapp': {
        if (!whatsappTo) return '';
        const encodedBody = encodeURIComponent(whatsappBody);
        return `https://wa.me/${whatsappTo.replace(/\D/g, '')}?text=${encodedBody}`;
      }
      case 'wifi':
        if (!wifiSsid) return '';
        // The Wi-Fi QR format requires \ ; , : and " to be backslash-escaped,
        // otherwise a name like "Cafe;Guest" is read as "Cafe".
        return `WIFI:T:${wifiEncryption};S:${escapeWifi(wifiSsid)};P:${escapeWifi(wifiPassword)};;`;
      case 'vcard':
        if (!vcardName && !vcardPhone && !vcardEmail) return '';
        return `BEGIN:VCARD\nVERSION:3.0\nFN:${escapeVcard(vcardName)}\nTEL:${vcardPhone}\nEMAIL:${vcardEmail}\nEND:VCARD`;
      case 'map':
        if (!mapLat || !mapLon) return '';
        return `geo:${mapLat},${mapLon}`;
      case 'upi': {
        if (!upiPa || !upiPn) return '';
        const upiUrl = new URL('upi://pay');
        upiUrl.searchParams.set('pa', upiPa);
        upiUrl.searchParams.set('pn', upiPn);
        if (upiAm) upiUrl.searchParams.set('am', upiAm);
        upiUrl.searchParams.set('cu', 'INR');
        return upiUrl.toString();
      }
      case 'event': {
        if (!eventTitle || !eventStart || !eventEnd) return '';
        const startArr = new Date(eventStart).toISOString().split(/\D/);
        const endArr = new Date(eventEnd).toISOString().split(/\D/);
        const event = {
          title: eventTitle,
          start: [Number(startArr[0]), Number(startArr[1]), Number(startArr[2]), Number(startArr[3]), Number(startArr[4])],
          end: [Number(endArr[0]), Number(endArr[1]), Number(endArr[2]), Number(endArr[3]), Number(endArr[4])],
          location: eventLocation,
          description: eventDesc,
        };
        const { value } = createEvent(event);
        return value || '';
      }
      case 'crypto': {
        if (!cryptoAddress) return '';
        const cryptoUrl = new URL(`${cryptoCoin}:${cryptoAddress}`);
        if (cryptoAmount) cryptoUrl.searchParams.set('amount', cryptoAmount);
        return cryptoUrl.toString();
      }
      case 'bank-account':
        if (!bankAccountNumber || !bankIfsc) return '';
        return `Beneficiary: ${bankBeneficiaryName || ''}\nAccount No: ${bankAccountNumber || ''}\nIFSC: ${bankIfsc || ''}\nBank: ${bbankName || ''}`;
      default:
        return '';
    }
  }, [
    activeTab, text, featureQrValue, wifiSsid, wifiPassword, wifiEncryption, vcardName, vcardPhone, vcardEmail,
    smsTo, smsBody, whatsappTo, whatsappBody, mapLat, mapLon, upiPa, upiPn, upiAm,
    bankAccountNumber, bankBeneficiaryName, bankIfsc, bbankName,
    eventTitle, eventStart, eventEnd, eventLocation, eventDesc,
    cryptoCoin, cryptoAddress, cryptoAmount,
  ]);

  const stateProps = {
    text, setText,
    wifiSsid, setWifiSsid, wifiPassword, setWifiPassword, wifiEncryption, setWifiEncryption,
    vcardName, setVcardName, vcardPhone, setVcardPhone, vcardEmail, setVcardEmail,
    smsTo, setSmsTo, smsBody, setSmsBody,
    whatsappTo, setWhatsappTo, whatsappBody, setWhatsappBody,
    mapLat, setMapLat, mapLon, setMapLon,
    upiPa, setUpiPa, upiPn, setUpiPn, upiAm, setUpiAm,
    eventTitle, setEventTitle, eventStart, setEventStart, eventEnd, setEventEnd, eventLocation, setEventLocation, eventDesc, setEventDesc,
    cryptoCoin, setCryptoCoin, cryptoAddress, setCryptoAddress, cryptoAmount, setCryptoAmount,
    bankBeneficiaryName, setBankBeneficiaryName, bankAccountNumber, setBankAccountNumber,
    bankIfsc, setBankIfsc, bbankName, setBBankName,
  };

  const [customization, setCustomization] = useState(() => {
    if (location.state?.initialCustomization) {
      return {
        foreground: '#09090B',
        background: '#FFFFFF',
        cornerStyle: 'square',
        dotStyle: 'square',
        eyeStyle: 'square',
        useGradient: false,
        gradientColor: '#2563EB',
        frameText: '',
        logoFile: null,
        logoDataURL: null,
        ...location.state.initialCustomization,
      };
    }
    return {
      foreground: '#09090B',
      background: '#FFFFFF',
      cornerStyle: 'square',
      dotStyle: 'square',
      eyeStyle: 'square',
      useGradient: false,
      gradientColor: '#2563EB',
      frameText: '',
      logoFile: null,
      logoDataURL: null,
    };
  });

  const [recentHistory, setRecentHistory] = useState([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem('qr_recent_history');
      if (raw) setRecentHistory(JSON.parse(raw));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const [isSaving, setIsSaving] = useState(false);
  const [savedQrId, setSavedQrId] = useState(null);
  const [savedShortId, setSavedShortId] = useState(null);
  const [toast, setToast] = useState(null);
  const { user } = useAuth();

  const triggerToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const generateQR = async (output = 'dataURL') => {
    const qrPayload = qrValue || 'https://';
    const options = {
      width: 400,
      margin: 2,
      color: { dark: customization.foreground, light: customization.background },
      errorCorrectionLevel: 'H',
    };

    const canvas = document.createElement('canvas');
    await QRCode.toCanvas(canvas, qrPayload, options);
    const ctx = canvas.getContext('2d');

    if (customization.logoDataURL) {
      const img = new Image();
      img.src = customization.logoDataURL;
      await new Promise((resolve) => {
        img.onload = () => {
          const logoSize = canvas.width * 0.2;
          const x = (canvas.width - logoSize) / 2;
          const y = (canvas.height - logoSize) / 2;
          ctx.fillStyle = customization.background;
          ctx.fillRect(x - 5, y - 5, logoSize + 10, logoSize + 10);
          ctx.drawImage(img, x, y, logoSize, logoSize);
          resolve();
        };
      });
    }

    if (output === 'blob') return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    return canvas.toDataURL('image/png');
  };

  useEffect(() => {
    const updateQR = async () => {
      const dataUrl = await generateQR();
      setQrDataURL(dataUrl);
    };
    updateQR();
    setSavedQrId(null);
    setSavedShortId(null);
  }, [qrValue, customization, contentType]);

  useEffect(() => {
    setFeatureQrValue('');
  }, [activeTab]);

  useEffect(() => {
    if (!qrValue || qrValue.trim().length < 4) return undefined;
    const timer = setTimeout(() => {
      setRecentHistory((prev) => {
        const entry = {
          id: `${activeTab}:${qrValue}`,
          tab: activeTab,
          label: currentQrType.name,
          value: qrValue,
          foreground: customization.foreground,
          background: customization.background,
          savedAt: Date.now(),
        };
        const next = [entry, ...prev.filter((item) => item.id !== entry.id)].slice(0, 5);
        try {
          localStorage.setItem('qr_recent_history', JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
    }, 1200);
    return () => clearTimeout(timer);
  }, [qrValue, activeTab, currentQrType.name, customization.foreground, customization.background]);

  const clearHistory = () => {
    setRecentHistory([]);
    try {
      localStorage.removeItem('qr_recent_history');
    } catch {
      // Ignore
    }
  };

  const restoreRecent = (item) => {
    setActiveTab(item.tab);
    setContentType(item.tab);
    if (['url', 'text', 'file', 'menu', 'google-review', 'resume', 'facebook', 'twitter', 'instagram', 'youtube', 'app-store'].includes(item.tab)) {
      setText(item.value);
    } else if (item.tab === 'email') {
      setText(item.value.replace(/^mailto:/i, ''));
    } else if (item.tab === 'phone') {
      setText(item.value.replace(/^tel:/i, ''));
    }
    setCustomization((prev) => ({
      ...prev,
      foreground: item.foreground || prev.foreground,
      background: item.background || prev.background,
    }));
  };

  const handleSave = async () => {
    if (!user) {
      triggerToast('error', 'Please sign in to save QR codes.');
      return;
    }
    setIsSaving(true);
    try {
      const shortId = generateShortId();
      const qrBlob = await generateQR('blob');
      const fileName = `${user.id}/${Date.now()}.png`;

      const { error: uploadError } = await supabase.storage.from('qr_codes').upload(fileName, qrBlob);
      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage.from('qr_codes').getPublicUrl(fileName);

      const { data: insertData, error: insertError } = await supabase
        .from('qr_codes')
        .insert({
          user_id: user.id,
          short_id: shortId,
          content_type: activeTab,
          content_data: qrValue,
          customization_options: customization,
          image_url: publicUrlData.publicUrl,
        })
        .select()
        .single();

      if (insertError) throw insertError;
      setSavedQrId(insertData.id);
      setSavedShortId(insertData.short_id);
      triggerToast('success', 'QR Code saved to dashboard.');
      return insertData;
    } catch (error) {
      console.error('Error saving QR code:', error);
      triggerToast('error', 'Failed to save QR code.');
    } finally {
      setIsSaving(false);
    }
  };

  const generatorJsonLd = useMemo(() => {
    const appSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: generatorTitle,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Web',
      url: `https://qr-generator.cloud${generatorPath === '/' ? '' : generatorPath}`,
      description: generatorDescription,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    };

    if (!isHome) return appSchema;

    return [
      appSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to create a custom QR code',
        step: HOW_IT_WORKS_STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
      },
    ];
  }, [generatorDescription, generatorPath, generatorTitle, isHome]);

  const handleHeroCreate = (url) => {
    setActiveTab('url');
    setContentType('url');
    if (url) setText(url);
    requestAnimationFrame(() => {
      document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!url) document.getElementById('studio-content')?.querySelector('input')?.focus({ preventScroll: true });
    });
  };

  // A page-specific guide (e.g. Buy Now) wins while its own tab is showing.
  const pageGuide = (activeTab === startingTab && routeGuide) || GENERATOR_GUIDES[activeTab];

  return (
    <>
      {!disableSeo && (
        <Seo
          title={generatorTitle}
          description={generatorDescription}
          path={generatorPath}
          jsonLd={generatorJsonLd}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-fg shadow-float animate-fadeInUp"
        >
          {toast.type === 'success' ? (
            <CheckCircle2 size={16} className="text-success" />
          ) : (
            <AlertCircle size={16} className="text-danger" />
          )}
          {toast.message}
        </div>
      )}

      <HeroSection
        customHeading={isHome ? null : pageHeading || `${typeLabel} QR Code Generator`}
        customEyebrow={pageHeading ? `${typeLabel} QR code generator` : null}
        customDescription={isHome ? null : generatorDescription}
        onCreate={handleHeroCreate}
      />

      {/* Studio */}
      <section id="generator" aria-labelledby="studio-title" className="scroll-mt-16 border-t border-line py-16 sm:py-20">
        <Container>
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-3">QR studio</p>
              <h2 id="studio-title" className="text-display-md">
                {isHome ? 'Design your QR code' : `${typeLabel} QR code`}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div role="tablist" aria-label="Design mode" className="inline-flex rounded-[10px] border border-line bg-subtle p-0.5">
                {[
                  { id: 'custom', label: 'Custom', icon: Palette },
                  { id: 'art', label: 'Presets', icon: Sparkles },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={qrStyleType === id}
                    onClick={() => setQrStyleType(id)}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium transition-colors ${
                      qrStyleType === id ? 'bg-surface text-fg shadow-xs' : 'text-fg-muted hover:text-fg'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>
              <Link to="/templates" className="btn-secondary btn-sm">
                <LayoutGrid size={14} />
                Templates
              </Link>
              <Link to="/bulk" className="btn-secondary btn-sm">
                <Package size={14} />
                Bulk CSV
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Controls */}
              <div className="divide-y divide-line lg:col-span-7 xl:col-span-8">
                <StudioStep index={1} title="Type">
                  <ContentTypeSelector
                    selected={contentType}
                    onSelect={handleContentTypeSelect}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    qrTypes={QR_TYPES}
                  />
                </StudioStep>

                <StudioStep index={2} title={`${currentQrType.name} details`} id="studio-content">
                  {activeTab === 'dynamic' ? (
                    <Suspense fallback={<div className="py-10 text-center text-sm text-fg-subtle">Loading…</div>}>
                      <DynamicQRCreator customization={customization} onQrValueChange={setFeatureQrValue} />
                    </Suspense>
                  ) : activeTab === 'social-hub' ? (
                    <Suspense fallback={<div className="py-10 text-center text-sm text-fg-subtle">Loading…</div>}>
                      <SocialHubBuilder onQrValueChange={setFeatureQrValue} />
                    </Suspense>
                  ) : (
                    <ContentInput
                      contentType={contentType}
                      value={qrValue}
                      onChange={() => {}}
                      qrTypes={QR_TYPES}
                      activeTab={activeTab}
                      setActiveTab={setActiveTab}
                      {...stateProps}
                    />
                  )}
                </StudioStep>

                <StudioStep index={3} title="Design">
                  {qrStyleType === 'custom' ? (
                    <CustomizeDesign customization={customization} onChange={setCustomization} />
                  ) : (
                    <Suspense fallback={<div className="py-12 text-center text-sm text-fg-subtle">Loading presets…</div>}>
                      <AIPromptBox qrValue={qrValue} />
                    </Suspense>
                  )}
                </StudioStep>
              </div>

              {/* Preview */}
              <aside
                aria-label="Preview and download"
                className="border-t border-line bg-subtle/50 p-5 sm:p-6 lg:col-span-5 lg:border-l lg:border-t-0 xl:col-span-4"
              >
                <div className="lg:sticky lg:top-24">
                  {qrStyleType === 'custom' && (
                    <QrCodePreview
                      qrDataURL={qrDataURL}
                      value={qrValue}
                      customization={customization}
                      activeTab={activeTab}
                      onSave={handleSave}
                      isSaving={isSaving}
                      savedQrId={savedQrId}
                      savedShortId={savedShortId}
                    />
                  )}
                  <div id="ai-preview-portal-target" />
                </div>
              </aside>
            </div>
          </div>

          {recentHistory.length > 0 && (
            <div className="mt-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-[13px] font-medium text-fg-muted">
                  <History size={14} />
                  Recent on this device
                </h3>
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1 text-[13px] text-fg-subtle transition-colors hover:text-danger"
                >
                  <Trash2 size={13} />
                  Clear
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {recentHistory.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => restoreRecent(item)}
                    className="flex min-w-0 items-center gap-2.5 rounded-xl border border-line bg-canvas p-3 text-left transition-colors hover:border-line-strong"
                  >
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: item.foreground || '#0B0B0C' }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-fg">{item.label}</span>
                      <span className="block truncate font-mono text-[11px] text-fg-subtle">{item.value}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      <FeaturesSection />
      <HowItWorksSection />

      {isHome ? (
        <SeoDirectorySection />
      ) : pageGuide ? (
        <GuideSection guide={pageGuide} />
      ) : (
        <section className="border-t border-line py-16 sm:py-20">
          <Container>
            <InfoSection activeTab={activeTab} currentQrTypeName={currentQrType.name} />
          </Container>
        </section>
      )}

      <CompareSection />
      {isHome && <FaqSection />}
      <CtaSection />
    </>
  );
}

function StudioStep({ index, title, id, children }) {
  return (
    <div id={id} className="p-5 sm:p-7">
      <h3 className="mb-4 flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em]">
        <span className="flex h-5 w-5 items-center justify-center rounded-md border border-line bg-canvas font-mono text-[11px] font-medium text-fg-muted">
          {index}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

export default Generator;
