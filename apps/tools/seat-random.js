/* 학급 자리 배치 & 랜덤 추첨기 — 브라우저 로컬 동작, 명렬은 이 브라우저에만 저장 */
(function () {
    'use strict';

    var STORAGE_KEY = 'hub-seat-tool';

    var els = {
        namesInput: document.getElementById('names-input'),
        namesCount: document.getElementById('names-count'),
        rowsInput: document.getElementById('rows-input'),
        colsInput: document.getElementById('cols-input'),
        capacityMsg: document.getElementById('capacity-msg'),
        clearNamesBtn: document.getElementById('clear-names-btn'),
        drawResult: document.getElementById('draw-result'),
        drawCount: document.getElementById('draw-count'),
        drawUnique: document.getElementById('draw-unique'),
        drawBtn: document.getElementById('draw-btn'),
        drawResetBtn: document.getElementById('draw-reset-btn'),
        excludeList: document.getElementById('exclude-list'),
        drawHistory: document.getElementById('draw-history'),
        seatGrid: document.getElementById('seat-grid'),
        seatStatus: document.getElementById('seat-status'),
        shuffleBtn: document.getElementById('shuffle-btn'),
        printBtn: document.getElementById('print-btn'),
        copySeatBtn: document.getElementById('copy-seat-btn'),
        toast: document.getElementById('toast')
    };

    if (!els.seatGrid) return;

    var state = {
        names: [],
        excluded: [],
        drawn: [],
        rows: 5,
        cols: 6,
        seats: null
    };
    var toastTimer = null;
    var saveTimer = null;

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function showToast(msg) {
        if (!els.toast) return;
        els.toast.textContent = msg;
        els.toast.classList.add('is-show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { els.toast.classList.remove('is-show'); }, 1900);
    }

    function parseNames(text) {
        var parts = text.split(/[\n,;]+/);
        var out = [];
        var seen = Object.create(null);
        parts.forEach(function (p) {
            var name = p.trim().replace(/\s+/g, ' ');
            if (!name || seen[name]) return;
            seen[name] = true;
            out.push(name);
        });
        return out;
    }

    function clampInt(value, min, max, fallback) {
        var n = parseInt(value, 10);
        if (!isFinite(n)) return fallback;
        return Math.min(max, Math.max(min, n));
    }

    function totalSeats() {
        return state.rows * state.cols;
    }

    function save() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify({
                    namesText: els.namesInput.value,
                    rows: state.rows,
                    cols: state.cols,
                    excluded: state.excluded,
                    drawn: state.drawn,
                    unique: !!els.drawUnique.checked
                }));
            } catch (e) { /* 저장소를 쓸 수 없으면 무시 */ }
        }, 120);
    }

    function load() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            var data = JSON.parse(raw);
            if (typeof data.namesText === 'string') els.namesInput.value = data.namesText;
            state.rows = clampInt(data.rows, 1, 12, 5);
            state.cols = clampInt(data.cols, 1, 12, 6);
            els.rowsInput.value = String(state.rows);
            els.colsInput.value = String(state.cols);
            if (Array.isArray(data.excluded)) state.excluded = data.excluded.slice();
            if (Array.isArray(data.drawn)) state.drawn = data.drawn.slice();
            if (typeof data.unique === 'boolean') els.drawUnique.checked = data.unique;
        } catch (e) { /* 손상된 저장값은 무시 */ }
    }

    function setSeatStatus(msg, kind) {
        els.seatStatus.textContent = msg;
        els.seatStatus.className = 'status-msg' + (kind ? ' status-msg--' + kind : '');
    }

    function updateCapacity() {
        var total = totalSeats();
        var n = state.names.length;
        var text = total + '자리 · 학생 ' + n + '명';
        if (n > total) text += ' — 자리가 ' + (n - total) + '개 부족합니다';
        els.capacityMsg.textContent = text;
        els.capacityMsg.className = 'status-msg ' + (n > total ? 'status-msg--over' : (n > 0 ? 'status-msg--ok' : ''));
        els.namesCount.textContent = '학생 ' + n + '명 · 입력 내용은 이 브라우저에만 저장됩니다. 같은 이름은 하나로 합쳐집니다.';

        if (n === 0) {
            setSeatStatus('명렬을 입력하고 ‘자리 섞기’를 누르면 좌석표가 만들어집니다.');
        } else if (n > total) {
            setSeatStatus('학생 수가 좌석보다 ' + (n - total) + '명 많습니다. 행이나 열을 늘려 주세요.', 'over');
        } else if (state.seats) {
            setSeatStatus('자리를 섞었습니다. 빈자리 ' + (total - n) + '개 · ‘좌석표 인쇄’로 출력할 수 있습니다.', 'ok');
        } else {
            setSeatStatus('명렬이 바뀌었습니다. ‘자리 섞기’를 눌러 새 좌석표를 만드세요.', 'warn');
        }
    }

    function renderSeats() {
        var total = totalSeats();
        if (state.seats && state.seats.length !== total) state.seats = null;

        els.seatGrid.style.gridTemplateColumns = 'repeat(' + state.cols + ', minmax(0, 1fr))';
        els.seatGrid.textContent = '';

        for (var i = 0; i < total; i += 1) {
            var cell = document.createElement('div');
            cell.className = 'seat';
            var name = state.seats ? state.seats[i] : null;
            if (name) {
                cell.innerHTML = '<span class="seat__no">' + (i + 1) + '</span><span class="seat__name">' + escapeHtml(name) + '</span>';
            } else {
                cell.classList.add('seat--empty');
                cell.innerHTML = '<span class="seat__no">' + (i + 1) + '</span><span>' + (state.seats ? '빈자리' : '—') + '</span>';
            }
            els.seatGrid.appendChild(cell);
        }
    }

    function renderExcludeList() {
        els.excludeList.textContent = '';
        if (state.names.length === 0) {
            var span = document.createElement('span');
            span.style.fontSize = '0.82rem';
            span.style.color = 'var(--text-dim)';
            span.textContent = '명렬을 입력하면 여기에 학생 이름이 나타납니다.';
            els.excludeList.appendChild(span);
            return;
        }
        state.names.forEach(function (name) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'chip';
            btn.textContent = name;
            btn.title = '누르면 추첨에서 제외하거나 다시 포함합니다.';
            btn.setAttribute('aria-pressed', String(state.excluded.indexOf(name) !== -1));
            btn.addEventListener('click', function () {
                var idx = state.excluded.indexOf(name);
                if (idx === -1) state.excluded.push(name); else state.excluded.splice(idx, 1);
                btn.setAttribute('aria-pressed', String(idx === -1));
                save();
            });
            els.excludeList.appendChild(btn);
        });
    }

    function renderHistory() {
        els.drawHistory.textContent = '';
        if (state.drawn.length === 0) {
            var span = document.createElement('span');
            span.style.fontSize = '0.8rem';
            span.style.color = 'var(--text-dim)';
            span.style.background = 'transparent';
            span.style.padding = '0';
            span.textContent = '아직 뽑은 학생이 없습니다.';
            els.drawHistory.appendChild(span);
            return;
        }
        state.drawn.forEach(function (name) {
            var chip = document.createElement('span');
            chip.textContent = name;
            els.drawHistory.appendChild(chip);
        });
    }

    function handleNamesChange() {
        state.names = parseNames(els.namesInput.value);
        state.excluded = state.excluded.filter(function (n) { return state.names.indexOf(n) !== -1; });
        state.drawn = state.drawn.filter(function (n) { return state.names.indexOf(n) !== -1; });
        state.seats = null;
        renderExcludeList();
        renderHistory();
        renderSeats();
        updateCapacity();
        save();
    }

    function handleGridChange() {
        state.rows = clampInt(els.rowsInput.value, 1, 12, 5);
        state.cols = clampInt(els.colsInput.value, 1, 12, 6);
        state.seats = null;
        renderSeats();
        updateCapacity();
        save();
    }

    function shuffleSeats() {
        if (state.names.length === 0) {
            setSeatStatus('먼저 명렬을 입력해 주세요.', 'warn');
            els.namesInput.focus();
            return;
        }
        var total = totalSeats();
        if (state.names.length > total) {
            setSeatStatus('학생 수가 좌석보다 ' + (state.names.length - total) + '명 많아 배치할 수 없습니다. 행이나 열을 늘려 주세요.', 'over');
            return;
        }
        var pool = state.names.slice();
        for (var i = pool.length - 1; i > 0; i -= 1) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = pool[i];
            pool[i] = pool[j];
            pool[j] = tmp;
        }
        var seats = new Array(total).fill(null);
        pool.forEach(function (name, idx) { seats[idx] = name; });
        state.seats = seats;
        renderSeats();
        updateCapacity();
        setSeatStatus('자리를 섞었습니다. 빈자리 ' + (total - state.names.length) + '개 · ‘좌석표 인쇄’로 출력할 수 있습니다.', 'ok');
    }

    function drawPresenter() {
        var count = clampInt(els.drawCount.value, 1, 10, 1);
        els.drawCount.value = String(count);
        var unique = !!els.drawUnique.checked;

        var pool = state.names.filter(function (name) {
            if (state.excluded.indexOf(name) !== -1) return false;
            if (unique && state.drawn.indexOf(name) !== -1) return false;
            return true;
        });

        if (state.names.length === 0) {
            els.drawResult.textContent = '명렬을 먼저 입력해 주세요';
            return;
        }
        if (pool.length === 0) {
            els.drawResult.textContent = unique ? '모두 뽑았습니다! 기록을 지우고 다시 시작하세요' : '뽑을 학생이 없습니다 (제외 확인)';
            return;
        }
        if (count > pool.length) count = pool.length;

        for (var i = pool.length - 1; i > 0; i -= 1) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = pool[i];
            pool[i] = pool[j];
            pool[j] = tmp;
        }
        var picked = pool.slice(0, count);

        els.drawResult.textContent = picked.join(', ');
        els.drawResult.classList.remove('is-flash');
        void els.drawResult.offsetWidth;
        els.drawResult.classList.add('is-flash');

        if (unique) {
            picked.forEach(function (n) { if (state.drawn.indexOf(n) === -1) state.drawn.push(n); });
            renderHistory();
        }
        save();
    }

    function resetDraw() {
        state.drawn = [];
        els.drawResult.textContent = '뽑기 버튼을 누르세요';
        els.drawResult.classList.remove('is-flash');
        renderHistory();
        save();
    }

    function seatReportText() {
        if (!state.seats) return '';
        var lines = ['우리 반 자리 배치 (앞줄이 칠판)', ''];
        for (var r = 0; r < state.rows; r += 1) {
            var cells = [];
            for (var c = 0; c < state.cols; c += 1) {
                var idx = r * state.cols + c;
                var name = state.seats[idx] || '빈자리';
                cells.push((idx + 1) + ' ' + name);
            }
            lines.push((r + 1) + '행: ' + cells.join(' | '));
        }
        return lines.join('\n');
    }

    function copySeats() {
        if (!state.seats) {
            showToast('먼저 ‘자리 섞기’를 눌러 주세요.');
            return;
        }
        var text = seatReportText();
        var done = function () { showToast('좌석표를 클립보드에 복사했습니다.'); };
        var fail = function () {
            try {
                var ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
                done();
            } catch (e) {
                showToast('복사하지 못했습니다. 좌석표 인쇄를 이용해 주세요.');
            }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, fail);
        } else {
            fail();
        }
    }

    els.namesInput.addEventListener('input', handleNamesChange);
    els.rowsInput.addEventListener('input', handleGridChange);
    els.colsInput.addEventListener('input', handleGridChange);

    els.clearNamesBtn.addEventListener('click', function () {
        els.namesInput.value = '';
        state.excluded = [];
        state.drawn = [];
        els.drawResult.textContent = '뽑기 버튼을 누르세요';
        handleNamesChange();
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) { }
        els.namesInput.focus();
        showToast('명렬을 지웠습니다.');
    });

    els.shuffleBtn.addEventListener('click', shuffleSeats);
    els.printBtn.addEventListener('click', function () { window.print(); });
    els.copySeatBtn.addEventListener('click', copySeats);

    els.drawBtn.addEventListener('click', drawPresenter);
    els.drawResetBtn.addEventListener('click', resetDraw);
    els.drawUnique.addEventListener('change', save);
    els.drawCount.addEventListener('change', function () {
        els.drawCount.value = String(clampInt(els.drawCount.value, 1, 10, 1));
        save();
    });

    // 초기화
    load();
    state.names = parseNames(els.namesInput.value);
    state.excluded = state.excluded.filter(function (n) { return state.names.indexOf(n) !== -1; });
    state.drawn = state.drawn.filter(function (n) { return state.names.indexOf(n) !== -1; });
    renderExcludeList();
    renderHistory();
    renderSeats();
    updateCapacity();
})();
