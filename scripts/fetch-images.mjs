import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.resolve('public/images');

const images = [
  {
    name: 'hero-portrait.webp',
    // Editorial fashion/creative portrait in warm architectural lighting
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
    width: 1000,
  },
  {
    name: 'about-studio.webp',
    // Minimalist creative studio workspace with natural light
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
    width: 1200,
  },
  {
    name: 'project-monolith.webp',
    // Bold modernist architectural concrete geometry & shadows
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
    width: 1400,
  },
  {
    name: 'project-monolith-2.webp',
    // Minimalist industrial object / architectural shadow study
    url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1400&q=85',
    width: 1200,
  },
  {
    name: 'project-kinetika.webp',
    // Stark modernist architectural facade with rhythmic lines
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
    width: 1200,
  },
  {
    name: 'project-forma.webp',
    // Sculptural geometric interior / material study
    url: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1400&q=85',
    width: 1200,
  },
  {
    name: 'project-atelier.webp',
    // Contemporary gallery / museum interior with dramatic light
    url: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1600&q=85',
    width: 1400,
  },
];

await fs.mkdir(outDir, { recursive: true });

for (const img of images) {
  const res = await fetch(img.url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${img.name}: ${res.status} ${res.statusText}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  const outPath = path.join(outDir, img.name);
  await sharp(buffer)
    .resize({ width: img.width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(outPath);
  const stat = await fs.stat(outPath);
  console.log(`Saved ${img.name} (${Math.round(stat.size / 1024)} KB)`);
}
