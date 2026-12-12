'use strict';

let PLANTS = [];
const PLANT_BY_ID = new Map();

const FAMILY_ZH = {
  Crassulaceae: '景天科',
  Asphodelaceae: '阿福花科',
  Asparagaceae: '天门冬科',
  Asteraceae: '菊科',
  Euphorbiaceae: '大戟科',
  Aizoaceae: '番杏科',
  Cactaceae: '仙人掌科',
  Piperaceae: '胡椒科',
  Didiereaceae: '刺戟木科',
  Anacampserotaceae: '回欢草科'
};

const GENUS_ZH = {
  Crassula: '青锁龙属',
  Echeveria: '拟石莲花属',
  Sedum: '景天属',
  Aeonium: '莲花掌属',
  Agave: '龙舌兰属',
  Cotyledon: '银波锦属',
  Haworthia: '十二卷属',
  Euphorbia: '大戟属',
  Haworthiopsis: '条纹十二卷属',
  Curio: '千里光/仙人笔属',
  Graptoveria: '风车石莲属',
  Pachyphytum: '厚叶草属',
  Sedeveria: '景天石莲属',
  Aloe: '芦荟属',
  Kalanchoe: '伽蓝菜属',
  Portulacaria: '马齿苋树属',
  Petrosedum: '岩景天属',
  Peperomia: '草胡椒属',
  Kleinia: '仙人笔属',
  Anacampseros: '回欢草属',
  Aristaloe: '绫锦芦荟属',
  Astrophytum: '星球属',
  Cleistocactus: '管花柱属',
  Conophytum: '肉锥花属',
  Delosperma: '露子花属',
  Dracaena: '龙血树/虎尾兰属',
  Espostoa: '老乐柱属',
  Fenestraria: '棒叶花属',
  Gasteraloe: '鲨鱼掌芦荟属',
  Gasteria: '鲨鱼掌属',
  Glottiphyllum: '舌叶花属',
  Graptopetalum: '风车草属',
  Graptosedum: '风车景天属',
  Gymnocalycium: '裸萼球属',
  Lithops: '生石花属',
  Mammillaria: '乳突球属',
  Opuntia: '仙人掌属',
  Pachyveria: '厚叶石莲属',
  Phedimus: '费菜属',
  Pilosocereus: '毛柱属',
  Sansevieria: '虎尾兰属',
  Schlumbergera: '蟹爪兰属',
  Sempervivum: '长生草属',
  Sinocrassula: '石莲属',
  Titanopsis: '天女属'
};

const ALLOWED_LIFE = new Set(['alive', 'all', 'dead']);
const ALLOWED_SORT = new Set(['id', 'rarity-desc', 'rarity-asc', 'temp-desc', 'temp-asc']);
const ALLOWED_PARIS = new Set(Object.keys(classifyParis.TIERS));
const ALLOWED_WATER = new Set(['stop', 'keep']);
const ALLOWED_SEASON = new Set(['winter', 'summer', 'spring-autumn']);
const ALLOWED_LIGHT = new Set(['full-sun', 'bright-direct', 'bright-indirect']);
const ALLOWED_STATUS = new Set(['Confirmed', 'Guessed', 'Unknown']);

const CHIP_LABELS = {
  paris: Object.fromEntries(
    Object.entries(classifyParis.TIERS).map(([k, v]) => [k, v.chipLabel])
  ),
  water: {
    stop: '冬季彻底断水',
    keep: '冬季可少水'
  },
  season: {
    winter: '冬型种',
    summer: '夏型种',
    'spring-autumn': '春秋型'
  },
  light: {
    'full-sun': '全日照',
    'bright-direct': '柔和直射',
    'bright-indirect': '散射光'
  },
  status: {
    Confirmed: '已确认',
    Guessed: '待确认',
    Unknown: '未知'
  },
  flags: {
    rare: '高稀有 ★4–5',
    hardy: '耐严寒 ≤-8°C'
  }
};

const state = {
  life: 'alive',
  search: '',
  family: '',
  genus: '',
  sort: 'id',
  paris: new Set(),
  water: new Set(),
  season: new Set(),
  light: new Set(),
  status: new Set(),
  flags: new Set()
};

let urlHadExplicitLife = false;
let searchDebounceTimer = null;
let toastTimer = null;
let highlightTimer = null;

const EMPTY_IMG_DATA_URI = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

let lbPhotos = [];
let lbIndex = 0;
let lbTriggerEl = null;
let lbTouchStartX = 0;
let lbTouchStartY = 0;

function getThumbUrl(url) {
  if (!url) return url;
  if (/^https?:\/\/(static\.inaturalist\.org|inaturalist-open-data\.s3\.amazonaws\.com)\//i.test(url)) {
    return url.replace(/\/large\.(jpe?g|png|webp)(\?.*)?$/i, '/medium.$1$2');
  }
  const localMatch = /^photos\/([^/]+)\.(jpe?g|png)$/i.exec(url);
  if (localMatch) {
    return `photos/thumbs/${localMatch[1]}.webp`;
  }
  return url;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function computeParisBucket(plant) {
  return classifyParis(plant) || 'unknown';
}

function buildHaystack(p) {
  const dates = (p.myPhotos || []).map(x => x.date || '').join(' ');
  const deadTxt = p.dead ? '已故 已死 死了 dead rip' : '';
  const waterTxt = p.winterWaterStop === true
    ? '冬季彻底断水 断水'
    : p.winterWaterStop === false
      ? '冬季可少水 不要求断水'
      : '';
  const parisMeta = classifyParis.getMeta(p._parisBucket, p);
  const rainTxt = parisMeta ? parisMeta.searchTerms : '';
  const seasonTxt = p.season === 'winter'
    ? '冬型种'
    : p.season === 'summer'
      ? '夏型种'
      : p.season === 'spring-autumn'
        ? '春秋型'
        : '';
  const lightTxt = p.light === 'full-sun'
    ? '全日照'
    : p.light === 'bright-direct'
      ? '柔和直射'
      : p.light === 'bright-indirect'
        ? '散射光'
        : '';
  const statusZh = p.status === 'Confirmed'
    ? '已确认'
    : p.status === 'Guessed'
      ? '待确认'
      : p.status === 'Unknown'
        ? '未知'
        : '';
  const rarityTxt = Number.isFinite(p.rarity) ? `稀有度 ★${p.rarity}` : '';
  const famZh = p.family && FAMILY_ZH[p.family] ? FAMILY_ZH[p.family] : '';
  const genZh = p.genus && GENUS_ZH[p.genus] ? GENUS_ZH[p.genus] : '';
  const minTxt = Number.isFinite(p.minTemp) ? `${p.minTemp}°c` : '';
  const maxTxt = Number.isFinite(p.maxTemp) ? `${p.maxTemp}°c` : '';

  return [
    `#${p.id}`,
    String(p.id),
    p.name || '',
    p.zh || '',
    p.family || '',
    famZh,
    p.genus || '',
    genZh,
    p.nativeRange || '',
    p.careTip || '',
    p.status || '',
    statusZh,
    dates,
    deadTxt,
    waterTxt,
    rainTxt,
    seasonTxt,
    lightTxt,
    rarityTxt,
    minTxt,
    maxTxt
  ].join(' ').toLowerCase();
}

function parseSetParam(params, key, allowed, targetSet) {
  targetSet.clear();
  const raw = params.get(key);
  if (!raw) return;
  raw.split(',').map(v => v.trim()).filter(Boolean).forEach(v => {
    if (allowed.has(v)) targetSet.add(v);
  });
}

function readStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const lifeParam = params.get('life');
  if (lifeParam && ALLOWED_LIFE.has(lifeParam)) {
    state.life = lifeParam;
    urlHadExplicitLife = true;
  } else {
    state.life = 'alive';
    urlHadExplicitLife = false;
  }

  state.search = params.get('q') || '';
  state.family = params.get('family') || '';
  state.genus = params.get('genus') || '';

  const sortParam = params.get('sort');
  state.sort = sortParam && ALLOWED_SORT.has(sortParam) ? sortParam : 'id';

  state.paris.clear();
  const rawParis = params.get('paris');
  if (rawParis) {
    rawParis.split(',').map(v => v.trim()).filter(Boolean).forEach(v => {
      if (ALLOWED_PARIS.has(v)) state.paris.add(v);
      else if (v === 'rain-hardy') state.paris.add('outdoor');
      else if (v === 'paris-shelter') state.paris.add('shelter');
      else if (v === 'paris-indoor') {
        state.paris.add('cool-indoor');
        state.paris.add('warm-indoor');
      }
    });
  }
  parseSetParam(params, 'water', ALLOWED_WATER, state.water);
  parseSetParam(params, 'season', ALLOWED_SEASON, state.season);
  parseSetParam(params, 'light', ALLOWED_LIGHT, state.light);
  parseSetParam(params, 'status', ALLOWED_STATUS, state.status);

  state.flags.clear();
  if (params.get('rare') === '1') state.flags.add('rare');
  if (params.get('hardy') === '1') state.flags.add('hardy');
}

function writeStateToUrl() {
  const params = new URLSearchParams();
  if (state.search.trim()) params.set('q', state.search.trim());
  if (state.life !== 'alive') params.set('life', state.life);
  if (state.family) params.set('family', state.family);
  if (state.genus) params.set('genus', state.genus);
  if (state.sort !== 'id') params.set('sort', state.sort);
  if (state.paris.size) params.set('paris', [...state.paris].join(','));
  if (state.water.size) params.set('water', [...state.water].join(','));
  if (state.season.size) params.set('season', [...state.season].join(','));
  if (state.light.size) params.set('light', [...state.light].join(','));
  if (state.status.size) params.set('status', [...state.status].join(','));
  if (state.flags.has('rare')) params.set('rare', '1');
  if (state.flags.has('hardy')) params.set('hardy', '1');

  const query = params.toString();
  const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
  history.replaceState(null, '', nextUrl);
}

function syncControlsFromState() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput && searchInput.value !== state.search) {
    searchInput.value = state.search;
  }

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.value = state.sort;

  document.querySelectorAll('.life-btn[data-life]').forEach(btn => {
    const active = btn.dataset.life === state.life;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll('#filterPanel button[data-group]').forEach(btn => {
    const group = btn.dataset.group;
    const value = btn.dataset.value;
    const set = state[group];
    const active = set instanceof Set && set.has(value);
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function populateTaxonFilters() {
  const famSelect = document.getElementById('familySelect');
  const genSelect = document.getElementById('genusSelect');

  const famCounts = new Map();
  PLANTS.forEach(p => {
    if (p.family) famCounts.set(p.family, (famCounts.get(p.family) || 0) + 1);
  });
  if (state.family && !famCounts.has(state.family)) {
    state.family = '';
  }
  const famOptions = [...famCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([fam, cnt]) => {
      const zh = FAMILY_ZH[fam] ? `${FAMILY_ZH[fam]} ` : '';
      return `<option value="${escapeHtml(fam)}">${zh}${escapeHtml(fam)} (${cnt})</option>`;
    });
  famSelect.innerHTML = `<option value="">全部科 (${famCounts.size})</option>` + famOptions.join('');
  famSelect.value = state.family;

  const genCounts = new Map();
  PLANTS.forEach(p => {
    if (p.genus && (!state.family || p.family === state.family)) {
      genCounts.set(p.genus, (genCounts.get(p.genus) || 0) + 1);
    }
  });
  if (state.genus && !genCounts.has(state.genus)) {
    state.genus = '';
  }
  const genOptions = [...genCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([gen, cnt]) => {
      const zh = GENUS_ZH[gen] ? `${GENUS_ZH[gen]} ` : '';
      return `<option value="${escapeHtml(gen)}">${zh}${escapeHtml(gen)} (${cnt})</option>`;
    });
  genSelect.innerHTML = `<option value="">全部属 (${genCounts.size})</option>` + genOptions.join('');
  genSelect.value = state.genus;
}

function matchesPlant(p, options = {}) {
  const exclude = options.exclude || '';

  if (exclude !== 'life') {
    if (state.life === 'alive' && p.dead) return false;
    if (state.life === 'dead' && !p.dead) return false;
  }

  if (state.family && p.family !== state.family) return false;
  if (state.genus && p.genus !== state.genus) return false;

  if (exclude !== 'paris' && state.paris.size > 0) {
    if (!state.paris.has(p._parisBucket)) return false;
  }

  if (exclude !== 'water' && state.water.size > 0) {
    const waterVal = p.winterWaterStop === true ? 'stop' : p.winterWaterStop === false ? 'keep' : 'unknown';
    if (!state.water.has(waterVal)) return false;
  }

  if (exclude !== 'season' && state.season.size > 0) {
    if (!state.season.has(p.season)) return false;
  }

  if (exclude !== 'light' && state.light.size > 0) {
    if (!state.light.has(p.light)) return false;
  }

  if (exclude !== 'status' && state.status.size > 0) {
    if (!state.status.has(p.status)) return false;
  }

  if (exclude !== 'flag:rare' && state.flags.has('rare')) {
    if (!(Number.isFinite(p.rarity) && p.rarity >= 4)) return false;
  }

  if (exclude !== 'flag:hardy' && state.flags.has('hardy')) {
    if (!(Number.isFinite(p.minTemp) && p.minTemp <= -8)) return false;
  }

  const tokens = state.search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length > 0) {
    for (const token of tokens) {
      if (!p._haystack.includes(token)) return false;
    }
  }

  return true;
}

function sortPlants(list) {
  if (state.sort === 'id') {
    return [...list].sort((a, b) => a.id - b.id);
  }
  if (state.sort === 'temp-desc') {
    return [...list].sort((a, b) => {
      const aOk = Number.isFinite(a.minTemp);
      const bOk = Number.isFinite(b.minTemp);
      if (aOk !== bOk) return aOk ? -1 : 1;
      if (aOk && bOk && b.minTemp !== a.minTemp) return b.minTemp - a.minTemp;
      return a.id - b.id;
    });
  }
  if (state.sort === 'temp-asc') {
    return [...list].sort((a, b) => {
      const aOk = Number.isFinite(a.minTemp);
      const bOk = Number.isFinite(b.minTemp);
      if (aOk !== bOk) return aOk ? -1 : 1;
      if (aOk && bOk && a.minTemp !== b.minTemp) return a.minTemp - b.minTemp;
      return a.id - b.id;
    });
  }
  if (state.sort === 'rarity-desc') {
    return [...list].sort((a, b) => {
      const aOk = Number.isFinite(a.rarity);
      const bOk = Number.isFinite(b.rarity);
      if (aOk !== bOk) return aOk ? -1 : 1;
      if (aOk && bOk && b.rarity !== a.rarity) return b.rarity - a.rarity;
      return a.id - b.id;
    });
  }
  if (state.sort === 'rarity-asc') {
    return [...list].sort((a, b) => {
      const aOk = Number.isFinite(a.rarity);
      const bOk = Number.isFinite(b.rarity);
      if (aOk !== bOk) return aOk ? -1 : 1;
      if (aOk && bOk && a.rarity !== b.rarity) return a.rarity - b.rarity;
      return a.id - b.id;
    });
  }
  return list;
}

function getAllPhotos(p) {
  const list = [];
  const mineUrls = new Set();
  (p.myPhotos || []).forEach(mp => {
    mineUrls.add(mp.url);
    list.push({ url: mp.url, date: mp.date || '', mine: true });
  });
  (p.images || []).forEach(u => {
    if (!mineUrls.has(u)) list.push({ url: u, date: '', mine: false });
  });
  return list;
}

function rarityBadge(r) {
  if (!Number.isFinite(r) || r < 1 || r > 5) {
    return '<span class="badge r-unknown" title="稀有度待定">★?</span>';
  }
  const labels = {
    1: '常见',
    2: '较常见',
    3: '中等',
    4: '较稀有',
    5: '极稀有'
  };
  const label = labels[r] || '';
  return `<span class="badge r-${r}" title="稀有度 ${r}/5（${label}）">★${r}</span>`;
}

function statusBadge(status) {
  if (status === 'Guessed') {
    return '<span class="badge Guessed" title="学名待进一步确认">待确认</span>';
  }
  if (status === 'Unknown') {
    return '<span class="badge Unknown" title="尚未鉴定品种">未知</span>';
  }
  return '';
}

function formatTemp(t) {
  return `${t > 0 ? '+' : ''}${t}°C`;
}

function renderSpecs(p) {
  const items = [];

  // 1. Overwintering / Paris
  const parisMeta = classifyParis.getMeta(p._parisBucket, p);
  if (parisMeta) {
    items.push(`<span class="spec-item spec-paris ${parisMeta.cssClass}" title="${escapeHtml(parisMeta.tip)}">${parisMeta.label}</span>`);
  } else {
    items.push('<span class="spec-item" title="缺少最低耐温数据，无法估算">待评估越冬</span>');
  }

  // 2. Temperature range
  const hasMin = Number.isFinite(p.minTemp);
  const hasMax = Number.isFinite(p.maxTemp);
  if (hasMin || hasMax) {
    const fmin = hasMin ? formatTemp(p.minTemp) : '待核实';
    const fmax = hasMax ? formatTemp(p.maxTemp) : '待核实';
    items.push(`<span class="spec-item" title="最低耐温 ${fmin} / 最高耐温 ${fmax}">🌡 ${fmin} ~ ${fmax}</span>`);
  } else {
    items.push('<span class="spec-item" title="尚无可靠耐温数据">🌡 耐温待核实</span>');
  }

  // 3. Season
  const seasonLabels = { winter: '冬型种', summer: '夏型种', 'spring-autumn': '春秋型' };
  const seasonTips = {
    winter: '冬型种：秋冬春生长、盛夏休眠控水',
    summer: '夏型种：春夏生长、冬季休眠控水',
    'spring-autumn': '春秋型：春秋生长、冬夏极端温度减水'
  };
  if (seasonLabels[p.season]) {
    items.push(`<span class="spec-item" title="${seasonTips[p.season]}">${seasonLabels[p.season]}</span>`);
  }

  // 4. Light
  const lightLabels = {
    'full-sun': '☀ 全日照',
    'bright-direct': '🌤 柔和直射',
    'bright-indirect': '⛅ 散射光'
  };
  const lightTips = {
    'full-sun': '全日照：需充足直射光（每日 5–6+ 小时）',
    'bright-direct': '柔和直射：明亮光带柔和日照，盛夏避正午暴晒',
    'bright-indirect': '散射光：明亮散射光/东窗，忌强光直晒'
  };
  if (lightLabels[p.light]) {
    items.push(`<span class="spec-item" title="${lightTips[p.light]}">${lightLabels[p.light]}</span>`);
  }

  // 5. Winter water
  if (p.winterWaterStop === true) {
    items.push('<span class="spec-item spec-warn" title="冬季休眠期间需要彻底停止浇水">💧 冬季断水</span>');
  } else if (p.winterWaterStop === false) {
    items.push('<span class="spec-item" title="不要求彻底断水；仍需按植物状态和土壤干湿调整">💧 冬季可少水</span>');
  } else {
    items.push('<span class="spec-item" title="尚无可靠依据确认冬季是否需要彻底断水">💧 冬水未核实</span>');
  }

  return `<div class="care-specs">${items.join('')}</div>`;
}

function updateSiteSummary() {
  const total = PLANTS.length;
  const alive = PLANTS.filter(p => !p.dead).length;
  const dead = total - alive;
  const famCount = new Set(PLANTS.map(p => p.family).filter(Boolean)).size;
  const genCount = new Set(PLANTS.map(p => p.genus).filter(Boolean)).size;
  const el = document.getElementById('siteSummary');
  if (el) {
    el.textContent = `巴黎阳台多肉图鉴 · 共 ${total} 株（${alive} 在养 · ${dead} 已故）· ${famCount} 科 ${genCount} 属`;
  }
}

function updateFacetCounts() {
  // Life switcher counts (exclude life dimension)
  let lifeAll = 0;
  let lifeAlive = 0;
  let lifeDead = 0;
  PLANTS.forEach(p => {
    if (!matchesPlant(p, { exclude: 'life' })) return;
    lifeAll += 1;
    if (p.dead) lifeDead += 1;
    else lifeAlive += 1;
  });
  document.getElementById('cLifeAlive').textContent = lifeAlive;
  document.getElementById('cLifeAll').textContent = lifeAll;
  document.getElementById('cLifeDead').textContent = lifeDead;

  // Faceted pill counts inside #filterPanel
  const groupCounts = {
    paris: { outdoor: 0, shelter: 0, 'frost-buffer': 0, 'cool-indoor': 0, 'warm-indoor': 0 },
    water: { stop: 0, keep: 0 },
    season: { winter: 0, summer: 0, 'spring-autumn': 0 },
    light: { 'full-sun': 0, 'bright-direct': 0, 'bright-indirect': 0 },
    status: { Confirmed: 0, Guessed: 0, Unknown: 0 },
    flags: { rare: 0, hardy: 0 }
  };

  PLANTS.forEach(p => {
    if (matchesPlant(p, { exclude: 'paris' }) && groupCounts.paris[p._parisBucket] !== undefined) {
      groupCounts.paris[p._parisBucket] += 1;
    }
    if (matchesPlant(p, { exclude: 'water' })) {
      if (p.winterWaterStop === true) groupCounts.water.stop += 1;
      else if (p.winterWaterStop === false) groupCounts.water.keep += 1;
    }
    if (matchesPlant(p, { exclude: 'season' }) && groupCounts.season[p.season] !== undefined) {
      groupCounts.season[p.season] += 1;
    }
    if (matchesPlant(p, { exclude: 'light' }) && groupCounts.light[p.light] !== undefined) {
      groupCounts.light[p.light] += 1;
    }
    if (matchesPlant(p, { exclude: 'status' }) && groupCounts.status[p.status] !== undefined) {
      groupCounts.status[p.status] += 1;
    }
    if (matchesPlant(p, { exclude: 'flag:rare' }) && Number.isFinite(p.rarity) && p.rarity >= 4) {
      groupCounts.flags.rare += 1;
    }
    if (matchesPlant(p, { exclude: 'flag:hardy' }) && Number.isFinite(p.minTemp) && p.minTemp <= -8) {
      groupCounts.flags.hardy += 1;
    }
  });

  document.querySelectorAll('#filterPanel button[data-group]').forEach(btn => {
    const group = btn.dataset.group;
    const value = btn.dataset.value;
    const cnt = groupCounts[group]?.[value] ?? 0;
    const countSpan = btn.querySelector('.pill-count');
    if (countSpan) countSpan.textContent = cnt;
    const isActive = state[group] instanceof Set && state[group].has(value);
    btn.classList.toggle('dim', cnt === 0 && !isActive);
  });

  const panelFacetCount =
    state.paris.size +
    state.water.size +
    state.season.size +
    state.light.size +
    state.status.size +
    state.flags.size;

  const badge = document.getElementById('activeFilterCount');
  if (badge) {
    badge.textContent = String(panelFacetCount);
    badge.hidden = panelFacetCount === 0;
  }
}

function renderActiveChips() {
  const chips = [];
  if (state.search.trim()) {
    chips.push({ type: 'search', label: `搜索: ${state.search.trim()}` });
  }
  if (state.family) {
    const zh = FAMILY_ZH[state.family] ? `${FAMILY_ZH[state.family]} ` : '';
    chips.push({ type: 'family', label: `科: ${zh}${state.family}` });
  }
  if (state.genus) {
    const zh = GENUS_ZH[state.genus] ? `${GENUS_ZH[state.genus]} ` : '';
    chips.push({ type: 'genus', label: `属: ${zh}${state.genus}` });
  }

  ['paris', 'water', 'season', 'light', 'status', 'flags'].forEach(group => {
    state[group].forEach(val => {
      chips.push({
        type: 'facet',
        group,
        value: val,
        label: CHIP_LABELS[group][val] || val
      });
    });
  });

  const container = document.getElementById('activeChips');
  if (container) {
    container.innerHTML = chips.map(ch => {
      const attrs = ch.type === 'facet'
        ? `data-chip-type="facet" data-group="${escapeHtml(ch.group)}" data-value="${escapeHtml(ch.value)}"`
        : `data-chip-type="${escapeHtml(ch.type)}"`;
      return `<button type="button" class="chip" ${attrs} title="点击移除此筛选"><span>${escapeHtml(ch.label)}</span><span class="chip-x" aria-hidden="true">×</span></button>`;
    }).join('');
    container.hidden = chips.length === 0;
  }

  const hasAnyResettable = chips.length > 0 || state.life !== 'alive';
  const resetBtn = document.getElementById('resetFiltersBtn');
  if (resetBtn) {
    resetBtn.hidden = !hasAnyResettable;
  }
}

function render() {
  syncControlsFromState();
  updateFacetCounts();
  renderActiveChips();

  const filtered = sortPlants(PLANTS.filter(p => matchesPlant(p)));
  const resultCount = document.getElementById('resultCount');
  if (resultCount) {
    resultCount.textContent = `显示 ${filtered.length} / ${PLANTS.length} 株`;
  }
  const applyBtn = document.getElementById('filterApplyBtn');
  if (applyBtn) {
    applyBtn.textContent = `查看 ${filtered.length} 株结果`;
  }

  const root = document.getElementById('content');
  if (!filtered.length) {
    root.innerHTML = `
      <div class="empty">
        <p>没有符合条件的植物</p>
        <button type="button" class="empty-reset-btn" data-action="reset">重置所有筛选</button>
      </div>
    `;
    return;
  }

  root.innerHTML = '<div class="grid">' + filtered.map(p => {
    const photos = getAllPhotos(p);
    const cls = photos.length >= 4 ? 'quad' : photos.length === 3 ? 'multi' : photos.length === 2 ? 'duo' : 'single';
    const imgsHtml = photos.map((ph, idx) => {
      const tagText = ph.date ? `实拍 ${ph.date}` : '实拍';
      const lbLabel = ph.mine
        ? (ph.date ? ` (实拍 ${ph.date}${p.dead ? ' · 已故' : ''})` : ` (实拍${p.dead ? ' · 已故' : ''})`)
        : ' (参考图)';
      const boxCls = ph.mine ? (p.dead ? 'mine dead' : 'mine') : '';
      const lbTitle = `#${p.id} ${p.zh || ''} · ${p.name}${lbLabel}`;
      const thumbUrl = getThumbUrl(ph.url);
      const fallbackAttr = thumbUrl !== ph.url ? ` data-fallback-src="${escapeHtml(ph.url)}"` : '';
      const imgAlt = `${p.zh ? `${p.zh} (${p.name})` : p.name} - ${ph.mine ? tagText : '参考图'}`;
      return `
        <button type="button" class="photo-box ${boxCls}" data-plant-id="${p.id}" data-photo-index="${idx}" aria-label="查看大图：${escapeHtml(lbTitle)}">
          <img src="${escapeHtml(thumbUrl)}"${fallbackAttr} alt="${escapeHtml(imgAlt)}" loading="lazy" decoding="async" />
          ${ph.mine ? `<span class="my-tag">${escapeHtml(tagText)}</span>` : ''}
        </button>
      `;
    }).join('');

    const famZh = p.family && FAMILY_ZH[p.family] ? `${FAMILY_ZH[p.family]} ` : '';
    const genZh = p.genus && GENUS_ZH[p.genus] ? `${GENUS_ZH[p.genus]} ` : '';
    const famBtn = p.family
      ? `<button type="button" class="taxon-btn${state.family === p.family ? ' active' : ''}" data-filter-family="${escapeHtml(p.family)}" title="按该科筛选">${escapeHtml(famZh + p.family)}</button>`
      : '<span class="origin-text">科待核实</span>';
    const genBtn = p.genus
      ? `<button type="button" class="taxon-btn${state.genus === p.genus ? ' active' : ''}" data-filter-genus="${escapeHtml(p.genus)}" title="按该属筛选">${escapeHtml(genZh + p.genus)}</button>`
      : '<span class="origin-text">属待核实</span>';
    const originText = p.nativeRange && p.nativeRange.startsWith('园艺')
      ? `来源：${escapeHtml(p.nativeRange)}`
      : `原生：${escapeHtml(p.nativeRange || '待核实')}`;

    return `
      <article class="card${p.dead ? ' dead' : ''}" id="plant-${p.id}">
        <div class="card-top">
          <div class="card-title-wrap">
            <a class="plant-id" href="#plant-${p.id}" data-copy-id="${p.id}" title="点击复制单株链接">#${p.id}</a>
            <div class="card-titles">
              <div class="plant-name">${escapeHtml(p.name)}</div>
              ${p.zh ? `<div class="plant-zh">${escapeHtml(p.zh)}</div>` : ''}
            </div>
          </div>
          <div class="card-status-badges">
            ${p.dead ? '<span class="badge dead">已故</span>' : ''}
            ${rarityBadge(p.rarity)}
            ${statusBadge(p.status)}
          </div>
        </div>
        <div class="card-meta">
          ${famBtn}
          <span class="meta-sep" aria-hidden="true">·</span>
          ${genBtn}
          <span class="meta-sep" aria-hidden="true">·</span>
          <span class="origin-text">${originText}</span>
        </div>
        <div class="photos ${cls}">${imgsHtml}</div>
        ${renderSpecs(p)}
        <p class="care-tip"><strong>养护建议：</strong>${escapeHtml(p.careTip || '待补充/核实')}</p>
      </article>
    `;
  }).join('') + '</div>';
}

function applyStateChange(options = {}) {
  if (options.repopulateTaxon) {
    populateTaxonFilters();
  }
  writeStateToUrl();
  render();
}

function resetFilters() {
  state.life = 'alive';
  state.search = '';
  state.family = '';
  state.genus = '';
  state.paris.clear();
  state.water.clear();
  state.season.clear();
  state.light.clear();
  state.status.clear();
  state.flags.clear();
  applyStateChange({ repopulateTaxon: true });
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('show');
    el.hidden = true;
  }, 2000);
}

function renderLightboxPhoto() {
  if (!lbPhotos.length) return;
  const ph = lbPhotos[lbIndex];
  const img = document.getElementById('lbImg');
  const stage = img.closest('.lb-stage');
  if (stage) stage.classList.remove('img-broken');
  img.src = ph.url;
  img.alt = ph.title;
  document.getElementById('lbTitle').textContent = ph.title;
  document.getElementById('lbLink').href = ph.url;

  const multi = lbPhotos.length > 1;
  const prevBtn = document.getElementById('lbPrev');
  const nextBtn = document.getElementById('lbNext');
  const counter = document.getElementById('lbCounter');
  prevBtn.hidden = !multi;
  nextBtn.hidden = !multi;
  counter.hidden = !multi;
  if (multi) {
    counter.textContent = `${lbIndex + 1} / ${lbPhotos.length}`;
  }
}

function openLb(plantId, photoIndex, triggerEl) {
  const plant = PLANT_BY_ID.get(plantId);
  if (!plant) return;
  const rawPhotos = getAllPhotos(plant);
  if (!rawPhotos.length) return;

  lbPhotos = rawPhotos.map(ph => {
    const lbLabel = ph.mine
      ? (ph.date ? ` (实拍 ${ph.date}${plant.dead ? ' · 已故' : ''})` : ` (实拍${plant.dead ? ' · 已故' : ''})`)
      : ' (参考图)';
    return {
      url: ph.url,
      title: `#${plant.id} ${plant.zh || ''} · ${plant.name}${lbLabel}`
    };
  });
  lbIndex = Math.max(0, Math.min(photoIndex, lbPhotos.length - 1));
  lbTriggerEl = triggerEl || document.activeElement;

  const lb = document.getElementById('lightbox');
  renderLightboxPhoto();
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('lbCloseBtn');
  if (closeBtn) closeBtn.focus();
}

function stepLb(delta) {
  if (lbPhotos.length <= 1) return;
  lbIndex = (lbIndex + delta + lbPhotos.length) % lbPhotos.length;
  renderLightboxPhoto();
}

function closeLb() {
  const lb = document.getElementById('lightbox');
  if (!lb.classList.contains('open')) return;
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lbTriggerEl && typeof lbTriggerEl.focus === 'function' && document.contains(lbTriggerEl)) {
    lbTriggerEl.focus();
  }
  lbTriggerEl = null;
}

function handleInitialAnchor() {
  const match = /^#plant-(\d+)$/.exec(window.location.hash);
  if (!match) return;
  const id = Number(match[1]);
  const plant = PLANT_BY_ID.get(id);
  if (!plant) return;

  if (plant.dead && state.life === 'alive' && !urlHadExplicitLife) {
    state.life = 'all';
    writeStateToUrl();
    render();
  }

  requestAnimationFrame(() => {
    const card = document.getElementById(`plant-${id}`);
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('highlight');
    clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => card.classList.remove('highlight'), 2200);
  });
}

async function loadPlants() {
  try {
    const response = await fetch('plants.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('plants.json must contain an array');

    PLANT_BY_ID.clear();
    PLANTS = data.map(p => {
      p._parisBucket = computeParisBucket(p);
      p._haystack = buildHaystack(p);
      PLANT_BY_ID.set(p.id, p);
      return p;
    });

    readStateFromUrl();
    updateSiteSummary();
    populateTaxonFilters();
    render();
    handleInitialAnchor();
  } catch (error) {
    console.error('Unable to load plants.json:', error);
    document.getElementById('siteSummary').textContent = '数据加载失败';
    document.getElementById('content').innerHTML =
      '<div class="empty"><p>无法加载 plants.json。请通过本地服务器或网站地址打开页面，并确认数据文件可访问。</p></div>';
  }
}

function isFilterPanelOpen() {
  const panel = document.getElementById('filterPanel');
  return Boolean(panel && !panel.hidden);
}

function openFilterPanel() {
  const filterToggleBtn = document.getElementById('filterToggleBtn');
  const filterPanel = document.getElementById('filterPanel');
  const filterBackdrop = document.getElementById('filterBackdrop');
  filterPanel.hidden = false;
  filterBackdrop.hidden = false;
  filterPanel.setAttribute('aria-hidden', 'false');
  filterToggleBtn.setAttribute('aria-expanded', 'true');
  filterToggleBtn.classList.add('open');
  document.body.classList.add('filter-open');
}

function closeFilterPanel() {
  if (!isFilterPanelOpen()) return;
  const filterToggleBtn = document.getElementById('filterToggleBtn');
  const filterPanel = document.getElementById('filterPanel');
  const filterBackdrop = document.getElementById('filterBackdrop');
  filterPanel.hidden = true;
  filterBackdrop.hidden = true;
  filterPanel.setAttribute('aria-hidden', 'true');
  filterToggleBtn.setAttribute('aria-expanded', 'false');
  filterToggleBtn.classList.remove('open');
  document.body.classList.remove('filter-open');
}

function setupEventListeners() {
  const filterToggleBtn = document.getElementById('filterToggleBtn');
  const filterPanel = document.getElementById('filterPanel');
  const filterBackdrop = document.getElementById('filterBackdrop');
  filterToggleBtn.addEventListener('click', () => {
    if (isFilterPanelOpen()) closeFilterPanel();
    else openFilterPanel();
  });
  document.getElementById('filterCloseBtn').addEventListener('click', closeFilterPanel);
  document.getElementById('filterApplyBtn').addEventListener('click', closeFilterPanel);
  filterBackdrop.addEventListener('click', closeFilterPanel);
  document.getElementById('filterPanelResetBtn').addEventListener('click', resetFilters);

  document.querySelector('.life-switch').addEventListener('click', e => {
    const btn = e.target.closest('.life-btn[data-life]');
    if (!btn) return;
    const nextLife = btn.dataset.life;
    if (!ALLOWED_LIFE.has(nextLife) || state.life === nextLife) return;
    state.life = nextLife;
    applyStateChange();
  });

  filterPanel.addEventListener('click', e => {
    const btn = e.target.closest('button[data-group][data-value]');
    if (!btn) return;
    const group = btn.dataset.group;
    const value = btn.dataset.value;
    const set = state[group];
    if (!(set instanceof Set)) return;
    if (set.has(value)) set.delete(value);
    else set.add(value);
    applyStateChange();
  });

  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', e => {
    state.search = e.target.value;
    clearTimeout(searchDebounceTimer);
    if (!state.search.trim()) {
      applyStateChange();
      return;
    }
    searchDebounceTimer = setTimeout(() => {
      applyStateChange();
    }, 150);
  });

  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape' && searchInput.value) {
      e.preventDefault();
      clearTimeout(searchDebounceTimer);
      state.search = '';
      searchInput.value = '';
      applyStateChange();
    }
  });

  document.getElementById('familySelect').addEventListener('change', e => {
    state.family = e.target.value;
    applyStateChange({ repopulateTaxon: true });
  });

  document.getElementById('genusSelect').addEventListener('change', e => {
    state.genus = e.target.value;
    applyStateChange();
  });

  document.getElementById('sortSelect').addEventListener('change', e => {
    const val = e.target.value;
    if (ALLOWED_SORT.has(val)) {
      state.sort = val;
      applyStateChange();
    }
  });

  document.getElementById('activeChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip[data-chip-type]');
    if (!chip) return;
    const type = chip.dataset.chipType;
    if (type === 'search') {
      state.search = '';
      applyStateChange();
    } else if (type === 'family') {
      state.family = '';
      applyStateChange({ repopulateTaxon: true });
    } else if (type === 'genus') {
      state.genus = '';
      applyStateChange();
    } else if (type === 'facet') {
      const group = chip.dataset.group;
      const value = chip.dataset.value;
      if (state[group] instanceof Set) {
        state[group].delete(value);
        applyStateChange();
      }
    }
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', resetFilters);

  const content = document.getElementById('content');
  content.addEventListener('click', async e => {
    const resetBtn = e.target.closest('[data-action="reset"]');
    if (resetBtn) {
      resetFilters();
      return;
    }

    const famBtn = e.target.closest('.taxon-btn[data-filter-family]');
    if (famBtn) {
      const fam = famBtn.dataset.filterFamily;
      state.family = state.family === fam ? '' : fam;
      applyStateChange({ repopulateTaxon: true });
      return;
    }

    const genBtn = e.target.closest('.taxon-btn[data-filter-genus]');
    if (genBtn) {
      const gen = genBtn.dataset.filterGenus;
      if (state.genus === gen) {
        state.genus = '';
      } else {
        if (state.family) {
          const validInFamily = PLANTS.some(p => p.family === state.family && p.genus === gen);
          if (!validInFamily) state.family = '';
        }
        state.genus = gen;
      }
      applyStateChange({ repopulateTaxon: true });
      return;
    }

    const copyLink = e.target.closest('.plant-id[data-copy-id]');
    if (copyLink) {
      e.preventDefault();
      const id = copyLink.dataset.copyId;
      const hash = `#plant-${id}`;
      history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
      const fullUrl = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(fullUrl);
        }
      } catch (_) {
        // Clipboard permission may be unavailable in some contexts; URL hash is still updated.
      }
      showToast(`已复制 #${id} 链接`);
      return;
    }

    const box = e.target.closest('.photo-box[data-plant-id]');
    if (box) {
      const plantId = Number(box.dataset.plantId);
      const photoIndex = Number(box.dataset.photoIndex || 0);
      openLb(plantId, photoIndex, box);
    }
  });

  // Two-stage image error fallback for thumbnails
  content.addEventListener('error', e => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    if (img.dataset.fallbackSrc && !img.dataset.fallbackTried) {
      img.dataset.fallbackTried = '1';
      img.src = img.dataset.fallbackSrc;
      return;
    }
    if (!img.dataset.brokenHandled) {
      img.dataset.brokenHandled = '1';
      img.src = EMPTY_IMG_DATA_URI;
      img.alt = '图片加载失败';
      const box = img.closest('.photo-box');
      if (box) box.classList.add('img-broken');
    }
  }, true);

  // Lightbox controls
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  lbImg.addEventListener('error', () => {
    if (!lb.classList.contains('open')) return;
    const stage = lbImg.closest('.lb-stage');
    if (stage) stage.classList.add('img-broken');
  });
  lb.addEventListener('click', e => {
    if (e.target === lb) closeLb();
  });
  document.getElementById('lbCloseBtn').addEventListener('click', closeLb);
  document.getElementById('lbCloseBarBtn').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', () => stepLb(-1));
  document.getElementById('lbNext').addEventListener('click', () => stepLb(1));

  lb.addEventListener('touchstart', e => {
    if (e.changedTouches.length !== 1) return;
    lbTouchStartX = e.changedTouches[0].clientX;
    lbTouchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  lb.addEventListener('touchend', e => {
    if (e.changedTouches.length !== 1 || lbPhotos.length <= 1) return;
    const dx = e.changedTouches[0].clientX - lbTouchStartX;
    const dy = e.changedTouches[0].clientY - lbTouchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      stepLb(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) {
      if (e.key === 'Escape' && isFilterPanelOpen()) {
        e.preventDefault();
        closeFilterPanel();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      closeLb();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepLb(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepLb(1);
    } else if (e.key === 'Tab') {
      const focusables = Array.from(lb.querySelectorAll('button:not([hidden]), a[href]:not([hidden])'));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !lb.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !lb.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Back to top button
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.hidden = window.scrollY <= 400;
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

setupEventListeners();
loadPlants();
