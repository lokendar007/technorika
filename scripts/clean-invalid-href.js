const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '../app');

function processDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      processDirectory(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');

      // Remove invalid href attributes from non-link HTML tags (div, span, p, h1-6, li, button, i, section, article, etc.)
      const cleaned = content.replace(
        /<(div|span|p|h[1-6]|li|button|i|section|article)\b([^>]*?)\s+href=["'][^"']*?["']/gi,
        '<$1$2'
      );

      if (cleaned !== content) {
        fs.writeFileSync(fullPath, cleaned, 'utf8');
        console.log(`Cleaned invalid href attributes in: ${path.relative(appDir, fullPath)}`);
      }
    }
  }
}

console.log('Cleaning invalid href attributes from non-anchor elements...');
processDirectory(appDir);
console.log('Done!');
