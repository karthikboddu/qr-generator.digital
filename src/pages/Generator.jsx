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
import DynamicQRCreator from '../components/DynamicQRCreator';
import SocialHubBuilder from '../components/SocialHubBuilder';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import SeoDirectorySection, { HOME_FAQS } from '../components/landing/SeoDirectorySection';
import CtaSection from '../components/landing/CtaSection';

const AIPromptBox = lazy(() => import('../components/AIPromptBox'));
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
  'menu-qr-code-generator': 'menu',
  'google-review-qr-code-generator': 'google-review',
  'resume-qr-code-generator': 'resume',
};

const TAB_TO_ROUTE = {
  'bank-account': 'bank-account-qr-generator',
  dynamic: 'dynamic-qr-generator',
  'social-hub': 'social-hub-qr-generator',
  menu: 'menu-qr-code-generator',
  'google-review': 'google-review-qr-code-generator',
  resume: 'resume-qr-code-generator',
};

function getInitialTab(initialContentType) {
  if (!initialContentType || initialContentType === 'url') return 'url';
  return ROUTE_TO_TAB[initialContentType] || initialContentType.replace(/-qr-generator$/, '');
}

function Generator({ initialContentType = 'url', disableSeo = false }) {
  const startingTab = getInitialTab(initialContentType);
  const [contentType, setContentType] = useState(startingTab);
  const [qrDataURL, setQrDataURL] = useState('');
  const [activeTab, setActiveTab] = useState(startingTab);
  const [featureQrValue, setFeatureQrValue] = useState('');
  const [qrStyleType, setQrStyleType] = useState('custom');
  const navigate = useNavigate();
  const location = useLocation();

  const [text, setText] = useState('');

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
  const generatorRoute = TAB_TO_ROUTE[activeTab] || `${activeTab}-qr-generator`;
  const generatorPath = activeTab === 'url' ? '/' : `/generator/${generatorRoute}`;
  const isHome = activeTab === 'url' && location.pathname === '/';

  const generatorTitle = isHome
    ? 'QR Gen — Create Beautiful QR Codes in Seconds'
    : `${currentQrType.name} QR Code Generator | QR Gen`;
  const generatorDescription = isHome
    ? 'Generate custom, high-resolution QR codes with embedded logos, live scan analytics, and instant SVG or PNG export.'
    : `Create a custom ${currentQrType.name} QR code online. Customize brand colors, embed logos, and export high-resolution PNG or SVG instantly.`;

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
        return `WIFI:T:${wifiEncryption};S:${wifiSsid};P:${wifiPassword};;`;
      case 'vcard':
        if (!vcardName && !vcardPhone && !vcardEmail) return '';
        return `BEGIN:VCARD\nVERSION:3.0\nFN:${vcardName}\nTEL:${vcardPhone}\nEMAIL:${vcardEmail}\nEND:VCARD`;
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

  const [recentHistory, setRecentHistory] = useState(() => {
    try {
      const raw = localStorage.getItem('qr_recent_history');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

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
    if (['url', 'text', 'file', 'menu', 'google-review', 'resume', 'facebook', 'twitter', 'instagram', 'youtube'].includes(item.tab)) {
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
      url: `https://qr-generator.digital${generatorPath === '/' ? '' : generatorPath}`,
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
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Enter content', text: 'Select your QR type and paste your URL, Wi-Fi, vCard, or payment details.' },
          { '@type': 'HowToStep', position: 2, name: 'Customize QR', text: 'Choose colors, corner style, frame text, and embed your brand logo.' },
          { '@type': 'HowToStep', position: 3, name: 'Download & Share', text: 'Export high-resolution PNG, SVG vector, or printable counter card.' },
        ],
      },
    ];
  }, [generatorDescription, generatorPath, generatorTitle, isHome]);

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
          className={`fixed top-20 right-6 z-50 px-4 py-3 rounded-xl border shadow-card flex items-center gap-2.5 text-sm font-medium ${
            toast.type === 'success'
              ? 'bg-white dark:bg-[#111113] border-[#059669]/40 dark:border-[#10B981]/40 text-[#059669] dark:text-[#10B981]'
              : 'bg-white dark:bg-[#111113] border-red-500/40 text-red-600 dark:text-red-400'
          }`}
        >
          {toast.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span className="text-[#09090B] dark:text-[#FAFAFA]">{toast.message}</span>
        </div>
      )}

      {/* 1. Hero Section */}
      <HeroSection
        customHeading={isHome ? null : `${currentQrType.name} QR Code Generator`}
        customDescription={isHome ? null : generatorDescription}
      />

      {/* 2. QR Generator Workspace */}
      <section id="generator" className="py-20 lg:py-24 border-b border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#71717A] mb-2">
                QR Studio
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
                {currentQrType.name} Generator
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex p-1 rounded-xl bg-[#F4F4F5] dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setQrStyleType('custom')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    qrStyleType === 'custom'
                      ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  <Palette size={13} />
                  Standard Studio
                </button>
                <button
                  type="button"
                  onClick={() => setQrStyleType('art')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    qrStyleType === 'art'
                      ? 'bg-[#09090B] text-white dark:bg-[#FAFAFA] dark:text-[#09090B]'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  <Sparkles size={13} />
                  Styled Presets
                </button>
              </div>

              <Link
                to="/templates"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.16] text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
              >
                <LayoutGrid size={13} />
                Templates
              </Link>
              <Link
                to="/bulk"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.16] text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
              >
                <Package size={13} />
                Bulk CSV
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-[#FAFAFA] dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-5 sm:p-7 space-y-6 shadow-card">
              <div>
                <label className="form-label mb-2.5">1. Select QR Type</label>
                <ContentTypeSelector
                  selected={contentType}
                  onSelect={handleContentTypeSelect}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  qrTypes={QR_TYPES}
                />
              </div>

              <div className="pt-4 border-t border-[#E4E4E7] dark:border-white/[0.08]">
                <label className="form-label mb-2.5">2. Enter {currentQrType.name} Details</label>
                {activeTab === 'dynamic' ? (
                  <DynamicQRCreator customization={customization} onQrValueChange={setFeatureQrValue} />
                ) : activeTab === 'social-hub' ? (
                  <SocialHubBuilder onQrValueChange={setFeatureQrValue} />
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
              </div>

              <div className="pt-4 border-t border-[#E4E4E7] dark:border-white/[0.08]">
                <label className="form-label mb-2.5">3. Customize Appearance</label>
                {qrStyleType === 'custom' ? (
                  <CustomizeDesign customization={customization} onChange={setCustomization} />
                ) : (
                  <Suspense fallback={<div className="py-12 text-center text-sm text-[#71717A]">Loading preset studio...</div>}>
                    <AIPromptBox qrValue={qrValue} />
                  </Suspense>
                )}
              </div>
            </div>

            <div className="lg:col-span-4">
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
          </div>

          {recentHistory.length > 0 && (
            <div className="mt-6 bg-[#FAFAFA] dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                  <History size={14} />
                  <span>Recent Local QR Codes</span>
                </div>
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1 text-xs text-[#71717A] hover:text-red-500 transition-colors"
                >
                  <Trash2 size={12} />
                  Clear
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {recentHistory.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => restoreRecent(item)}
                    className="text-left p-3 rounded-xl bg-white dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.2] transition-colors flex items-center gap-2.5 min-w-0"
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15"
                      style={{ backgroundColor: item.foreground || '#09090B' }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#09090B] dark:text-[#FAFAFA] truncate">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#71717A] truncate font-mono">{item.value}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Features Section */}
      <FeaturesSection />

      {/* 4. How It Works */}
      <HowItWorksSection />

      {isHome ? (
        <SeoDirectorySection />
      ) : (
        <section className="py-16 border-b border-[#E4E4E7] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <InfoSection activeTab={activeTab} currentQrTypeName={currentQrType.name} />
          </div>
        </section>
      )}

      {/* 5. CTA Banner */}
      <CtaSection />
    </>
  );
}

export default Generator;
