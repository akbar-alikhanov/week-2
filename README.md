Digital menu landing page for **Kamolon Osh**, an Uzbek pilaf restaurant.

Scan the table QR code → land on this page → tap **"Открыть меню"** → the official PDF menu (`public/menu.pdf`) opens in the browser's PDF viewer.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel. No database, auth, CMS, or backend API.

## Structure

- `app/page.tsx` — landing page (branding, "Открыть меню" / "Скачать меню" actions)
- `app/qr/page.tsx` — QR code display page, for printing/testing the table QR code
- `public/menu.pdf` — the official menu, served as a static asset
- `public/hero.jpg` — cover image extracted from the menu PDF
- `public/qr-menu.png` — QR code pointing to the deployed site

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
