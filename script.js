/* ============================================================
   다온파파의 AI융합교육 웹앱 허브 — script.js
   apps.json 하나만 고치면 카드·필터·검색이 모두 따라 바뀝니다.
   ============================================================ */

const DATA_URL = 'apps.json';

const state = {
    apps: [],
    categoryOrder: [],
    category: 'ALL',
    query: ''
};

const el = {
    grid: document.getElementById('grid'),
    chips: document.getElementById('chips'),
    search: document.getElementById('search-input'),
    empty: document.getElementById('empty'),
    error: document.getElementById('load-error'),
    statApps: document.getElementById('stat-apps'),
    updated: document.getElementById('updated'),
    themeToggle: document.getElementById('theme-toggle')
};

/* ---------- 테마 ---------- */

function currentTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (el.themeToggle) {
        const isDark = theme === 'dark';
        el.themeToggle.setAttribute('aria-pressed', String(isDark));
        el.themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
    }
    try { localStorage.setItem('hub-theme', theme); } catch (e) { /* 저장 불가 시 무시 */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c0e16' : '#f6f7fb');
}

if (el.themeToggle) {
    el.themeToggle.addEventListener('click', () => {
        applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
}
applyTheme(currentTheme());

/* ---------- 데이터 ---------- */

async function loadApps() {
    try {
        const res = await fetch(DATA_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        state.apps = Array.isArray(data.apps) ? data.apps : [];
        state.categoryOrder = Array.isArray(data.categoryOrder) ? data.categoryOrder : [];

        if (el.statApps) el.statApps.textContent = String(state.apps.length);
        if (el.updated && data.updated) {
            el.updated.textContent = data.updated;
            el.updated.setAttribute('datetime', data.updated);
        }
        renderChips();
        render();
    } catch (err) {
        console.error('apps.json을 불러오지 못했습니다.', err);
        if (el.error) el.error.hidden = false;
    }
}

/* ---------- 필터 칩 ---------- */

function categoriesInUse() {
    const used = new Set();
    state.apps.forEach(app => (app.categories || []).forEach(c => used.add(c)));

    const ordered = state.categoryOrder.filter(c => used.has(c));
    const extra = [...used].filter(c => !ordered.includes(c));
    return ordered.concat(extra);
}

function renderChips() {
    if (!el.chips) return;
    const cats = categoriesInUse();
    const makeChip = (label, value, count) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.dataset.value = value;
        btn.setAttribute('aria-pressed', String(state.category === value));
        btn.innerHTML = `${escapeHtml(label)}<span class="chip__count">${count}</span>`;
        btn.addEventListener('click', () => {
            state.category = value;
            el.chips.querySelectorAll('.chip').forEach(c => {
                c.setAttribute('aria-pressed', String(c.dataset.value === value));
            });
            render();
        });
        return btn;
    };

    el.chips.textContent = '';
    el.chips.appendChild(makeChip('전체', 'ALL', state.apps.length));
    cats.forEach(cat => {
        const count = state.apps.filter(a => (a.categories || []).includes(cat)).length;
        el.chips.appendChild(makeChip(cat, cat, count));
    });
}

/* ---------- 카드 ---------- */

function matches(app) {
    const inCategory = state.category === 'ALL' || (app.categories || []).includes(state.category);
    if (!inCategory) return false;

    const q = state.query.trim().toLowerCase();
    if (!q) return true;

    const haystack = [app.title, app.desc, app.badge, ...(app.tags || []), ...(app.categories || [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
    return haystack.includes(q);
}

const OPEN_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>';

function cardFor(app) {
    const card = document.createElement('article');
    card.className = 'card';

    const isNew = (app.badge || '').toUpperCase() === 'NEW';
    const badge = app.badge
        ? `<span class="card__badge${isNew ? ' card__badge--new' : ''}">${escapeHtml(app.badge)}</span>`
        : '';

    const tagHtml = (app.categories || [])
        .map(c => `<span class="is-category">${escapeHtml(c)}</span>`)
        .join('') +
        (app.tags || []).map(t => `<span>${escapeHtml(t)}</span>`).join('');

    card.innerHTML = `
        <div class="card__top">
            <span class="card__icon" aria-hidden="true">${escapeHtml(app.icon || '📄')}</span>
            ${badge}
        </div>
        <h3><a href="${encodeURI(app.url || '#')}" target="_blank" rel="noopener">${escapeHtml(app.title || '이름 없는 앱')}</a></h3>
        <p>${escapeHtml(app.desc || '')}</p>
        <div class="card__tags">${tagHtml}</div>
        <span class="card__open">열기 ${OPEN_ICON}</span>
    `;

    const link = card.querySelector('a');
    // 카드 어디를 눌러도 앱이 열리도록 (새 창에서 열어 허브는 그대로 둡니다)
    card.addEventListener('click', ev => {
        if (ev.target.closest('a')) return;
        window.open(link.href, '_blank', 'noopener');
    });

    return card;
}

function render() {
    if (!el.grid) return;
    const visible = state.apps.filter(matches);

    el.grid.textContent = '';
    visible.forEach(app => el.grid.appendChild(cardFor(app)));

    if (el.empty) el.empty.hidden = visible.length > 0;
}

/* ---------- 검색 ---------- */

let searchTimer = null;
if (el.search) {
    el.search.addEventListener('input', () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            state.query = el.search.value;
            render();
        }, 90);
    });
}

document.addEventListener('keydown', ev => {
    if (ev.key === '/' && document.activeElement !== el.search) {
        ev.preventDefault();
        el.search.focus();
    }
    if (ev.key === 'Escape' && document.activeElement === el.search) {
        el.search.value = '';
        state.query = '';
        render();
        el.search.blur();
    }
});

/* ---------- 유틸 ---------- */

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
}

loadApps();
