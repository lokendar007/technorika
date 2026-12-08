const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../app/need to convert them into new');
const appDir = path.join(__dirname, '../app');

if (!fs.existsSync(srcDir)) {
  console.error('Source directory does not exist:', srcDir);
  process.exit(1);
}

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.html'));

console.log(`Found ${files.length} HTML files to convert.`);

function toPascalCase(str) {
  const words = str.replace(/[^a-zA-Z0-9]/g, ' ').split(' ').filter(Boolean);
  let name = words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
  if (/^[0-9]/.test(name)) {
    name = 'Page' + name;
  }
  return name;
}

function convertHtmlToJsx(htmlContent, componentName) {
  let body = htmlContent;

  // 1. Extract start: header area or main wrapper
  const headerCommentIdx = body.indexOf('<!--====================  header area');
  const headerDivIdx = body.indexOf('<div class="header-area');
  const mainWrapperIdx = body.indexOf('<div id="main-wrapper"');

  let startIdx = -1;
  if (headerCommentIdx !== -1) {
    startIdx = headerCommentIdx;
  } else if (headerDivIdx !== -1) {
    startIdx = headerDivIdx;
  } else if (mainWrapperIdx !== -1) {
    startIdx = mainWrapperIdx;
  }

  if (startIdx !== -1) {
    body = body.substring(startIdx);
  } else {
    // If no header/main-wrapper, look for <body> tag end
    const bodyStartIdx = body.indexOf('<body');
    if (bodyStartIdx !== -1) {
      const bodyCloseIdx = body.indexOf('>', bodyStartIdx);
      if (bodyCloseIdx !== -1) {
        body = body.substring(bodyCloseIdx + 1);
      }
    }
  }

  // 2. Extract end: before JS scripts at footer
  const jsCutoffCandidates = [
    '<!-- JS',
    '<!-- Modernizer JS -->',
    '<script src="assets/js/vendor/modernizr',
    '<script src="assets/js/vendor/jquery',
    '<script src="assets/js/vendor/bootstrap',
    '<script src="assets/js/plugins/plugins.min.js',
    '<script src="assets/js/main.js',
    '</body>',
    '</html>'
  ];

  let endIdx = -1;
  for (const candidate of jsCutoffCandidates) {
    const idx = body.indexOf(candidate);
    if (idx !== -1 && (endIdx === -1 || idx < endIdx)) {
      endIdx = idx;
    }
  }

  if (endIdx !== -1) {
    body = body.substring(0, endIdx);
  }

  // 3. Remove leftover document wrapper tags if any
  body = body.replace(/<!DOCTYPE[^>]*>/gi, '');
  body = body.replace(/<\/?html[^>]*>/gi, '');
  body = body.replace(/<\/?head[^>]*>/gi, '');
  body = body.replace(/<\/?body[^>]*>/gi, '');
  body = body.replace(/<meta[^>]*>/gi, '');
  body = body.replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '');
  body = body.replace(/<link[^>]*>/gi, '');

  // 4. Convert HTML attributes to JSX
  body = body.replace(/\bclass=/g, 'className=');
  body = body.replace(/\bclas=/g, 'className=');
  body = body.replace(/\bclasse=/g, 'className=');
  body = body.replace(/\bfor=/g, 'htmlFor=');
  body = body.replace(/\btabindex=/g, 'tabIndex=');
  body = body.replace(/\bautocomplete=/g, 'autoComplete=');
  body = body.replace(/\bautofocus=/g, 'autoFocus=');
  body = body.replace(/\breadonly=/g, 'readOnly=');
  body = body.replace(/\bcolspan=/g, 'colSpan=');
  body = body.replace(/\browspan=/g, 'rowSpan=');

  // Asset paths
  body = body.replace(/src="assets\//g, 'src="/assets/');
  body = body.replace(/src='assets\//g, "src='/assets/");
  body = body.replace(/href="assets\//g, 'href="/assets/');

  // Data background
  body = body.replace(/data-bg="assets\/([^"]+)"/g, 'style={{ backgroundImage: "url(\'/assets/$1\')" }}');
  body = body.replace(/data-bg="\/assets\/([^"]+)"/g, 'style={{ backgroundImage: "url(\'/assets/$1\')" }}');

  // Internal Links
  body = body.replace(/href="index\.html"/g, 'href="/"');
  body = body.replace(/href="([a-zA-Z0-9_-]+)\.html"/g, 'href="/$1"');

  // Clean orphan closing tags in template HTML (such as </svg></p></div>)
  body = body.replace(/(<\/svg>|<\/img>)\s*<\/p>/gi, '$1');
  body = body.replace(/<\/span>(?=\s*<\/h[1-6]>)/gi, '');
  body = body.replace(/<\/span>(?=\s*<\/a>)/gi, '');
  body = body.replace(/<\/span>(?=\s*<\/p>)/gi, '');

  // Auto-close unclosed child tags (span, p) inside parent containers (h1-6, a, li, div)
  for (let i = 0; i < 5; i++) {
    body = body.replace(/(<h[1-6][^>]*>(?:(?!<\/h[1-6]>)[\s\S])*?<span[^>]*>(?:(?!<\/span>)[\s\S])*?)(<\/h[1-6]>)/gi, '$1</span>$2');
    body = body.replace(/(<a[^>]*>(?:(?!<\/a>)[\s\S])*?<span[^>]*>(?:(?!<\/span>)[\s\S])*?)(<\/a>)/gi, '$1</span>$2');
    body = body.replace(/(<li[^>]*>(?:(?!<\/li>)[\s\S])*?<span[^>]*>(?:(?!<\/span>)[\s\S])*?)(<\/li>)/gi, '$1</span>$2');
  }

  // Auto-close unclosed <p> tag before next structural tag (</div>, <p>, </section>, etc.)
  body = body.replace(/(<p\b[^>]*>(?:(?!<\/p>|<p\b|<\/?div\b)[\s\S])*?)(?=\s*(?:<p\b|<\/div>|<\/section>|<\/li>))/gi, '$1</p>');

  // Comments
  body = body.replace(/<!--([\s\S]*?)-->/g, (match, p1) => {
    const cleanContent = p1.replace(/\*\//g, '* /');
    return `{/* ${cleanContent} */}`;
  });

  // Fix void self-closing tags
  body = body.replace(/<img\s+([^>]*?)(?<!\/)>/gi, '<img $1 />');
  body = body.replace(/<input\s+([^>]*?)(?<!\/)>/gi, '<input $1 />');
  body = body.replace(/<hr\s*([^>]*?)(?<!\/)>/gi, '<hr $1 />');
  body = body.replace(/<br\s*([^>]*?)(?<!\/)>/gi, '<br />');
  body = body.replace(/<col\s*([^>]*?)(?<!\/)>/gi, '<col $1 />');

  // Option / Select fixes
  body = body.replace(/disabled=""/g, 'disabled');
  body = body.replace(/selected=""/g, 'defaultValue=""');
  body = body.replace(/selected(?=[\s>])/gi, 'defaultValue=""');

  // Inline Style attribute string to JSX object
  body = body.replace(/style="([^"]+)"/g, (match, p1) => {
    const styleObj = p1
      .split(';')
      .filter(Boolean)
      .map(rule => {
        const parts = rule.split(':');
        if (parts.length < 2) return '';
        const k = parts[0].trim();
        const v = parts.slice(1).join(':').trim();
        const camelK = k.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        return `${camelK}: "${v.replace(/"/g, '\\"')}"`;
      })
      .filter(Boolean)
      .join(', ');
    return `style={{ ${styleObj} }}`;
  });

  // Escape unescaped single curly braces inside JSX text if any
  // Note: Comments are already wrapped in {/* ... */}

  return `'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ${componentName}() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
${body}
    </div>
  );
}
`;
}

let convertedCount = 0;

files.forEach(file => {
  const baseName = file.replace('.html', '');
  if (baseName === 'index') return;

  const pageFolder = path.join(appDir, baseName);
  if (!fs.existsSync(pageFolder)) {
    fs.mkdirSync(pageFolder, { recursive: true });
  }

  const htmlContent = fs.readFileSync(path.join(srcDir, file), 'utf8');
  const componentName = toPascalCase(baseName);
  const tsxCode = convertHtmlToJsx(htmlContent, componentName);

  fs.writeFileSync(path.join(pageFolder, 'page.tsx'), tsxCode, 'utf8');
  convertedCount++;
  console.log(`Converted ${file} -> app/${baseName}/page.tsx (${componentName})`);
});

console.log(`Successfully converted ${convertedCount} pages!`);
