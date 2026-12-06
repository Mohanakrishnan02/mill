# Kannan Rice Mill

E-commerce site for **Kannan Rice Mill**, Sivagangai Main Road, Vellalur, Madurai — traditional rice varieties, cart, local + outstation delivery, and gift packs for family abroad (Dubai, Singapore, Chennai & worldwide).

## Brand
- English: Kannan Rice Mill · Tamil: கண்ணன் ரைஸ் மில்
- Location: Sivagangai Main Road, Vellalur, Melur Taluk, Madurai 625106
- Order: +91 73396 04011 · Mill desk: +91 98433 62736
- Email: kannanricemillvellalur@gmail.com

## Stack
Next.js 15 · Tailwind v4 · Firebase (Firestore / Auth) · Razorpay/UPI optional · WhatsApp checkout

## Setup
```bash
cp .env.local.example .env.local
npm install
npm run dev
```

Seed Firestore products/settings:
```bash
curl -X POST http://localhost:3000/api/admin/seed
```

Deploy `firestore.rules` to your Firebase project before production writes.

## Hosting note
Vercel is disconnected on purpose. Use GitHub as the source of truth; deploy later to any host / custom domain you choose. Keep the site lean (4-item header), story-led (father → son), and worldwide gift-shipping ready for a popular launch.
