import fs from 'fs';
import path from 'path';

const publicDir = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
}

const images = [
    { src: 'C:\\Users\\DELLm\\.gemini\\antigravity\\brain\\103b3154-ef6f-4f11-af73-2a951618193d\\product_watch_1774952375896.png', dest: 'product1.png' },
    { src: 'C:\\Users\\DELLm\\.gemini\\antigravity\\brain\\103b3154-ef6f-4f11-af73-2a951618193d\\product_backpack_1774952402382.png', dest: 'product2.png' },
    { src: 'C:\\Users\\DELLm\\.gemini\\antigravity\\brain\\103b3154-ef6f-4f11-af73-2a951618193d\\hero_bg_1774952529838.png', dest: 'hero_bg.png' }
];

images.forEach(img => {
    const destPath = path.join(publicDir, img.dest);
    try {
        fs.copyFileSync(img.src, destPath);
        console.log(`Copied ${img.src} to ${destPath}`);
    } catch (e) {
        console.error(`Failed to copy ${img.src}:`, e);
    }
});
