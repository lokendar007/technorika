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

      // Convert string aria value attributes to JSX numeric expressions
      const cleaned = content
        .replace(/aria-valuenow="(\d+)"/gi, 'aria-valuenow={$1}')
        .replace(/aria-valuemin="(\d+)"/gi, 'aria-valuemin={$1}')
        .replace(/aria-valuemax="(\d+)"/gi, 'aria-valuemax={$1}');

      if (cleaned !== content) {
        fs.writeFileSync(fullPath, cleaned, 'utf8');
        console.log(`Converted aria value props in: ${path.relative(appDir, fullPath)}`);
      }
    }
  }
}

console.log('Converting aria-valuenow / min / max attributes to numbers in JSX...');
processDirectory(appDir);
console.log('Done!');
