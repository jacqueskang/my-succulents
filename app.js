'use strict';

let PLANTS = [];
const PLANT_BY_ID = new Map();
const LOCALES = { zh: null, fr: null, en: null };
const SUPPORTED_LANGS = ['zh', 'fr', 'en'];

const ALLOWED_LIFE = new Set(['alive', 'all', 'dead']);
const ALLOWED_THEMES = ['forest', 'abyss', 'dim', 'luxury', 'garden', 'caramellatte', 'silk', 'emerald'];
const THEME_STORAGE_KEY = 'succulents_theme';
const DEFAULT_THEME = 'forest';
const ALLOWED_SORT = new Set(['id', 'rarity-desc', 'rarity-asc', 'temp-desc', 'temp-asc']);
const ALLOWED_PARIS = new Set(Object.keys(classifyParis.TIERS));
const ALLOWED_WATER = new Set(['stop', 'keep']);
const ALLOWED_SEASON = new Set(['winter', 'summer', 'spring-autumn']);
const ALLOWED_LIGHT = new Set(['full-sun', 'bright-direct', 'bright-indirect']);
const ALLOWED_STATUS = new Set(['Confirmed', 'Guessed', 'Unknown']);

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
let urlHadExplicitLang = false;
let activeLang = 'zh';
let activeTheme = DEFAULT_THEME;
let i18nReady = false;
let searchDebounceTimer = null;
let toastTimer = null;
let highlightTimer = null;

const EMPTY_IMG_DATA_URI = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

let lbPhotos = [];
let lbIndex = 0;
let lbTriggerEl = null;
let lbTouchStartX = 0;
let lbTouchStartY = 0;

function hasI18next() {
  return Boolean(typeof globalThis.i18next === 'object' && globalThis.i18next && typeof globalThis.i18next.t === 'function');
}

function detectFallbackLang() {
  const params = new URLSearchParams(window.location.search);
  const q = (params.get('lang') || '').slice(0, 2).toLowerCase();
  if (SUPPORTED_LANGS.includes(q)) return q;
  try {
    const saved = (localStorage.getItem('succulents_lang') || '').slice(0, 2).toLowerCase();
    if (SUPPORTED_LANGS.includes(saved)) return saved;
  } catch (_) { /* ignore storage errors */ }
  const nav = (navigator.language || (navigator.languages && navigator.languages[0]) || 'en').slice(0, 2).toLowerCase();
  return SUPPORTED_LANGS.includes(nav) ? nav : 'en';
}

function lookupDotPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function fallbackTranslate(key, opts = {}) {
  const loc = LOCALES[activeLang] || LOCALES.en || LOCALES.zh || {};
  let val;
  if (typeof opts.count === 'number') {
    const form = opts.count === 1 ? `${key}_one` : `${key}_other`;
    val = lookupDotPath(loc, form);
  }
  if (val === undefined) val = lookupDotPath(loc, key);
  if (val === undefined && LOCALES.en) val = lookupDotPath(LOCALES.en, key);
  if (val === undefined && LOCALES.zh) val = lookupDotPath(LOCALES.zh, key);
  if (typeof val !== 'string') return key;
  return val.replace(/\{\{(\w+)\}\}/g, (_, k) => (opts[k] !== undefined ? String(opts[k]) : `{{${k}}}`));
}

function currentLang() {
  if (i18nReady && hasI18next()) {
    const raw = (globalThis.i18next.resolvedLanguage || globalThis.i18next.language || activeLang).slice(0, 2);
    return SUPPORTED_LANGS.includes(raw) ? raw : 'en';
  }
  return SUPPORTED_LANGS.includes(activeLang) ? activeLang : 'en';
}

function curLocale() {
  return LOCALES[currentLang()] || LOCALES.en || LOCALES.zh;
}

function t(key, opts) {
  if (i18nReady && hasI18next()) {
    return globalThis.i18next.t(key, opts);
  }
  return fallbackTranslate(key, opts);
}

function getFamilyDisplay(fam) {
  if (!fam) return '';
  if (currentLang() === 'zh' && LOCALES.zh?.families?.[fam]) {
    return `${LOCALES.zh.families[fam]} ${fam}`;
  }
  return fam;
}

function getGenusDisplay(gen) {
  if (!gen) return '';
  if (currentLang() === 'zh' && LOCALES.zh?.genera?.[gen]) {
    return `${LOCALES.zh.genera[gen]} ${gen}`;
  }
  return gen;
}

function getChipLabel(group, value) {
  if (group === 'paris') {
    const meta = classifyParis.getMeta(value, null, curLocale()?.paris);
    return meta ? meta.chipLabel : value;
  }
  if (group === 'water') return t(`water.${value}`);
  if (group === 'season') return t(`season.${value}`);
  if (group === 'light') return t(`light.${value}`);
  if (group === 'status') return t(`badges.${value}`);
  if (group === 'flags') {
    if (value === 'rare') return t('filters.flagRare');
    if (value === 'hardy') return t('filters.flagHardy');
  }
  return value;
}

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
  const parts = [
    `#${p.id}`,
    String(p.id),
    p.name || '',
    p.family || '',
    p.genus || '',
    LOCALES.zh?.families?.[p.family] || '',
    LOCALES.zh?.genera?.[p.genus] || '',
    dates,
    p.status || '',
    Number.isFinite(p.minTemp) ? `${p.minTemp}°c` : '',
    Number.isFinite(p.maxTemp) ? `${p.maxTemp}°c` : ''
  ];

  // Index common names, origins, care terms, status, season, light, and Paris labels in ALL 3 languages
  for (const lng of SUPPORTED_LANGS) {
    const loc = LOCALES[lng];
    if (!loc) continue;
    const common = CareGenerator.getCommonName(p, loc);
    if (common) parts.push(common);

    const origin = CareGenerator.formatOrigin(p, lng, loc);
    if (origin?.text) parts.push(origin.text);

    const care = CareGenerator.formatCareTip(p, lng, loc);
    if (care) parts.push(care);

    if (p.dead && loc.life?.deadSearchTerms) parts.push(loc.life.deadSearchTerms);
    if (p.winterWaterStop === true && loc.water?.stop) parts.push(loc.water.stop);
    else if (p.winterWaterStop === false && loc.water?.keep) parts.push(loc.water.keep);

    const parisMeta = classifyParis.getMeta(p._parisBucket, p, loc.paris);
    if (parisMeta?.searchTerms) parts.push(parisMeta.searchTerms);

    if (p.season && loc.season?.[p.season]) parts.push(loc.season[p.season]);
    if (p.light && loc.light?.[p.light]) parts.push(loc.light[p.light]);
    if (p.status && loc.badges?.[p.status]) parts.push(loc.badges[p.status]);
    if (Number.isFinite(p.rarity) && loc.rarity?.searchPrefix) {
      parts.push(`${loc.rarity.searchPrefix} ★${p.rarity}`);
    }
  }

  return parts.join(' ').toLowerCase();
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
  urlHadExplicitLang = Boolean(params.get('lang'));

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
  if (urlHadExplicitLang) params.set('lang', currentLang());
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

function initTheme() {
  const docTheme = document.documentElement.getAttribute('data-theme');
  if (docTheme && ALLOWED_THEMES.includes(docTheme)) {
    activeTheme = docTheme;
  } else {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && ALLOWED_THEMES.includes(saved)) activeTheme = saved;
    } catch (_) { /* ignore storage errors */ }
  }
  applyTheme(activeTheme, false);
}

function applyTheme(themeName, persist = true) {
  if (!ALLOWED_THEMES.includes(themeName)) themeName = DEFAULT_THEME;
  activeTheme = themeName;
  document.documentElement.setAttribute('data-theme', themeName);
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeName);
    } catch (_) { /* ignore storage errors */ }
  }
  syncThemeUi();
}

function syncThemeUi() {
  const label = document.getElementById('themeCurrentLabel');
  if (label) {
    const loc = curLocale();
    const translated = loc?.theme?.[activeTheme];
    label.textContent = translated || activeTheme;
  }
  document.querySelectorAll('.theme-opt[data-theme-opt]').forEach(btn => {
    const active = btn.dataset.themeOpt === activeTheme;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-checked', active ? 'true' : 'false');
  });
}

function isThemeMenuOpen() {
  const menu = document.getElementById('themeMenu');
  return Boolean(menu && !menu.hidden);
}

function openThemeMenu() {
  const menu = document.getElementById('themeMenu');
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (!menu || !toggleBtn) return;
  closeFilterPanel();
  menu.hidden = false;
  toggleBtn.setAttribute('aria-expanded', 'true');
}

function closeThemeMenu() {
  const menu = document.getElementById('themeMenu');
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (!menu || !toggleBtn || menu.hidden) return;
  menu.hidden = true;
  toggleBtn.setAttribute('aria-expanded', 'false');
}

function localizeStaticDom() {
  const lng = currentLang();
  document.documentElement.lang = t('meta.htmlLang');
  document.title = t('meta.title');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', t('meta.description'));

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  });

  document.querySelectorAll('.lang-btn[data-lang]').forEach(btn => {
    const active = btn.dataset.lang === lng;
    btn.classList.toggle('active', active);
    btn.classList.toggle('btn-primary', active);
    btn.classList.toggle('btn-ghost', !active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  syncThemeUi();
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
    btn.classList.toggle('btn-primary', active);
    btn.classList.toggle('btn-ghost', !active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll('#filterPanel button[data-group]').forEach(btn => {
    const group = btn.dataset.group;
    const value = btn.dataset.value;
    const set = state[group];
    const active = set instanceof Set && set.has(value);
    btn.classList.toggle('active', active);
    btn.classList.toggle('btn-primary', active);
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
      return `<option value="${escapeHtml(fam)}">${escapeHtml(getFamilyDisplay(fam))} (${cnt})</option>`;
    });
  famSelect.innerHTML = `<option value="">${escapeHtml(t('toolbar.allFamilies', { count: famCounts.size }))}</option>` + famOptions.join('');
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
      return `<option value="${escapeHtml(gen)}">${escapeHtml(getGenusDisplay(gen))} (${cnt})</option>`;
    });
  genSelect.innerHTML = `<option value="">${escapeHtml(t('toolbar.allGenera', { count: genCounts.size }))}</option>` + genOptions.join('');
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
    return `<span class="badge r-unknown" title="${escapeHtml(t('rarity.unknownTip'))}">★?</span>`;
  }
  const label = t(`rarity.${r}`);
  return `<span class="badge r-${r}" title="${escapeHtml(t('rarity.tip', { value: r, label }))}">★${r}</span>`;
}

function statusBadge(status) {
  if (status === 'Guessed') {
    return `<span class="badge Guessed" title="${escapeHtml(t('badges.GuessedTitle'))}">${escapeHtml(t('badges.Guessed'))}</span>`;
  }
  if (status === 'Unknown') {
    return `<span class="badge Unknown" title="${escapeHtml(t('badges.UnknownTitle'))}">${escapeHtml(t('badges.Unknown'))}</span>`;
  }
  return '';
}

function formatTemp(tVal) {
  return `${tVal > 0 ? '+' : ''}${tVal}°C`;
}

function renderSpecs(p) {
  const items = [];
  const loc = curLocale();

  // 1. Overwintering / Paris
  const parisMeta = classifyParis.getMeta(p._parisBucket, p, loc?.paris);
  if (parisMeta) {
    items.push(`<span class="spec-item spec-paris ${parisMeta.cssClass}" title="${escapeHtml(parisMeta.tip)}">${escapeHtml(parisMeta.label)}</span>`);
  } else {
    items.push(`<span class="spec-item" title="${escapeHtml(t('specs.overwinterPendingTip'))}">${escapeHtml(t('specs.overwinterPending'))}</span>`);
  }

  // 2. Temperature range
  const hasMin = Number.isFinite(p.minTemp);
  const hasMax = Number.isFinite(p.maxTemp);
  if (hasMin || hasMax) {
    const fmin = hasMin ? formatTemp(p.minTemp) : t('specs.tempVerify');
    const fmax = hasMax ? formatTemp(p.maxTemp) : t('specs.tempVerify');
    items.push(`<span class="spec-item" title="${escapeHtml(t('specs.tempTip', { min: fmin, max: fmax }))}">🌡 ${escapeHtml(fmin)} ~ ${escapeHtml(fmax)}</span>`);
  } else {
    items.push(`<span class="spec-item" title="${escapeHtml(t('specs.tempPendingTip'))}">${escapeHtml(t('specs.tempPending'))}</span>`);
  }

  // 3. Season
  if (p.season && loc?.season?.[p.season]) {
    items.push(`<span class="spec-item" title="${escapeHtml(t(`season.${p.season}Tip`))}">${escapeHtml(t(`season.${p.season}`))}</span>`);
  }

  // 4. Light
  if (p.light && loc?.light?.[p.light]) {
    items.push(`<span class="spec-item" title="${escapeHtml(t(`light.${p.light}Tip`))}">${escapeHtml(t(`light.${p.light}`))}</span>`);
  }

  // 5. Winter water
  if (p.winterWaterStop === true) {
    items.push(`<span class="spec-item spec-warn" title="${escapeHtml(t('water.stopTip'))}">${escapeHtml(t('water.stopShort'))}</span>`);
  } else if (p.winterWaterStop === false) {
    items.push(`<span class="spec-item" title="${escapeHtml(t('water.keepTip'))}">${escapeHtml(t('water.keepShort'))}</span>`);
  } else {
    items.push(`<span class="spec-item" title="${escapeHtml(t('water.unknownTip'))}">${escapeHtml(t('water.unknownShort'))}</span>`);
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
    el.textContent = t('header.summary', {
      count: total,
      total,
      alive,
      dead,
      families: famCount,
      genera: genCount
    });
  }
}

function updateFacetCounts() {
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

  const filterToggleBtn = document.getElementById('filterToggleBtn');
  if (filterToggleBtn) {
    filterToggleBtn.classList.toggle('btn-primary', isFilterPanelOpen() || panelFacetCount > 0);
  }
}

function renderActiveChips() {
  const chips = [];
  if (state.search.trim()) {
    chips.push({ type: 'search', label: t('chips.search', { value: state.search.trim() }) });
  }
  if (state.family) {
    chips.push({ type: 'family', label: t('chips.family', { value: getFamilyDisplay(state.family) }) });
  }
  if (state.genus) {
    chips.push({ type: 'genus', label: t('chips.genus', { value: getGenusDisplay(state.genus) }) });
  }

  ['paris', 'water', 'season', 'light', 'status', 'flags'].forEach(group => {
    state[group].forEach(val => {
      chips.push({
        type: 'facet',
        group,
        value: val,
        label: getChipLabel(group, val)
      });
    });
  });

  const container = document.getElementById('activeChips');
  if (container) {
    const removeTitle = escapeHtml(t('chips.removeTitle'));
    container.innerHTML = chips.map(ch => {
      const attrs = ch.type === 'facet'
        ? `data-chip-type="facet" data-group="${escapeHtml(ch.group)}" data-value="${escapeHtml(ch.value)}"`
        : `data-chip-type="${escapeHtml(ch.type)}"`;
      return `<button type="button" class="chip badge badge-sm" ${attrs} title="${removeTitle}"><span>${escapeHtml(ch.label)}</span><span class="chip-x" aria-hidden="true">×</span></button>`;
    }).join('');
    container.hidden = chips.length === 0;
  }

  const hasAnyResettable = chips.length > 0 || state.life !== 'alive';
  const resetBtn = document.getElementById('resetFiltersBtn');
  if (resetBtn) {
    resetBtn.hidden = !hasAnyResettable;
  }
}

function buildPhotoLabel(ph, plant) {
  if (!ph.mine) return ` (${t('card.photoRef')})`;
  const deadSuffix = plant.dead ? ` · ${t('card.photoDead')}` : '';
  const base = ph.date ? t('card.photoRealDate', { date: ph.date }) : t('card.photoReal');
  return ` (${base}${deadSuffix})`;
}

function render() {
  syncControlsFromState();
  updateFacetCounts();
  renderActiveChips();

  const lng = currentLang();
  const loc = curLocale();
  const filtered = sortPlants(PLANTS.filter(p => matchesPlant(p)));
  const resultCount = document.getElementById('resultCount');
  if (resultCount) {
    resultCount.textContent = t('toolbar.resultCount', { shown: filtered.length, total: PLANTS.length });
  }
  const applyBtn = document.getElementById('filterApplyBtn');
  if (applyBtn) {
    applyBtn.textContent = t('panel.apply', { count: filtered.length });
  }

  const root = document.getElementById('content');
  if (!filtered.length) {
    root.innerHTML = `
      <div class="empty">
        <p>${escapeHtml(t('empty.noResults'))}</p>
        <button type="button" class="btn btn-primary btn-sm empty-reset-btn" data-action="reset">${escapeHtml(t('empty.resetAll'))}</button>
      </div>
    `;
    return;
  }

  const copyIdTitle = escapeHtml(t('card.copyIdTitle'));
  const famTitle = escapeHtml(t('card.filterFamilyTitle'));
  const genTitle = escapeHtml(t('card.filterGenusTitle'));
  const careLabel = escapeHtml(t('card.careLabel'));
  const PHOTO_SLOT_COUNT = 3;
  const emptyPhotoLabel = escapeHtml(t('card.photoEmpty'));

  root.innerHTML = '<div class="grid">' + filtered.map(p => {
    const commonName = CareGenerator.getCommonName(p, loc);
    const photos = getAllPhotos(p);
    const visiblePhotos = photos.slice(0, PHOTO_SLOT_COUNT);
    const extraCount = Math.max(0, photos.length - PHOTO_SLOT_COUNT);
    const imgsHtml = visiblePhotos.map((ph, idx) => {
      const tagText = ph.date ? t('card.photoRealDate', { date: ph.date }) : t('card.photoReal');
      const boxCls = ph.mine ? (p.dead ? 'mine dead' : 'mine') : '';
      const lbTitle = `#${p.id}${commonName ? ` ${commonName}` : ''} · ${p.name}${buildPhotoLabel(ph, p)}`;
      const thumbUrl = getThumbUrl(ph.url);
      const fallbackAttr = thumbUrl !== ph.url ? ` data-fallback-src="${escapeHtml(ph.url)}"` : '';
      const imgAlt = `${commonName ? `${commonName} (${p.name})` : p.name} - ${ph.mine ? tagText : t('card.photoRef')}`;
      const moreTag = idx === PHOTO_SLOT_COUNT - 1 && extraCount > 0 ? `<span class="more-tag">+${extraCount}</span>` : '';
      return `
        <button type="button" class="photo-box ${boxCls}" data-plant-id="${p.id}" data-photo-index="${idx}" aria-label="${escapeHtml(t('card.openLightboxAria', { title: lbTitle }))}">
          <img src="${escapeHtml(thumbUrl)}"${fallbackAttr} alt="${escapeHtml(imgAlt)}" loading="lazy" decoding="async" />
          ${ph.mine ? `<span class="my-tag">${escapeHtml(tagText)}</span>` : ''}
          ${moreTag}
        </button>
      `;
    }).join('');
    const emptySlots = Math.max(0, PHOTO_SLOT_COUNT - visiblePhotos.length);
    const emptyTileHtml = `
      <div class="photo-box photo-empty" aria-hidden="true">
        <svg class="photo-empty-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <circle cx="9" cy="10" r="1.4" />
          <path d="m21 15-4.5-4.5a1.4 1.4 0 0 0-2 0L7 18" />
        </svg>
        <span class="photo-empty-label">${emptyPhotoLabel}</span>
      </div>
    `;
    const emptyHtml = emptyTileHtml.repeat(emptySlots);

    const famBtn = p.family
      ? `<button type="button" class="taxon-btn badge badge-sm${state.family === p.family ? ' active' : ''}" data-filter-family="${escapeHtml(p.family)}" title="${famTitle}">${escapeHtml(getFamilyDisplay(p.family))}</button>`
      : `<span class="origin-text">${escapeHtml(t('card.familyPending'))}</span>`;
    const genBtn = p.genus
      ? `<button type="button" class="taxon-btn badge badge-sm${state.genus === p.genus ? ' active' : ''}" data-filter-genus="${escapeHtml(p.genus)}" title="${genTitle}">${escapeHtml(getGenusDisplay(p.genus))}</button>`
      : `<span class="origin-text">${escapeHtml(t('card.genusPending'))}</span>`;

    const origin = CareGenerator.formatOrigin(p, lng, loc);
    const careTip = CareGenerator.formatCareTip(p, lng, loc) || t('card.careFallback');

    return `
      <article class="card${p.dead ? ' dead' : ''}" id="plant-${p.id}">
        <div class="card-top">
          <div class="card-title-wrap">
            <a class="plant-id badge badge-sm badge-outline" href="#plant-${p.id}" data-copy-id="${p.id}" title="${copyIdTitle}">#${p.id}</a>
            <div class="card-titles">
              <div class="plant-name">${escapeHtml(p.name)}</div>
              ${commonName ? `<div class="plant-zh">${escapeHtml(commonName)}</div>` : ''}
            </div>
          </div>
          <div class="card-status-badges">
            ${p.dead ? `<span class="badge dead">${escapeHtml(t('badges.dead'))}</span>` : ''}
            ${rarityBadge(p.rarity)}
            ${statusBadge(p.status)}
          </div>
        </div>
        <div class="card-meta">
          ${famBtn}
          <span class="meta-sep" aria-hidden="true">·</span>
          ${genBtn}
          <span class="meta-sep" aria-hidden="true">·</span>
          <span class="origin-text">${escapeHtml(origin.fullLabel)}</span>
        </div>
        <div class="photos">${imgsHtml}${emptyHtml}</div>
        ${renderSpecs(p)}
        <p class="care-tip"><strong>${careLabel}</strong>${escapeHtml(careTip)}</p>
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
  const msgEl = document.getElementById('toastMsg');
  if (msgEl) msgEl.textContent = msg;
  else el.textContent = msg;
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

  const commonName = CareGenerator.getCommonName(plant, curLocale());
  lbPhotos = rawPhotos.map(ph => ({
    url: ph.url,
    title: `#${plant.id}${commonName ? ` ${commonName}` : ''} · ${plant.name}${buildPhotoLabel(ph, plant)}`
  }));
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

async function fetchJson(url) {
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`HTTP ${response.status} (${url})`);
  return response.json();
}

async function loadPlants() {
  try {
    const [data, zhLoc, frLoc, enLoc] = await Promise.all([
      fetchJson('plants.json'),
      fetchJson('locales/zh.json'),
      fetchJson('locales/fr.json'),
      fetchJson('locales/en.json')
    ]);
    if (!Array.isArray(data)) throw new Error('plants.json must contain an array');

    LOCALES.zh = zhLoc;
    LOCALES.fr = frLoc;
    LOCALES.en = enLoc;

    if (hasI18next() && typeof globalThis.i18nextBrowserLanguageDetector !== 'undefined') {
      await globalThis.i18next
        .use(globalThis.i18nextBrowserLanguageDetector)
        .init({
          supportedLngs: SUPPORTED_LANGS,
          nonExplicitSupportedLngs: true,
          load: 'languageOnly',
          fallbackLng: 'en',
          detection: {
            order: ['querystring', 'localStorage', 'navigator'],
            lookupQuerystring: 'lang',
            lookupLocalStorage: 'succulents_lang',
            caches: ['localStorage']
          },
          resources: {
            zh: { translation: zhLoc },
            fr: { translation: frLoc },
            en: { translation: enLoc }
          }
        });
      i18nReady = true;
      activeLang = currentLang();
    } else if (hasI18next()) {
      activeLang = detectFallbackLang();
      await globalThis.i18next.init({
        lng: activeLang,
        supportedLngs: SUPPORTED_LANGS,
        fallbackLng: 'en',
        resources: {
          zh: { translation: zhLoc },
          fr: { translation: frLoc },
          en: { translation: enLoc }
        }
      });
      i18nReady = true;
    } else {
      activeLang = detectFallbackLang();
      i18nReady = false;
    }

    PLANT_BY_ID.clear();
    PLANTS = data.map(p => {
      p._parisBucket = computeParisBucket(p);
      p._haystack = buildHaystack(p);
      PLANT_BY_ID.set(p.id, p);
      return p;
    });

    readStateFromUrl();
    localizeStaticDom();
    updateSiteSummary();
    populateTaxonFilters();
    render();
    handleInitialAnchor();
  } catch (error) {
    console.error('Unable to load plants data:', error);
    document.getElementById('siteSummary').textContent = 'Load failed / 数据加载失败';
    document.getElementById('content').innerHTML =
      '<div class="empty"><p>Unable to load plants.json / locales. Please open via a local server or website URL.</p></div>';
  }
}

async function switchLanguage(nextLang) {
  if (!SUPPORTED_LANGS.includes(nextLang) || nextLang === currentLang()) return;
  activeLang = nextLang;
  if (i18nReady && hasI18next()) {
    await globalThis.i18next.changeLanguage(nextLang);
  } else {
    try {
      localStorage.setItem('succulents_lang', nextLang);
    } catch (_) { /* ignore storage errors */ }
  }
  urlHadExplicitLang = true;
  localizeStaticDom();
  updateSiteSummary();
  populateTaxonFilters();
  writeStateToUrl();
  render();
}

function isFilterPanelOpen() {
  const panel = document.getElementById('filterPanel');
  return Boolean(panel && !panel.hidden);
}

function openFilterPanel() {
  closeThemeMenu();
  const filterToggleBtn = document.getElementById('filterToggleBtn');
  const filterPanel = document.getElementById('filterPanel');
  const filterBackdrop = document.getElementById('filterBackdrop');
  filterPanel.hidden = false;
  filterBackdrop.hidden = false;
  filterPanel.setAttribute('aria-hidden', 'false');
  filterToggleBtn.setAttribute('aria-expanded', 'true');
  filterToggleBtn.classList.add('open', 'btn-primary');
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
  const badge = document.getElementById('activeFilterCount');
  const hasCount = badge && !badge.hidden;
  filterToggleBtn.classList.toggle('btn-primary', Boolean(hasCount));
  document.body.classList.remove('filter-open');
}

function setupEventListeners() {
  const themePicker = document.getElementById('themePicker');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeMenu = document.getElementById('themeMenu');
  if (themeToggleBtn && themeMenu) {
    themeToggleBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (isThemeMenuOpen()) closeThemeMenu();
      else openThemeMenu();
    });
    themeMenu.addEventListener('click', e => {
      const opt = e.target.closest('.theme-opt[data-theme-opt]');
      if (!opt) return;
      applyTheme(opt.dataset.themeOpt, true);
      closeThemeMenu();
    });
    document.addEventListener('click', e => {
      if (isThemeMenuOpen() && themePicker && !themePicker.contains(e.target)) {
        closeThemeMenu();
      }
    });
  }

  const langSwitch = document.getElementById('langSwitch');
  if (langSwitch) {
    langSwitch.addEventListener('click', e => {
      const btn = e.target.closest('.lang-btn[data-lang]');
      if (!btn) return;
      switchLanguage(btn.dataset.lang);
    });
  }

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
      showToast(t('toast.copied', { id }));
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
      img.alt = t('card.imgBroken');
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
      if (e.key === 'Escape') {
        if (isThemeMenuOpen()) {
          e.preventDefault();
          closeThemeMenu();
        } else if (isFilterPanelOpen()) {
          e.preventDefault();
          closeFilterPanel();
        }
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

initTheme();
setupEventListeners();
loadPlants();
