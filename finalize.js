const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 1. Copy assets to public folder
const dirs = ['css', 'fonts', 'images', 'js', 'pages'];
dirs.forEach(dir => {
    const src = path.join('d:\\plans', dir);
    const dest = path.join('d:\\plans\\ecommerce-app\\public', dir);
    if (fs.existsSync(src)) {
        try {
            fs.cpSync(src, dest, { recursive: true });
            console.log('✅ Copied ' + dir + ' to public folder');
        } catch(e) {
            console.error('Error copying ' + dir, e);
        }
    }
});

// 2. Execute the HTML to React conversion script
try {
    execSync('node convert-html.js', { stdio: 'inherit', cwd: 'd:\\plans\\ecommerce-app' });
    console.log('✅ Converted index.html to ClawCommerce.jsx');
} catch(e) {
    console.error('Error running conversion:', e.message);
}

console.log('🎉 All files prepared and React is ready!');
