import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PROFILE_OUT_DIR = path.join(ROOT, 'public', 'images', 'profile');
const PUBLIC_DIR = path.join(ROOT, 'public');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'profileManifest.ts');

const WIDTHS = [800, 1200, 1600];

async function resolveProfileSource() {
  const candidates = [
    { file: path.join(ROOT, 'public', 'portrait-cutout.png'), hasCutout: true },
    { file: path.join(ROOT, 'assets', 'portrait-cutout.png'), hasCutout: true },
    { file: path.join(ROOT, 'assets', 'profile.png'), hasCutout: true },
    {
      file: path.join(ROOT, 'public', 'assets', 'aistudio', '20260913_134349.jpg_0dc06bde.jpeg'),
      hasCutout: false,
    },
    { file: path.join(ROOT, 'assets', 'profile.jpg'), hasCutout: false },
    { file: path.join(ROOT, 'assets', 'profile.webp'), hasCutout: false },
  ];

  for (const candidate of candidates) {
    try {
      await fs.access(candidate.file);
      return candidate;
    } catch {
      // Try next candidate
    }
  }
  throw new Error(
    'No source portrait found in public/portrait-cutout.png or assets/profile.{png,jpg,webp}'
  );
}

async function generateFavicons() {
  const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EE5A2C"/>
      <stop offset="100%" stop-color="#D9461A"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="url(#bg)"/>
  <text x="15" y="45" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="36" fill="#FFFFFF">B</text>
  <circle cx="46" cy="41" r="4.5" fill="#121212"/>
</svg>
`;
  await fs.writeFile(path.join(PUBLIC_DIR, 'favicon.svg'), svgIcon, 'utf8');
  const svgBuffer = Buffer.from(svgIcon);

  await sharp(svgBuffer)
    .resize(32, 32)
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, 'favicon-32x32.png'));

  await sharp(svgBuffer)
    .resize(180, 180)
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, 'apple-touch-icon.png'));
}

async function generateOgImage(profileBuffer, hasCutout) {
  const portraitLayer = hasCutout
    ? await sharp(profileBuffer)
        .rotate()
        .resize(580, 510, { fit: 'contain', position: 'bottom', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer()
    : await sharp(profileBuffer)
        .rotate()
        .resize(400, 500, { fit: 'cover', position: 'attention' })
        .ensureAlpha()
        .composite([
          {
            input: Buffer.from(`
              <svg width="400" height="500" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,200 A200,200 0 0,1 400,200 L400,480 Q400,500 380,500 L20,500 Q0,500 0,480 Z" fill="#ffffff"/>
              </svg>
            `),
            blend: 'dest-in',
          },
        ])
        .png()
        .toBuffer();

  const backdropSvg = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EE5A2C"/>
          <stop offset="100%" stop-color="#D9461A"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#heroGrad)"/>
      <g stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1">
        <line x1="72" y1="0" x2="72" y2="630"/>
        <line x1="690" y1="0" x2="690" y2="630"/>
        <line x1="0" y1="84" x2="1200" y2="84"/>
        <line x1="0" y1="546" x2="1200" y2="546"/>
      </g>
      <text x="64" y="235" font-family="sans-serif" font-weight="800" font-size="180" letter-spacing="-6" fill="#FFFFFF" fill-opacity="0.12">BIJIN</text>
      <text x="84" y="148" font-family="monospace" font-size="17" letter-spacing="3" fill="#FFFFFF" fill-opacity="0.9">©2026 · KOCHI, INDIA</text>
      <text x="84" y="340" font-family="sans-serif" font-weight="800" font-size="88" letter-spacing="-3" fill="#FFFFFF">BIJIN B</text>
      <text x="84" y="405" font-family="sans-serif" font-weight="600" font-size="30" fill="#FFFFFF" fill-opacity="0.92">Flutter Developer · Healthcare &amp; Mobile Apps</text>
      <text x="84" y="492" font-family="monospace" font-size="18" fill="#FFFFFF" fill-opacity="0.78">Flutter · Dart · Kotlin · Clean Architecture</text>
    </svg>
  `);

  await sharp(backdropSvg)
    .composite([
      {
        input: portraitLayer,
        top: hasCutout ? 120 : 82,
        left: hasCutout ? 620 : 738,
      },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(PUBLIC_DIR, 'og-image.jpg'));
}

async function main() {
  const { file: sourcePath, hasCutout } = await resolveProfileSource();
  await fs.mkdir(PROFILE_OUT_DIR, { recursive: true });
  await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });

  const inputBuffer = await fs.readFile(sourcePath);
  const rotated = sharp(inputBuffer).rotate();
  const meta = await rotated.metadata();
  const aspectWidth = meta.width || 1600;
  const aspectHeight = meta.height || 1760;

  const webpSources = [];
  const avifSources = [];

  for (const width of WIDTHS) {
    const webpName = `profile-${width}.webp`;
    const avifName = `profile-${width}.avif`;

    await sharp(inputBuffer)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, alphaQuality: 98, effort: 5 })
      .toFile(path.join(PROFILE_OUT_DIR, webpName));

    await sharp(inputBuffer)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 66, effort: 4 })
      .toFile(path.join(PROFILE_OUT_DIR, avifName));

    webpSources.push(`/images/profile/${webpName} ${width}w`);
    avifSources.push(`/images/profile/${avifName} ${width}w`);
  }

  let fallbackSrc = '/images/profile/profile-800.jpg';
  if (hasCutout) {
    fallbackSrc = '/images/profile/profile-1200.png';
    await sharp(inputBuffer)
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(path.join(PROFILE_OUT_DIR, 'profile-1200.png'));
  } else {
    await sharp(inputBuffer)
      .rotate()
      .resize({ width: 800, withoutEnlargement: true })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(path.join(PROFILE_OUT_DIR, 'profile-800.jpg'));
  }

  const lqipBuffer = await sharp(inputBuffer)
    .rotate()
    .resize({ width: 24 })
    .blur(1.5)
    .webp({ quality: 50, alphaQuality: 70 })
    .toBuffer();
  const blurDataURL = `data:image/webp;base64,${lqipBuffer.toString('base64')}`;

  await generateFavicons();
  await generateOgImage(inputBuffer, hasCutout);

  const manifestContent = `// Auto-generated by scripts/optimize-images.mjs — do not edit manually.
export const PROFILE_MEDIA = {
  sourceName: ${JSON.stringify(path.basename(sourcePath))},
  hasCutout: ${hasCutout},
  width: ${aspectWidth},
  height: ${aspectHeight},
  fallbackSrc: ${JSON.stringify(fallbackSrc)},
  webpSrcSet: ${JSON.stringify(webpSources.join(', '))},
  avifSrcSet: ${JSON.stringify(avifSources.join(', '))},
  blurDataURL: ${JSON.stringify(blurDataURL)},
} as const;
`;

  await fs.writeFile(MANIFEST_PATH, manifestContent, 'utf8');
  console.log(
    `Optimized ${path.basename(sourcePath)} (hasCutout=${hasCutout}, ${aspectWidth}x${aspectHeight}) -> 800/1200/1600 WebP/AVIF, favicons, og-image.jpg`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
