import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, Lock, QrCode, ShieldCheck } from 'lucide-react';
import Seo from '../components/Seo';
import { supabase } from '../supabaseClient';
import { detectDevice, incrementDynamicQRScanCount, logScanEvent } from '../lib/dynamicQR';

function CenterCard({ icon: Icon = QrCode, title, message, children }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 py-16">
      <div className="w-full max-w-[440px] rounded-2xl border border-line bg-surface p-7 text-center shadow-soft">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-subtle text-fg">
          <Icon size={22} />
        </div>
        <h1 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h1>
        <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-fg-muted">{message}</p>
        {children && <div className="mt-6">{children}</div>}
      </div>
      {/* Seen by everyone who scans a dynamic code: the product's referral loop. */}
      <Link
        to="/?ref=scan"
        className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-fg-subtle transition-colors hover:text-fg"
      >
        <ShieldCheck size={13} />
        Secured by QR Gen · <span className="font-medium text-fg-muted">Create your own free QR code</span>
        <ArrowRight size={12} />
      </Link>
    </div>
  );
}

/** Country code set by the Netlify edge function (netlify/edge-functions/geo.ts). */
function visitorCountry() {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(/(?:^|;\s*)qr_geo_country=([A-Z]{2})/);
  return match ? match[1] : '';
}

function resolveDestination(qr) {
  const rules = qr.redirect_rules || {};
  const device = detectDevice();
  const country = visitorCountry();

  if (country && rules.geo?.url && rules.geo.country?.toUpperCase() === country) return rules.geo.url;
  if (rules.device?.mobile && device === 'mobile') return rules.device.mobile;
  if (rules.device?.desktop && device === 'desktop') return rules.device.desktop;

  return qr.destination_url;
}

function DynamicQRRedirect() {
  const { shortId } = useParams();
  const [qr, setQr] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [leadError, setLeadError] = useState('');

  const destination = useMemo(() => (qr ? resolveDestination(qr) : ''), [qr]);

  useEffect(() => {
    let cancelled = false;

    const loadQR = async () => {
      if (!shortId) {
        setStatus('not-found');
        return;
      }

      try {
        // Server-side lookup: never returns the password, and withholds the
        // destination of password-protected codes until they're unlocked.
        const { data, error } = await supabase.rpc('get_dynamic_qr_for_scan', { p_short_id: shortId });
        if (error || !data) throw error || new Error('Dynamic QR not found');
        if (cancelled) return;

        if (!data.is_active) {
          setStatus('paused');
          return;
        }

        if (data.expires_at && new Date(data.expires_at) < new Date()) {
          setStatus('expired');
          return;
        }

        if (data.over_plan_limit) {
          setStatus('over-limit');
          return;
        }

        setQr(data);
        if (data.lead_capture_enabled) {
          setStatus('lead-capture');
        } else {
          setStatus(data.has_password ? 'locked' : 'redirecting');
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setErrorMessage('This QR code is unavailable, paused, or has been removed.');
          setStatus('not-found');
        }
      }
    };

    loadQR();
    return () => {
      cancelled = true;
    };
  }, [shortId]);

  useEffect(() => {
    if (status !== 'redirecting' || !qr || !destination) return;

    const redirect = async () => {
      try {
        await logScanEvent(qr.id);
        await incrementDynamicQRScanCount(qr.short_id);
      } catch (err) {
        console.error(err);
      } finally {
        window.location.replace(destination);
      }
    };

    const timer = window.setTimeout(redirect, 650);
    return () => window.clearTimeout(timer);
  }, [destination, qr, status]);

  const [unlocking, setUnlocking] = useState(false);

  const unlock = async () => {
    if (!qr || unlocking) return;
    setUnlocking(true);
    try {
      const { data, error } = await supabase.rpc('unlock_dynamic_qr', { p_short_id: qr.short_id, p_password: password });
      if (error) throw error;
      if (data?.destination_url) {
        setPasswordError('');
        setQr((prev) => ({ ...prev, ...data }));
        setStatus('redirecting');
      } else {
        setPasswordError('Incorrect password. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setPasswordError('Could not check the password. Please try again.');
    } finally {
      setUnlocking(false);
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setLeadError('');
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const { error } = await supabase.from('lead_submissions').insert({
        dynamic_qr_id: qr.id,
        data: data,
      });
      if (error) throw error;
      setStatus(qr.has_password ? 'locked' : 'redirecting');
    } catch (err) {
      console.error(err);
      setLeadError('Failed to submit form. Please try again.');
    }
  };

  const renderLeadField = (field, idx) => {
    const name = field.name || field.label.toLowerCase().replace(/\s+/g, '_');
    const commonProps = {
      name,
      required: field.required,
      className: 'dark-input',
      placeholder: field.placeholder,
    };

    if (field.type === 'textarea') {
      return <textarea {...commonProps} className="dark-textarea" rows={4} />;
    }

    if (field.type === 'select') {
      return (
        <select {...commonProps} className="dark-select" defaultValue="">
          <option value="" disabled>{field.placeholder || `Select ${field.label}`}</option>
          {(field.options || []).map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      );
    }

    return <input {...commonProps} type={field.type || 'text'} />;
  };

  const seoElement = <Seo title="Opening Dynamic QR" description="Redirecting to a dynamic QR code destination." path={`/r/${shortId}`} robots="noindex,nofollow" />;

  if (status === 'loading') {
    return (
      <>
        {seoElement}
        <CenterCard title="Reading QR" message="Checking the latest destination and scan settings..." />
      </>
    );
  }

  if (status === 'over-limit') {
    return (
      <CenterCard
        icon={Lock}
        title="This QR code is inactive"
        message="The owner's Free plan includes 5 active dynamic QR codes. It will work again as soon as they upgrade."
      />
    );
  }

  if (status === 'lead-capture') {
    return (
      <>
        {seoElement}
        <CenterCard 
          icon={QrCode} 
          title={qr.lead_capture_title || 'Contact Information'} 
          message={qr.lead_capture_message || 'Please fill out the form to continue.'}
        >
          <form onSubmit={handleLeadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(qr.lead_capture_fields && Array.isArray(qr.lead_capture_fields) && qr.lead_capture_fields.length > 0) ? (
              qr.lead_capture_fields.map((field, idx) => (
                <div key={idx} style={{ textAlign: 'left' }}>
                  <label className="form-label">{field.label}</label>
                  {renderLeadField(field, idx)}
                </div>
              ))
            ) : (
              <>
                <div style={{ textAlign: 'left' }}>
                  <label className="form-label">Full Name</label>
                  <input name="name" type="text" required className="dark-input" placeholder="John Doe" />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <label className="form-label">Email Address</label>
                  <input name="email" type="email" required className="dark-input" placeholder="john@example.com" />
                </div>
              </>
            )}
            {leadError && <p style={{ color: '#fca5a5', fontSize: 12, margin: 0 }}>{leadError}</p>}
            <button className="btn-primary" type="submit" style={{ width: '100%', marginTop: 8 }}>
              Continue to destination
              <ArrowRight size={15} />
            </button>
          </form>
        </CenterCard>
      </>
    );
  }

  if (status === 'locked') {
    return (
      <>
        {seoElement}
        <CenterCard icon={Lock} title="Password Required" message="This dynamic QR is protected. Enter the access code to continue.">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input
              className="dark-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              aria-label="Password"
              autoFocus
              placeholder="Enter password"
              onKeyDown={(e) => {
                if (e.key === 'Enter') unlock();
              }}
            />
            {passwordError && <p role="alert" className="m-0 text-left text-[13px] text-danger">{passwordError}</p>}
            <button className="btn-primary" onClick={unlock} disabled={unlocking} style={{ width: '100%' }}>
              {unlocking ? 'Checking…' : 'Unlock and continue'}
              <ArrowRight size={15} />
            </button>
          </div>
        </CenterCard>
      </>
    );
  }

  if (status === 'redirecting') {
    return (
      <>
        {seoElement}
        <CenterCard icon={ShieldCheck} title="Opening Destination" message="Your QR destination is being verified and opened now.">
          <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '72%', background: '#FAFAFA', animation: 'loadingSweep 1s ease-in-out infinite alternate' }} />
          </div>
        </CenterCard>
      </>
    );
  }

  const statusMap = {
    expired: {
      title: 'QR Code Expired',
      message: 'This campaign has reached its expiration date. Contact the QR owner for an updated link.',
    },
    paused: {
      title: 'QR Code Paused',
      message: 'The QR owner has temporarily paused this campaign.',
    },
    'not-found': {
      title: 'QR Code Unavailable',
      message: errorMessage || 'We could not find an active destination for this QR code.',
    },
  };

  const copy = statusMap[status] || statusMap['not-found'];

  return (
    <>
      {seoElement}
      <CenterCard icon={AlertCircle} title={copy.title} message={copy.message}>
        <Link to="/" className="btn-secondary" style={{ textDecoration: 'none' }}>
          Create your own QR code
        </Link>
      </CenterCard>
    </>
  );
}

export default DynamicQRRedirect;
