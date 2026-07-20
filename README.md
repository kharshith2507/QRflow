# QRFlow

Premium QR code generator — create beautiful, customizable QR codes for websites, Wi-Fi, contacts, payments, social media, events, and more. Everything renders client-side in the browser; no backend required.

This is a clean, standalone **Vite + React + TypeScript** SPA. It contains no Lovable, TanStack Start/Router, bun, Cloudflare/Nitro, or shadcn/radix scaffolding — just the application code, trimmed to what it actually uses.

## Tech Stack

- React 18 + TypeScript (strict)
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first config in `src/styles.css`)
- Framer Motion (scroll + entrance animations)
- Lucide React (icons)
- `qrcode` (client-side canvas QR rendering)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Scripts

- `npm run dev` – start the dev server
- `npm run build` – type-check and build for production (`dist/`)
- `npm run preview` – preview the production build locally
- `npm run lint` – run ESLint

## Project Structure

```
src/
├── main.tsx              entry point, mounts <App />
├── App.tsx               page composition (Navbar, Hero, Generator, Templates, Features, FAQ, Footer)
├── styles.css            Tailwind v4 theme tokens, brand colors, shadows, keyframes
├── lib/
│   └── utils.ts           cn() helper (clsx + tailwind-merge)
└── qrflow/                the QRFlow feature itself
    ├── Navbar.tsx, Hero.tsx, Features.tsx, HowItWorks.tsx,
    │   TemplatesSection.tsx, FaqSection.tsx, Footer.tsx, ui.tsx
    ├── ThemeContext.tsx, ThemeToggle.tsx, ToastContext.tsx
    ├── contentBuilders.ts     QR payload builders for all 12 content types
    ├── qrService.ts           canvas rendering, export (PNG/JPG/SVG), clipboard
    ├── hooks.ts               useQRCode, useScrolled, useLocalStorage
    ├── types.ts
    └── generator/             the generator UI (form, customization, preview, history)
```

## Design System

Light, minimal palette and design tokens live in `src/styles.css` under `:root` / `.dark`:

- Background `#F1F2F5`, surface `#FFFFFF`, brand `#2563EB`, accent `#4F46E5`
- Thin `#E1E3E8` borders, soft `--shadow-card` / `--shadow-lift` / `--shadow-glow`
- `Manrope` for display headings, `Inter` for body text
- Dark mode via `.dark` class, toggled by `ThemeContext` and persisted to `localStorage`

Scroll-triggered animations (fade/slide/scale via Framer Motion's `whileInView`) are used throughout — hero entrance, staggered feature/template cards, generator panels sliding in from each side, and a footer fade-up. All respect `prefers-reduced-motion`.

## Deployment

`npm run build` produces a fully static `dist/` folder — deploy as-is to Vercel, Netlify, or any static host. No server or API is required.
