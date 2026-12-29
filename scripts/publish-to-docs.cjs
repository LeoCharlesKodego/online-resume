const fs = require('fs');
const path = require('path');

const root = process.cwd();
const distDir = path.join(root, 'dist');
const docsDir = path.join(root, 'docs');

function rmrf(target) {
  if (!fs.existsSync(target)) return;
  fs.rmSync(target, { recursive: true, force: true });
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
      continue;
    }
    fs.copyFileSync(srcPath, destPath);
  }
}

if (!fs.existsSync(distDir)) {
  console.error('dist/ not found. Run the build first.');
  process.exit(1);
}

rmrf(docsDir);
copyDir(distDir, docsDir);
console.log('Published dist/ -> docs/');

// Make the showcase page the homepage and keep the React site as resume.html
fs.renameSync(path.join(docsDir, 'index.html'), path.join(docsDir, 'resume.html'));
fs.copyFileSync(path.join(docsDir, 'portfolio.html'), path.join(docsDir, 'index.html'));
