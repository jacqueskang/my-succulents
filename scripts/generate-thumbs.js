'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');

const execFileAsync = promisify(execFile);

const ROOT = path.resolve(__dirname, '..');
const PHOTOS_DIR = path.join(ROOT, 'photos');
const THUMBS_DIR = path.join(PHOTOS_DIR, 'thumbs');
const CONCURRENCY = 4;
const SOURCE_EXT_RE = /\.(jpe?g|png)$/i;

async function runPool(items, limit, worker) {
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const idx = cursor++;
      await worker(items[idx]);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const force = process.argv.includes('--force');

  if (!fs.existsSync(PHOTOS_DIR)) {
    throw new Error(`Photos directory not found: ${PHOTOS_DIR}`);
  }
  fs.mkdirSync(THUMBS_DIR, { recursive: true });

  const entries = fs.readdirSync(PHOTOS_DIR, { withFileTypes: true });
  const sourceFiles = entries
    .filter(ent => ent.isFile() && SOURCE_EXT_RE.test(ent.name))
    .map(ent => ent.name)
    .sort();

  const expectedThumbs = new Set();
  const tasks = [];
  let skipped = 0;
  let totalSourceBytes = 0;

  for (const name of sourceFiles) {
    const base = name.replace(SOURCE_EXT_RE, '');
    const thumbName = `${base}.webp`;
    expectedThumbs.add(thumbName);

    const srcPath = path.join(PHOTOS_DIR, name);
    const dstPath = path.join(THUMBS_DIR, thumbName);
    const srcStat = fs.statSync(srcPath);
    totalSourceBytes += srcStat.size;

    if (!force && fs.existsSync(dstPath)) {
      const dstStat = fs.statSync(dstPath);
      if (dstStat.size > 0 && dstStat.mtimeMs >= srcStat.mtimeMs) {
        skipped += 1;
        continue;
      }
    }

    tasks.push({ srcPath, dstPath });
  }

  let generated = 0;
  await runPool(tasks, CONCURRENCY, async ({ srcPath, dstPath }) => {
    await execFileAsync('ffmpeg', [
      '-y',
      '-v', 'error',
      '-i', srcPath,
      '-vf', "scale='min(600,iw)':'min(600,ih)':force_original_aspect_ratio=decrease",
      '-c:v', 'libwebp',
      '-q:v', '78',
      '-compression_level', '5',
      dstPath
    ]);
    generated += 1;
  });

  // Remove stale thumbnails whose source photo no longer exists
  let removed = 0;
  for (const ent of fs.readdirSync(THUMBS_DIR, { withFileTypes: true })) {
    if (ent.isFile() && ent.name.toLowerCase().endsWith('.webp') && !expectedThumbs.has(ent.name)) {
      fs.unlinkSync(path.join(THUMBS_DIR, ent.name));
      removed += 1;
    }
  }

  let totalThumbBytes = 0;
  for (const thumbName of expectedThumbs) {
    const p = path.join(THUMBS_DIR, thumbName);
    if (fs.existsSync(p)) totalThumbBytes += fs.statSync(p).size;
  }

  const srcMB = (totalSourceBytes / (1024 * 1024)).toFixed(2);
  const thumbMB = (totalThumbBytes / (1024 * 1024)).toFixed(2);
  const savings = totalSourceBytes > 0
    ? (((totalSourceBytes - totalThumbBytes) / totalSourceBytes) * 100).toFixed(1)
    : '0.0';

  console.log(
    `Thumbnails: ${generated} generated, ${skipped} skipped, ${removed} removed | ` +
    `${srcMB} MB -> ${thumbMB} MB (${savings}% smaller)`
  );
}

main().catch(err => {
  console.error('generate-thumbs failed:', err);
  process.exit(1);
});
