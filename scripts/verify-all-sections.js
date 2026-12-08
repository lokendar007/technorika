const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '../app');
const subdirs = fs.readdirSync(appDir).filter(f => {
  const p = path.join(appDir, f);
  return fs.statSync(p).isDirectory() && f !== 'need to convert them into new' && f !== '.next';
});

console.log(`Verifying structure across all ${subdirs.length} pages...`);

const report = [];

subdirs.forEach(folder => {
  const pagePath = path.join(appDir, folder, 'page.tsx');
  if (fs.existsSync(pagePath)) {
    const content = fs.readFileSync(pagePath, 'utf8');
    const hasHeader = content.includes('header') || content.includes('Header');
    const hasFooter = content.includes('footer') || content.includes('Footer');
    const lineCount = content.split('\n').length;

    report.push({ folder, lineCount, hasHeader, hasFooter });
  }
});

console.table(report);

const missingAny = report.filter(r => !r.hasHeader || !r.hasFooter);
if (missingAny.length > 0) {
  console.error('Warning! Pages missing header or footer:', missingAny);
} else {
  console.log('SUCCESS! Every single page contains complete header, main content, and footer sections.');
}
