// Script to generate PWA icons from SVG
// Run: node scripts/generate-icons.js

const fs = require('fs');
const path = require('path');

// Simple icon generator using Canvas (if installed)
// If sharp is not available, you can use an online converter or manual tools

const sizes = [
  { size: 192, name: 'icon-192.png' },
  { size: 512, name: 'icon-512.png' },
  { size: 180, name: 'apple-icon-180.png' },
];

console.log('🎨 Icon Generator for Impostor PWA');
console.log('');
console.log('⚠️  Manual Icon Generation Required');
console.log('');
console.log('Please use one of these methods to generate icons:');
console.log('');
console.log('Option 1: Online (Easiest)');
console.log('  1. Open: https://realfavicongenerator.net/');
console.log('  2. Upload: public/icon.svg');
console.log('  3. Download icons and place in public/');
console.log('');
console.log('Option 2: Using ImageMagick');
console.log('  convert -background none -resize 192x192 public/icon.svg public/icon-192.png');
console.log('  convert -background none -resize 512x512 public/icon.svg public/icon-512.png');
console.log('  convert -background none -resize 180x180 public/icon.svg public/apple-icon-180.png');
console.log('');
console.log('Option 3: Install sharp and use automated script');
console.log('  npm install sharp');
console.log('  Then run this script again');
console.log('');

// Try to use sharp if available
try {
  const sharp = require('sharp');
  
  console.log('✅ Sharp detected! Generating icons...');
  console.log('');
  
  const svgPath = path.join(__dirname, '..', 'public', 'icon.svg');
  const svgBuffer = fs.readFileSync(svgPath);
  
  Promise.all(sizes.map(({ size, name }) => {
    const outputPath = path.join(__dirname, '..', 'public', name);
    return sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(outputPath)
      .then(() => console.log(`✅ Generated: ${name} (${size}x${size})`));
  }))
  .then(() => {
    console.log('');
    console.log('🎉 All icons generated successfully!');
  })
  .catch((err) => {
    console.error('❌ Error generating icons:', err);
  });
  
} catch (e) {
  // Sharp not installed, show manual instructions
}

