'use strict';

const TIERS = {
  outdoor: {
    label: '🌧 全年露养耐雨',
    mdLabel: '全年露养耐雨',
    chipLabel: '全年露养耐雨',
    cssClass: 'p-outdoor',
    tip: '极耐寒（≤-8°C）且耐冬雨，巴黎阳台可全年露养（需高颗粒防积水）',
    searchTerms: '全年露养耐雨 可露养耐雨 耐淋雨'
  },
  shelter: {
    label: '☂ 防雨阳台过冬',
    mdLabel: '防雨阳台过冬',
    chipLabel: '防雨阳台过冬',
    cssClass: 'p-shelter',
    tip: '最低耐温 ≤ -8°C（留出盆栽安全裕度），靠墙防雨即可在阳台过冬',
    searchTerms: '防雨阳台过冬 需防雨 遮蔽'
  },
  'frost-buffer': {
    label: '🌤 轻霜缓冲',
    mdLabel: '轻霜缓冲（寒潮临搬）',
    chipLabel: '轻霜缓冲（-7~-1°C）',
    cssClass: 'p-frost-buffer',
    tip: '最低耐温 -7°C ~ -1°C：靠墙防雨可扛轻霜，强寒潮预警（≤ -2°C）时临时入室或套罩',
    searchTerms: '轻霜缓冲 寒潮临搬 冷棚 需防雨'
  },
  'cool-indoor': {
    label: '🏠 霜前入室',
    mdLabel: '霜前入室（冷亮窗台）',
    chipLabel: '霜前入室（0~4°C）',
    cssClass: 'p-cool-indoor',
    tip: '最低耐温 0°C ~ +4°C：初霜前（预报 ≤ 2°C）第二批入室，优先放偏凉亮窗台防徒长',
    searchTerms: '霜前入室 冬季需入室 冷亮窗台 需防雨'
  },
  'warm-indoor': {
    label: '🔥 早入室（暖室）',
    mdLabel: '早入室（温暖室内）',
    chipLabel: '早入室（≥5°C）',
    cssClass: 'p-warm-indoor',
    tip: '最低耐温 ≥ +5°C：深秋夜温跌破 8–10°C 即首批入室，需放温暖室内避冷风',
    searchTerms: '早入室 温暖室内 冬季需入室 怕冷'
  }
};

function classifyParis(input) {
  const isObj = input !== null && typeof input === 'object';
  const minTemp = isObj ? input.minTemp : input;
  const rainHardy = isObj ? input.rainHardy === true : false;

  if (!Number.isFinite(minTemp)) return null;
  if (rainHardy && minTemp <= -8) return 'outdoor';
  if (minTemp <= -8) return 'shelter';
  if (minTemp < 0) return 'frost-buffer';
  if (minTemp < 5) return 'cool-indoor';
  return 'warm-indoor';
}

function getMeta(tier, plant, localeParis) {
  const base = TIERS[tier];
  if (!base) return null;
  const localized = localeParis && localeParis[tier];
  const meta = localized
    ? {
        ...base,
        label: localized.label || base.label,
        mdLabel: localized.mdLabel || base.mdLabel,
        chipLabel: localized.chipLabel || base.chipLabel,
        tip: localized.tip || base.tip,
        searchTerms: localized.searchTerms || base.searchTerms,
        cssClass: base.cssClass
      }
    : { ...base };
  if ((tier === 'shelter' || tier === 'frost-buffer') && plant?.season === 'winter') {
    const suffix = (localeParis && localeParis.winterFreezeSuffix) || '；冬型种冬季浇水后 3 天内注意防冻';
    meta.tip += suffix;
  }
  return meta;
}

classifyParis.TIERS = TIERS;
classifyParis.getMeta = getMeta;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = classifyParis;
} else {
  globalThis.classifyParis = classifyParis;
}
