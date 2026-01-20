const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

// Update homepage with YOUR username
pkg.homepage = 'https://gemechuBelay.github.io/gammachu-portfolio';

// Add deploy scripts if not exists
if (!pkg.scripts.predeploy) {
  pkg.scripts.predeploy = 'npm run build';
}
if (!pkg.scripts.deploy) {
  pkg.scripts.deploy = 'gh-pages -d build';
}

fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2));
console.log('✅ package.json updated with username: gemechuBelay');
