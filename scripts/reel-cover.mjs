// Make an Instagram Reel cover for the site from your MP4.
// Usage: npm run cover -- <video.mp4> <reel URL or code> [second]
//   npm run cover -- "C:\Muse\zorgtoeslag.mp4" https://www.instagram.com/reel/DAbC123xyz/
//   npm run cover -- reel.mp4 DAbC123xyz 2.5      ← take the frame at 2.5 s instead of 1 s
// Writes public/images/reels/<code>.webp, which the article picks up automatically.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';

const [video, reel, second = '1'] = process.argv.slice(2);
if (!video || !reel) {
  console.error('Usage: npm run cover -- <video.mp4> <reel URL or code> [second]');
  process.exit(1);
}
if (!existsSync(video)) { console.error(`Video not found: ${video}`); process.exit(1); }
const code = reel.match(/(?:reels?|p|tv)\/([A-Za-z0-9_-]+)/)?.[1] ?? (/^[A-Za-z0-9_-]+$/.test(reel) ? reel : null);
if (!code) { console.error(`Can't read a Reel code from: ${reel}`); process.exit(1); }

mkdirSync('public/images/reels', { recursive: true });
const out = `public/images/reels/${code}.webp`;
try {
  // 720 x 1280 (9:16, centre crop), WebP (~25-65 KB).
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(second), '-i', video, '-frames:v', '1',
    '-vf', 'scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280', '-c:v', 'libwebp', '-quality', '72', out], { stdio: 'inherit' });
} catch {
  console.error('ffmpeg failed. Is ffmpeg installed (winget install ffmpeg)?');
  process.exit(1);
}
console.log(`Cover saved: ${out}`);
