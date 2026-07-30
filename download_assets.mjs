import fs from 'fs';
import path from 'path';
import https from 'https';

const assets = [
  'main-logo.svg',
  'nixole-logo.svg',
  'browser-mockup.png',
  'nurse-video.mp4',
  'nutanix-avatar.svg',
  'frame-207.svg',
  'programming-arrow.svg',
  'upside-logo.svg',
  'nurse-icon.svg'
];

const destDir = path.join(process.cwd(), 'src', 'assets');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

function download(file) {
  return new Promise((resolve, reject) => {
    const url = `https://qclay.design/lovable/nixole/${file}`;
    const filePath = path.join(destDir, file);
    const fileStream = fs.createWriteStream(filePath);

    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, (redirectRes) => {
          redirectRes.pipe(fileStream);
          fileStream.on('finish', () => {
            fileStream.close();
            console.log(`Downloaded ${file}`);
            resolve();
          });
        });
      } else {
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`Downloaded ${file}`);
          resolve();
        });
      }
    }).on('error', (err) => {
      fs.unlink(filePath, () => {});
      reject(err);
    });
  });
}

async function main() {
  for (const asset of assets) {
    await download(asset);
  }
}

main().catch(console.error);
