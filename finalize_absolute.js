const fs = require('fs');
const path = require('path');

try {
  const dirs = ['css', 'fonts', 'images', 'js', 'pages'];
  dirs.forEach(dir => {
      const src = path.join('d:\\plans', dir);
      const dest = path.join('d:\\plans\\ecommerce-app\\public', dir);
      if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true });
          console.log('Copied ' + dir + ' to public folder.');
      }
  });

  // Convert HTML to JSX using dangerouslySetInnerHTML
  let html = fs.readFileSync('d:\\plans\\index.html', 'utf8');
  
  // Extract body content
  let bodyContent = html;
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) {
      bodyContent = bodyMatch[1];
  }
  
  // Remove script tags from React body content (we'll load them in index.html)
  bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  let jsxCode = `import React, { useEffect } from 'react';

const rawHtml = ${JSON.stringify(bodyContent)};

export default function ClawCommerce() {
  
  // Re-trigger visual animations or specific JS if needed when component mounts
  useEffect(() => {
    // Optional: add a window dispatch to let main.js know page is loaded
    window.dispatchEvent(new Event('load'));
  }, []);

  return (
    <div className="claw-commerce-landing" dangerouslySetInnerHTML={{ __html: rawHtml }} />
  );
}
`;

  fs.writeFileSync('d:\\plans\\ecommerce-app\\src\\pages\\ClawCommerce.jsx', jsxCode, 'utf8');
  console.log('Successfully written ClawCommerce.jsx');
} catch (e) {
  console.error('Error in finalize_absolute:', e);
}
