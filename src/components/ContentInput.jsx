import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { Upload, Check, Loader, Tag, ChevronDown, Download } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';

const SimpleInput = ({ value, onChange, placeholder, type = 'text' }) => (
  <input
    type={type}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="dark-input"
    style={{ '--placeholder-color': 'var(--text-muted)' }}
  />
);

const TextAreaInput = ({ value, onChange, placeholder }) => (
  <textarea
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="dark-textarea"
    rows={4}
  />
);

const UrlWithUtmInput = ({ value, onChange, placeholder }) => {
  const [showUtm, setShowUtm] = useState(false);

  const parsedUtm = React.useMemo(() => {
    try {
      const normalized = /^https?:\/\//i.test(value) ? value : value ? `https://${value}` : '';
      if (!normalized) return { source: '', medium: '', campaign: '' };
      const u = new URL(normalized);
      return {
        source: u.searchParams.get('utm_source') || '',
        medium: u.searchParams.get('utm_medium') || '',
        campaign: u.searchParams.get('utm_campaign') || '',
      };
    } catch {
      return { source: '', medium: '', campaign: '' };
    }
  }, [value]);

  const updateUtmParam = (key, paramVal) => {
    const base = (value || 'https://example.com').trim();
    const normalized = /^https?:\/\//i.test(base) ? base : `https://${base}`;
    try {
      const u = new URL(normalized);
      if (paramVal.trim()) {
        u.searchParams.set(key, paramVal.trim());
      } else {
        u.searchParams.delete(key);
      }
      onChange(u.toString());
    } catch {
      // Ignore invalid partial URLs
    }
  };

  return (
    <div className="space-y-3">
      <SimpleInput value={value} onChange={onChange} placeholder={placeholder} type="url" />
      <div>
        <button
          type="button"
          onClick={() => setShowUtm((prev) => !prev)}
          className="tap-target inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted hover:text-fg transition-colors"
        >
          <Tag size={13} />
          <span>UTM Campaign Parameters (Optional)</span>
          <ChevronDown size={13} className={`transition-transform ${showUtm ? 'rotate-180' : ''}`} />
        </button>

        {showUtm && (
          <div className="mt-3 p-3.5 rounded-xl bg-surface border border-line grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="form-label">utm_source</label>
              <input
                type="text"
                placeholder="flyer, table_tent"
                value={parsedUtm.source}
                onChange={(e) => updateUtmParam('utm_source', e.target.value)}
                className="dark-input text-xs py-2"
              />
            </div>
            <div>
              <label className="form-label">utm_medium</label>
              <input
                type="text"
                placeholder="qr_code, print"
                value={parsedUtm.medium}
                onChange={(e) => updateUtmParam('utm_medium', e.target.value)}
                className="dark-input text-xs py-2"
              />
            </div>
            <div>
              <label className="form-label">utm_campaign</label>
              <input
                type="text"
                placeholder="spring_launch"
                value={parsedUtm.campaign}
                onChange={(e) => updateUtmParam('utm_campaign', e.target.value)}
                className="dark-input text-xs py-2"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Wrapping the control in <label> ties the text to the field for screen readers.
const LabeledInput = ({ label, children }) => (
  <label className="block">
    <span className="form-label">{label}</span>
    {children}
  </label>
);

const WifiInput = ({ ssid, setSsid, password, setPassword, encryption, setEncryption }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <LabeledInput label="Network Name (SSID)">
      <SimpleInput value={ssid} onChange={setSsid} placeholder="MyWiFiNetwork" />
    </LabeledInput>
    <LabeledInput label="Password">
      <SimpleInput type="password" value={password} onChange={setPassword} placeholder="••••••••" />
    </LabeledInput>
    <LabeledInput label="Security Type">
      <select value={encryption} onChange={e => setEncryption(e.target.value)} className="dark-select">
        <option value="WPA">WPA / WPA2</option>
        <option value="WEP">WEP</option>
        <option value="nopass">None</option>
      </select>
    </LabeledInput>
  </div>
);

const VCardInput = ({ name, setName, phone, setPhone, email, setEmail }) => {
  const downloadVcf = () => {
    if (!name && !phone && !email) return;
    const vcf = `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`;
    const blob = new Blob([vcf], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(name || 'contact').toLowerCase().replace(/\s+/g, '-')}.vcf`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <LabeledInput label="Full Name">
        <SimpleInput value={name} onChange={setName} placeholder="John Doe" />
      </LabeledInput>
      <LabeledInput label="Phone Number">
        <SimpleInput type="tel" value={phone} onChange={setPhone} placeholder="+1 234 567 8900" />
      </LabeledInput>
      <LabeledInput label="Email Address">
        <SimpleInput type="email" value={email} onChange={setEmail} placeholder="john@example.com" />
      </LabeledInput>
      {(name || phone || email) && (
        <button
          type="button"
          onClick={downloadVcf}
          className="btn-secondary text-xs py-2 px-3 w-fit"
        >
          <Download size={13} />
          Download .vcf Contact Card
        </button>
      )}
    </div>
  );
};

const SmsInput = ({ to, setTo, body, setBody }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <LabeledInput label="Phone Number">
      <SimpleInput type="tel" value={to} onChange={setTo} placeholder="+1 234 567 8900" />
    </LabeledInput>
    <LabeledInput label="Message">
      <TextAreaInput value={body} onChange={setBody} placeholder="Your message..." />
    </LabeledInput>
  </div>
);

const WhatsappInput = ({ to, setTo, body, setBody }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <LabeledInput label="Phone Number (with country code)">
      <SimpleInput type="tel" value={to} onChange={setTo} placeholder="+1 234 567 8900" />
    </LabeledInput>
    <LabeledInput label="Pre-filled Message (optional)">
      <TextAreaInput value={body} onChange={setBody} placeholder="Hello..." />
    </LabeledInput>
  </div>
);

const MapInput = ({ lat, setLat, lon, setLon }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    <LabeledInput label="Latitude">
      <SimpleInput value={lat} onChange={setLat} placeholder="40.7128" />
    </LabeledInput>
    <LabeledInput label="Longitude">
      <SimpleInput value={lon} onChange={setLon} placeholder="-74.0060" />
    </LabeledInput>
  </div>
);

const UpiInput = ({ pa, setPa, pn, setPn, am, setAm }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <LabeledInput label="UPI ID">
      <SimpleInput value={pa} onChange={setPa} placeholder="yourname@okhdfcbank" />
    </LabeledInput>
    <LabeledInput label="Payee Name">
      <SimpleInput value={pn} onChange={setPn} placeholder="John Doe" />
    </LabeledInput>
    <LabeledInput label="Amount (optional)">
      <SimpleInput type="number" value={am} onChange={setAm} placeholder="0.00" />
    </LabeledInput>
  </div>
);

const EventInput = ({ title, setTitle, start, setStart, end, setEnd, location, setLocation, description, setDescription }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <LabeledInput label="Event Title">
      <SimpleInput value={title} onChange={setTitle} placeholder="My Event" />
    </LabeledInput>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <LabeledInput label="Start Time">
        <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} className="dark-input" />
      </LabeledInput>
      <LabeledInput label="End Time">
        <input type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} className="dark-input" />
      </LabeledInput>
    </div>
    <LabeledInput label="Location">
      <SimpleInput value={location} onChange={setLocation} placeholder="New York, USA" />
    </LabeledInput>
    <LabeledInput label="Description">
      <TextAreaInput value={description} onChange={setDescription} placeholder="Event details..." />
    </LabeledInput>
  </div>
);

const CryptoInput = ({ coin, setCoin, address, setAddress, amount, setAmount }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <LabeledInput label="Cryptocurrency">
      <select value={coin} onChange={e => setCoin(e.target.value)} className="dark-select">
        <option value="bitcoin">Bitcoin (BTC)</option>
        <option value="ethereum">Ethereum (ETH)</option>
        <option value="litecoin">Litecoin (LTC)</option>
        <option value="dogecoin">Dogecoin (DOGE)</option>
      </select>
    </LabeledInput>
    <LabeledInput label="Wallet Address">
      <SimpleInput value={address} onChange={setAddress} placeholder="bc1qar0srrr7xfkvy5l..." />
    </LabeledInput>
    <LabeledInput label="Amount (optional)">
      <SimpleInput type="number" value={amount} onChange={setAmount} placeholder="0.000" />
    </LabeledInput>
  </div>
);

const BankAccountInput = ({ beneficiaryName, setBeneficiaryName, accountNumber, setAccountNumber, ifsc, setIfsc, bankName, setBankName }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <LabeledInput label="Beneficiary Name">
      <SimpleInput value={beneficiaryName} onChange={setBeneficiaryName} placeholder="John Doe" />
    </LabeledInput>
    <LabeledInput label="Account Number">
      <SimpleInput value={accountNumber} onChange={setAccountNumber} placeholder="00001234567890" />
    </LabeledInput>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <LabeledInput label="IFSC Code">
        <SimpleInput value={ifsc} onChange={setIfsc} placeholder="HDFC0000001" />
      </LabeledInput>
      <LabeledInput label="Bank Name">
        <SimpleInput value={bankName} onChange={setBankName} placeholder="HDFC Bank" />
      </LabeledInput>
    </div>
  </div>
);

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

/**
 * File and PDF menu input: paste a link to a file that's already online
 * (works for everyone), or upload one to host it here (needs an account).
 */
const FileHostingInput = ({ value, onChange, label = 'Upload PDF / File' }) => {
  const { user } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState('');

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (!user) {
      setError('Sign in to upload and host a file, or paste a link above.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setError('That file is larger than 5 MB. Compress it, or paste a link instead.');
      return;
    }

    setUploading(true);
    setError('');
    try {
      const fileExt = file.name.split('.').pop();
      const filePath = `hosted_files/${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('qr_codes').upload(filePath, file);
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from('qr_codes').getPublicUrl(filePath);
      setUploadedUrl(publicUrl);
      onChange(publicUrl);
    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const linkValue = value && value !== uploadedUrl ? value : '';

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label htmlFor="file-link" className="form-label">Link to your file</label>
        <input
          id="file-link"
          type="url"
          inputMode="url"
          className="dark-input"
          placeholder="https://example.com/menu.pdf"
          value={linkValue}
          onChange={(e) => {
            setUploadedUrl('');
            onChange(e.target.value);
          }}
        />
        <p className="mt-1.5 text-[12px] text-fg-subtle">Paste a link to a PDF, Google Drive or Dropbox file, or an online menu.</p>
      </div>

      <div className="flex items-center gap-3 text-[12px] text-fg-subtle" role="separator">
        <span className="h-px flex-1 bg-line" />
        or upload it here
        <span className="h-px flex-1 bg-line" />
      </div>

      <div>
        <span className="form-label">{label}</span>
        <label className="upload-zone flex flex-col items-center gap-2 py-7 focus-within:border-brand">
          <input type="file" accept=".pdf,image/*" onChange={handleUpload} className="sr-only" aria-label={label} />
          {uploading ? (
            <>
              <Loader size={22} className="animate-spin text-fg" />
              <span className="text-[13px] text-fg-muted">Uploading…</span>
            </>
          ) : uploadedUrl && value === uploadedUrl ? (
            <>
              <Check size={22} className="text-success" />
              <span className="text-[13px] font-medium text-success">File uploaded and linked</span>
              <span className="max-w-full break-all text-[11px] text-fg-subtle">{uploadedUrl}</span>
            </>
          ) : (
            <>
              <Upload size={22} className="text-fg-subtle" />
              <span className="text-[14px] text-fg-muted">Click to upload a PDF or image</span>
              <span className="text-[11px] text-fg-subtle">
                Max 5 MB{!user && ' · '}
                {!user && <Link to="/login" className="font-medium text-fg underline underline-offset-2">sign in to upload</Link>}
              </span>
            </>
          )}
        </label>
        {error && <p role="alert" className="mt-1.5 text-[13px] text-danger">{error}</p>}
      </div>
    </div>
  );
};

function ContentInput({
  contentType, value, onChange, qrTypes, activeTab, setActiveTab,
  text, setText,
  wifiSsid, setWifiSsid, wifiPassword, setWifiPassword, wifiEncryption, setWifiEncryption,
  vcardName, setVcardName, vcardPhone, setVcardPhone, vcardEmail, setVcardEmail,
  smsTo, setSmsTo, smsBody, setSmsBody,
  whatsappTo, setWhatsappTo, whatsappBody, setWhatsappBody,
  mapLat, setMapLat, mapLon, setMapLon,
  upiPa, setUpiPa, upiPn, setUpiPn, upiAm, setUpiAm,
  bankBeneficiaryName, setBankBeneficiaryName, bankAccountNumber, setBankAccountNumber,
  bankIfsc, setBankIfsc, bbankName, setBBankName,
  eventTitle, setEventTitle, eventStart, setEventStart, eventEnd, setEventEnd, eventLocation, setEventLocation, eventDesc, setEventDesc,
  cryptoCoin, setCryptoCoin, cryptoAddress, setCryptoAddress, cryptoAmount, setCryptoAmount,
}) {
  const currentType = qrTypes.find(t => t.id === activeTab);
  const placeholder = currentType?.placeholder || '';

  const renderInputs = () => {
    switch (activeTab) {
      case 'wifi':
        return <WifiInput ssid={wifiSsid} setSsid={setWifiSsid} password={wifiPassword} setPassword={setWifiPassword} encryption={wifiEncryption} setEncryption={setWifiEncryption} />;
      case 'vcard':
        return <VCardInput name={vcardName} setName={setVcardName} phone={vcardPhone} setPhone={setVcardPhone} email={vcardEmail} setEmail={setVcardEmail} />;
      case 'sms':
        return <SmsInput to={smsTo} setTo={setSmsTo} body={smsBody} setBody={setSmsBody} />;
      case 'whatsapp':
        return <WhatsappInput to={whatsappTo} setTo={setWhatsappTo} body={whatsappBody} setBody={setWhatsappBody} />;
      case 'map':
        return <MapInput lat={mapLat} setLat={setMapLat} lon={mapLon} setLon={setMapLon} />;
      case 'upi':
        return <UpiInput pa={upiPa} setPa={setUpiPa} pn={upiPn} setPn={setUpiPn} am={upiAm} setAm={setUpiAm} />;
      case 'event':
        return <EventInput title={eventTitle} setTitle={setEventTitle} start={eventStart} setStart={setEventStart} end={eventEnd} setEnd={setEventEnd} location={eventLocation} setLocation={setEventLocation} description={eventDesc} setDescription={setEventDesc} />;
      case 'crypto':
        return <CryptoInput coin={cryptoCoin} setCoin={setCryptoCoin} address={cryptoAddress} setAddress={setCryptoAddress} amount={cryptoAmount} setAmount={setCryptoAmount} />;
      case 'text':
        return <TextAreaInput value={text} onChange={setText} placeholder={placeholder} />;
      case 'bank-account':
        return (
          <BankAccountInput
            beneficiaryName={bankBeneficiaryName} setBeneficiaryName={setBankBeneficiaryName}
            accountNumber={bankAccountNumber} setAccountNumber={setBankAccountNumber}
            ifsc={bankIfsc} setIfsc={setBankIfsc}
            bankName={bbankName} setBankName={setBBankName}
          />
        );
      case 'file':
      case 'menu':
        return <FileHostingInput value={text} onChange={setText} label={activeTab === 'menu' ? 'Upload Restaurant Menu (PDF)' : 'Upload a PDF or file'} />;
      default:
        if (activeTab === 'url') {
          return <UrlWithUtmInput value={text} onChange={setText} placeholder={placeholder} />;
        }
        return <SimpleInput value={text} onChange={setText} placeholder={placeholder} type="text" />;
    }
  };

  return (
    <div style={{ marginTop: '4px' }}>
      {renderInputs()}
    </div>
  );
}

export default ContentInput;
