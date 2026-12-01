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
const temperature = value => Number.isFinite(value) ? `${value}°C` : '未核实（null）';
const count = predicate => plants.filter(predicate).length;
const parisFor = plant => classifyParis(plant.minTemp);
const parisLabels = {
  shelter: '阳台需防雨/遮蔽',
  indoor: '冬季需入室'
};
const winterWaterLabels = {
  true: '是',
  false: '否',
  null: '未核实'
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
  `- 阳台需防雨/遮蔽（最低耐温 ≤ -2°C）：${count(p => parisFor(p) === 'shelter')}`,
  `- 冬季需入室（最低耐温 > -2°C）：${count(p => parisFor(p) === 'indoor')}`,
  `- 有实拍：${count(p => p.myPhotos?.length > 0)}`,
  `- 无实拍：${count(p => !p.myPhotos?.length)}`,
  `- 在养：${count(p => !p.dead)}`,
  `- 已故：${count(p => p.dead)}`,
  '',
  '## 字段说明',
  '',
  '- `minTemp`：最低耐受温度；`maxTemp`：最高耐受温度。数值仅在有来源明确支持时填写。',
  '- `family`：科；`genus`：属。未核实前为 `null`。',
  '- `nativeRange`：原生分布区；仅记录有明确来源支持的原生范围，未确认时为 `null`。GBIF 观察记录地点不直接等同于原生分布。',
  '- `winterWaterStop`：冬季休眠期间是否需要彻底断水；`true` = 是，`false` = 不要求彻底断水，`null` = 未核实。',
  '- `rainHardy`：巴黎冬季露天淋雨耐受；`true` = 极耐寒且耐冬雨可露养，`false` = 需防雨或入室。',
  '- `season`：生长季型；`winter` = 冬型种，`summer` = 夏型种，`spring-autumn` = 春秋型。',
  '- `light`：光照需求；`full-sun` = 全日照，`bright-direct` = 柔和直射，`bright-indirect` = 明亮散射光。',
  '- `rarity`：稀有度评分，范围 `1`–`5`（`5` = 最稀有），`null` = 尚未鉴定或未评级。',
  '- `careTip`：简短的植物养护建议；`null` = 尚未补充或核实。',
  '- 温度仅在有明确可靠来源时填写；`null` 表示本次核验未找到足够证据。',
  '  - 巴黎冬季估算只根据 `minTemp`：`minTemp ≤ -2°C` 标记为阳台需防雨/遮蔽，较高温度标记为冬季需入室；该估算不判断露天淋雨耐受。缺少 `minTemp` 时标为待评估。',
  '- 实拍照片保留照片日期和本地路径；参考图片保留原始 URL。温度为摄氏度。',
  ''
];

for (const plant of plants) {
  lines.push(`## Plant #${plant.id}`, '');
  lines.push(`- 学名：${inline(plant.name)}`);
  lines.push(`- 中文名：${plant.zh || '未提供'}`);
  lines.push(`- 科（family）：${plant.family || '待核实'}`);
  lines.push(`- 属（genus）：${plant.genus || '待核实'}`);
  lines.push(`- 原生分布区（nativeRange）：${plant.nativeRange || '待核实'}`);
  lines.push(`- 鉴定状态：${inline(plant.status)}`);
  lines.push(`- 稀有度（rarity）：${Number.isFinite(plant.rarity) ? `${plant.rarity}/5` : '待定'}`);
  lines.push(`- 最低耐受温度（minTemp）：${temperature(plant.minTemp)}`);
  lines.push(`- 最高耐受温度（maxTemp）：${temperature(plant.maxTemp)}`);
  const seasonLabels = { winter: '冬型种', summer: '夏型种', 'spring-autumn': '春秋型' };
  const lightLabels = { 'full-sun': '全日照', 'bright-direct': '柔和直射', 'bright-indirect': '散射光' };
  lines.push(`- 冬季是否彻底断水（winterWaterStop）：${winterWaterLabels[String(plant.winterWaterStop)] ?? '未核实'}`);
  lines.push(`- 巴黎露养耐淋雨（rainHardy）：${plant.rainHardy ? '是（可露养耐雨）' : '否（需防雨或入室）'}`);
  lines.push(`- 生长季型（season）：${seasonLabels[plant.season] || '待核实'}`);
  lines.push(`- 光照需求（light）：${lightLabels[plant.light] || '待核实'}`);
  lines.push(`- 养护建议（careTip）：${plant.careTip || '待补充/核实'}`);
  const paris = parisFor(plant);
  lines.push(`- 巴黎冬季估算（仅按 minTemp，不含淋雨耐受）：${paris ? `${inline(paris)} — ${parisLabels[paris]}` : '待评估（最低温数据不足）'}`);
  for (const [field, label] of [['minTemp', '最低耐受温度'], ['maxTemp', '最高耐受温度']]) {
    const sources = plant.temperatureSources?.[field] || [];
    lines.push(`- ${label}来源：`);
    if (sources.length) {
      for (const source of sources) {
        const conditions = source.conditions ? `；条件：${source.conditions}` : '';
        lines.push(`  - [${source.title}](${source.url}) — ${source.claim}${conditions}`);
      }
    } else {
      lines.push('  - 暂无已核实来源；当前温度值未核实。');
    }
  }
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
