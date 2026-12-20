'use strict';

(function (globalScope) {
  const classifyParisFn =
    typeof module !== 'undefined' && module.exports
      ? require('./paris-classification.js')
      : globalScope.classifyParis;

  const HORT_CODES = new Set(['hybrid', 'cultivar', 'selection']);
  const ISO_CODE_RE = /^[A-Z]{2}$/;
  const displayNamesCache = new Map();

  function getDisplayNames(lang) {
    const tag = lang === 'zh' ? 'zh-CN' : lang || 'en';
    if (!displayNamesCache.has(tag)) {
      displayNamesCache.set(tag, new Intl.DisplayNames([tag], { type: 'region' }));
    }
    return displayNamesCache.get(tag);
  }

  function isValidIsoRegion(code) {
    if (typeof code !== 'string' || !ISO_CODE_RE.test(code)) return false;
    try {
      const name = getDisplayNames('en').of(code);
      return Boolean(name && name !== code && name !== 'Unknown Region');
    } catch (_) {
      return false;
    }
  }

  function getCommonName(plant, localeObj) {
    if (!plant || !localeObj || !localeObj.names) return '';
    return localeObj.names[String(plant.id)] || '';
  }

  function formatOrigin(plant, lang, localeObj) {
    const originsMap = localeObj?.origins || {};
    const subsMap = localeObj?.originSubs || {};
    const card = localeObj?.card || {};
    const sep = lang === 'zh' ? '、' : ', ';
    const wrapParen = s => (lang === 'zh' ? `（${s}）` : ` (${s})`);

    const dn = getDisplayNames(lang);
    const geoNames = [];
    const hortNames = [];

    const codes = Array.isArray(plant?.origins) ? plant.origins : [];
    for (const code of codes) {
      if (HORT_CODES.has(code)) {
        if (originsMap[code]) hortNames.push(originsMap[code]);
      } else if (ISO_CODE_RE.test(code)) {
        geoNames.push(dn.of(code) || code);
      } else if (originsMap[code]) {
        geoNames.push(originsMap[code]);
      }
    }

    const sub = plant?.originSub ? (subsMap[plant.originSub] || '') : '';
    const nativePrefix = card.originNativePrefix || '';
    const hortPrefix = card.originHortPrefix || '';

    if (!geoNames.length && !hortNames.length) {
      const text = originsMap.unknown || '—';
      return {
        isHorticulturalOnly: false,
        text,
        fullLabel: `${nativePrefix}${text}`
      };
    }

    if (geoNames.length > 0) {
      const extras = [sub, ...hortNames].filter(Boolean).join(sep);
      const text = geoNames.join(sep) + (extras ? wrapParen(extras) : '');
      return {
        isHorticulturalOnly: false,
        text,
        fullLabel: `${nativePrefix}${text}`
      };
    }

    const text = hortNames.join(sep) + (sub ? wrapParen(sub) : '');
    return {
      isHorticulturalOnly: true,
      text,
      fullLabel: `${hortPrefix}${text}`
    };
  }

  function getSubstrateKey(plant) {
    if (plant?.genus === 'Schlumbergera') return 'epiphyte';
    if (['Lithops', 'Conophytum', 'Titanopsis', 'Fenestraria', 'Monilaria', 'Pleiospilos'].includes(plant?.genus)) {
      return 'mineral-80';
    }
    if (plant?.family === 'Cactaceae' || ['Agave', 'Euphorbia', 'Astrophytum'].includes(plant?.genus)) {
      return 'mineral-60';
    }
    return 'gritty';
  }

  function formatCareTip(plant, lang, localeObj) {
    const careGen = localeObj?.careGen;
    if (!careGen) return '';

    const lightKey = plant?.light && careGen.light[plant.light] ? plant.light : 'unknown';
    const subKey = getSubstrateKey(plant);
    const comma = lang === 'zh' ? '，' : ', ';
    const clause1 = [careGen.light[lightKey], careGen.substrate[subKey]].filter(Boolean).join(comma);

    const tier = typeof classifyParisFn === 'function' ? classifyParisFn(plant) : null;
    let winterKey = 'unknown';
    if (tier === 'outdoor' || tier === 'shelter') {
      winterKey = tier;
    } else if (tier) {
      const suffix = plant?.winterWaterStop === true
        ? '_stop'
        : plant?.season === 'winter'
          ? '_winter'
          : '_keep';
      winterKey = `${tier}${suffix}`;
    }

    const minTempStr = Number.isFinite(plant?.minTemp)
      ? `${plant.minTemp > 0 ? '+' : ''}${plant.minTemp}`
      : '?';
    const rawWinter = careGen.winter[winterKey] || careGen.winter.unknown || '';
    const clause2 = rawWinter.replace(/\{\{minTemp\}\}/g, minTempStr);

    const traitsMap = localeObj?.traits || {};
    const traitClauses = (Array.isArray(plant?.traits) ? plant.traits : [])
      .map(key => traitsMap[key])
      .filter(Boolean);

    const joiner = lang === 'zh' ? '；' : lang === 'fr' ? ' ; ' : '; ';
    const endPunct = lang === 'zh' ? '。' : '.';
    const combined = [clause1, clause2, ...traitClauses]
      .map(s => String(s).trim().replace(/[。.;\s]+$/, ''))
      .filter(Boolean)
      .join(joiner);

    return combined ? `${combined}${endPunct}` : '';
  }

  const CareGenerator = {
    isValidIsoRegion,
    getCommonName,
    formatOrigin,
    formatCareTip,
    getSubstrateKey
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CareGenerator;
  } else {
    globalScope.CareGenerator = CareGenerator;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
