const fs = require('fs');
const https = require('https');
const path = require('path');

const fileUrl = 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Bench_press_animation.gif';
const fallbackUrl = 'https://media.tenor.com/2sOM4D3bUjEAAAAC/bench-press-chest-workout.gif';
const dest = path.join(__dirname, 'public', 'images', 'chest_animated.gif');

function download(url, destination) {
  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
    }
  };
  
  https.get(url, options, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      download(res.headers.location, destination);
    } else if (res.statusCode === 200) {
      const file = fs.createWriteStream(destination);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('GIF downloaded successfully!');
      });
    } else {
      console.log(`Failed with status ${res.statusCode}. Trying fallback...`);
      downloadFallback();
    }
  }).on('error', () => {
    console.log(`Failed to download main URL. Trying fallback...`);
    downloadFallback();
  });
}

function downloadFallback() {
  https.get(fallbackUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Fallback GIF downloaded successfully!');
    });
  });
}

if (!fs.existsSync(path.join(__dirname, 'public', 'images'))) {
  fs.mkdirSync(path.join(__dirname, 'public', 'images'), { recursive: true });
}

download(fileUrl, dest);
