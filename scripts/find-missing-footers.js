const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '../app');
const subdirs = fs.readdirSync(appDir).filter(f => {
  const p = path.join(appDir, f);
  return fs.statSync(p).isDirectory() && f !== 'need to convert them into new' && f !== '.next';
});

console.log(`Checking ${subdirs.length} page directories for footer...`);

const missingFooter = [];

subdirs.forEach(folder => {
  const pagePath = path.join(appDir, folder, 'page.tsx');
  if (fs.existsSync(pagePath)) {
    const content = fs.readFileSync(pagePath, 'utf8');
    if (!content.includes('footer') && !content.includes('Footer')) {
      missingFooter.push(folder);
    }
  }
});

console.log('Pages missing footer section:', missingFooter);
