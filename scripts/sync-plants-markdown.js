'use strict';

const fs = require('node:fs');
const path = require('node:path');
const classifyParis = require('../paris-classification.js');

const root = path.resolve(__dirname, '..');
const plantsPath = path.join(root, 'plants.json');
const markdownPath = path.join(root, 'plants.md');
const plants = JSON.parse(fs.readFileSync(plantsPath, 'utf8'));

if (!Array.isArray(plants)) {
  throw new TypeError('plants.json must contain an array');
}

const inline = value => `\`${String(value).replace(/`/g, '\\`')}\``;
const count = predicate => plants.filter(predicate).length;

const seasonLabels = { winter: '冬型种', summer: '夏型种', 'spring-autumn': '春秋型' };
const lightLabels = { 'full-sun': '全日照', 'bright-direct': '柔和直射', 'bright-indirect': '散射光' };

function parisSummary(plant) {
  if (plant.rainHardy === true) return '可露养耐雨';
  const paris = classifyParis(plant.minTemp);
  if (paris === 'shelter') return '阳台需防雨遮蔽';
  if (paris === 'indoor') return '冬季需入室';
  return '过冬待评估';
}

function formatTempRange(min, max) {
  const hasMin = Number.isFinite(min);
  const hasMax = Number.isFinite(max);
  if (!hasMin && !hasMax) return '耐温待核实';
  return `${hasMin ? `${min}°C` : '?'} ~ ${hasMax ? `${max}°C` : '?'}`;
}

function formatSources(plant) {
  const items = [];
  for (const [field, label] of [['minTemp', '最低温'], ['maxTemp', '最高温']]) {
    const sources = plant.temperatureSources?.[field] || [];
    for (const source of sources) {
      const cond = source.conditions ? `；条件：${source.conditions}` : '';
      items.push(`[${source.title}](${source.url})（${label}：${source.claim}${cond}）`);
    }
  }
  return items;
}

const lines = [
  '# 多肉植物资料库',
  '',
  '> 由 `node scripts/sync-plants-markdown.js` 从 `plants.json` 自动生成（参考图 URL 保存在 `plants.json`）。',
  '',
  '## 概览',
  '',
  `- 共 **${plants.length}** 株（在养 ${count(p => !p.dead)} / 已故 ${count(p => p.dead)}）｜状态：Confirmed ${count(p => p.status === 'Confirmed')} / Guessed ${count(p => p.status === 'Guessed')} / Unknown ${count(p => p.status === 'Unknown')}`,
  `- 巴黎过冬（` + '`minTemp ≤ -5°C`' + `）：可露养耐雨 ${count(p => p.rainHardy === true)} / 需防雨遮蔽 ${count(p => p.rainHardy !== true && classifyParis(p.minTemp) === 'shelter')} / 冬季入室 ${count(p => classifyParis(p.minTemp) === 'indoor')}`,
  `- 季型：冬型 ${count(p => p.season === 'winter')} / 夏型 ${count(p => p.season === 'summer')} / 春秋 ${count(p => p.season === 'spring-autumn')}｜光照：全日照 ${count(p => p.light === 'full-sun')} / 柔和直射 ${count(p => p.light === 'bright-direct')} / 散射光 ${count(p => p.light === 'bright-indirect')}`,
  '',
  '## 植物清单',
  ''
];

for (const plant of plants) {
  const titleParts = [`#${plant.id} ${plant.name}`];
  if (plant.zh) titleParts.push(`— ${plant.zh}`);
  if (plant.dead) titleParts.push('[已故]');
  lines.push(`### ${titleParts.join(' ')}`);

  const taxonParts = [];
  const fg = [plant.family, plant.genus].filter(Boolean).join(' / ');
  taxonParts.push(fg || '科属待核实');
  if (plant.nativeRange) taxonParts.push(`原生：${plant.nativeRange}`);
  taxonParts.push(plant.status);
  if (Number.isFinite(plant.rarity)) taxonParts.push(`★${plant.rarity}`);
  lines.push(`- **分类**：${taxonParts.join('｜')}`);

  const envParts = [formatTempRange(plant.minTemp, plant.maxTemp), parisSummary(plant)];
  if (plant.winterWaterStop === true) envParts.push('冬季断水');
  else if (plant.winterWaterStop === false) envParts.push('冬季可少水');
  if (seasonLabels[plant.season]) envParts.push(seasonLabels[plant.season]);
  if (lightLabels[plant.light]) envParts.push(lightLabels[plant.light]);
  lines.push(`- **环境**：${envParts.join('｜')}`);

  if (plant.careTip) {
    lines.push(`- **养护**：${plant.careTip}`);
  }

  if (plant.myPhotos?.length) {
    const photos = plant.myPhotos.map(p => `${inline(p.url)}${p.date ? ` (${p.date})` : ''}`).join('、');
    lines.push(`- **实拍**：${photos}`);
  }

  const sources = formatSources(plant);
  if (sources.length) {
    lines.push(`- **温度来源**：${sources.join('；')}`);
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
