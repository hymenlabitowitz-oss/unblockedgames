const FAVORITES_KEY = 'ba_favorites_v1';
const RECENT_KEY = 'ba_recent_v1';

const state = {
  games: [],
  activeCategory: 'All',
  searchQuery: '',
  activeGameId: null,
  favorites: loadStringArray(FAVORITES_KEY),
  recent: loadStringArray(RECENT_KEY),
  isTheater: false
};

const els = {
  playerSection: document.getElementById('player-section'),
  playerShell: document.getElementById('player-shell'),
  playerTitle: document.getElementById('player-title'),
  playerSubtitle: document.getElementById('player-subtitle'),
  playerDesc: document.getElementById('player-description'),
  playerControlsHint: document.getElementById('player-controls-hint'),
  iframeStage: document.getElementById('iframe-stage'),
  iframeLoading: document.getElementById('iframe-loading'),
  closePlayerBtn: document.getElementById('close-player-btn'),
  reloadGameBtn: document.getElementById('reload-game-btn'),
  fullscreenBtn: document.getElementById('fullscreen-btn'),
  fullscreenLabel: document.getElementById('fullscreen-label'),
  favoritePlayerBtn: document.getElementById('favorite-player-btn'),
  favoritePlayerLabel: document.getElementById('favorite-player-label'),

  heroPlayBtn: document.getElementById('hero-play-btn'),
  heroFeatureCard: document.getElementById('hero-feature-card'),
  heroFeatureImg: document.getElementById('hero-feature-img'),
  heroFeatureMeta: document.getElementById('hero-feature-meta'),
  heroFeatureTitle: document.getElementById('hero-feature-title'),
  statTotalGames: document.getElementById('stat-total-games'),
  statFavoritesCount: document.getElementById('stat-favorites-count'),
  statRecentCount: document.getElementById('stat-recent-count'),

  recentSection: document.getElementById('recent-section'),
  recentList: document.getElementById('recent-list'),
  clearRecentBtn: document.getElementById('clear-recent-btn'),

  gamesGrid: document.getElementById('games-grid'),
  catalogCountLabel: document.getElementById('catalog-count-label'),
  catalogEmpty: document.getElementById('catalog-empty'),
  catalogError: document.getElementById('catalog-error'),
  catalogErrorMessage: document.getElementById('catalog-error-message'),
  searchInput: document.getElementById('search-input'),
  filterTabs: document.querySelectorAll('.filter-tab'),
  navLinks: document.querySelectorAll('.nav-link'),
  randomGameBtn: document.getElementById('random-game-btn'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  retryLoadBtn: document.getElementById('retry-load-btn')
};

function loadStringArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function saveStringArray(key, arr) {
  try {
    localStorage.setItem(key, JSON.stringify(arr));
  } catch {
    // Ignore storage quota errors
  }
}

function buildFallbackSvg(kind, title) {
  if (kind === 'svg:2048') {
    return `
      <svg class="card-thumb-svg" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">
        <rect width="320" height="180" fill="#0b1220"/>
        <rect x="64" y="18" width="192" height="144" rx="12" fill="#1e293b" stroke="rgba(148,163,184,0.2)"/>
        <rect x="78" y="32" width="76" height="54" rx="8" fill="#334155"/>
        <text x="116" y="66" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-weight="700" font-size="22">256</text>
        <rect x="166" y="32" width="76" height="54" rx="8" fill="#ea580c"/>
        <text x="204" y="66" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="700" font-size="22">512</text>
        <rect x="78" y="96" width="76" height="54" rx="8" fill="#10b981"/>
        <text x="116" y="130" text-anchor="middle" fill="#0f172a" font-family="monospace" font-weight="700" font-size="20">1024</text>
        <rect x="166" y="96" width="76" height="54" rx="8" fill="#f59e0b"/>
        <text x="204" y="130" text-anchor="middle" fill="#0f172a" font-family="monospace" font-weight="700" font-size="20">2048</text>
      </svg>`;
  }
  if (kind === 'svg:minefield') {
    return `
      <svg class="card-thumb-svg" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">
        <rect width="320" height="180" fill="#0b1220"/>
        <g transform="translate(76,22)">
          <rect x="0" y="0" width="38" height="38" rx="6" fill="#1e293b" stroke="#334155"/>
          <text x="19" y="25" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-weight="700" font-size="18">1</text>
          <rect x="44" y="0" width="38" height="38" rx="6" fill="#3b2f16" stroke="#f59e0b"/>
          <text x="63" y="25" text-anchor="middle" fill="#f59e0b" font-family="sans-serif" font-size="18">⚑</text>
          <rect x="88" y="0" width="38" height="38" rx="6" fill="#273449"/>
          <rect x="132" y="0" width="38" height="38" rx="6" fill="#273449"/>
          <rect x="0" y="44" width="38" height="38" rx="6" fill="#1e293b"/>
          <text x="19" y="69" text-anchor="middle" fill="#10b981" font-family="monospace" font-weight="700" font-size="18">2</text>
          <rect x="44" y="44" width="38" height="38" rx="6" fill="#7f1d1d" stroke="#ef4444"/>
          <circle cx="63" cy="63" r="9" fill="#fca5a5"/>
          <rect x="88" y="44" width="38" height="38" rx="6" fill="#1e293b"/>
          <text x="107" y="69" text-anchor="middle" fill="#ef4444" font-family="monospace" font-weight="700" font-size="18">3</text>
          <rect x="132" y="44" width="38" height="38" rx="6" fill="#273449"/>
          <rect x="0" y="88" width="38" height="38" rx="6" fill="#273449"/>
          <rect x="44" y="88" width="38" height="38" rx="6" fill="#1e293b"/>
          <text x="63" y="113" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-weight="700" font-size="18">1</text>
          <rect x="88" y="88" width="38" height="38" rx="6" fill="#1e293b"/>
          <rect x="132" y="88" width="38" height="38" rx="6" fill="#3b2f16" stroke="#f59e0b"/>
          <text x="151" y="113" text-anchor="middle" fill="#f59e0b" font-family="sans-serif" font-size="18">⚑</text>
        </g>
      </svg>`;
  }
  if (kind === 'svg:pong') {
    return `
      <svg class="card-thumb-svg" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">
        <rect width="320" height="180" fill="#070c16"/>
        <line x1="160" y1="12" x2="160" y2="168" stroke="rgba(148,163,184,0.28)" stroke-width="3" stroke-dasharray="8 8"/>
        <rect x="28" y="50" width="12" height="64" rx="6" fill="#f59e0b"/>
        <rect x="280" y="68" width="12" height="64" rx="6" fill="#e2e8f0"/>
        <line x1="120" y1="108" x2="188" y2="78" stroke="rgba(253,230,138,0.3)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="192" cy="76" r="9" fill="#fde68a"/>
      </svg>`;
  }
  if (kind === 'svg:memory') {
    return `
      <svg class="card-thumb-svg" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">
        <rect width="320" height="180" fill="#0b1220"/>
        <g transform="translate(56,26)">
          <rect x="0" y="0" width="58" height="58" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
          <text x="29" y="38" text-anchor="middle" fill="#f59e0b" font-size="26">◆</text>
          <rect x="74" y="0" width="58" height="58" rx="10" fill="#1e293b" stroke="rgba(148,163,184,0.25)"/>
          <rect x="148" y="0" width="58" height="58" rx="10" fill="#112a26" stroke="#10b981" stroke-width="2"/>
          <text x="177" y="38" text-anchor="middle" fill="#10b981" font-size="26">★</text>
          <rect x="0" y="72" width="58" height="58" rx="10" fill="#1e293b" stroke="rgba(148,163,184,0.25)"/>
          <rect x="74" y="72" width="58" height="58" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
          <text x="103" y="110" text-anchor="middle" fill="#f59e0b" font-size="26">◆</text>
          <rect x="148" y="72" width="58" height="58" rx="10" fill="#112a26" stroke="#10b981" stroke-width="2"/>
          <text x="177" y="110" text-anchor="middle" fill="#10b981" font-size="26">★</text>
        </g>
      </svg>`;
  }
  return `
    <svg class="card-thumb-svg" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">
      <rect width="320" height="180" fill="#1e293b"/>
      <circle cx="160" cy="90" r="34" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="152,75 176,90 152,105" fill="#f59e0b"/>
    </svg>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeIframeSrc(src) {
  if (!src || typeof src !== 'string') return false;
  const trimmed = src.trim();
  if ((trimmed.startsWith('./') || trimmed.startsWith('/')) && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed, window.location.href);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

let catalogBasePrefix = './';

function resolveGameSrc(src) {
  if (!src) return src;
  const trimmed = src.trim();
  if (catalogBasePrefix === './public/' && trimmed.startsWith('./games/')) {
    return './public/' + trimmed.slice(2);
  }
  if (catalogBasePrefix === './public/' && trimmed.startsWith('/games/')) {
    return './public' + trimmed;
  }
  return trimmed;
}

function parseIframeFromJson(game) {
  const rawHtml = typeof game.iframe === 'string' ? game.iframe : '';
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  const parsedIframe = doc.querySelector('iframe');

  const rawSrc = parsedIframe ? parsedIframe.getAttribute('src') : game.iframeSrc;
  if (!isSafeIframeSrc(rawSrc)) {
    throw new Error(`Invalid iframe src for game "${game.title}"`);
  }

  const iframe = document.createElement('iframe');
  iframe.src = resolveGameSrc(rawSrc);
  iframe.title = (parsedIframe && parsedIframe.getAttribute('title')) || game.title;
  iframe.allow = (parsedIframe && parsedIframe.getAttribute('allow')) || 'fullscreen; autoplay';
  iframe.loading = 'eager';
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('referrerpolicy', 'no-referrer');
  return iframe;
}

function getFilteredGames() {
  const query = state.searchQuery.trim().toLowerCase();
  return state.games.filter((game) => {
    const matchesCategory =
      state.activeCategory === 'All'
        ? true
        : state.activeCategory === 'Favorites'
          ? state.favorites.includes(game.id)
          : game.category === state.activeCategory;

    if (!matchesCategory) return false;
    if (!query) return true;

    const haystack = `${game.title} ${game.category} ${game.description} ${game.controls}`.toLowerCase();
    return haystack.includes(query);
  });
}

function updateStats() {
  els.statTotalGames.textContent = String(state.games.length);
  els.statFavoritesCount.textContent = String(state.favorites.length);
  els.statRecentCount.textContent = String(state.recent.length);
}

function syncCategoryUi() {
  els.filterTabs.forEach((tab) => {
    const isMatch = tab.dataset.category === state.activeCategory;
    tab.classList.toggle('active', isMatch);
    tab.setAttribute('aria-selected', String(isMatch));
  });

  els.navLinks.forEach((link) => {
    const isMatch = link.dataset.navCategory === state.activeCategory;
    link.classList.toggle('active', isMatch);
  });
}

function renderRecent() {
  const recentGames = state.recent
    .map((id) => state.games.find((g) => g.id === id))
    .filter(Boolean);

  if (!recentGames.length) {
    els.recentSection.hidden = true;
    els.recentList.innerHTML = '';
    return;
  }

  els.recentSection.hidden = false;
  els.recentList.innerHTML = '';
  recentGames.forEach((game) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'recent-chip-btn';
    btn.innerHTML = `
      <span class="recent-chip-title">${escapeHtml(game.title)}</span>
      <span class="recent-chip-cat">${escapeHtml(game.category)}</span>
    `;
    btn.addEventListener('click', () => launchGame(game.id));
    els.recentList.appendChild(btn);
  });
}

function renderGrid() {
  const filtered = getFilteredGames();
  els.gamesGrid.innerHTML = '';

  const totalText = filtered.length === 1 ? '1 game' : `${filtered.length} games`;
  els.catalogCountLabel.textContent =
    state.activeCategory === 'All' && !state.searchQuery
      ? `${totalText} loaded from games.json`
      : `Showing ${totalText}`;

  if (!filtered.length) {
    els.catalogEmpty.hidden = false;
    return;
  }

  els.catalogEmpty.hidden = true;

  filtered.forEach((game) => {
    const isFav = state.favorites.includes(game.id);
    const card = document.createElement('article');
    card.className = 'game-card';
    if (game.id === state.activeGameId) card.classList.add('is-active');

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'card-thumb-wrap';
    thumbWrap.addEventListener('click', () => launchGame(game.id));

    if (game.thumbnail && !game.thumbnail.startsWith('svg:')) {
      const img = document.createElement('img');
      img.className = 'card-thumb-img';
      img.src = game.thumbnail;
      img.alt = `${game.title} cover art`;
      img.loading = 'lazy';
      img.setAttribute('referrerpolicy', 'no-referrer');
      img.addEventListener('error', () => {
        img.replaceWith(createSvgNode(buildFallbackSvg('default', game.title)));
      });
      thumbWrap.appendChild(img);
    } else {
      thumbWrap.appendChild(createSvgNode(buildFallbackSvg(game.thumbnail, game.title)));
    }

    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'card-fav-btn';
    favBtn.setAttribute('aria-pressed', String(isFav));
    favBtn.setAttribute('aria-label', isFav ? `Remove ${game.title} from favorites` : `Add ${game.title} to favorites`);
    favBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>`;
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(game.id);
    });
    thumbWrap.appendChild(favBtn);

    const body = document.createElement('div');
    body.className = 'card-body';
    body.innerHTML = `
      <p class="card-meta">${escapeHtml(game.category)}</p>
      <h3 class="card-title">${escapeHtml(game.title)}</h3>
      <p class="card-desc">${escapeHtml(game.description)}</p>
    `;

    const footer = document.createElement('div');
    footer.className = 'card-footer';

    const controlsText = document.createElement('span');
    controlsText.className = 'card-controls-text';
    controlsText.textContent = game.controls;

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'btn-primary card-play-btn';
    playBtn.textContent = game.id === state.activeGameId ? 'Playing' : 'Play';
    playBtn.addEventListener('click', () => launchGame(game.id));

    footer.append(controlsText, playBtn);
    card.append(thumbWrap, body, footer);
    els.gamesGrid.appendChild(card);
  });
}

function createSvgNode(svgMarkup) {
  const tpl = document.createElement('template');
  tpl.innerHTML = svgMarkup.trim();
  return tpl.content.firstElementChild;
}

function toggleFavorite(gameId) {
  const idx = state.favorites.indexOf(gameId);
  if (idx === -1) state.favorites.push(gameId);
  else state.favorites.splice(idx, 1);

  saveStringArray(FAVORITES_KEY, state.favorites);
  updateStats();
  syncPlayerFavoriteUi();
  renderGrid();
}

function syncPlayerFavoriteUi() {
  if (!state.activeGameId) return;
  const isFav = state.favorites.includes(state.activeGameId);
  els.favoritePlayerBtn.setAttribute('aria-pressed', String(isFav));
  els.favoritePlayerLabel.textContent = isFav ? 'Favorited' : 'Favorite';
  const poly = els.favoritePlayerBtn.querySelector('polygon');
  if (poly) poly.setAttribute('fill', isFav ? 'currentColor' : 'none');
}

function recordRecent(gameId) {
  state.recent = [gameId, ...state.recent.filter((id) => id !== gameId)].slice(0, 6);
  saveStringArray(RECENT_KEY, state.recent);
  updateStats();
  renderRecent();
}

function launchGame(gameId) {
  const game = state.games.find((g) => g.id === gameId);
  if (!game) return;

  state.activeGameId = game.id;
  els.playerTitle.textContent = game.title;
  els.playerSubtitle.textContent = `${game.category} · ${game.controls}`;
  els.playerDesc.textContent = game.description;
  els.playerControlsHint.textContent = `Controls: ${game.controls}`;

  const oldIframe = els.iframeStage.querySelector('iframe');
  if (oldIframe) oldIframe.remove();

  els.iframeLoading.hidden = false;

  try {
    const iframe = parseIframeFromJson(game);
    iframe.addEventListener('load', () => {
      els.iframeLoading.hidden = true;
    });
    els.iframeStage.appendChild(iframe);
  } catch (err) {
    els.iframeLoading.textContent = err instanceof Error ? err.message : 'Unable to mount iframe.';
  }

  els.playerSection.hidden = false;
  syncPlayerFavoriteUi();
  recordRecent(game.id);
  renderGrid();

  els.playerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closePlayer() {
  exitFullscreenOrTheater();
  const iframe = els.iframeStage.querySelector('iframe');
  if (iframe) iframe.remove();
  state.activeGameId = null;
  els.playerSection.hidden = true;
  renderGrid();
}

function reloadActiveGame() {
  if (!state.activeGameId) return;
  const iframe = els.iframeStage.querySelector('iframe');
  if (!iframe) return;
  els.iframeLoading.hidden = false;
  iframe.src = iframe.src;
}

function setTheaterState(active) {
  state.isTheater = active;
  els.playerShell.classList.toggle('is-theater', active);
  els.fullscreenLabel.textContent = active ? 'Exit Fullscreen' : 'Fullscreen';
}

function exitFullscreenOrTheater() {
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
  setTheaterState(false);
}

async function toggleFullscreen() {
  if (document.fullscreenElement) {
    await document.exitFullscreen().catch(() => {});
    setTheaterState(false);
    return;
  }

  if (state.isTheater) {
    setTheaterState(false);
    return;
  }

  if (els.playerShell.requestFullscreen) {
    try {
      await els.playerShell.requestFullscreen();
      setTheaterState(true);
      return;
    } catch {
      // Fallback to CSS theater mode when embedded inside restricted frames
    }
  }
  setTheaterState(true);
}

function setCategory(category) {
  state.activeCategory = category;
  syncCategoryUi();
  renderGrid();
}

function setupFeaturedHero() {
  const featured = state.games.find((g) => g.featured) || state.games[0];
  if (!featured) return;

  els.heroFeatureTitle.textContent = featured.title;
  els.heroFeatureMeta.textContent = `Featured · ${featured.category} · ${featured.controls}`;
  if (featured.thumbnail && !featured.thumbnail.startsWith('svg:')) {
    els.heroFeatureImg.src = featured.thumbnail;
    els.heroFeatureImg.alt = `${featured.title} featured game artwork`;
  }

  const openFeatured = () => launchGame(featured.id);
  els.heroPlayBtn.onclick = openFeatured;
  els.heroFeatureCard.onclick = openFeatured;
}

async function loadGamesCatalog() {
  els.catalogError.hidden = true;
  els.catalogEmpty.hidden = true;
  els.catalogCountLabel.textContent = 'Loading catalog from games.json...';

  try {
    let response = await fetch('./games.json', { cache: 'no-store' });
    if (!response.ok) {
      const fallback = await fetch('./public/games.json', { cache: 'no-store' });
      if (fallback.ok) {
        catalogBasePrefix = './public/';
        response = fallback;
      } else {
        throw new Error(`HTTP ${response.status} while loading games.json`);
      }
    } else {
      catalogBasePrefix = './';
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error('games.json must contain a JSON array of games.');
    }

    state.games = data;
    updateStats();
    setupFeaturedHero();
    renderRecent();
    syncCategoryUi();
    renderGrid();
  } catch (err) {
    els.gamesGrid.innerHTML = '';
    els.catalogCountLabel.textContent = 'Catalog unavailable';
    els.catalogErrorMessage.textContent =
      err instanceof Error ? err.message : 'Unable to fetch /games.json.';
    els.catalogError.hidden = false;
  }
}

function bindEvents() {
  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderGrid();
  });

  els.filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setCategory(tab.dataset.category || 'All');
    });
  });

  els.navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.dataset.navCategory || 'All';
      setCategory(cat);
    });
  });

  els.randomGameBtn.addEventListener('click', () => {
    if (!state.games.length) return;
    const pool =
      state.games.length > 1
        ? state.games.filter((g) => g.id !== state.activeGameId)
        : state.games;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    launchGame(pick.id);
  });

  els.closePlayerBtn.addEventListener('click', closePlayer);
  els.reloadGameBtn.addEventListener('click', reloadActiveGame);
  els.fullscreenBtn.addEventListener('click', toggleFullscreen);
  els.favoritePlayerBtn.addEventListener('click', () => {
    if (state.activeGameId) toggleFavorite(state.activeGameId);
  });

  els.clearRecentBtn.addEventListener('click', () => {
    state.recent = [];
    saveStringArray(RECENT_KEY, []);
    updateStats();
    renderRecent();
  });

  els.resetFiltersBtn.addEventListener('click', () => {
    state.searchQuery = '';
    els.searchInput.value = '';
    setCategory('All');
  });

  els.retryLoadBtn.addEventListener('click', loadGamesCatalog);

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && state.isTheater) {
      setTheaterState(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isTheater) {
      exitFullscreenOrTheater();
    }
  });
}

bindEvents();
loadGamesCatalog();
