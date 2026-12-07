import React, { useState } from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';

const guideContent = {
  url: {
    title: 'When to Use a URL QR Code',
    intro: 'URL QR codes send visitors straight from print to web. They work best on posters, product packaging, menus, flyers, and business cards.',
    useCases: [
      'Send customers to a landing page, store, menu, or campaign URL.',
      'Share onboarding docs, event registration links, or product manuals.',
      'Connect offline marketing materials to measurable digital pages.',
    ],
    tips: [
      'Use a short, clean destination URL when possible.',
      'Test the final link on both Android and iPhone before printing.',
      'Keep strong contrast between foreground and background for faster scans.',
    ],
  },
  wifi: {
    title: 'How Wi-Fi QR Codes Help',
    intro: 'A Wi-Fi QR code lets guests join your network without manually typing a password. Ideal for cafes, offices, clinics, and guest rooms.',
    useCases: [
      'Display guest Wi-Fi access at reception desks and tables.',
      'Reduce support questions from visitors who struggle with passwords.',
      'Create a cleaner check-in experience at events and waiting areas.',
    ],
    tips: [
      'Double-check the SSID, password, and encryption type before downloading.',
      'Use large print placement so the code is easy to scan from standing distance.',
      'Update the printed code if your guest password changes.',
    ],
  },
  upi: {
    title: 'Why UPI QR Codes Matter',
    intro: 'UPI QR codes give small businesses, freelancers, and market stalls fast, low-friction digital payments.',
    useCases: [
      'Accept payments at a shop counter, pop-up stall, or delivery desk.',
      'Share a reusable payment code in invoices and printed bills.',
      'Collect event or class fees with a simple scan-and-pay experience.',
    ],
    tips: [
      'Verify the UPI ID and payee name carefully before publishing.',
      'Avoid over-styling payment QR codes if they will be printed in small sizes.',
      'Print one laminated version for the counter and keep a digital backup.',
    ],
  },
  vcard: {
    title: 'Why Use a vCard QR Code',
    intro: 'vCard QR codes act like digital business cards, helping people save your contact details instantly without spelling mistakes.',
    useCases: [
      'Add your contact card to conference badges or brochures.',
      'Share staff details on store counters, packaging, or welcome kits.',
      'Replace printed business cards with a reusable digital contact card.',
    ],
    tips: [
      'Include only the details you really want shared publicly.',
      'Test saving the contact on multiple phone brands before rollout.',
      'Keep the code large enough if you add a logo in the middle.',
    ],
  },
  event: {
    title: 'Event QR Codes for Better Attendance',
    intro: 'Event QR codes help attendees save dates directly to their calendar without manual entry.',
    useCases: [
      'Add event details to posters, invites, and booth signage.',
      'Help guests save the schedule directly to their calendar.',
      'Reduce missed events by making the invite easier to act on.',
    ],
    tips: [
      'Check start and end times carefully, including timezone assumptions.',
      'Add a clear title so the saved calendar entry is easy to recognize.',
      'Test the exported event on calendar apps your audience commonly uses.',
    ],
  },
};

function InfoSection({ activeTab = 'url', currentQrTypeName = 'QR code' }) {
  const [openFaq, setOpenFaq] = useState(null);
  const activeGuide = guideContent[activeTab] || {
    title: `Best Uses for ${currentQrTypeName} QR Codes`,
    intro: `${currentQrTypeName} QR codes reduce friction between offline discovery and digital action.`,
    useCases: [
      `Use ${currentQrTypeName} QR codes on print materials, packaging, signage, or support docs.`,
      `Help customers move from an offline touchpoint to the exact action you want them to take.`,
      `Create a cleaner sharing experience than asking people to type manually.`,
    ],
    tips: [
      'Use strong visual contrast and enough quiet zone around the code.',
      'Test your final design on more than one device before publishing.',
      'Keep the destination clear so people know what will happen after scanning.',
    ],
  };

  const faqs = [
    {
      question: 'Are the QR codes generated here free to use?',
      answer: 'Yes, static QR codes generated on this platform are completely free for personal and commercial use.',
    },
    {
      question: 'Can I embed my own logo in the QR code?',
      answer: 'Yes. Upload your logo inside the customization panel and it is embedded using Level-H error correction so the code stays scannable.',
    },
    {
      question: 'Is my data private?',
      answer: 'Static QR code generation runs locally inside your browser. Content is never sent to our servers unless you explicitly save a dynamic QR.',
    },
    {
      question: 'Do static QR codes expire?',
      answer: 'No. Static QR codes encode the data directly and never expire as long as the destination URL remains active.',
    },
  ];

  return (
    <div className="space-y-12">
      <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 sm:p-10 shadow-card">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#09090B] dark:text-[#FAFAFA] text-center">
            {activeGuide.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] text-center leading-relaxed">
            {activeGuide.intro}
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[16px] p-6">
              <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] uppercase tracking-wider mb-4">
                Common Use Cases
              </h3>
              <ul className="space-y-3">
                {activeGuide.useCases.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                    <CheckCircle2 size={15} className="text-[#09090B] dark:text-[#FAFAFA] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[16px] p-6">
              <h3 className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] uppercase tracking-wider mb-4">
                Best Practices
              </h3>
              <ul className="space-y-3">
                {activeGuide.tips.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                    <CheckCircle2 size={15} className="text-[#059669] dark:text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#09090B] dark:text-[#FAFAFA] text-center mb-6">
          Frequently Asked Questions
        </h3>
        <div className="space-y-2.5">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[14px] overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-[#09090B] dark:text-[#FAFAFA] hover:bg-[#F4F4F5]/60 dark:hover:bg-white/[0.02]"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={16}
                  className={`text-[#71717A] dark:text-[#A1A1AA] transition-transform duration-150 ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === index && (
                <div className="px-5 pb-4 pt-1 border-t border-[#E4E4E7] dark:border-white/[0.06] text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default InfoSection;
