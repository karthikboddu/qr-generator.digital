import {
  Globe,
  Wifi,
  IdCard,
  Utensils,
  IndianRupee,
  Star,
  MessageCircle,
  Instagram,
  CalendarDays,
  Heart,
  FileText,
  Zap,
  Youtube,
  MapPin,
  Mail,
  Share2,
} from 'lucide-react';

/**
 * Use-case tiles on the landing page. Every link points at a real generator
 * route, so this section doubles as internal linking for SEO.
 */
export const USE_CASES = [
  { icon: Globe, title: 'Website URL', description: 'Send people to any page, campaign, or landing page.', to: '/generator/url-qr-generator' },
  { icon: Zap, title: 'Dynamic QR', description: 'Change the destination later and track every scan.', to: '/generator/dynamic-qr-generator' },
  { icon: Utensils, title: 'Restaurant menu', description: 'Link a PDF or online menu from every table.', to: '/generator/menu-qr-code-generator' },
  { icon: Wifi, title: 'Guest Wi-Fi', description: 'Let guests join your network without typing a password.', to: '/generator/wifi-qr-code-generator' },
  { icon: IdCard, title: 'Business card', description: 'Share a vCard that saves straight to contacts.', to: '/generator/vcard-qr-code-generator' },
  { icon: IndianRupee, title: 'UPI payment', description: 'Accept payments at the counter with any UPI app.', to: '/generator/upi-qr-code-generator' },
  { icon: Star, title: 'Google reviews', description: 'Turn happy customers into five-star reviews.', to: '/generator/google-review-qr-code-generator' },
  { icon: MessageCircle, title: 'WhatsApp chat', description: 'Open a chat with a pre-filled message.', to: '/generator/whatsapp-qr-code-generator' },
  { icon: Instagram, title: 'Instagram', description: 'Grow followers from packaging and print.', to: '/generator/instagram-qr-code-generator' },
  { icon: Share2, title: 'Social hub', description: 'One QR code for all of your social profiles.', to: '/generator/social-media-qr-code-generator' },
  { icon: CalendarDays, title: 'Event', description: 'Add an event to the calendar in one scan.', to: '/generator/event-qr-code-generator' },
  { icon: Heart, title: 'Wedding RSVP', description: 'Collect RSVPs from printed invitations.', to: '/wedding-rsvp-qr-code-generator' },
  { icon: FileText, title: 'Resume', description: 'Link your CV or portfolio from a printed page.', to: '/generator/resume-qr-code-generator' },
  { icon: Youtube, title: 'YouTube', description: 'Point viewers to a channel or a single video.', to: '/generator/youtube-qr-code-generator' },
  { icon: MapPin, title: 'Location', description: 'Open directions to your store in Maps.', to: '/generator/map-qr-generator' },
  { icon: Mail, title: 'Email', description: 'Start an email with the address already filled in.', to: '/generator/email-qr-generator' },
];

export const HOME_FAQS = [
  {
    question: 'Is QR Gen really free?',
    answer:
      'Yes. Static QR codes are free for personal and commercial use, with no sign-up, no scan limits, and no watermark. Pro only adds unlimited dynamic QR codes, full scan analytics and bulk generation.',
  },
  {
    question: 'Do static QR codes expire?',
    answer:
      'No. A static QR code stores your content directly in the pattern, so it keeps working for as long as the destination itself exists.',
  },
  {
    question: 'What is the difference between a static and a dynamic QR code?',
    answer:
      'A static code is fixed once it is printed. A dynamic code points to a short link you control, so you can change the destination later and see how many people scanned it, without reprinting.',
  },
  {
    question: 'Will my QR code still scan with a logo in the middle?',
    answer:
      'Yes. Codes are generated with Level H error correction, which tolerates up to 30% of the pattern being covered. The built-in readability check warns you if your colours are too low in contrast.',
  },
  {
    question: 'Which file format should I use for print?',
    answer:
      'Use SVG for anything printed large, like posters, packaging, and signage, because vectors stay sharp at any size. PNG at 1024px or larger works well for documents and screens.',
  },
  {
    question: 'Is my data private?',
    answer:
      'Static QR codes and uploaded logos are processed in your browser and are not sent to our servers. Data is only stored when you sign in and choose to save a code or create a dynamic link.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    title: 'Add your content',
    description: 'Pick a type, such as a link, Wi-Fi network, contact card or payment, and fill in the details.',
  },
  {
    title: 'Make it yours',
    description: 'Choose colours, dot and corner shapes, a frame label and your logo. The preview updates as you go.',
  },
  {
    title: 'Check and export',
    description: 'Make sure it scans, then download SVG, PNG or a print sheet. Save it to your dashboard if you want to track scans.',
  },
];
