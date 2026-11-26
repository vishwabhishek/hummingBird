# Hummingbird — Frontend Reconstruction

A Next.js 14, React 18, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, and DotLottie frontend application.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Vercel
This project builds natively on Vercel with zero extra configuration:
- **Framework Preset:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** `.next` (default)

### LiteSpeed / OpenLiteSpeed
See [deploy/litespeed/README.md](./deploy/litespeed/README.md) for static export (`npm run build:litespeed`), `.htaccess` rules, and Docker deployment.
