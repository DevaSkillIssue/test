// node render.mjs stills 1.5,9 | frames <from> <to> <out.mp4>
// Serves the repo root over http (ES modules need it), drives headless Chromium with software WebGL.
import { createRequire } from 'module';
import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.NODE_PATH + '/playwright');
const DIR = path.dirname(new URL(import.meta.url).pathname);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(r => srv.listen(0, r));
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 720, height: 1280 } });
page.on('pageerror', e => console.log('[err]', e.message));
page.on('console', m => { if (m.type() === 'error') console.log('[console]', m.text()); });
await page.goto(`http://localhost:${srv.address().port}/index.html`);
await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
const mode = process.argv[2];
if (mode === 'stills') {
  fs.mkdirSync(path.join(DIR, 'stills'), { recursive: true });
  for (const t of process.argv[3].split(',').map(Number)) {
    const d = await page.evaluate(f => { renderFrame(f); return grab(.9); }, Math.round(t * 30));
    fs.writeFileSync(path.join(DIR, 'stills', `s_${t.toFixed(2)}.jpg`), Buffer.from(d.split(',')[1], 'base64'));
  }
} else {
  const total = await page.evaluate(() => TOTAL_FRAMES);
  const f0 = +process.argv[3], f1 = Math.min(total, +process.argv[4]), outF = process.argv[5];
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '30', outF], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = f0; f < f1; f++) {
    const d = await page.evaluate(f => { renderFrame(f); return grab(.93); }, f);
    if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log('done', f0, f1);
}
await browser.close(); srv.close();
