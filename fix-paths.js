const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'dist', 'index.html');
if (fs.existsSync(htmlPath)) {
  let content = fs.readFileSync(htmlPath, 'utf8');
  // Replace absolute paths with relative paths
  content = content.replace(/href="\/favicon\.ico"/g, 'href="favicon.ico"');
  content = content.replace(/src="\/\_expo\//g, 'src="./_expo/');
  fs.writeFileSync(htmlPath, content, 'utf8');
  console.log('✅ Fixed absolute paths in dist/index.html');
} else {
  console.error('❌ dist/index.html not found');
}
