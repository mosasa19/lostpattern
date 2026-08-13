# The Lost Pattern — Book Website

A premium, responsive landing page for **The Lost Pattern: A Journey Back to
Divine Alignment** by Thato Sempe. Built with React, Vite, and Tailwind CSS.

---

## 1. What's in this project

```
lost-pattern/
├── index.html                  ← page <head>, SEO + Open Graph tags
├── public/
│   ├── favicon.png             ← generated from the book cover
│   └── og-cover.jpg            ← social-share preview image
├── src/
│   ├── assets/
│   │   ├── book-cover-front.png       ← cropped front cover (used site-wide)
│   │   └── book-cover-full-spread.png ← original uploaded cover file
│   ├── components/             ← one file per section (Hero, OrderForm, etc.)
│   ├── config/
│   │   ├── siteConfig.js       ← ⭐ THE ONLY FILE YOU NEED TO EDIT ⭐
│   │   └── helpers.js          ← price formatting + WhatsApp link builders
│   ├── hooks/useReveal.js      ← scroll-reveal animation hook
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 2. Everything you need to configure lives in ONE file

Open **`src/config/siteConfig.js`**. Every editable value on the whole site —
price, WhatsApp number, author email, banking details, author bio — is
defined there and nowhere else. You never need to hunt through component
files.

```js
BOOK_PRICE: 350,
AUTHOR_NAME: 'Thato Sempe',
AUTHOR_BIO: `AUTHOR BIO GOES HERE ...`,      // ← replace with real bio
AUTHOR_PHOTO: null,                          // ← set to '/author-photo.jpg' once you add one
WHATSAPP_NUMBER: '27662627937',              // ← South African 066 262 7937 in international format
AUTHOR_EMAIL: 'divineorderpublication@gmail.com',
BANKING_DETAILS: {
  ACCOUNT_HOLDER: 'THATO SEMPE',
  BANK_NAME: 'BANK NAME HERE',               // ← replace
  ACCOUNT_NUMBER: 'ACCOUNT NUMBER HERE',     // ← replace
  ACCOUNT_TYPE: 'ACCOUNT TYPE HERE',         // ← replace
  BRANCH_CODE: 'BRANCH CODE HERE',           // ← replace
},
EMAILJS: {
  SERVICE_ID: 'YOUR_EMAILJS_SERVICE_ID',     // ← see section 5 below
  TEMPLATE_ID: 'YOUR_EMAILJS_TEMPLATE_ID',
  PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY',
},
```

### WhatsApp number format
Convert a South African number from `066 262 7937` to international format by
dropping the leading `0` and prefixing `27`: **`27662627937`**. No spaces,
dashes, or `+` sign.

### Author photo
Drop a photo into `public/` (e.g. `public/author-photo.jpg`) and set
`AUTHOR_PHOTO: '/author-photo.jpg'` in `siteConfig.js`. Until then, the site
shows a tasteful placeholder with the author's initials.

### Book cover
The uploaded cover has already been cropped and placed at
`src/assets/book-cover-front.png`, and is used in the Hero, Book Showcase,
and Order sections automatically. To swap it for a different file, replace
that image (keep the same filename) or update the `import bookCover from
'../assets/book-cover-front.png'` line in `Hero.jsx` and `BookShowcase.jsx`.

---

## 3. Installing and running locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
cd lost-pattern
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

---

## 4. Building for production

```bash
npm run build
```

This creates an optimized, production-ready site in the `dist/` folder.
Preview it locally with:

```bash
npm run preview
```

---

## 5. Connecting the order form to email (EmailJS)

The order form is wired up to send emails using **EmailJS** — a service that
lets a static site send email without a custom backend. Until you add your
credentials, the form will validate and show a clear message explaining that
email sending isn't connected yet, with WhatsApp/mailto fallback options. It
will **not** pretend to succeed.

**Steps:**

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Add an **Email Service** (e.g. connect the `divineorderpublication@gmail.com`
   Gmail account) → copy the **Service ID**.
3. Create an **Email Template** with these variables (matching what the form
   sends): `customer_name`, `customer_phone`, `customer_email`,
   `delivery_address`, `quantity`, `order_total`, `additional_message`,
   `order_date`, `book_title`, `to_email`. A simple template body:

   ```
   NEW BOOK ORDER — {{book_title}}

   Customer Name: {{customer_name}}
   Phone: {{customer_phone}}
   Email: {{customer_email}}
   Delivery Address: {{delivery_address}}
   Quantity: {{quantity}}
   Total: {{order_total}}
   Additional Message: {{additional_message}}
   Date: {{order_date}}
   ```

   Set the template's "To email" field to `{{to_email}}` (or hard-code
   the author's email directly in the template).
   Copy the **Template ID**.
4. In EmailJS, go to **Account → General** and copy your **Public Key**.
5. Paste all three values into `src/config/siteConfig.js`:

   ```js
   EMAILJS: {
     SERVICE_ID: 'service_xxxxxxx',
     TEMPLATE_ID: 'template_xxxxxxx',
     PUBLIC_KEY: 'xxxxxxxxxxxxxxxx',
   },
   ```

6. Rebuild/redeploy the site. Test by submitting a real order on the live
   site and confirming the email arrives.

**Alternatives:** If you'd prefer Formspree, Resend, or Netlify Forms
instead of EmailJS, the form submission logic lives in
`src/components/OrderForm.jsx` inside the `handleSubmit` function — swap the
`emailjs.send(...)` call for the equivalent call of your chosen service.

---

## 6. Deploying the website

The simplest options for this stack:

### Netlify
1. Push this project to a GitHub repository.
2. In Netlify: **Add new site → Import an existing project** → select the repo.
3. Build command: `npm run build` — Publish directory: `dist`.
4. Deploy.

### Vercel
1. Push to GitHub.
2. In Vercel: **Add New → Project** → import the repo.
3. Framework preset: Vite (auto-detected). Deploy.

### Any static host
Run `npm run build` and upload the contents of the `dist/` folder to any
static file host (GitHub Pages, Cloudflare Pages, S3, etc.).

---

## 7. Pre-launch checklist

- [ ] Replace all banking detail placeholders in `siteConfig.js`
- [ ] Replace `AUTHOR_BIO` with Thato's real biography
- [ ] Add a real author photo (optional but recommended)
- [ ] Confirm `WHATSAPP_NUMBER` is correct and in international format
- [ ] Confirm `AUTHOR_EMAIL` is correct
- [ ] Set up EmailJS (or an alternative) and test a real order submission
- [ ] Test the WhatsApp buttons on an actual mobile phone
- [ ] Test the "Copy Banking Details" button
- [ ] Check the site on a real phone for layout and tap-target sizing
- [ ] Update `og-cover.jpg` / `favicon.png` in `public/` if you change the cover
- [ ] Update the canonical URL and Open Graph URL in `index.html` once you
      have a real domain

---

## 8. Design notes

The palette and layout are drawn directly from the book cover: deep
charcoal, warm gold, soft cream, and earthy clay tones, with a dashed
"road line" motif (echoing the highway on the cover) used as a recurring
divider between sections — a small signature that ties the whole site back
to the book's central image of a journey.
