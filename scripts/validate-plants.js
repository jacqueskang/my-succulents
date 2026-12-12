'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const PLANTS_PATH = path.join(ROOT, 'plants.json');
const APP_JS_PATH = path.join(ROOT, 'app.js');
const PHOTOS_DIR = path.join(ROOT, 'photos');
const THUMBS_DIR = path.join(PHOTOS_DIR, 'thumbs');

const VALID_STATUS = new Set(['Confirmed', 'Guessed', 'Unknown']);
const VALID_SEASON = new Set(['winter', 'summer', 'spring-autumn']);
const VALID_LIGHT = new Set(['full-sun', 'bright-direct', 'bright-indirect']);
const PHOTO_URL_RE = /^photos\/([^/]+)\.(jpe?g|png)$/i;
const DATE_RE = /^\d{4}-\d{2}$/;

function extractObjectMap(source, constName) {
  const match = source.match(new RegExp(`const ${constName} = (\\{[\\s\\S]*?\\});`));
  if (!match) {
    throw new Error(`Could not locate ${constName} in app.js`);
  }
  return vm.runInNewContext(`(${match[1]})`);
}

function main() {
  const errors = [];

  if (!fs.existsSync(PLANTS_PATH)) {
    throw new Error(`Missing plants.json at ${PLANTS_PATH}`);
  }
  const plants = JSON.parse(fs.readFileSync(PLANTS_PATH, 'utf8'));
  if (!Array.isArray(plants) || plants.length === 0) {
    throw new Error('plants.json must be a non-empty array');
  }

  const appJs = fs.readFileSync(APP_JS_PATH, 'utf8');
  const FAMILY_ZH = extractObjectMap(appJs, 'FAMILY_ZH');
  const GENUS_ZH = extractObjectMap(appJs, 'GENUS_ZH');

  const seenIds = new Set();
  const referencedPhotos = new Set();

  for (const p of plants) {
    const tag = `Plant #${p?.id ?? '?'}`;

    if (!Number.isInteger(p.id) || p.id <= 0) {
      errors.push(`${tag}: id must be a positive integer`);
    } else if (seenIds.has(p.id)) {
      errors.push(`${tag}: duplicate id ${p.id}`);
    } else {
      seenIds.add(p.id);
    }

    if (typeof p.name !== 'string' || !p.name.trim()) {
      errors.push(`${tag}: name must be a non-empty string`);
    }

    if (!VALID_STATUS.has(p.status)) {
      errors.push(`${tag}: invalid status "${p.status}"`);
    }

    if (p.season !== null && p.season !== undefined && !VALID_SEASON.has(p.season)) {
      errors.push(`${tag}: invalid season "${p.season}"`);
    }

    if (p.light !== null && p.light !== undefined && !VALID_LIGHT.has(p.light)) {
      errors.push(`${tag}: invalid light "${p.light}"`);
    }

    if (p.winterWaterStop !== null && typeof p.winterWaterStop !== 'boolean') {
      errors.push(`${tag}: winterWaterStop must be boolean or null`);
    }

    if (typeof p.rainHardy !== 'boolean') {
      errors.push(`${tag}: rainHardy must be boolean`);
    } else if (p.rainHardy === true && (!Number.isFinite(p.minTemp) || p.minTemp > -10)) {
      errors.push(`${tag}: rainHardy=true requires minTemp <= -10 (got ${p.minTemp})`);
    }

    if (p.rarity !== null && (!Number.isInteger(p.rarity) || p.rarity < 1 || p.rarity > 5)) {
      errors.push(`${tag}: rarity must be integer 1..5 or null`);
    }

    if ('temperatureSources' in p) {
      errors.push(`${tag}: deprecated field temperatureSources must not be present`);
    }

    if (p.family && !FAMILY_ZH[p.family]) {
      errors.push(`${tag}: family "${p.family}" missing from FAMILY_ZH in app.js`);
    }

    if (p.genus && !GENUS_ZH[p.genus]) {
      errors.push(`${tag}: genus "${p.genus}" missing from GENUS_ZH in app.js`);
    }

    if (!Array.isArray(p.myPhotos)) {
      errors.push(`${tag}: myPhotos must be an array`);
    } else {
      for (const mp of p.myPhotos) {
        const m = typeof mp?.url === 'string' ? PHOTO_URL_RE.exec(mp.url) : null;
        if (!m) {
          errors.push(`${tag}: invalid myPhotos url "${mp?.url}"`);
          continue;
        }
        const filename = `${m[1]}.${m[2]}`;
        referencedPhotos.add(filename);

        const fullPhotoPath = path.join(PHOTOS_DIR, filename);
        if (!fs.existsSync(fullPhotoPath)) {
          errors.push(`${tag}: missing local photo file ${mp.url}`);
        }

        const thumbName = `${m[1]}.webp`;
        const fullThumbPath = path.join(THUMBS_DIR, thumbName);
        if (!fs.existsSync(fullThumbPath) || fs.statSync(fullThumbPath).size === 0) {
          errors.push(`${tag}: missing or empty thumbnail photos/thumbs/${thumbName}`);
        }

        if (mp.date !== undefined && mp.date !== null && mp.date !== '' && !DATE_RE.test(mp.date)) {
          errors.push(`${tag}: invalid photo date "${mp.date}" (expected YYYY-MM)`);
        }
      }
    }

    if (!Array.isArray(p.images)) {
      errors.push(`${tag}: images must be an array`);
    } else {
      for (const imgUrl of p.images) {
        if (typeof imgUrl !== 'string' || !/^https:\/\//i.test(imgUrl)) {
          errors.push(`${tag}: reference image must be an https:// URL (got "${imgUrl}")`);
        }
      }
    }
  }

  // Check for orphaned source photos or orphaned thumbnails
  if (fs.existsSync(PHOTOS_DIR)) {
    const photoFiles = fs.readdirSync(PHOTOS_DIR, { withFileTypes: true })
      .filter(ent => ent.isFile() && /\.(jpe?g|png)$/i.test(ent.name))
      .map(ent => ent.name);

    const expectedThumbs = new Set();
    for (const file of photoFiles) {
      if (!referencedPhotos.has(file)) {
        errors.push(`Orphaned photo in photos/: ${file} is not referenced in plants.json`);
      }
      expectedThumbs.add(file.replace(/\.(jpe?g|png)$/i, '.webp'));
    }

    if (fs.existsSync(THUMBS_DIR)) {
      const thumbFiles = fs.readdirSync(THUMBS_DIR, { withFileTypes: true })
        .filter(ent => ent.isFile() && ent.name.toLowerCase().endsWith('.webp'))
        .map(ent => ent.name);
      for (const thumb of thumbFiles) {
        if (!expectedThumbs.has(thumb)) {
          errors.push(`Orphaned thumbnail in photos/thumbs/: ${thumb}`);
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(`Validation failed with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(`Validation passed: ${plants.length} plants, ${referencedPhotos.size} local photos & thumbnails verified.`);
}

main();
