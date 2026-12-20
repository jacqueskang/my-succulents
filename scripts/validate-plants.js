'use strict';

const fs = require('node:fs');
const path = require('node:path');
const CareGenerator = require('../care-generator.js');

const ROOT = path.resolve(__dirname, '..');
const PLANTS_PATH = path.join(ROOT, 'plants.json');
const LOCALES_DIR = path.join(ROOT, 'locales');
const PHOTOS_DIR = path.join(ROOT, 'photos');
const THUMBS_DIR = path.join(PHOTOS_DIR, 'thumbs');

const VALID_STATUS = new Set(['Confirmed', 'Guessed', 'Unknown']);
const VALID_SEASON = new Set(['winter', 'summer', 'spring-autumn']);
const VALID_LIGHT = new Set(['full-sun', 'bright-direct', 'bright-indirect']);
const DEPRECATED_PLANT_FIELDS = ['temperatureSources', 'zh', 'nativeRange', 'careTip'];
const LOCALE_SKIP_TOP = new Set(['families', 'genera', 'names']);
const PHOTO_URL_RE = /^photos\/([^/]+)\.(jpe?g|png)$/i;
const DATE_RE = /^\d{4}-\d{2}$/;

function isPlainObject(v) {
  return Boolean(v && typeof v === 'object' && !Array.isArray(v));
}

function collectSharedKeys(obj, prefix = '', out = new Set()) {
  for (const [k, v] of Object.entries(obj)) {
    if (!prefix && LOCALE_SKIP_TOP.has(k)) continue;
    const full = prefix ? `${prefix}.${k}` : k;
    if (isPlainObject(v)) {
      collectSharedKeys(v, full, out);
    } else {
      out.add(full);
    }
  }
  return out;
}

function isPluralSibling(key, keySet) {
  const m = /^(.*)_(one|other)$/.exec(key);
  return Boolean(m && keySet.has(m[1]));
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

  const locales = {};
  for (const lng of ['zh', 'fr', 'en']) {
    const locPath = path.join(LOCALES_DIR, `${lng}.json`);
    if (!fs.existsSync(locPath)) {
      errors.push(`Missing locale file: locales/${lng}.json`);
      continue;
    }
    locales[lng] = JSON.parse(fs.readFileSync(locPath, 'utf8'));
  }

  const zhLocale = locales.zh || {};
  const FAMILY_ZH = zhLocale.families || {};
  const GENUS_ZH = zhLocale.genera || {};
  const ORIGINS_MAP = zhLocale.origins || {};
  const ORIGIN_SUBS = zhLocale.originSubs || {};
  const TRAITS_MAP = zhLocale.traits || {};

  // Check recursive key parity across zh, fr, en for all shared sections
  if (locales.zh && locales.fr && locales.en) {
    const keySets = {
      zh: collectSharedKeys(locales.zh),
      fr: collectSharedKeys(locales.fr),
      en: collectSharedKeys(locales.en)
    };
    const baseKeys = keySets.zh;
    for (const lng of ['fr', 'en']) {
      for (const k of baseKeys) {
        if (!keySets[lng].has(k)) {
          errors.push(`locales/${lng}.json missing key "${k}"`);
        }
      }
      for (const k of keySets[lng]) {
        if (!baseKeys.has(k) && !isPluralSibling(k, keySets[lng])) {
          errors.push(`locales/${lng}.json has extra key "${k}" not in locales/zh.json`);
        }
      }
    }
  }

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
    } else if (p.rainHardy === true && (!Number.isFinite(p.minTemp) || p.minTemp > -8)) {
      errors.push(`${tag}: rainHardy=true requires minTemp <= -8 (got ${p.minTemp})`);
    }

    if (p.rarity !== null && (!Number.isInteger(p.rarity) || p.rarity < 1 || p.rarity > 5)) {
      errors.push(`${tag}: rarity must be integer 1..5 or null`);
    }

    for (const field of DEPRECATED_PLANT_FIELDS) {
      if (field in p) {
        errors.push(`${tag}: deprecated/duplicated field "${field}" must not be present in plants.json`);
      }
    }

    if (!Array.isArray(p.origins) || p.origins.length === 0) {
      errors.push(`${tag}: origins must be a non-empty array`);
    } else {
      for (const code of p.origins) {
        if (!CareGenerator.isValidIsoRegion(code) && !ORIGINS_MAP[code]) {
          errors.push(`${tag}: unknown origin code "${code}"`);
        }
      }
    }

    if (p.originSub !== undefined && p.originSub !== null && !ORIGIN_SUBS[p.originSub]) {
      errors.push(`${tag}: unknown originSub "${p.originSub}"`);
    }

    if (p.traits !== undefined) {
      if (!Array.isArray(p.traits)) {
        errors.push(`${tag}: traits must be an array`);
      } else {
        const seenTraits = new Set();
        for (const tr of p.traits) {
          if (!TRAITS_MAP[tr]) {
            errors.push(`${tag}: unknown trait "${tr}"`);
          }
          if (seenTraits.has(tr)) {
            errors.push(`${tag}: duplicate trait "${tr}"`);
          }
          seenTraits.add(tr);
        }
      }
    }

    if (p.family && !FAMILY_ZH[p.family]) {
      errors.push(`${tag}: family "${p.family}" missing from locales/zh.json families`);
    }

    if (p.genus && !GENUS_ZH[p.genus]) {
      errors.push(`${tag}: genus "${p.genus}" missing from locales/zh.json genera`);
    }

    const zhName = zhLocale.names?.[String(p.id)];
    if (typeof zhName !== 'string' || !zhName.trim()) {
      errors.push(`${tag}: missing Chinese common name in locales/zh.json names["${p.id}"]`);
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

  // Validate every name entry in locales/{zh,fr,en}.json references an existing plant id
  for (const [lng, loc] of Object.entries(locales)) {
    const names = loc?.names || {};
    for (const idStr of Object.keys(names)) {
      const id = Number(idStr);
      if (!seenIds.has(id)) {
        errors.push(`locales/${lng}.json names["${idStr}"] does not match any plant id in plants.json`);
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

  console.log(`Validation passed: ${plants.length} plants, ${referencedPhotos.size} local photos & thumbnails, 3 locale packs verified.`);
}

main();
