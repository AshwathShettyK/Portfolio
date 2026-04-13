const https = require('https');
const fs = require('fs');
const icons = ['python', 'javascript', 'html5', 'css3', 'cplusplus', 'java', 'mysql', 'pandas', 'numpy', 'scikitlearn', 'tensorflow', 'pytorch', 'firebase', 'git', 'tailwindcss', 'django', 'linux'];
const results = {};
let count = 0;

icons.forEach(icon => {
  https.get('https://cdn.jsdelivr.net/npm/simple-icons@v12/icons/' + icon + '.svg', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const match = data.match(/<path d="([^"]+)"/);
      if (match) results[icon] = match[1];
      count++;
      if (count === icons.length) {
        fs.writeFileSync('icons_output.json', JSON.stringify(results, null, 2));
      }
    });
  });
});
