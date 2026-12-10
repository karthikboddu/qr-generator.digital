/**
 * Content-type slugs that duplicate a template page. They 301 to the
 * template URL (public/_redirects) so search engines see one page per type.
 */
export const GENERATOR_ALIASES = {
  'wifi-qr-generator': 'wifi-qr-code-generator',
  'whatsapp-qr-generator': 'whatsapp-qr-code-generator',
  'instagram-qr-generator': 'instagram-qr-code-generator',
  'upi-qr-generator': 'upi-qr-code-generator',
  'vcard-qr-generator': 'vcard-qr-code-generator',
  'youtube-qr-generator': 'youtube-qr-code-generator',
  'event-qr-generator': 'event-qr-code-generator',
  'file-qr-generator': 'pdf-qr-code-generator',
  // Overlapping pages merged into one page per keyword (Dec 2026).
  'restaurant-menu-qr-code': 'menu-qr-code-generator',
  'event-ticket-qr-code': 'event-qr-code-generator',
  'payment-qr-code-generator': 'upi-qr-code-generator',
  'digital-business-card-qr': 'vcard-qr-code-generator',
  'social-media-hub-qr': 'social-media-qr-code-generator',
  'social-hub-qr-generator': 'social-media-qr-code-generator',
  'phone-qr-generator': 'phone-qr-code-generator',
};
