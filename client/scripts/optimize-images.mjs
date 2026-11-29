import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const imageDirectory = path.resolve('public/images');
const imageFiles = [];

async function collectImages(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectImages(filePath);
    } else if (/\.(?:jpe?g)$/i.test(entry.name)) {
      imageFiles.push(filePath);
    }
  }
}

await collectImages(imageDirectory);

let originalBytes = 0;
let optimizedBytes = 0;

for (const inputPath of imageFiles) {
  const outputPath = inputPath.replace(/\.(?:jpe?g)$/i, '.webp');
  const originalSize = (await stat(inputPath)).size;
  const { size } = await sharp(inputPath)
    .rotate()
    .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(outputPath);

  originalBytes += originalSize;
  optimizedBytes += size;
}

const savedBytes = originalBytes - optimizedBytes;
const savedPercent = originalBytes ? Math.round((savedBytes / originalBytes) * 100) : 0;
console.log(
  `Optimized ${imageFiles.length} JPEG images: ${(originalBytes / 1024 / 1024).toFixed(2)} MB -> ${(optimizedBytes / 1024 / 1024).toFixed(2)} MB (${savedPercent}% smaller).`
);
