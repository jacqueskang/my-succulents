'use strict';

const fs = require('node:fs');
const path = require('node:path');
const classifyParis = require('../paris-classification.js');
const CareGenerator = require('../care-generator.js');

const root = path.resolve(__dirname, '..');
const plantsPath = path.join(root, 'plants.json');
const zhLocalePath = path.join(root, 'locales', 'zh.json');
const markdownPath = path.join(root, 'plants.md');
const plants = JSON.parse(fs.readFileSync(plantsPath, 'utf8'));
const zhLocale = JSON.parse(fs.readFileSync(zhLocalePath, 'utf8'));

if (!Array.isArray(plants)) {
  throw new TypeError('plants.json must contain an array');
}

const inline = value => `\`${String(value).replace(/`/g, '\\`')}\``;
const count = predicate => plants.filter(predicate).length;

const seasonLabels = zhLocale.season;
const lightLabels = {
  'full-sun': '全日照',
  'bright-direct': '柔和直射',
  'bright-indirect': '散射光'
};
const statusLabels = {
  Confirmed: zhLocale.badges.Confirmed,
  Guessed: zhLocale.badges.Guessed,
  Unknown: zhLocale.badges.Unknown
};

function parisSummary(plant) {
  const tier = classifyParis(plant);
  return classifyParis.getMeta(tier, plant, zhLocale.paris)?.mdLabel || zhLocale.specs.overwinterPending;
}

function formatTempRange(min, max) {
  const hasMin = Number.isFinite(min);
  const hasMax = Number.isFinite(max);
  if (!hasMin && !hasMax) return '耐温待核实';
  return `${hasMin ? `${min}°C` : '?'} ~ ${hasMax ? `${max}°C` : '?'}`;
}

const lines = [
  '# 多肉植物资料库',
  '',
  '> 由 `node scripts/sync-plants-markdown.js` 从 `plants.json` 与 `locales/zh.json` 自动生成（参考图 URL 保存在 `plants.json`）。',
  '',
  '## 概览',
  '',
  `- 共 **${plants.length}** 株（在养 ${count(p => !p.dead)} / 已故 ${count(p => p.dead)}）｜状态：已确认 ${count(p => p.status === 'Confirmed')} / 待确认 ${count(p => p.status === 'Guessed')} / 未知 ${count(p => p.status === 'Unknown')}`,
  `- 巴黎过冬（5 档）：全年露养耐雨 ${count(p => classifyParis(p) === 'outdoor')} / 防雨阳台过冬 ${count(p => classifyParis(p) === 'shelter')} / 轻霜缓冲 ${count(p => classifyParis(p) === 'frost-buffer')} / 霜前入室 ${count(p => classifyParis(p) === 'cool-indoor')} / 早入室 ${count(p => classifyParis(p) === 'warm-indoor')}`,
  `- 季型：冬型 ${count(p => p.season === 'winter')} / 夏型 ${count(p => p.season === 'summer')} / 春秋 ${count(p => p.season === 'spring-autumn')}｜光照：全日照 ${count(p => p.light === 'full-sun')} / 柔和直射 ${count(p => p.light === 'bright-direct')} / 散射光 ${count(p => p.light === 'bright-indirect')}`,
  '',
  '## 植物清单',
  ''
];

for (const plant of plants) {
  const zhName = CareGenerator.getCommonName(plant, zhLocale);
  const titleParts = [`#${plant.id} ${plant.name}`];
  if (zhName) titleParts.push(`— ${zhName}`);
  if (plant.dead) titleParts.push('[已故]');
  lines.push(`### ${titleParts.join(' ')}`);

  const taxonParts = [];
  const fg = [plant.family, plant.genus].filter(Boolean).join(' / ');
  taxonParts.push(fg || '科属待核实');
  const origin = CareGenerator.formatOrigin(plant, 'zh', zhLocale);
  taxonParts.push(origin.fullLabel);
  taxonParts.push(statusLabels[plant.status] || plant.status);
  if (Number.isFinite(plant.rarity)) taxonParts.push(`★${plant.rarity}`);
  lines.push(`- **分类**：${taxonParts.join('｜')}`);

  const envParts = [formatTempRange(plant.minTemp, plant.maxTemp), parisSummary(plant)];
  if (plant.winterWaterStop === true) envParts.push('冬季断水');
  else if (plant.winterWaterStop === false) envParts.push('冬季可少水');
  if (seasonLabels[plant.season]) envParts.push(seasonLabels[plant.season]);
  if (lightLabels[plant.light]) envParts.push(lightLabels[plant.light]);
  lines.push(`- **环境**：${envParts.join('｜')}`);

  const careTip = CareGenerator.formatCareTip(plant, 'zh', zhLocale);
  if (careTip) {
    lines.push(`- **养护**：${careTip}`);
  }

  if (plant.myPhotos?.length) {
    const photos = plant.myPhotos.map(p => `${inline(p.url)}${p.date ? ` (${p.date})` : ''}`).join('、');
    lines.push(`- **实拍**：${photos}`);
  }

  lines.push('');
}

const markdown = `${lines.join('\n').trimEnd()}\n`;
if (fs.existsSync(markdownPath) && fs.readFileSync(markdownPath, 'utf8') === markdown) {
  console.log('plants.md is already up to date.');
} else {
  fs.writeFileSync(markdownPath, markdown, 'utf8');
  console.log(`Updated plants.md from ${plants.length} plants in plants.json.`);
}
