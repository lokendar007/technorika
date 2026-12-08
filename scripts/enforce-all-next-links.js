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

      // 1. Convert .html hrefs to clean routes
      let updated = content.replace(/href=["']index\.html["']/gi, 'href="/"');
      updated = updated.replace(/href=["']([a-zA-Z0-9_-]+)\.html["']/gi, 'href="/$1"');

      // 2. Ensure import Link from 'next/link' exists
      if (updated.includes('href="/') && !updated.includes("import Link from 'next/link';")) {
        updated = updated.replace(
          /'use client';/,
          "'use client';\n\nimport Link from 'next/link';"
        );
      }

      // 3. Convert all internal <a href="/route"> to <Link href="/route">
      for (let i = 0; i < 5; i++) {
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
        console.log(`Enforced Next.js <Link> in: ${path.relative(appDir, fullPath)}`);
      }
    }
  }
}

console.log('Enforcing Next.js <Link> client routing across ALL pages...');
processDirectory(appDir);
console.log('Finished enforcing Next.js <Link> components!');
