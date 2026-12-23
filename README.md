# Bijin B — Flutter Developer Portfolio

Portfolio website for **Bijin B**, a Flutter developer based in Kochi, India, specializing in cross-platform healthcare mobile applications, ABHA health record integration, real-time synchronization, and Clean Architecture.

## Stack

- **Framework:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS (`@tailwindcss/vite` + `tailwind.config.ts`)
- **Motion & Scroll:** Framer Motion (`motion/react` via `LazyMotion`) & Lenis smooth scroll
- **Media Pipeline:** `sharp` responsive AVIF/WebP generator (`800w`, `1200w`, `1600w`) with inline blur-up placeholders
- **Forms & CV:** Formspree (`mnjnlvbw`) + embedded & downloadable PDF CV

## Portrait Cutout Workflow

The hero portrait automatically checks for a transparent background cutout at `public/portrait-cutout.png` (or `assets/portrait-cutout.png`). If none is present, it renders an optimized masked portrait from `assets/profile.jpg`.

To switch to a transparent cutout without changing any React code:

1. **Option A (remove.bg):** Upload `assets/profile.jpg` to [remove.bg](https://www.remove.bg), download the full-res PNG, and save it as `public/portrait-cutout.png`.
2. **Option B (Python `rembg`):** If Python `rembg` is installed locally (`pip install "rembg[cpu]"`), run:
   ```bash
   python3 scripts/make-cutout.py
   ```
3. Regenerate responsive WebP/AVIF widths and manifest:
   ```bash
   npm run optimize:images
   ```

## Local Development

```bash
npm install
npm run optimize:images   # Generates responsive 800/1200/1600 WebP/AVIF portraits, favicons, and OG image
npm run dev               # Starts Vite dev server on http://localhost:3000
```

## Quality Checks & Build

```bash
npm run lint              # TypeScript type-checking (tsc --noEmit)
npm run build             # Production static bundle in dist/
npm run preview           # Preview production build on port 3000
```

## Deployment

Configured as a static Vite single-page application ready for Vercel (`vercel.json`) or any static CDN.
