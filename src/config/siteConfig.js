// ⭐ THE ONLY FILE YOU NEED TO EDIT ⭐
// Every editable value on the site lives here and nowhere else.

const siteConfig = {
  SITE_URL: 'https://www.thelostpattern.co.za',

  BOOK_TITLE: 'The Lost Pattern',
  BOOK_SUBTITLE: 'A Journey Back to Divine Alignment',
  BOOK_PRICE: 350,
  CURRENCY: 'ZAR',

  BOOK_DESCRIPTION:
    'A transformative journey into identity, purpose, biblical insight and divine alignment — written for anyone who has ever felt the road they are on no longer fits.',

  AUTHOR_NAME: 'Thato Sempe',
  AUTHOR_INITIALS: 'TS',
  // Placeholder bio — replace with Thato's real biography before launch.
  AUTHOR_BIO:
    'Thato Sempe writes about identity, purpose and the quiet patterns that shape a life. The Lost Pattern is an invitation to look again at the road you are on, and to trace the way back to divine alignment.',
  // Set to '/author-photo.jpg' once you add a photo to public/.
  AUTHOR_PHOTO: null,

  // South African 066 262 7937 in international format (no +, spaces or dashes).
  WHATSAPP_NUMBER: '27662627937',
  AUTHOR_EMAIL: 'divineorderpublication@gmail.com',

  BANKING_DETAILS: {
    ACCOUNT_HOLDER: 'THATO SEMPE',
    BANK_NAME: 'BANK NAME HERE',
    ACCOUNT_NUMBER: 'ACCOUNT NUMBER HERE',
    ACCOUNT_TYPE: 'ACCOUNT TYPE HERE',
    BRANCH_CODE: 'BRANCH CODE HERE',
  },

  EMAILJS: {
    SERVICE_ID: 'YOUR_EMAILJS_SERVICE_ID',
    TEMPLATE_ID: 'YOUR_EMAILJS_TEMPLATE_ID',
    PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY',
  },

  // Themes the book walks through — shown in the "What's inside" section.
  THEMES: [
    {
      title: 'Identity',
      text: 'Who you are before what you do — and why the two so often drift apart.',
    },
    {
      title: 'Purpose',
      text: 'The difference between a plan you made and a calling you were made for.',
    },
    {
      title: 'The Pattern',
      text: 'The recurring loops that keep pulling you back to the same crossroads.',
    },
    {
      title: 'Biblical Insight',
      text: 'Scripture as a lens for reading the story your life is already telling.',
    },
    {
      title: 'Divine Alignment',
      text: 'What it takes to bring your days back into line with what you believe.',
    },
    {
      title: 'The Journey Back',
      text: 'A practical, unhurried road home — one honest step at a time.',
    },
  ],
}

export default siteConfig
