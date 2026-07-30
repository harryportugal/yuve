import fs from 'fs';
import path from 'path';
import https from 'https';

const filePath = path.join(process.cwd(), 'src', 'assets', 'xp.svg');
const url = 'https://upload.wikimedia.org/wikipedia/commons/b/b2/XP_Inc._Logo.svg';

const req = https.request(url, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36'
  }
}, (res) => {
  if (res.statusCode !== 200) {
    console.error('Status:', res.statusCode);
    return;
  }
  const stream = fs.createWriteStream(filePath);
  res.pipe(stream);
  stream.on('finish', () => {
    console.log('XP Logo Downloaded Successfully!');
  });
});
req.end();
