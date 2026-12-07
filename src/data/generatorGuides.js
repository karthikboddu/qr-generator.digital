/**
 * Long-form guides for the highest-traffic generator pages. Each guide is
 * unique copy (not a template with the type name swapped in), which is what
 * lets these pages rank on their own. Keyed by studio tab id.
 *
 * To add a guide: copy one entry, keep the same shape, write genuinely
 * type-specific content. Pages without a guide fall back to InfoSection.
 */
export const GENERATOR_GUIDES = {
  wifi: {
    title: 'How to create a Wi-Fi QR code',
    intro: [
      'A Wi-Fi QR code stores your network name, password and security type. When a guest scans it with their phone camera, the phone offers to join the network. Nobody has to read out or type a long password.',
      'Modern iPhones and Android phones can read Wi-Fi codes straight from the camera app, with no extra app needed.',
    ],
    steps: [
      'Choose Wi-Fi as the QR type.',
      'Enter your network name (SSID) exactly as it appears in your phone’s Wi-Fi list. It is case-sensitive.',
      'Enter the password and choose the security type. Most home and business routers use WPA/WPA2.',
      'Style the code, then scan it with your own phone to check that it joins before you print.',
    ],
    useCases: [
      'Café, restaurant and hotel guest networks',
      'Office reception and meeting rooms',
      'Airbnb and holiday rental welcome books',
      'Clinics, salons and waiting areas',
    ],
    tips: [
      'Put the network name in text next to the code, so people know it is the right one.',
      'Use a separate guest network rather than sharing your main business network.',
      'If you change the password, the printed code stops working, so reprint it straight away.',
      'Print at least 3 cm wide for codes read from a table, and larger for wall signs.',
    ],
    mistakes: [
      'Picking the wrong security type. The code generates, but phones fail to connect.',
      'Adding a space at the end of the network name or password.',
      'Choosing light colours that look nice but scan slowly in dim rooms.',
    ],
    faqs: [
      {
        question: 'Do guests need an app to scan a Wi-Fi QR code?',
        answer: 'No. The built-in camera on recent iPhones and Android phones recognises Wi-Fi QR codes and offers to join the network.',
      },
      {
        question: 'Is it safe to put my Wi-Fi password in a QR code?',
        answer:
          'Anyone who scans the code can join, just as if they had the password. That is fine for a guest network. Don’t display a code for a network that gives access to private devices or files.',
      },
      {
        question: 'Can I use a Wi-Fi QR code for a hidden network?',
        answer: 'Yes, but some phones handle hidden networks less reliably. A visible guest network gives the smoothest experience.',
      },
    ],
  },

  upi: {
    title: 'How to create a UPI payment QR code',
    intro: [
      'A UPI QR code lets customers pay you from any UPI app, such as Google Pay, PhonePe, Paytm or BHIM, by scanning and confirming. The code contains your UPI ID (VPA), your name and, optionally, a fixed amount.',
      'Codes created here are standard UPI payment links. Money goes straight to the bank account linked to your UPI ID. QR Gen never handles the payment.',
    ],
    steps: [
      'Choose UPI as the QR type.',
      'Enter your UPI ID, for example yourname@okhdfcbank, exactly as your UPI app shows it.',
      'Enter the payee name customers should see when they scan.',
      'Leave the amount empty for a reusable counter code, or set an amount for a specific bill.',
      'Scan it with a UPI app and check the payee name, without completing a payment, before you print.',
    ],
    useCases: [
      'Shop counters, market stalls and food trucks',
      'Printed invoices and bills',
      'Tuition, class and event fees',
      'Delivery and home-service payments',
    ],
    tips: [
      'Print your name or shop name under the code, so customers can match it with the payee name their app shows.',
      'Laminate counter codes. Scratched or creased codes scan poorly.',
      'Use a reusable code without an amount for the counter, and codes with amounts on invoices.',
      'Keep the code in your own view, and replace it immediately if it looks tampered with.',
    ],
    mistakes: [
      'A typo in the UPI ID, which sends payment requests to the wrong account or fails.',
      'Putting your logo over too much of a small code. Keep logos small on payment codes.',
      'Using a dynamic or short-link code for payments. UPI apps expect the standard upi:// format.',
    ],
    faqs: [
      {
        question: 'Is there a fee for using this UPI QR code?',
        answer: 'QR Gen charges nothing to create or use the code. Any fees depend on your bank and account type, not on the QR code.',
      },
      {
        question: 'Can I set a fixed amount?',
        answer: 'Yes. Add an amount and the customer’s UPI app opens with it pre-filled. Leave it blank to let the customer enter the amount.',
      },
      {
        question: 'Which apps can scan it?',
        answer: 'Any UPI app, including Google Pay, PhonePe, Paytm, BHIM and most banking apps, can read standard UPI QR codes.',
      },
    ],
  },

  vcard: {
    title: 'How to create a vCard (contact) QR code',
    intro: [
      'A vCard QR code holds your contact details. When someone scans it, their phone offers to save you as a new contact, with your name, number and email already filled in.',
      'It is the fastest way to swap details at events, and it works offline because everything is stored in the code itself.',
    ],
    steps: [
      'Choose vCard as the QR type.',
      'Enter your full name, phone number in international format (e.g. +91…), and email.',
      'Keep the details to what people actually need. Every extra field makes the code denser.',
      'Scan it and tap “Add contact” on your phone to check every field before printing.',
    ],
    useCases: [
      'The back of business cards',
      'Conference badges and booth signage',
      'Email signatures and slide decks',
      'Real estate signs and property flyers',
    ],
    tips: [
      'Use international number format so the number works from any country.',
      'Print at least 2.5 cm wide on business cards. vCard codes hold more data than a link.',
      'If your details change often, link to an online profile with a dynamic QR code instead.',
    ],
    mistakes: [
      'Adding a long address and notes, which makes the code too dense to scan from a small card.',
      'Leaving out the country code on phone numbers.',
      'Not testing on both iPhone and Android, which display fields slightly differently.',
    ],
    faqs: [
      {
        question: 'What happens when someone scans a vCard QR code?',
        answer: 'Their phone shows a contact card with your details and an option to save it, with no typing needed.',
      },
      {
        question: 'Can I update my details after printing?',
        answer: 'Not with a static vCard, because the details are stored in the code. Use a dynamic QR code that links to an online profile if you expect changes.',
      },
    ],
  },

  menu: {
    title: 'How to create a QR code for your restaurant menu',
    intro: [
      'A menu QR code links guests to your menu as a PDF or web page. They see it on their own phone, in their own language settings and zoom level, and you avoid reprinting paper menus.',
      'Upload a PDF or paste a link to a menu that is already online.',
    ],
    steps: [
      'Choose PDF Menu as the QR type.',
      'Upload your menu PDF or paste the link to your online menu.',
      'Add your restaurant’s colours and logo, and a frame label such as “Scan for menu”.',
      'Download the print sheet for table tents, or SVG for professional printing.',
    ],
    useCases: [
      'Table tents and stickers',
      'Window and door signage for passers-by',
      'Takeaway bags and delivery inserts',
      'Hotel room-service cards',
    ],
    tips: [
      'Use a dynamic QR code so you can swap seasonal menus and prices without reprinting.',
      'Keep the PDF small, ideally under 5 MB, so it opens quickly on mobile data.',
      'Design the PDF for phones: large text, one column, prices next to dishes.',
      'Keep a few printed menus for guests who prefer paper.',
    ],
    mistakes: [
      'Linking to a file in personal cloud storage that later gets moved or made private.',
      'Printing codes too small for table distance. Aim for 3 cm or larger.',
      'Placing codes where they get wet, stained or folded.',
    ],
    faqs: [
      {
        question: 'Can I change my menu without reprinting the QR code?',
        answer: 'Yes, if you use a dynamic QR code. The printed code stays the same and you update where it points from your dashboard.',
      },
      {
        question: 'PDF or web page: which is better?',
        answer: 'A mobile-friendly web page is easiest to read on phones. A well-designed PDF works well too and is quicker to set up.',
      },
    ],
  },

  'google-review': {
    title: 'How to create a Google review QR code',
    intro: [
      'A Google review QR code takes customers straight to the “write a review” box for your business, instead of making them search for you and find the right button.',
      'Removing those steps is the simplest way to turn happy customers into reviews.',
    ],
    steps: [
      'Open your Google Business Profile and find the option to ask for reviews. Copy the review link it gives you.',
      'Choose Google Review as the QR type and paste the link.',
      'Add a clear label such as “Enjoyed your visit? Leave us a review”.',
      'Scan it to make sure it opens your review form, then print.',
    ],
    useCases: [
      'The bill folder or receipt',
      'Counter and checkout displays',
      'Thank-you cards in deliveries',
      'Follow-up emails and invoices',
    ],
    tips: [
      'Ask at the right moment, after a good experience, and place the code where people wait.',
      'Keep the request short and friendly. One sentence is enough.',
      'Reply to reviews you receive. It encourages more people to leave one.',
    ],
    mistakes: [
      'Offering discounts or gifts in exchange for reviews, which goes against Google’s review policies.',
      'Linking to your Maps listing instead of the review form, which adds extra taps.',
      'Asking only happy customers to review. Google’s policies discourage selectively asking for positive reviews.',
    ],
    faqs: [
      {
        question: 'Where do I find my Google review link?',
        answer: 'In your Google Business Profile, look for the option to ask for or get more reviews. It gives you a short link you can paste here.',
      },
      {
        question: 'Can I track how many people scanned the review code?',
        answer: 'Yes. Create it as a dynamic QR code and the dashboard shows scan counts over time.',
      },
    ],
  },

  whatsapp: {
    title: 'How to create a WhatsApp QR code',
    intro: [
      'A WhatsApp QR code opens a chat with your number, with an optional message already typed. Customers can ask a question or place an order without saving your number first.',
      'It uses WhatsApp’s official click-to-chat link format, so it works with both WhatsApp and WhatsApp Business.',
    ],
    steps: [
      'Choose WhatsApp as the QR type.',
      'Enter your number with country code and no spaces, plus sign or leading zeros, e.g. 919876543210.',
      'Optionally add a pre-filled message, such as “Hi, I’d like to place an order”.',
      'Scan it to check the chat opens with the right number, then download.',
    ],
    useCases: [
      'Order-by-chat for shops and home businesses',
      'Customer support on packaging and receipts',
      'Property, car and classified ad listings',
      'Event and class enquiries',
    ],
    tips: [
      'Use a WhatsApp Business number so you can set up quick replies and away messages.',
      'Make the pre-filled message identify where the scan came from, e.g. “Hi, I saw your flyer”.',
      'Tell people what they will get: “Chat with us on WhatsApp for prices”.',
    ],
    mistakes: [
      'Leaving a leading 0 or + in the number, which opens an invalid chat.',
      'Using a personal number you don’t want shared widely.',
      'Writing a long pre-filled message. Shorter keeps the code easy to scan.',
    ],
    faqs: [
      {
        question: 'Does the person need to save my number first?',
        answer: 'No. Scanning opens a chat with you directly in WhatsApp.',
      },
      {
        question: 'Does it work with WhatsApp Business?',
        answer: 'Yes. Click-to-chat links work with both WhatsApp and WhatsApp Business numbers.',
      },
    ],
  },
};
