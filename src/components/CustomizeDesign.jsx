import React, { useState } from 'react';
import { Image, ChevronRight, Square, Circle, Palette, Upload, Trash2, Shapes } from 'lucide-react';
import TemplateSelector from './TemplateSelector';

function AccordionSection({ icon, title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[14px] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-[#F4F4F5]/70 dark:hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <span className="text-[#52525B] dark:text-[#A1A1AA]">{icon}</span>
          <span className="text-sm font-medium text-[#09090B] dark:text-[#FAFAFA]">{title}</span>
        </div>
        <ChevronRight
          size={15}
          className={`text-[#71717A] transition-transform duration-150 ${open ? 'rotate-90' : ''}`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 pt-1 border-t border-[#E4E4E7] dark:border-white/[0.06]">
          {children}
        </div>
      )}
    </div>
  );
}

function ColorSwatch({ label, value, onChange }) {
  return (
    <div>
      <label className="form-label">{label}</label>
      <div className="flex items-center gap-2.5">
        <div
          className="relative w-11 h-10 rounded-[10px] border border-[#E4E4E7] dark:border-white/[0.12] overflow-hidden shrink-0 cursor-pointer"
          style={{ backgroundColor: value }}
          title={`Select ${label.toLowerCase()}`}
        >
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
        <input
          type="text"
          value={value.toUpperCase()}
          onChange={(e) => onChange(e.target.value)}
          className="dark-input font-mono text-xs h-10"
          maxLength={7}
          aria-label={`${label} hex value`}
        />
      </div>
    </div>
  );
}

const DOT_STYLES = [
  { value: 'square', label: 'Square' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'dots', label: 'Dots' },
  { value: 'classy', label: 'Classy' },
  { value: 'extra-rounded', label: 'Smooth' },
];

const EYE_STYLES = [
  { value: 'square', label: 'Square' },
  { value: 'extra-rounded', label: 'Rounded' },
  { value: 'dot', label: 'Circle' },
];

function CustomizeDesign({ customization, onChange }) {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onChange({ ...customization, logoFile: file, logoDataURL: event.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    onChange({ ...customization, logoFile: null, logoDataURL: null });
  };

  const dotStyle = customization.dotStyle || 'square';
  const eyeStyle = customization.eyeStyle || 'square';
  const useGradient = Boolean(customization.useGradient);
  const gradientColor = customization.gradientColor || '#2563EB';

  return (
    <div className="space-y-4">
      <TemplateSelector
        currentSettings={customization}
        onSelect={(t) =>
          onChange({
            ...customization,
            foreground: t.foreground,
            background: t.background,
            cornerStyle: t.cornerStyle,
            ...(t.logoDataURL ? { logoDataURL: t.logoDataURL, logoFile: null } : {}),
          })
        }
      />

      {/* Colors & Gradient */}
      <AccordionSection icon={<Palette size={15} />} title="Colors, Gradient & Contrast" defaultOpen>
        <div className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <ColorSwatch
                label="Foreground Color"
                value={customization.foreground}
                onChange={(val) => onChange({ ...customization, foreground: val })}
              />
              <div className="flex items-center gap-1.5 flex-wrap">
                {['#09090B', '#18181B', '#1E3A8A', '#0F172A', '#059669', '#DC2626', '#0284C7'].map(
                  (color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => onChange({ ...customization, foreground: color })}
                      title={color}
                      aria-label={`Set foreground color ${color}`}
                      className={`w-6 h-6 rounded-full border transition-transform ${
                        customization.foreground.toLowerCase() === color.toLowerCase()
                          ? 'border-[#09090B] dark:border-white scale-110 ring-2 ring-[#2563EB]/40'
                          : 'border-black/15 dark:border-white/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  )
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <ColorSwatch
                label="Background Color"
                value={customization.background}
                onChange={(val) => onChange({ ...customization, background: val })}
              />
              <div className="flex items-center gap-1.5 flex-wrap">
                {['#FFFFFF', '#FAFAFA', '#F4F4F5', '#FEF3C7', '#ECFDF5', '#EFF6FF', '#18181B'].map(
                  (color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => onChange({ ...customization, background: color })}
                      title={color}
                      aria-label={`Set background color ${color}`}
                      className={`w-6 h-6 rounded-full border transition-transform ${
                        customization.background.toLowerCase() === color.toLowerCase()
                          ? 'border-[#09090B] dark:border-white scale-110 ring-2 ring-[#2563EB]/40'
                          : 'border-black/15 dark:border-white/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  )
                )}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E4E4E7] dark:border-white/[0.06] space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-medium text-[#09090B] dark:text-[#FAFAFA]">
                Enable 2-Color Foreground Gradient
              </span>
              <input
                type="checkbox"
                checked={useGradient}
                onChange={(e) =>
                  onChange({
                    ...customization,
                    useGradient: e.target.checked,
                    gradientColor: customization.gradientColor || '#2563EB',
                  })
                }
                className="w-4 h-4 accent-[#09090B] dark:accent-[#FAFAFA] cursor-pointer"
              />
            </label>

            {useGradient && (
              <div className="max-w-xs">
                <ColorSwatch
                  label="Secondary Gradient Color"
                  value={gradientColor}
                  onChange={(val) => onChange({ ...customization, gradientColor: val })}
                />
              </div>
            )}
          </div>
        </div>
      </AccordionSection>

      {/* Logo Upload */}
      <AccordionSection icon={<Image size={15} />} title="Logo Embedding" defaultOpen>
        <div className="pt-2 space-y-4">
          {customization.logoDataURL ? (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08]">
              <img src={customization.logoDataURL} alt="Embedded logo" className="logo-preview" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[#09090B] dark:text-[#FAFAFA]">Logo embedded</p>
                <p className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">Level-H error correction active</p>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="logo-upload-change" className="btn-secondary text-xs px-3 py-1.5 cursor-pointer">
                  Replace
                </label>
                <button
                  type="button"
                  onClick={removeLogo}
                  className="p-1.5 rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-red-500 hover:bg-red-500/10 transition-colors"
                  aria-label="Remove logo"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="logo-upload-change"
              />
            </div>
          ) : (
            <label htmlFor="logo-upload" className="upload-zone flex flex-col items-center gap-2">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="logo-upload"
              />
              <div className="w-9 h-9 rounded-lg bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA]">
                <Upload size={16} />
              </div>
              <div>
                <p className="text-xs font-medium text-[#09090B] dark:text-[#FAFAFA]">
                  Click to upload logo
                </p>
                <p className="text-[11px] text-[#71717A] mt-0.5">
                  PNG, JPG, or SVG recommended
                </p>
              </div>
            </label>
          )}
        </div>
      </AccordionSection>

      {/* Dot Pattern, Corner Eye & Frame */}
      <AccordionSection icon={<Shapes size={15} />} title="Dot Pattern, Corner Eyes & Frame">
        <div className="space-y-4 pt-2">
          <div>
            <label className="form-label">Dot Style</label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {DOT_STYLES.map(({ value, label }) => {
                const active = dotStyle === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => onChange({ ...customization, dotStyle: value })}
                    className={`py-2 px-2.5 rounded-[10px] border text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#09090B] border-[#09090B] text-white dark:bg-[#FAFAFA] dark:border-[#FAFAFA] dark:text-[#09090B]'
                        : 'bg-white border-[#E4E4E7] text-[#52525B] hover:text-[#09090B] dark:bg-[#111113] dark:border-white/[0.08] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Corner Eye Style</label>
              <div className="grid grid-cols-3 gap-2">
                {EYE_STYLES.map(({ value, label }) => {
                  const active = eyeStyle === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => onChange({ ...customization, eyeStyle: value })}
                      className={`py-2 px-2 rounded-[10px] border text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#09090B] border-[#09090B] text-white dark:bg-[#FAFAFA] dark:border-[#FAFAFA] dark:text-[#09090B]'
                          : 'bg-white border-[#E4E4E7] text-[#52525B] hover:text-[#09090B] dark:bg-[#111113] dark:border-white/[0.08] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="form-label">Outer Frame Shape</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'square', label: 'Square', icon: Square },
                  { value: 'rounded', label: 'Rounded', icon: Circle },
                ].map(({ value, label, icon: Icon }) => {
                  const active = customization.cornerStyle === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => onChange({ ...customization, cornerStyle: value })}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-[10px] border text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#09090B] border-[#09090B] text-white dark:bg-[#FAFAFA] dark:border-[#FAFAFA] dark:text-[#09090B]'
                          : 'bg-white border-[#E4E4E7] text-[#52525B] hover:text-[#09090B] dark:bg-[#111113] dark:border-white/[0.08] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                      }`}
                    >
                      <Icon size={13} />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <label className="form-label">Frame Label</label>
            <input
              type="text"
              placeholder="e.g. SCAN ME"
              value={customization.frameText}
              onChange={(e) => onChange({ ...customization, frameText: e.target.value })}
              className="dark-input text-xs h-[38px]"
            />
          </div>
        </div>
      </AccordionSection>
    </div>
  );
}

export default CustomizeDesign;
