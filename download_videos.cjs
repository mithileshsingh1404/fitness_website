const fs = require('fs');
const https = require('https');
const path = require('path');

const videos = [
  { name: 'main.mp4', url: 'https://assets.mixkit.co/videos/119932/119932-720.mp4' },
  { name: 'monday.mp4', url: 'https://assets.mixkit.co/videos/119936/119936-720.mp4' },
  { name: 'tuesday.mp4', url: 'https://assets.mixkit.co/videos/119941/119941-720.mp4' },
  { name: 'wednesday.mp4', url: 'https://assets.mixkit.co/videos/119928/119928-720.mp4' },
  { name: 'thursday.mp4', url: 'https://assets.mixkit.co/videos/119915/119915-720.mp4' },
  { name: 'friday.mp4', url: 'https://assets.mixkit.co/videos/119931/119931-720.mp4' },
  { name: 'saturday.mp4', url: 'https://assets.mixkit.co/videos/119924/119924-720.mp4' }
];

const downloadDir = path.join(__dirname, 'public', 'videos');

if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
}

videos.forEach(video => {
  const filePath = path.join(downloadDir, video.name);
  const file = fs.createWriteStream(filePath);
  
  // Mixkit occasionally redirects from https to http or other domains for CDNs, but assets.mixkit.co should be stable 200 OK. Let's use generic request.
  https.get(video.url, (response) => {
    if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
      // Follow redirect
      https.get(response.headers.location, (redirectRes) => {
        redirectRes.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`Successfully downloaded (redirected): ${video.name}`);
        });
      });
    } else {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Successfully downloaded: ${video.name}`);
      });
    }
  }).on('error', (err) => {
    console.error(`Error downloading ${video.name}:`, err.message);
  });
});
