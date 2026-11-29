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
const parisFor = plant => classifyParis(plant.minTemp, plant.wetTemp);
const parisLabels = {
  outdoor: '巴黎露养可过冬',
  shelter: '需防雨/遮蔽过冬',
  indoor: '冬季需入室'
};
const lines = [
  '# 多肉植物资料库',
  '',
  '> 本文由 `node scripts/sync-plants-markdown.js` 从 `plants.json` 生成，供 Notebook 检索与问答使用；pre-commit hook 会自动重建并暂存本文。',
  '',
  '## 数据概览',
  '',
  `- 植物总数：${plants.length}`,
  `- Confirmed：${count(p => p.status === 'Confirmed')}`,
  `- Guessed：${count(p => p.status === 'Guessed')}`,
  `- Unknown：${count(p => p.status === 'Unknown')}`,
  `- 巴黎露养可过冬（湿冷耐受 ≤ -5°C）：${count(p => parisFor(p) === 'outdoor')}`,
  `- 需防雨/遮蔽过冬（干冷耐受 ≤ -2°C，且湿冷耐受 > -5°C）：${count(p => parisFor(p) === 'shelter')}`,
  `- 冬季需入室（干冷耐受 > -2°C）：${count(p => parisFor(p) === 'indoor')}`,
  `- 有实拍：${count(p => p.myPhotos?.length > 0)}`,
  `- 无实拍：${count(p => !p.myPhotos?.length)}`,
  `- 在养：${count(p => !p.dead)}`,
  `- 已故：${count(p => p.dead)}`,
  '',
  '## 字段说明',
  '',
  '- `minTemp`：干燥环境下的最低耐受温度。',
  '- `wetTemp`：湿润、淋雨环境下的最低耐受温度。',
  '  - 巴黎冬季分类根据耐温估算：湿冷耐受 `wetTemp ≤ -5°C` 为露养；否则干冷耐受 `minTemp ≤ -2°C` 为防雨/遮蔽；其余为入室。任一温度缺失时标为待评估。',
  '- 实拍照片保留照片日期和本地路径；参考图片保留原始 URL。温度为摄氏度。',
  ''
];

for (const plant of plants) {
  lines.push(`## Plant #${plant.id}`, '');
  lines.push(`- 学名：${inline(plant.name)}`);
  lines.push(`- 中文名：${plant.zh || '未提供'}`);
  lines.push(`- 鉴定状态：${inline(plant.status)}`);
  lines.push(`- 干燥耐受最低温（minTemp）：${plant.minTemp ?? '未提供'}°C`);
  lines.push(`- 湿润淋雨耐受最低温（wetTemp）：${plant.wetTemp ?? '未提供'}°C`);
  const paris = parisFor(plant);
  lines.push(`- 巴黎冬季分类（按 minTemp/wetTemp 估算）：${paris ? `${inline(paris)} — ${parisLabels[paris]}` : '待评估（温度数据不足）'}`);
  lines.push(`- 在养状态：${plant.dead ? '已故' : '在养'}`);
  lines.push('- 我的实拍：');
  if (plant.myPhotos?.length) {
    for (const photo of plant.myPhotos) {
      lines.push(`  - 日期：${inline(photo.date || '未注明')}；文件：${inline(photo.url)}`);
    }
  } else {
    lines.push('  - 无');
  }
  lines.push('- 参考图片：');
  if (plant.images?.length) {
    for (const image of plant.images) lines.push(`  - ${inline(image)}`);
  } else {
    lines.push('  - 无');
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
