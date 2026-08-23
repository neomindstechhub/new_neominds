// Script to generate PWA icons from a source logo
// Usage: node scripts/generate-icons.js

const fs = require('fs');
const path = require('path');

// Icon sizes needed for PWA
const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512];

console.log('📱 PWA Icon Generator for neominds TechHub');
console.log('==========================================\n');

console.log('Required icon sizes:');
iconSizes.forEach(size => {
  console.log(`  - icon-${size}x${size}.png (${size}x${size} pixels)`);
});

console.log('\n📝 Instructions:');
console.log('1. Place your logo file at: public/images/neominds-logo.png');
console.log('2. Use an online tool to resize:');
console.log('   - https://www.favicon-generator.org/');
console.log('   - https://www.pwabuilder.com/imageGenerator');
console.log('   - Or use Photoshop/GIMP');
console.log('3. Save all sizes to: public/icons/');
console.log('\n✨ Or use the online PWA Builder:');
console.log('   https://www.pwabuilder.com/imageGenerator');
console.log('   Upload your logo and download all sizes!');

// Check if icons directory exists
const iconsDir = path.join(process.cwd(), 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  console.log('\n📁 Creating icons directory...');
  fs.mkdirSync(iconsDir, { recursive: true });
  console.log('✅ Created: public/icons/');
} else {
  console.log('\n✅ Icons directory exists: public/icons/');
}

console.log('\n🎯 Next Steps:');
console.log('1. Create icon files (see sizes above)');
console.log('2. Place them in public/icons/ folder');
console.log('3. Deploy and test PWA installation!');

