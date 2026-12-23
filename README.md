# Interview Champs — Demo Website

Premium SaaS-style landing page for client presentation.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customize content

Edit **`src/lib/data.ts`** — services, programs, testimonials, FAQ, stats, company names.

## Logo

Replace **`public/logo.png`** with your updated brand asset (same filename).

## Brand colors

Defined in **`src/app/globals.css`**:

- Purple: `#482880` / `#7b2cbf`
- Navy: `#1a1a40`
- Violet accent: `#9d4edd`

## Deploy (Vercel)

1. Push the `web` folder to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Set env: `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
4. Deploy

## Project structure

```
src/
  app/           → layout, page, global styles
  components/
    layout/      → Header, Footer
    sections/    → Hero, Services, FAQ, etc.
    ui/          → Logo, Button, FadeIn
  lib/
    data.ts      → All placeholder content
```

## Demo note

All copy, pricing, contact details, and success stories are placeholders for client review.
