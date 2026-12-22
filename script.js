/* ============================================================
   다온파파 허브 — script.js
   공용: 테마 전환 · 모바일 메뉴 · 칼럼 필터
   허브: apps.json을 읽어 앱 카드 · 카테고리 필터 · 검색을 그림
   ============================================================ */

const DATA_URL = 'apps.json';

const state = {
    apps: [],
    categoryOrder: [],
    category: 'ALL',
    query: '',
    articleCategory: 'ALL'
};

const el = {
    grid: document.getElementById('grid'),
    chips: document.getElementById('chips'),
    search: document.getElementById('search-input'),
    empty: document.getElementById('empty'),
    error: document.getElementById('load-error'),
    statApps: document.getElementById('stat-apps'),
    appsTotal: document.getElementById('apps-total'),
    updated: document.getElementById('updated'),
    themeToggle: document.getElementById('theme-toggle'),
    navToggle: document.getElementById('nav-toggle'),
    siteNav: document.getElementById('site-nav'),
    articleChips: document.getElementById('article-chips'),
    articleCards: Array.from(document.querySelectorAll('[data-article-card]')),
    articleEmpty: document.getElementById('article-empty'),
    year: document.getElementById('year')
};

/* ---------- 테마 ---------- */

function currentTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (el.themeToggle) {
        var isDark = theme === 'dark';
        el.themeToggle.setAttribute('aria-pressed', String(isDark));
        el.themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1120' : '#f8fafc');
}

if (el.themeToggle) {
    el.themeToggle.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('hub-theme', next); } catch (e) { /* 무시 */ }
    });
}

/* ---------- 모바일 메뉴 ---------- */

if (el.navToggle && el.siteNav) {
    el.navToggle.addEventListener('click', function () {
        var open = el.siteNav.classList.toggle('is-open');
        el.navToggle.setAttribute('aria-expanded', String(open));
        el.navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    el.siteNav.addEventListener('click', function (ev) {
        if (ev.target.closest('a')) {
            el.siteNav.classList.remove('is-open');
            el.navToggle.setAttribute('aria-expanded', 'false');
            el.navToggle.setAttribute('aria-label', '메뉴 열기');
        }
    });
    document.addEventListener('click', function (ev) {
        if (!el.siteNav.classList.contains('is-open')) return;
        if (el.siteNav.contains(ev.target) || el.navToggle.contains(ev.target)) return;
        el.siteNav.classList.remove('is-open');
        el.navToggle.setAttribute('aria-expanded', 'false');
        el.navToggle.setAttribute('aria-label', '메뉴 열기');
    });
}

if (el.year) el.year.textContent = String(new Date().getFullYear());

/* ---------- 홈: 칼럼 필터 ---------- */

function renderArticleFilter() {
    if (!el.articleChips || el.articleCards.length === 0) return;
    var cats = [];
    el.articleCards.forEach(function (card) {
        var c = card.dataset.category || '';
        if (c && cats.indexOf(c) === -1) cats.push(c);
    });

    var make = function (label, value, count) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.dataset.value = value;
        btn.setAttribute('aria-pressed', String(state.articleCategory === value));
        btn.innerHTML = escapeHtml(label) + '<span class="chip__count">' + count + '</span>';
        btn.addEventListener('click', function () {
            state.articleCategory = value;
            el.articleChips.querySelectorAll('.chip').forEach(function (c) {
                c.setAttribute('aria-pressed', String(c.dataset.value === value));
            });
            applyArticleFilter();
        });
        return btn;
    };

    el.articleChips.textContent = '';
    el.articleChips.appendChild(make('전체', 'ALL', el.articleCards.length));
    cats.forEach(function (cat) {
        var count = el.articleCards.filter(function (c) { return c.dataset.category === cat; }).length;
        el.articleChips.appendChild(make(cat, cat, count));
    });
    applyArticleFilter();
}

function applyArticleFilter() {
    var visible = 0;
    el.articleCards.forEach(function (card) {
        var show = state.articleCategory === 'ALL' || card.dataset.category === state.articleCategory;
        card.hidden = !show;
        if (show) visible += 1;
    });
    if (el.articleEmpty) el.articleEmpty.hidden = visible > 0;
}

/* ---------- 앱 허브 데이터 ---------- */

async function loadApps() {
    if (!el.grid) return;
    try {
        var res = await fetch(DATA_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        var data = await res.json();
        state.apps = Array.isArray(data.apps) ? data.apps : [];
        state.categoryOrder = Array.isArray(data.categoryOrder) ? data.categoryOrder : [];

        if (el.statApps) el.statApps.textContent = String(state.apps.length);
        if (el.appsTotal) el.appsTotal.textContent = String(state.apps.length);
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

/* ---------- 앱 필터 칩 ---------- */

function categoriesInUse() {
    var used = new Set();
    state.apps.forEach(function (app) { (app.categories || []).forEach(function (c) { used.add(c); }); });

    var ordered = state.categoryOrder.filter(function (c) { return used.has(c); });
    var extra = Array.from(used).filter(function (c) { return !ordered.includes(c); });
    return ordered.concat(extra);
}

function renderChips() {
    if (!el.chips) return;
    var cats = categoriesInUse();
    var makeChip = function (label, value, count) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.dataset.value = value;
        btn.setAttribute('aria-pressed', String(state.category === value));
        btn.innerHTML = escapeHtml(label) + '<span class="chip__count">' + count + '</span>';
        btn.addEventListener('click', function () {
            state.category = value;
            el.chips.querySelectorAll('.chip').forEach(function (c) {
                c.setAttribute('aria-pressed', String(c.dataset.value === value));
            });
            render();
        });
        return btn;
    };

    el.chips.textContent = '';
    el.chips.appendChild(makeChip('전체', 'ALL', state.apps.length));
    cats.forEach(function (cat) {
        var count = state.apps.filter(function (a) { return (a.categories || []).includes(cat); }).length;
        el.chips.appendChild(makeChip(cat, cat, count));
    });
}

/* ---------- 앱 카드 ---------- */

function matches(app) {
    var inCategory = state.category === 'ALL' || (app.categories || []).includes(state.category);
    if (!inCategory) return false;

    var q = state.query.trim().toLowerCase();
    if (!q) return true;

    var haystack = [app.title, app.desc, app.badge].concat(app.tags || [], app.categories || [])
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
    return haystack.includes(q);
}

var OPEN_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>';

function cardFor(app) {
    var card = document.createElement('article');
    card.className = 'app-card';

    var isNew = (app.badge || '').toUpperCase() === 'NEW';
    var badge = app.badge
        ? '<span class="badge' + (isNew ? ' badge--new' : '') + '">' + escapeHtml(app.badge) + '</span>'
        : '';

    var tagHtml = (app.categories || [])
        .map(function (c) { return '<span class="is-category">' + escapeHtml(c) + '</span>'; })
        .join('') +
        (app.tags || []).map(function (t) { return '<span>' + escapeHtml(t) + '</span>'; }).join('');

    card.innerHTML =
        '<div class="app-card__top">' +
            '<span class="app-card__icon" aria-hidden="true">' + escapeHtml(app.icon || '📄') + '</span>' +
            badge +
        '</div>' +
        '<h3><a href="' + encodeURI(app.url || '#') + '" target="_blank" rel="noopener">' + escapeHtml(app.title || '이름 없는 앱') + '</a></h3>' +
        '<p>' + escapeHtml(app.desc || '') + '</p>' +
        '<div class="app-card__tags">' + tagHtml + '</div>' +
        '<span class="app-card__open">열기 ' + OPEN_ICON + '</span>';

    var link = card.querySelector('a');
    card.addEventListener('click', function (ev) {
        if (ev.target.closest('a')) return;
        window.open(link.href, '_blank', 'noopener');
    });

    return card;
}

function render() {
    if (!el.grid) return;
    var visible = state.apps.filter(matches);

    el.grid.textContent = '';
    visible.forEach(function (app) { el.grid.appendChild(cardFor(app)); });

    if (el.empty) el.empty.hidden = visible.length > 0;
}

/* ---------- 검색 ---------- */

var searchTimer = null;
if (el.search) {
    el.search.addEventListener('input', function () {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
            state.query = el.search.value;
            render();
        }, 90);
    });
}

document.addEventListener('keydown', function (ev) {
    if (!el.search) return;
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if (ev.key === '/' && !typing) {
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

/* ---------- 블로그 아카이브 필터 ---------- */

var BLOG_FILTERS = [
    { slug: 'sesim', value: '세심교실' },
    { slug: 'edutech', value: '에듀테크 수업' },
    { slug: 'zep', value: 'ZEP School·퀴즈' },
    { slug: 'ai-writing', value: 'AI 글쓰기' },
    { slug: 'galaxy', value: '갤럭시 티처랩' },
    { slug: 'admin', value: '교무·행정' },
    { slug: 'news', value: '교육소식' }
];

var blogState = { category: 'ALL' };
var blogCards = Array.from(document.querySelectorAll('[data-blog-card]'));
var blogChips = document.getElementById('blog-chips');
var blogCount = document.getElementById('blog-count');
var blogEmpty = document.getElementById('blog-empty');

function blogCardCategories(card) {
    return (card.dataset.categories || '').split('|').filter(Boolean);
}

function applyBlogFilter() {
    if (!blogCards.length) return;
    var visible = 0;
    blogCards.forEach(function (card) {
        var show = blogState.category === 'ALL' || blogCardCategories(card).indexOf(blogState.category) !== -1;
        card.hidden = !show;
        if (show) visible += 1;
    });
    if (blogCount) blogCount.textContent = String(visible);
    if (blogEmpty) blogEmpty.hidden = visible > 0;
}

function setBlogCategory(value) {
    blogState.category = value;
    if (blogChips) {
        blogChips.querySelectorAll('.chip').forEach(function (c) {
            c.setAttribute('aria-pressed', String(c.dataset.value === value));
        });
    }
    applyBlogFilter();
}

function renderBlogFilter() {
    if (!blogChips || !blogCards.length) return;

    var makeChip = function (label, value, count) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.dataset.value = value;
        btn.setAttribute('aria-pressed', String(blogState.category === value));
        btn.innerHTML = escapeHtml(label) + '<span class="chip__count">' + count + '</span>';
        btn.addEventListener('click', function () {
            setBlogCategory(value);
            var slug = 'all';
            BLOG_FILTERS.forEach(function (f) { if (f.value === value) slug = f.slug; });
            try {
                var url = location.pathname + (value === 'ALL' ? '' : '?cat=' + slug) + location.hash;
                history.replaceState(null, '', url);
            } catch (e) { /* 무시 */ }
        });
        return btn;
    };

    blogChips.textContent = '';
    blogChips.appendChild(makeChip('전체', 'ALL', blogCards.length));
    BLOG_FILTERS.forEach(function (f) {
        var count = blogCards.filter(function (c) { return blogCardCategories(c).indexOf(f.value) !== -1; }).length;
        if (count > 0) blogChips.appendChild(makeChip(f.value, f.value, count));
    });

    try {
        var slugParam = new URLSearchParams(location.search).get('cat');
        if (slugParam) {
            BLOG_FILTERS.forEach(function (f) {
                if (f.slug === slugParam) blogState.category = f.value;
            });
        }
    } catch (e) { /* 무시 */ }

    setBlogCategory(blogState.category);
}

/* ---------- 유틸 ---------- */

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
}

/* ---------- 시작 ---------- */

applyTheme(currentTheme());
renderArticleFilter();
renderBlogFilter();
loadApps();
