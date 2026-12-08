const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '../app');

function processDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      processDirectory(fullPath);
    } else if (entry.isFile() && entry.name === 'page.tsx') {
      let content = fs.readFileSync(fullPath, 'utf8');

      // Ensure import Link from 'next/link' exists
      if (!content.includes("import Link from 'next/link';")) {
        content = content.replace(
          /'use client';/,
          "'use client';\n\nimport Link from 'next/link';"
        );
      }

      // Convert <a href="/route">...</a> to <Link href="/route">...</Link>
      // Repeat regex replacement to handle nested or consecutive links cleanly
      let updated = content;
      for (let i = 0; i < 3; i++) {
        updated = updated.replace(
          /<a\s+([^>]*?\bhref=["']\/(?!\/|assets\/|images\/|api\/)([^"']*?)["'][^>]*?)>([\s\S]*?)<\/a>/gi,
          (match, attrs, routePath, innerContent) => {
            if (innerContent.includes('<a ') || innerContent.includes('<Link ')) {
              return match;
            }
            return `<Link ${attrs}>${innerContent}</Link>`;
          }
        );
      }

      if (updated !== content) {
        fs.writeFileSync(fullPath, updated, 'utf8');
        console.log(`Updated links in: ${path.relative(appDir, fullPath)}`);
      }
    }
  }
}

console.log('Converting all internal <a> tags to Next.js <Link> components...');
processDirectory(appDir);
console.log('Finished updating internal navigation links across all pages!');
