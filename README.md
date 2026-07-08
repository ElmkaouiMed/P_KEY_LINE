<div align="center">
  <img src="public/images/LOGO.png" alt="KeyLine Rentals" width="400" />
  <br /><br />
  <h3>Simple, fair, personal — that's KeyLine.</h3>
  <p>Hassle-free car rental in Dubai. Browse cars, send a WhatsApp, and drive away.</p>
</div>

> **[Live Demo](https://keyline-rental.vercel.app)** — Try it live

---

## Screenshots

| English | العربية |
|--------|---------|
| ![Home Page](public/SCREEN_SHOT/HOME%20PAGE.png) | ![الصفحة الرئيسية](public/SCREEN_SHOT/HOME%20PAGE%20AR.png) |

## Features

- **Multilingual** — English, French, Arabic with full RTL support
- **WhatsApp Integration** — Book any car with a single WhatsApp message
- **Google Sheets CMS** — Manage fleet, reviews, and FAQs via Google Sheets
- **Compare Cars** — Side-by-side comparison of up to 3 vehicles
- **Responsive** — Mobile-first design, looks great on all screens
- **SEO Optimized** — Metadata, sitemap, and robots configuration

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Next.js 16](https://nextjs.org) | React framework (App Router) |
| [React 19](https://react.dev) | UI library |
| [TypeScript](https://typescriptlang.org) | Type safety |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first styling |
| [Framer Motion](https://framermotion.framer.website) | Animations |
| [next-intl](https://next-intl.dev) | Internationalization |
| [Lucide](https://lucide.dev) | Icons |

## Getting Started

```bash
npm install
npm run dev
```

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── [locale]/          # Routes (home, cars, about, reviews, contact)
│   ├── layout.tsx         # Root layout (fonts)
│   ├── globals.css        # Global styles & theme tokens
│   ├── robots.ts          # SEO robots
│   └── sitemap.ts         # XML sitemap
├── components/
│   ├── sections/          # Page sections (Hero, Fleet, Reviews, etc.)
│   ├── Header.tsx         # Navigation header
│   └── decorations.tsx    # Geometric patterns
├── lib/
│   ├── sheets.ts          # Google Sheets API client
│   ├── utils.ts           # Tailwind merge utility
│   └── whatsapp.ts        # WhatsApp deep link builder
├── messages/              # Translation files (en, fr, ar)
└── types/                 # TypeScript types
```

## Deployment

Deploy on [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Set environment variables in Vercel dashboard:

| Variable | Description |
|----------|-------------|
| `GOOGLE_SHEETS_ID` | Google Sheets document ID |
| `GOOGLE_API_KEY` | Google API key with Sheets scope |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp business number |
| `NEXT_PUBLIC_SITE_URL` | Production URL |

---

<p align="center">
  <a href="https://keyline-rental.vercel.app">Live Demo</a> ·
  Built with Next.js · © KeyLine Rentals
</p>
