import React from 'react';
import { Sparkles, Heart, Zap } from 'lucide-react';
import Seo from '../components/Seo';
import { useNavigate } from 'react-router-dom';

const inspirationItems = [
  { 
    id: 1, 
    title: 'Luxury Restaurant Menu', 
    category: 'Hospitality', 
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop&q=60', 
    likes: 124,
    type: 'menu',
    customization: { foreground: '#4338ca', background: '#ffffff', cornerStyle: 'dot' }
  },
  { 
    id: 2, 
    title: 'Minimalist Instagram Bio', 
    category: 'Social', 
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=60', 
    likes: 89,
    type: 'social-hub',
    customization: { foreground: '#be185d', background: '#fdf2f8', cornerStyle: 'extra-rounded' }
  },
  { 
    id: 3, 
    title: 'Professional Tech vCard', 
    category: 'Business', 
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60', 
    likes: 56,
    type: 'vcard',
    customization: { foreground: '#0f172a', background: '#FAFAFA', cornerStyle: 'square' }
  },
  { 
    id: 4, 
    title: 'Wedding RSVP QR', 
    category: 'Events', 
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=60', 
    likes: 210,
    type: 'event',
    customization: { foreground: '#b45309', background: '#fffbeb', cornerStyle: 'dot' }
  },
  { 
    id: 5, 
    title: 'Industrial Design Portfolio', 
    category: 'Business', 
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&auto=format&fit=crop&q=60', 
    likes: 45,
    type: 'url',
    customization: { foreground: '#1e293b', background: '#ffffff', cornerStyle: 'square' }
  },
  { 
    id: 6, 
    title: 'Neo-Tokyo Nightclub Hub', 
    category: 'Social', 
    image: 'https://images.unsplash.com/photo-1514525253361-bee8a48790c3?w=800&auto=format&fit=crop&q=60', 
    likes: 167,
    type: 'dynamic',
    customization: { foreground: '#7e22ce', background: '#faf5ff', cornerStyle: 'extra-rounded' }
  },
];

function InspirationGallery() {
  const navigate = useNavigate();

  const handleUseTemplate = (item) => {
    const route = item.type === 'url' ? '/' : `/generator/${item.type}-qr-code-generator`;
    navigate(route, { state: { initialCustomization: item.customization } });
  };

  return (
    <>
      <Seo 
        title="QR Code Design Inspiration Gallery"
        description="Browse the world's most beautiful and effective QR code designs. Get inspired for your next restaurant menu, wedding, or marketing campaign."
        path="/inspiration"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [{
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://qr-generator.digital/"
            },{
              "@type": "ListItem",
              "position": 2,
              "name": "Inspiration Gallery",
              "item": "https://qr-generator.digital/inspiration"
            }]
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": inspirationItems.map((t, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "name": t.title,
              "url": "https://qr-generator.digital/inspiration"
            }))
          }
        ]}
      />
      
      <div className="bg-[#FAFAFA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="animate-fadeInUp max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717A] mb-3">
              Inspiration Hub
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              QR Design Gallery
            </h1>
            <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA]">
              Explore curated QR presets from minimalist vCards to hospitality menus and event badges.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inspirationItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] hover:border-[#D4D4D8] dark:hover:border-white/[0.16] rounded-[20px] p-3.5 transition-all"
              >
                <div className="relative rounded-xl overflow-hidden mb-4 aspect-[4/3] bg-[#FAFAFA] dark:bg-[#09090B]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => handleUseTemplate(item)}
                      className="btn-primary text-xs px-4 py-2.5"
                    >
                      <Zap size={14} />
                      Use Preset
                    </button>
                  </div>
                </div>

                <div className="px-2 pb-2">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-[#71717A]">
                      <Heart size={12} />
                      {item.likes}
                    </div>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default InspirationGallery;
