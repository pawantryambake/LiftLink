import sharp from 'sharp';

const inputPath = './public/gym_land.jpg';
const outputPath = './public/gym_land_cutout.png';

// Load the image and get raw pixel data
const image = sharp(inputPath);
const { data, info } = await image
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const pixels = new Uint8Array(data);

// The background is near-white/light gray (~#D5D5D5 to #FFFFFF)
// We'll make any pixel close to that color transparent
const THRESHOLD = 30; // tolerance

for (let i = 0; i < pixels.length; i += channels) {
  const r = pixels[i];
  const g = pixels[i + 1];
  const b = pixels[i + 2];

  // Check if pixel is close to the light gray background
  // Background is approx rgb(210-240, 210-240, 210-240)
  const isBackground =
    r > 190 && g > 190 && b > 190 &&
    Math.abs(r - g) < THRESHOLD &&
    Math.abs(g - b) < THRESHOLD &&
    Math.abs(r - b) < THRESHOLD;

  if (isBackground) {
    // Make transparent - fade out smoothly based on how close to white
    const brightness = (r + g + b) / 3;
    // Pixels closer to white get more transparent
    const alpha = Math.max(0, Math.min(255, (255 - brightness) * 4));
    pixels[i + 3] = alpha;
  }
}

// Write out as PNG with transparency
await sharp(Buffer.from(pixels), {
  raw: { width, height, channels }
})
  .png()
  .toFile(outputPath);

console.log(`✅ Done! Saved transparent PNG to: ${outputPath}`);
