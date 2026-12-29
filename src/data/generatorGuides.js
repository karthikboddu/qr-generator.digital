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
    related: { to: '/blog/how-to-create-a-upi-qr-code-for-your-shop', title: 'How to create a UPI QR code for your shop' },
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

  youtube: {
    title: 'How to create a YouTube QR code',
    intro: [
      'A YouTube QR code opens a channel, a video or a playlist in the YouTube app when someone scans it. It is the easiest way to move people from a poster, a product box or a slide to your videos.',
      'The code stores a normal YouTube link, so it keeps working as long as the video or channel is public or unlisted.',
    ],
    steps: [
      'Open the video, channel or playlist on YouTube and tap Share, then Copy link.',
      'Choose YouTube as the QR type and paste the link.',
      'To start a video at a certain moment, add ?t=90 (seconds) to the end of a youtu.be link.',
      'Optional: open Logo Embedding and upload your channel avatar or a play-button icon, so people can see it is a YouTube link before they scan.',
      'Scan the code with your phone to check it opens the right video, then download it.',
    ],
    useCases: [
      'Product packaging that links to a setup or recipe video',
      'Posters and flyers for a new channel or trailer',
      'Classroom handouts and slides that link to a lesson',
      'Restaurant tables that link to a behind-the-scenes video',
    ],
    tips: [
      'Use the short youtu.be link from the Share button. A shorter link makes a simpler code that scans faster.',
      'For a channel, link to your @handle (youtube.com/@yourname), which is easier to read than a channel ID.',
      'To ask for subscribers, add ?sub_confirmation=1 to your channel link. YouTube then opens the subscribe prompt.',
      'Say what people will see next to the code, for example “Watch the 2-minute setup video”.',
    ],
    mistakes: [
      'Linking to a private video. Only public and unlisted videos open for other people.',
      'Copying the link from a search results page instead of the Share button, which adds tracking text.',
      'Printing a code for a video you might replace. Use a dynamic QR code if the video could change.',
    ],
    faqs: [
      {
        question: 'Does the QR code open the YouTube app?',
        answer: 'Yes. On phones with the YouTube app installed, the link opens in the app. Otherwise it opens in the browser.',
      },
      {
        question: 'Can I change the video after printing?',
        answer: 'Not with a static code, because the link is stored in the code itself. A dynamic QR code lets you change the video at any time without reprinting.',
      },
      {
        question: 'How do I make a QR code for my YouTube channel instead of one video?',
        answer: 'Paste your channel link, for example youtube.com/@yourname, instead of a video link. The code then opens your channel page, where people can subscribe and browse all your videos. Add ?sub_confirmation=1 to the link to show the subscribe prompt straight away.',
      },
      {
        question: 'Can I put a logo in the middle of a YouTube QR code?',
        answer: 'Yes. Upload your channel avatar or a play-button icon under Logo Embedding. Keep the logo to about a fifth of the code’s width so the code still scans, and test it with your phone before printing.',
      },
    ],
  },

  event: {
    title: 'How to create an event QR code',
    intro: [
      'An event QR code holds the event name, date, time and place. When someone scans it, their phone offers to add the event to their calendar, so nobody has to type the details or forget the time.',
      'Everything is stored in the code itself, so it works without an internet connection and without a website.',
    ],
    steps: [
      'Choose Event as the QR type.',
      'Enter the event title, then the start and end date and time.',
      'Add the location, and a short description such as the dress code or what to bring.',
      'Scan it and add the event to your own calendar to check the date and time, then print.',
    ],
    useCases: [
      'Posters for workshops, meetups and concerts',
      'Wedding and party invitations',
      'School and college notice boards',
      'Webinar and conference promotions',
    ],
    tips: [
      'Keep the description short. Every extra word makes the code denser and harder to scan.',
      'Put the date in text next to the code too, so people can read it at a glance.',
      'For a ticket or sign-up page, use a URL QR code to that page instead and mention the date in the design.',
    ],
    mistakes: [
      'Setting the end time before the start time, which some calendars reject.',
      'Writing a long programme in the description instead of linking to a page.',
      'Not testing on both iPhone and Android before printing invitations.',
    ],
    faqs: [
      {
        question: 'Which phones can add the event straight to the calendar?',
        answer: 'iPhones recognise event codes in the Camera app. Most Android phones do so through Google Lens or the camera’s QR scanner, depending on the model.',
      },
      {
        question: 'Can I change the event details after printing?',
        answer: 'No. The details are stored in the code. If the plans may change, use a dynamic QR code that links to an event page you can edit.',
      },
    ],
  },

  file: {
    title: 'How to create a PDF QR code',
    intro: [
      'A PDF QR code opens a document, such as a brochure, a price list, a manual or a certificate, when someone scans it. The code stores a link to the file, so people get the full document on their phone in one scan.',
      'You can upload a PDF here (up to 5 MB) or paste a link to a file you already host.',
    ],
    steps: [
      'Choose PDF as the QR type.',
      'Upload your PDF, or paste a link from your website, Google Drive or Dropbox.',
      'If you use Google Drive or Dropbox, set sharing to “Anyone with the link can view”.',
      'Scan the code on a phone with mobile data (not your office Wi-Fi) to check the file opens for everyone.',
    ],
    useCases: [
      'Product manuals and warranty cards',
      'Brochures and price lists at trade shows',
      'Property details on estate agent boards',
      'Course notes and handouts in classrooms',
    ],
    tips: [
      'Compress large PDFs before uploading. Smaller files open faster on mobile data.',
      'Use a clear file name, because some phones show it when the file opens.',
      'Put a short label by the code, for example “Scan for the full price list (PDF)”.',
    ],
    mistakes: [
      'Linking to a file that only you can open, such as a private Drive file.',
      'Printing a code for a document you update every month. Use a dynamic QR code so you can swap the file.',
      'Using a PDF for something people need to read quickly on a phone, where a web page is easier.',
    ],
    faqs: [
      {
        question: 'Does the person scanning need an app to open the PDF?',
        answer: 'No. Phones open PDFs in the browser or their built-in viewer.',
      },
      {
        question: 'Can I replace the PDF after printing the code?',
        answer: 'With a static code, only if you replace the file at the same link. A dynamic QR code lets you point the printed code at a new file at any time.',
      },
    ],
  },

  'app-store': {
    title: 'How to create an app download QR code',
    intro: [
      'An app download QR code takes people straight to your app’s page in the Apple App Store or Google Play, where they can install it with one tap.',
      'It is the quickest way to turn a poster, a receipt or a shop window into app installs.',
    ],
    steps: [
      'Open your app’s listing and copy its link. App Store links look like apps.apple.com/app/id…; Google Play links look like play.google.com/store/apps/details?id=….',
      'Choose App download as the QR type and paste the link.',
      'If your app is on both stores, link to a page on your website that shows both store badges, or print two labelled codes.',
      'Scan the code on an iPhone and an Android phone to check what each person sees.',
    ],
    useCases: [
      'Shop counters and receipts for loyalty apps',
      'Restaurant tables for ordering apps',
      'Product boxes for companion apps',
      'Event signage for event apps',
    ],
    tips: [
      'Write the benefit next to the code, for example “Get 10% off your first order in the app”.',
      'Use the official “Download on the App Store” and “Get it on Google Play” badges next to the code, following each store’s badge guidelines.',
      'Remove tracking text from copied links so the code stays simple.',
    ],
    mistakes: [
      'Sending iPhone users to a Google Play link, or Android users to an App Store link, without saying which store the code is for.',
      'Linking to a store search page instead of your app’s own page.',
      'Printing the code before your app listing is live.',
    ],
    faqs: [
      {
        question: 'Can one QR code send iPhone users to the App Store and Android users to Google Play?',
        answer: 'A single static code holds one link. Link it to a page on your site that shows both store badges, or print one code for each store.',
      },
      {
        question: 'Do people need a QR scanner app?',
        answer: 'No. The built-in camera on recent iPhones and Android phones reads QR codes.',
      },
    ],
  },

  phone: {
    title: 'How to create a phone number QR code',
    intro: [
      'A phone number QR code opens the dialler with your number already entered. The person scanning only has to tap Call, so there is no misdialling and no typing.',
      'The number is stored in the code itself (as a tel: link), so it works offline and never expires.',
    ],
    steps: [
      'Choose Phone as the QR type.',
      'Enter the number with its country code, for example +91 98765 43210 or +44 20 7946 0000.',
      'Add your logo or colours if you like, keeping the code dark on a light background.',
      'Scan it with your own phone: the dialler should open with the full number, then download.',
    ],
    useCases: [
      'Shop windows and shutters, so people can call when you are closed',
      'Vehicle signage for taxis, movers and tradespeople',
      'Property boards and “for sale” signs',
      'Service stickers on appliances, for repairs and refills',
    ],
    tips: [
      'Always include the country code. Without it, scans from another country or a roaming phone can dial the wrong number.',
      'Print the number in text next to the code too, for people who prefer to type it.',
      'If you mostly chat with customers, a WhatsApp QR code may suit them better than a call.',
      'Use a business number you are happy to have shared widely.',
    ],
    mistakes: [
      'Leaving out the country code.',
      'Adding extensions or words to the number, which some phones cannot dial.',
      'Printing the code too small on vehicle or shop signage. People scan from a distance, so size it up.',
    ],
    faqs: [
      {
        question: 'Does scanning the code call me straight away?',
        answer: 'No. Phones open the dialler with your number filled in, and the person taps Call. Nobody can be called by accident.',
      },
      {
        question: 'Can I change the number later?',
        answer: 'Not with a static code, because the number is stored in the code. If your number might change, use a dynamic QR code instead.',
      },
    ],
  },

  'social-hub': {
    title: 'How to create a social media QR code',
    intro: [
      'A social media QR code opens one page with all your profiles on it: Instagram, WhatsApp, YouTube, LinkedIn, Facebook, X and your website. One scan, and people choose where to follow you.',
      'The page is hosted for you and you can edit it at any time, so you can add a new profile without reprinting the code.',
    ],
    steps: [
      'Choose Social Hub as the QR type and sign in, so you can edit the page later.',
      'Add your name, a short bio and your profile photo or logo.',
      'Add the profiles and links you want, in the order you want them shown.',
      'Create the code, scan it to check the page, then download it as PNG or SVG.',
    ],
    useCases: [
      'Shop counters and packaging: “Follow us for offers”',
      'Business cards and email signatures',
      'Creators’ merch, posters and event stands',
      'Restaurants and cafés, next to the menu QR code',
    ],
    tips: [
      'Put the profile you care about most at the top. Most people tap the first link.',
      'Keep the bio to one line that says what people get by following you.',
      'Use the same handle everywhere if you can, so people recognise you on each app.',
      'Check your links every few months and remove any accounts you no longer post on.',
    ],
    mistakes: [
      'Linking to profiles that are private or empty.',
      'Adding every network you have ever joined. Five strong links beat twelve weak ones.',
      'Printing the code without a reason to scan, such as “Scan to follow us and get 10% off”.',
    ],
    faqs: [
      {
        question: 'Can I change the links after printing the code?',
        answer: 'Yes. The code points to your page, and you can edit the page from your dashboard at any time.',
      },
      {
        question: 'Do people need to install anything?',
        answer: 'No. The page opens in the phone’s browser, and each link opens the right app if it is installed.',
      },
    ],
  },

  'buy-now-qr-code-generator': {
    title: 'How to create a “buy now” QR code',
    intro: [
      'A buy now QR code takes shoppers straight from a poster, a package or a shop window to the page where they can pay. Fewer steps means fewer people giving up before they buy.',
      'It works with any checkout or product link: Shopify, WooCommerce, Amazon, Razorpay and Stripe payment links, Instamojo, or your own site.',
    ],
    steps: [
      'Create the link that should open: a product page, a cart link with the item already added, or a payment link.',
      'Paste the link here. Add UTM tags with our UTM builder if you want to see these sales in your analytics.',
      'Add your logo and a short call to action under the code, such as “Scan to buy”.',
      'Scan the code on mobile data and go as far as the payment step, to check the whole journey works.',
    ],
    useCases: [
      'Product packaging, for reorders and refills',
      'Posters and catalogues with a code next to each product',
      'Shop windows, so people can buy when you are closed',
      'Pop-up stalls and exhibitions without a card machine',
    ],
    tips: [
      'Link to a mobile-friendly page. Most scans happen on phones.',
      'Use a cart or payment link with the product already selected, to save shoppers a step.',
      'If prices or products change often, use a dynamic QR code so you can update the link without reprinting.',
      'Show the price next to the code. People are more likely to scan when they know what to expect.',
    ],
    mistakes: [
      'Linking to your home page instead of the product.',
      'Using a payment link that expires, such as a one-time link.',
      'Printing the code without testing the full checkout on a phone.',
    ],
    faqs: [
      {
        question: 'Does the QR code take the payment?',
        answer: 'No. The code opens your checkout or payment page, and the payment happens there, through your store or payment provider.',
      },
      {
        question: 'Can I track how many people scanned it?',
        answer: 'Yes, with a dynamic QR code you can see scans over time. Adding UTM tags to the link also shows these visits and sales in Google Analytics.',
      },
    ],
  },

  dynamic: {
    related: { to: '/blog/how-to-track-qr-scans', title: 'How to track QR code scans, and how to read the numbers' },
    title: 'How to create a dynamic QR code',
    intro: [
      'A dynamic QR code points to a short link that we host, which then sends people to your destination. Because the code itself never changes, you can change where it goes at any time, even after it is printed on 10,000 flyers.',
      'Dynamic codes also count scans, so you can see whether a poster, a menu or a campaign is actually being used.',
    ],
    steps: [
      'Sign in (free), then choose Dynamic QR as the type.',
      'Give the code a name you will recognise later, such as “Diwali flyer” or “Table menu”.',
      'Paste the destination link and create the code. Download it as PNG or SVG.',
      'To change the destination later, open your dashboard, edit the link and save. The printed code now opens the new page.',
    ],
    useCases: [
      'Restaurant menus that change with the season',
      'Flyers and posters for campaigns that end or move',
      'Product packaging that links to manuals, offers or reorder pages',
      'Event signage where the schedule or venue might change',
    ],
    tips: [
      'Use dynamic codes for anything printed in bulk or expensive to reprint. Use static codes for things that never change, like your Wi-Fi.',
      'Name each code clearly. When you have twenty, names are how you find the right one.',
      'Check scan counts after a week. A code nobody scans usually needs a bigger size, a better spot or a clearer call to action.',
      'Short dynamic links make simpler, less dense codes that scan faster than codes holding a long URL.',
    ],
    mistakes: [
      'Using a “free trial” dynamic code from another service. Some switch codes off when the trial ends; ours have no trial.',
      'Deleting a dynamic code that is still in print. The printed code stops working.',
      'Forgetting to update the destination when a page moves, so scans land on a broken link.',
    ],
    faqs: [
      {
        question: 'How many dynamic codes are free?',
        answer: 'The Free plan includes 5 dynamic codes that stay active with no time limit. Pro gives unlimited dynamic codes plus full scan analytics, password protection and smart routing.',
      },
      {
        question: 'What is the difference between a static and a dynamic QR code?',
        answer: 'A static code stores your link inside the pattern, so it can never be changed but never stops working. A dynamic code stores a short link you can redirect at any time and track, as long as the code stays active in your account.',
      },
      {
        question: 'Will my dynamic code keep working if I stop paying for Pro?',
        answer: 'Your 5 oldest dynamic codes keep working on the Free plan. Newer ones pause until you upgrade again; nothing is deleted.',
      },
    ],
  },

  facebook: {
    title: 'How to create a Facebook QR code',
    intro: [
      'A Facebook QR code opens your Facebook page, profile, group or event in the Facebook app when someone scans it. It is the quickest way to get likes, follows and event replies from printed material or a shop counter.',
      'The code stores your Facebook link, so it works for as long as the page exists.',
    ],
    steps: [
      'Open the page, profile, group or event on Facebook and copy its link. On the app, tap Share, then Copy link.',
      'Choose Facebook as the QR type and paste the link.',
      'Add the Facebook logo or your own logo in the middle, and pick colours that match your brand.',
      'Scan the code with your phone to check it opens the right page, then download PNG for screens or SVG for print.',
    ],
    useCases: [
      'Shop counters and receipts: “Like us on Facebook for offers”',
      'Event posters linking to the Facebook event, so people can tap Going',
      'Community notice boards linking to a Facebook group',
      'Business cards and flyers for local businesses',
    ],
    tips: [
      'Set a username for your page (facebook.com/yourname). It is shorter than the numeric link and makes a simpler code.',
      'Link to the exact thing you want people to do: the event for RSVPs, the group to join, the page to follow.',
      'Write the action next to the code, such as “Scan to follow us on Facebook”.',
      'If you want people to choose between Facebook, Instagram and WhatsApp, use a social media QR code instead.',
    ],
    mistakes: [
      'Copying a link from your own logged-in view that includes tracking or share parameters. Use the plain page link.',
      'Linking to a private group or a profile with restricted visibility, which other people can’t see.',
      'Putting the code on a busy background or making it too small to scan from a counter.',
    ],
    faqs: [
      {
        question: 'Does the code open the Facebook app?',
        answer: 'Yes. On phones with Facebook installed, the link opens in the app. Otherwise it opens Facebook in the browser.',
      },
      {
        question: 'Can I use the Facebook logo in the middle?',
        answer: 'Yes, you can add a logo in the centre. Keep it to about a fifth of the code’s width so it still scans reliably, and follow Meta’s brand guidelines if you print the logo elsewhere.',
      },
    ],
  },

  'bank-account': {
    title: 'How to create a bank account QR code',
    intro: [
      'A bank account QR code holds your account holder name, account number, IFSC and bank name. When someone scans it, their phone shows the details as text they can copy into their banking app, so there are no typing mistakes in long account numbers.',
      'It does not move money by itself. To let customers pay straight away by scanning, use a UPI QR code, which every UPI app can pay.',
    ],
    steps: [
      'Choose Bank account as the QR type.',
      'Enter the account holder name, account number, IFSC code and bank name exactly as your bank shows them.',
      'Download the code, and print the same details in text beside it.',
      'Scan it with your phone to check every digit before you share or print it.',
    ],
    useCases: [
      'Invoices and quotes, for clients who pay by NEFT, RTGS or IMPS',
      'Fee notices for schools, coaching classes and societies',
      'Wholesale and B2B payments that are too large for UPI limits',
      'Donation boxes and notices for temples, NGOs and trusts',
    ],
    tips: [
      'For everyday customer payments, a UPI QR code is faster: people scan and pay in one step.',
      'Use a current or business account, not a personal savings account, if you are a business.',
      'Double-check the IFSC: one wrong character sends the transfer to the wrong branch, or it fails.',
      'Ask customers to share the payment reference so you can match the transfer to their invoice.',
    ],
    mistakes: [
      'Expecting the code to open a payment screen. Bank details only show as text; UPI codes open a payment.',
      'Printing the account number with a typo. Always scan and check before printing.',
      'Sharing more than needed. The QR code should hold only what a payer needs: name, account number, IFSC and bank.',
    ],
    faqs: [
      {
        question: 'Can I create a QR code for my bank account?',
        answer: 'Yes, for free. Choose Bank account as the QR type, enter the account holder name, account number, IFSC and bank name, then download the code as PNG or SVG. Anyone who scans it sees the details and can copy them into their banking app.',
      },
      {
        question: 'How do I get a QR code that people can pay with?',
        answer: 'Create a UPI QR code with your UPI ID. Customers scan it with Google Pay, PhonePe, Paytm, BHIM or their bank’s app and pay straight into your linked bank account.',
      },
      {
        question: 'Is it safe to share my account number in a QR code?',
        answer: 'Sharing an account number and IFSC lets people send you money; it does not let them withdraw it. Never put your PIN, password, card number or OTP in a QR code, and never share them with anyone.',
      },
    ],
  },

  menu: {
    related: { to: '/blog/how-restaurants-use-qr-menus', title: 'QR code menus for restaurants: setup, printing and price changes' },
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
    related: { to: '/blog/how-to-use-qr-codes-for-your-business', title: 'How to use QR codes for your business' },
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
