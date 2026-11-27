import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SERVICES_DIR = path.join(ROOT, 'Services Images');
const IMAGES_DIR = path.join(ROOT, 'Images');
const GALLERY_DIR = path.join(ROOT, 'public', 'gallery');
const OUT_THUMBS_DIR = path.join(ROOT, 'src', 'assets', 'optimized', 'thumbs');
const OUT_DETAIL_DIR = path.join(ROOT, 'src', 'assets', 'optimized', 'detail');
const OUT_SITE_DIR = path.join(ROOT, 'src', 'assets', 'optimized', 'site');

fs.mkdirSync(OUT_THUMBS_DIR, { recursive: true });
fs.mkdirSync(OUT_DETAIL_DIR, { recursive: true });
fs.mkdirSync(OUT_SITE_DIR, { recursive: true });

const SERVICE_FILES = [
  { id: 'birthday', file: 'Birthday Makeup.png' },
  { id: 'bride-maids', file: 'Bride Maids Makeup.jpeg' },
  { id: 'christian-bride', file: 'Christian Bride Makeup.png' },
  { id: 'dusky-skin-tone', file: 'Dusky Skin Tone makeup.jpeg' },
  { id: 'engagement', file: 'Engagement Makeup.jpeg' },
  { id: 'guest', file: 'Guest Makeup.jpeg' },
  { id: 'haldi', file: 'Haldi Makeup.CR2' },
  { id: 'half-saree', file: 'Half Saree makeup.png' },
  { id: 'mehendi', file: 'Mehendi Makeup.png' },
  { id: 'muslim-wedding', file: 'Muslim Wedding Makeup.png' },
  { id: 'pellikuthuru', file: 'Pellikuthuru Makeup.jpeg' },
  { id: 'pre-wedding', file: 'Pre wedding makeup.jpeg' },
  { id: 'reception', file: 'Reception Makeup.jpeg' },
  { id: 'sangeeth', file: 'Sangeeth Makeup.jpeg' },
  { id: 'saree-draping-style', file: 'Saree Draping Style Makeup.png' },
  { id: 'sreemantham', file: 'Sreemantham Makeup.jpeg' },
  { id: 'wedding', file: 'Wedding Makeup.jpeg' },
  { id: 'women-different-hairstyles', file: 'Women Different Hairstyles Makeup.png' },
];

const SITE_FILES = [
  {
    src: path.join(IMAGES_DIR, "Neelu mam's Profile pic.jpeg"),
    out: path.join(OUT_SITE_DIR, 'neelu-profile.webp'),
    width: 600,
    height: 1280,
    quality: 84,
  },
  {
    src: path.join(IMAGES_DIR, 'Insta profile screenshot.jpeg'),
    out: path.join(OUT_SITE_DIR, 'insta-profile-screenshot.webp'),
    width: 560,
    height: 1200,
    quality: 84,
  },
  {
    src: path.join(IMAGES_DIR, 'Marketing Screenshot.jpeg'),
    out: path.join(OUT_SITE_DIR, 'marketing-screenshot.webp'),
    width: 760,
    height: 760,
    quality: 84,
  },
];

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function optimizeServices() {
  let totalOrig = 0;
  let totalThumbs = 0;
  let totalDetail = 0;

  for (const item of SERVICE_FILES) {
    const srcPath = path.join(SERVICES_DIR, item.file);
    const inputBuffer = fs.readFileSync(srcPath);
    totalOrig += inputBuffer.length;

    const thumbOut = path.join(OUT_THUMBS_DIR, `${item.id}.webp`);
    const detailOut = path.join(OUT_DETAIL_DIR, `${item.id}.webp`);

    const thumbInfo = await sharp(inputBuffer)
      .rotate()
      .resize(192, 192, { fit: 'outside', withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(thumbOut);

    const detailInfo = await sharp(inputBuffer)
      .rotate()
      .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(detailOut);

    totalThumbs += thumbInfo.size;
    totalDetail += detailInfo.size;
    console.log(
      `[service] ${item.id}: ${formatKB(inputBuffer.length)} -> thumb ${formatKB(thumbInfo.size)} (${thumbInfo.width}x${thumbInfo.height}), detail ${formatKB(detailInfo.size)} (${detailInfo.width}x${detailInfo.height})`
    );
  }

  console.log(
    `Services total: ${formatKB(totalOrig)} -> thumbs ${formatKB(totalThumbs)}, details ${formatKB(totalDetail)}`
  );
}

async function optimizeSiteImages() {
  for (const item of SITE_FILES) {
    const inputBuffer = fs.readFileSync(item.src);
    const info = await sharp(inputBuffer)
      .rotate()
      .resize(item.width, item.height, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: item.quality, effort: 5 })
      .toFile(item.out);

    console.log(
      `[site] ${path.basename(item.out)}: ${formatKB(inputBuffer.length)} -> ${formatKB(info.size)} (${info.width}x${info.height})`
    );
  }
}

async function optimizeGallery() {
  const files = fs
    .readdirSync(GALLERY_DIR)
    .filter((f) => f.toLowerCase().endsWith('.jpg'))
    .sort();

  let totalOrig = 0;
  let totalWebp = 0;
  let totalJpg = 0;

  for (const file of files) {
    const jpgPath = path.join(GALLERY_DIR, file);
    const webpPath = path.join(GALLERY_DIR, `${path.basename(file, '.jpg')}.webp`);
    const inputBuffer = fs.readFileSync(jpgPath);
    totalOrig += inputBuffer.length;

    const meta = await sharp(inputBuffer).metadata();
    const isLandscape = (meta.width ?? 0) > (meta.height ?? 0);
    const resizeOpts = isLandscape
      ? { height: 700, withoutEnlargement: true }
      : { width: 600, withoutEnlargement: true };

    const webpInfo = await sharp(inputBuffer)
      .rotate()
      .resize(resizeOpts)
      .webp({ quality: 82, effort: 5 })
      .toFile(webpPath);

    const jpgInfo = await sharp(inputBuffer)
      .rotate()
      .resize(resizeOpts)
      .jpeg({ quality: 82, mozjpeg: true, progressive: true })
      .toFile(jpgPath);

    totalWebp += webpInfo.size;
    totalJpg += jpgInfo.size;
    console.log(
      `[gallery] ${file}: ${formatKB(inputBuffer.length)} -> webp ${formatKB(webpInfo.size)}, jpg ${formatKB(jpgInfo.size)} (${webpInfo.width}x${webpInfo.height})`
    );
  }

  console.log(
    `Gallery total: ${formatKB(totalOrig)} -> webp ${formatKB(totalWebp)}, jpg ${formatKB(totalJpg)}`
  );
}

async function main() {
  await optimizeServices();
  await optimizeSiteImages();
  await optimizeGallery();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
