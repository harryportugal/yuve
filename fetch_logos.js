import fs from 'fs';
import path from 'path';
import https from 'https';

const logos = [
  { name: 'btg.svg', url: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Btg-logo-blue.svg' },
  { name: 'b3.svg', url: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Logotipo_da_B3.svg' },
  { name: 'xp.svg', url: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/XP_Inc._Logo.svg' },
  { name: 'itau.svg', url: 'https://upload.wikimedia.org/wikipedia/commons/8/85/Ita%C3%BA_Unibanco_logo_2023.svg' },
];

const destDir = path.join(process.cwd(), 'src', 'assets');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function download(item) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(destDir, item.name);
    
    function makeRequest(currentUrl) {
      const parsedUrl = new URL(currentUrl);
      const req = https.request({
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname + parsedUrl.search,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          console.log(`Redirecting ${item.name}...`);
          return makeRequest(res.headers.location);
        }
        if (res.statusCode !== 200) {
          console.error(`Failed ${item.name}: Status ${res.statusCode}`);
          return resolve();
        }
        const fileStream = fs.createWriteStream(filePath);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`Successfully downloaded ${item.name}`);
          resolve();
        });
      });

      req.on('error', (err) => {
        fs.unlink(filePath, () => {});
        console.error(`Error downloading ${item.name}:`, err);
        reject(err);
      });

      req.end();
    }

    makeRequest(item.url);
  });
}

async function main() {
  for (const item of logos) {
    await download(item);
    await sleep(2000);
  }
}

main();
