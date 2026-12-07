import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import QRCodeStyling from 'qr-code-styling';
import { detectTheme } from '../utils/detectTheme';
import { aiThemes } from '../data/aiThemes';
import { Sparkles, Wand2, Download, Save, Loader2, X, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';

export const PRESETS = [
  {
    name: 'Neon Gaming',
    prompt: 'Neon gaming style with bright green and magenta',
    theme: 'gaming_fire',
    image: '🎮',
    category: 'Gaming',
  },

  {
    name: 'Luxury Gold',
    prompt: 'Premium luxury gold design on black background',
    theme: 'luxury_gold',
    image: '✨',
    category: 'Luxury',
  },

  {
    name: 'Anime Pink',
    prompt: 'Cute anime pink floral wedding style',
    theme: 'anime_pink',
    image: '🌸',
    category: 'Anime',
  },

  {
    name: 'Hacker Matrix',
    prompt: 'Cyberpunk hacker matrix tech style',
    theme: 'hacker_matrix',
    image: '💻',
    category: 'Tech',
  },

  {
    name: 'Retro Vintage',
    prompt: 'Classic retro vintage cafe style',
    theme: 'retro_vintage',
    image: '📻',
    category: 'Vintage',
  },

  {
    name: 'Coffee Shop',
    prompt: 'Warm minimal coffee shop style',
    theme: 'coffee_shop',
    image: '☕',
    category: 'Food',
  },

  {
    name: 'Crypto Tech',
    prompt: 'Modern crypto blockchain tech',
    theme: 'crypto_dark',
    image: '₿',
    category: 'Crypto',
  },

  {
    name: 'Ocean Breeze',
    prompt: 'Deep sea ocean breeze with cyan and blue',
    theme: 'ocean_blue',
    image: '🌊',
    category: 'Nature',
  },

  {
    name: 'Galaxy Space',
    prompt: 'Deep galaxy purple and silver stars',
    theme: 'galaxy_space',
    image: '🌌',
    category: 'Sci-Fi',
  },

  {
    name: 'Sunset Vibe',
    prompt: 'Warm twilight sunset with orange and red',
    theme: 'sunset_glow',
    image: '🌅',
    category: 'Nature',
  },

  {
    name: 'Synthwave',
    prompt: '80s synthwave neon purple and pink',
    theme: 'synthwave_neon',
    image: '🌆',
    category: 'Retro',
  },

  {
    name: 'Instagram Creator',
    prompt: 'Instagram influencer pink purple gradient style',
    theme: 'instagram_gradient',
    image: '📸',
    category: 'Social',
  },

  {
    name: 'WhatsApp Business',
    prompt: 'Professional WhatsApp green business style',
    theme: 'whatsapp_green',
    image: '💬',
    category: 'Business',
  },

  {
    name: 'YouTube Creator',
    prompt: 'YouTube red creator channel branding style',
    theme: 'youtube_red',
    image: '▶️',
    category: 'Social',
  },

  {
    name: 'Spotify Music',
    prompt: 'Dark spotify music playlist qr style',
    theme: 'spotify_music',
    image: '🎵',
    category: 'Music',
  },

  {
    name: 'Wedding Floral',
    prompt: 'Elegant floral wedding invitation design',
    theme: 'wedding_floral',
    image: '💐',
    category: 'Wedding',
  },

  {
    name: 'Corporate Blue',
    prompt: 'Professional clean corporate business blue style',
    theme: 'business_corporate',
    image: '🏢',
    category: 'Business',
  },

  {
    name: 'Futuristic AI',
    prompt: 'AI futuristic glowing cyan technology design',
    theme: 'futuristic_ai',
    image: '🤖',
    category: 'AI',
  },

  {
    name: 'Festival Holi',
    prompt: 'Indian holi colorful vibrant festival style',
    theme: 'festival_holi',
    image: '🎨',
    category: 'Festival',
  },

  {
    name: 'Luxury Black',
    prompt: 'Elegant premium black and white luxury branding',
    theme: 'luxury_black',
    image: '🖤',
    category: 'Luxury',
  },

  {
    name: 'Minimal White',
    prompt: 'Simple clean white minimal modern design',
    theme: 'minimal',
    image: '⚪',
    category: 'Minimal',
  },

  {
    name: 'Cyberpunk Neon',
    prompt: 'Cyberpunk futuristic glowing neon purple style',
    theme: 'cyberpunk_neon',
    image: '⚡',
    category: 'Gaming',
  },

  {
    name: 'Dark Mode Pro',
    prompt: 'Dark professional premium UI inspired design',
    theme: 'dark_pro',
    image: '🌑',
    category: 'Professional',
  },

  {
    name: 'Royal Purple',
    prompt: 'Royal premium purple gold luxury style',
    theme: 'royal_purple',
    image: '👑',
    category: 'Luxury',
  },

  {
    name: 'Ice Crystal',
    prompt: 'Frozen icy crystal blue modern theme',
    theme: 'ice_crystal',
    image: '❄️',
    category: 'Nature',
  },

  {
    name: 'Valentine Love',
    prompt: 'Cute romantic pink red love style',
    theme: 'valentine_love',
    image: '❤️',
    category: 'Romantic',
  },

  {
    name: 'Tech Startup',
    prompt: 'Modern startup saas tech branding style',
    theme: 'startup_modern',
    image: '🚀',
    category: 'Startup',
  },

  {
    name: 'Eco Green',
    prompt: 'Eco friendly green sustainable branding style',
    theme: 'eco_green',
    image: '🌿',
    category: 'Eco',
  },

  {
    name: 'Luxury Restaurant',
    prompt: 'Fine dining luxury restaurant qr design',
    theme: 'restaurant_luxury',
    image: '🍽️',
    category: 'Restaurant',
  },

  {
    name: 'Travel Adventure',
    prompt: 'Adventure travel explorer world map vibes',
    theme: 'travel_adventure',
    image: '✈️',
    category: 'Travel',
  },

  {
    name: 'Kids Cartoon',
    prompt: 'Cute colorful cartoon children playful style',
    theme: 'kids_cartoon',
    image: '🧸',
    category: 'Kids',
  },
];

function ThemeModal({ isOpen, onClose, presets, onSelect }) {
  if (!isOpen) return null;
  
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="w-full max-w-5xl bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] shadow-card flex flex-col max-h-[85vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#09090B] dark:text-[#FAFAFA] flex items-center gap-2">
              <Sparkles className="text-[#52525B] dark:text-[#A1A1AA]" size={18} />
              Styled QR Presets
            </h3>
            <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] mt-0.5">Select a curated visual style for your QR code.</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-[#F4F4F5] dark:hover:bg-white/[0.06] rounded-lg text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto no-scrollbar" style={{ maxHeight: 'calc(85vh - 80px)' }}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {presets.map((preset, idx) => (
              <MiniQRPreview
                key={idx}
                themeName={preset.theme}
                presetName={preset.name}
                onClick={() => {
                  onSelect(preset);
                  onClose();
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

const MiniQRPreview = ({ themeName, presetName, onClick }) => {
  const ref = useRef(null);

  useEffect(() => {
    const theme = aiThemes[themeName] || aiThemes.minimal;
    const qr = new QRCodeStyling({
      width: 70,
      height: 70,
      data: "preview",
      margin: 2,
      dotsOptions: {
        color: theme.dotsColor,
        type: theme.dotStyle || "rounded",
      },
      backgroundOptions: {
        color: theme.backgroundColor,
      },
      cornersSquareOptions: {
        color: theme.cornerColor,
        type: theme.frame === 'minimal' ? 'square' : 'extra-rounded'
      },
      cornersDotOptions: {
        color: theme.cornerColor,
        type: theme.dotStyle === 'dots' ? 'dot' : 'square'
      }
    });

    if (ref.current) {
      ref.current.innerHTML = '';
      qr.append(ref.current);
    }
  }, [themeName]);

  return (
    <button
      type="button"
      onClick={onClick}
      title={`Generate ${presetName} QR Code`}
      aria-label={`Apply ${presetName} Style Template`}
      className="flex flex-col items-center justify-between gap-2 p-3 bg-[#FAFAFA] dark:bg-[#09090B] hover:border-[#D4D4D8] dark:hover:border-white/[0.2] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl transition-all duration-150"
    >
      <div className="bg-black/5 dark:bg-white/5 p-1.5 rounded-lg">
        <div ref={ref} className="rounded-md overflow-hidden pointer-events-none" />
      </div>
      <span className="text-[11px] font-medium text-[#52525B] dark:text-[#A1A1AA] text-center w-full truncate">{presetName}</span>
    </button>
  );
};

export default function AIPromptBox({ qrValue = "https://example.com" }) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('minimal');
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const qrRef = useRef(null);
  const qrCodeInstance = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    qrCodeInstance.current = new QRCodeStyling({
      width: 300,
      height: 300,
      data: qrValue || 'https://example.com',
      margin: 10,
      qrOptions: {
        typeNumber: 0,
        mode: "Byte",
        errorCorrectionLevel: "Q"
      },
      imageOptions: {
        hideBackgroundDots: true,
        imageSize: 0.4,
        margin: 0
      },
      dotsOptions: {
        type: "rounded",
        color: "#000000"
      },
      backgroundOptions: {
        color: "#ffffff",
      },
      cornersSquareOptions: {
        type: "extra-rounded",
        color: "#000000"
      },
      cornersDotOptions: {
        type: "dot",
        color: "#000000"
      }
    });

    if (qrRef.current) {
      qrRef.current.innerHTML = '';
      qrCodeInstance.current.append(qrRef.current);
    }
  }, []);

  useEffect(() => {
    if (qrCodeInstance.current) {
      qrCodeInstance.current.update({ data: qrValue || 'https://example.com' });
    }
  }, [qrValue]);

  const applyTheme = (themeName) => {
    const theme = aiThemes[themeName] || aiThemes.minimal;
    if (qrCodeInstance.current) {
      qrCodeInstance.current.update({
        dotsOptions: {
          color: theme.dotsColor,
          type: theme.dotStyle || "rounded",
        },
        backgroundOptions: {
          color: theme.backgroundColor,
        },
        cornersSquareOptions: {
          color: theme.cornerColor,
          type: theme.frame === 'minimal' ? 'square' : 'extra-rounded'
        },
        cornersDotOptions: {
          color: theme.cornerColor,
          type: theme.dotStyle === 'dots' ? 'dot' : 'square'
        }
      });
    }
    setCurrentTheme(themeName);
  };

  const handleGenerate = () => {
    if (!prompt) return;
    setIsGenerating(true);

    // Simulate AI parsing delay for better UX
    setTimeout(() => {
      const detected = detectTheme(prompt);
      applyTheme(detected);
      setIsGenerating(false);
    }, 800);
  };

  const handlePresetClick = (preset) => {
    setPrompt(preset.prompt);
    applyTheme(preset.theme);
  };

  const handleDownload = () => {
    if (qrCodeInstance.current) {
      qrCodeInstance.current.download({ name: `ai-qr-${currentTheme}`, extension: "png" });
    }
  };

  const handleSave = async () => {
    if (!user) {
      alert("Please login to save your AI QR codes.");
      return;
    }

    setIsSaving(true);
    try {
      // Get Blob from canvas
      const canvas = qrRef.current.querySelector('canvas');
      if (!canvas) throw new Error("Canvas not found");

      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      const fileName = `${user.id}/${Date.now()}_ai_qr.png`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('ai_qr_codes')
        .upload(fileName, blob);

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('ai_qr_codes')
        .getPublicUrl(fileName);

      const { error: insertError } = await supabase
        .from('ai_qr_codes')
        .insert({
          user_id: user.id,
          prompt: prompt,
          theme: currentTheme,
          qr_data: qrValue,
          image_url: publicUrlData.publicUrl
        });

      if (insertError) throw insertError;
      
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    } catch (error) {
      console.error("Error saving AI QR:", error);
      // Optional: Could add an error state here instead of alert, but silent fail to console is also an option if alerts are unwanted.
    } finally {
      setIsSaving(false);
    }
  };

  const previewContent = (
    <div className="w-full flex flex-col items-center justify-center p-5 bg-white dark:bg-[#111113] rounded-[20px] border border-[#E4E4E7] dark:border-white/[0.08] shadow-card">
      <div className="w-full flex items-center justify-between pb-4 mb-4 border-b border-[#E4E4E7] dark:border-white/[0.08]">
        <div>
          <h4 className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">Styled Preview</h4>
          <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">Vector dot geometry</p>
        </div>
        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F4F4F5] dark:bg-[#18181B] text-[#52525B] dark:text-[#A1A1AA] border border-[#E4E4E7] dark:border-white/[0.08]">
          Preset Theme
        </span>
      </div>

      <div className="w-full py-5 rounded-2xl bg-[#F4F4F5] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center">
        <div
          ref={qrRef}
          className="rounded-xl overflow-hidden"
        />
      </div>

      <div className="mt-5 flex flex-col w-full gap-2.5">
        <button
          type="button"
          onClick={handleDownload}
          className="btn-primary w-full py-3 text-sm"
        >
          <Download size={16} />
          Download PNG
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving || isSaved}
          className={`btn-secondary w-full py-2.5 text-xs ${
            isSaved ? 'text-[#10B981] border-[#10B981]/30' : ''
          }`}
        >
          {isSaving ? <Loader2 size={14} className="animate-spin" /> : (isSaved ? <Check size={14} /> : <Save size={14} />)}
          {isSaving ? 'Saving...' : (isSaved ? 'Saved to Dashboard' : 'Save to Dashboard')}
        </button>
      </div>
    </div>
  );

  const portalTarget = document.getElementById('ai-preview-portal-target');

  return (
    <div className="space-y-5 bg-white dark:bg-[#09090B] rounded-[16px] border border-[#E4E4E7] dark:border-white/[0.08] p-5">
      <div>
        <h3 className="text-sm font-semibold flex items-center gap-2 text-[#09090B] dark:text-[#FAFAFA]">
          <Sparkles className="text-[#52525B] dark:text-[#A1A1AA]" size={16} />
          Prompt-Based Styling
        </h3>
        <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] mt-1">
          Describe a mood or industry theme to style the dot geometry and palette.
        </p>
      </div>

      <div className="space-y-3">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. Minimal dark coffee shop with warm amber tones..."
          className="dark-textarea min-h-[88px]"
        />
        <button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating || !prompt}
          className="btn-primary w-full py-2.5 text-sm"
        >
          {isGenerating ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Applying style...
            </>
          ) : (
            <>
              <Wand2 size={16} />
              Apply Prompt Style
            </>
          )}
        </button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-xs font-semibold text-[#71717A] uppercase tracking-wider">
            Preset Themes
          </h4>
          <button 
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label="View all AI QR Code templates"
            className="text-xs font-medium text-[#09090B] dark:text-[#FAFAFA] hover:text-[#52525B] dark:hover:text-[#A1A1AA] transition-colors px-2.5 py-1 rounded-md bg-[#F4F4F5] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-white/[0.08]"
          >
            View All ({PRESETS.length})
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PRESETS.slice(0, 8).map((preset, idx) => (
            <MiniQRPreview
              key={idx}
              themeName={preset.theme}
              presetName={preset.name}
              onClick={() => handlePresetClick(preset)}
            />
          ))}
        </div>
      </div>

      {portalTarget ? createPortal(previewContent, portalTarget) : previewContent}
      
      <ThemeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        presets={PRESETS} 
        onSelect={handlePresetClick} 
      />
    </div>
  );
}
