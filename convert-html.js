const fs = require('fs');
const path = require('path');

function convertHtmlToJsx(htmlFile) {
  let html = fs.readFileSync(htmlFile, 'utf8');
  
  // Extract body content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) html = bodyMatch[1];

  // Remove script tags from HTML
  html = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  function cssToObj(css) {
    if (!css.trim()) return {};
    return css.split(';').filter(Boolean).map(s => s.split(':')).reduce((acc, [k, v]) => {
       if (k && v) {
         let camelK = k.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
         acc[camelK] = v.trim();
       }
       return acc;
    }, {});
  }

  // 1. Convert style="A: B" to style={{A: 'B'}}
  html = html.replace(/style="([^"]*)"/gi, (match, p1) => {
     let obj = cssToObj(p1);
     // format object nicely as inline JS string
     let objStr = JSON.stringify(obj).replace(/"([^"]+)":/g, '$1:');
     return `style={${objStr}}`;
  });

  // 2. Convert class to className
  html = html.replace(/class="/g, 'className="');
  
  // 3. Convert for to htmlFor
  html = html.replace(/for="/g, 'htmlFor="');

  // 4. Wrap text in tags if necessary (not usually needed for JSX but good practice)
  // 5. Self-closing tags fixing (img, input, hr, br)
  html = html.replace(/<(img|input|br|hr)([^>]*?)(?<!\/)>/gi, '<$1$2 />');

  // Replace multi-line comments that might be invalid in JSX
  html = html.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');

  // Provide the final JSX wrapper
  const jsxCode = `import React from 'react';
import { Link } from 'react-router-dom';

export default function ClawCommerce() {
  return (
    <div className="claw-commerce-landing">
      ${html}
    </div>
  );
}
`;

  return jsxCode;
}

try {
  const jsx = convertHtmlToJsx('d:\\plans\\index.html');
  const outPath = path.join('d:\\plans\\ecommerce-app\\src\\pages', 'ClawCommerce.jsx');
  fs.writeFileSync(outPath, jsx, 'utf8');
  console.log('Successfully written ClawCommerce.jsx');
} catch (e) {
  console.error('Error during conversion', e);
}
