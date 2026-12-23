/* 테트리스 — 데스크톱 키보드 + 모바일 터치(버튼·스와이프) 지원, 100% 클라이언트 실행 */
(function () {
    'use strict';

    const COLS = 10;
    const ROWS = 20;
    const BLOCK = 30;
    const CANVAS_W = COLS * BLOCK; // 300
    const CANVAS_H = ROWS * BLOCK; // 600
    const PREVIEW_W = 44;
    const PREVIEW_CELL = 9;
    const MAX_BOARD_W = 300; // 데스크톱 원본 크기 유지(선명도)

    const COLORS = [
        null,
        '#FF0D72', // T - Magenta
        '#0DC2FF', // I - Cyan
        '#0DFF72', // S - Green
        '#F538FF', // Z - Purple
        '#FF8E0D', // L - Orange
        '#FFE138', // O - Yellow
        '#3877FF', // J - Blue
    ];

    const SHAPES = [
        [],
        [[0, 1, 0], [1, 1, 1], [0, 0, 0]],                       // T (1)
        [[0, 2, 0, 0], [0, 2, 0, 0], [0, 2, 0, 0], [0, 2, 0, 0]], // I (2)
        [[0, 3, 3], [3, 3, 0], [0, 0, 0]],                       // S (3)
        [[4, 4, 0], [0, 4, 4], [0, 0, 0]],                       // Z (4)
        [[0, 0, 5], [5, 5, 5], [0, 0, 0]],                       // L (5)
        [[6, 6], [6, 6]],                                        // O (6)
        [[7, 0, 0], [7, 7, 7], [0, 0, 0]],                       // J (7)
    ];

    const LINE_POINTS = [0, 100, 300, 500, 800];
    const BEST_KEY = 'tetris.bestScore.v1';
    const REPEAT_ACTIONS = { left: true, right: true, softdrop: true };

    // ---------- DOM ----------
    const canvas = document.getElementById('game-board');
    const ctx = canvas.getContext('2d');
    const nextCanvas = document.getElementById('next-canvas');
    const nextCtx = nextCanvas.getContext('2d');
    const holdCanvas = document.getElementById('hold-canvas');
    const holdCtx = holdCanvas.getContext('2d');
    const frame = document.getElementById('board-frame');
    const wrap = document.querySelector('.board-wrap');
    const overlay = document.getElementById('overlay');
    const overlayTitle = document.getElementById('overlay-title');
    const overlayText = document.getElementById('overlay-text');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const restartBtn = document.getElementById('restart-btn');
    const controls = document.querySelector('.controls');
    const scoreEl = document.getElementById('score');
    const bestEl = document.getElementById('best');
    const levelEl = document.getElementById('level');
    const linesEl = document.getElementById('lines');

    // ---------- 보드 ----------
    class Board {
        constructor() {
            this.grid = this.empty();
        }

        empty() {
            return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
        }

        reset() {
            this.grid = this.empty();
        }

        collide(shape, x, y) {
            for (let sy = 0; sy < shape.length; sy++) {
                const row = shape[sy];
                for (let sx = 0; sx < row.length; sx++) {
                    if (!row[sx]) continue;
                    const bx = x + sx;
                    const by = y + sy;
                    if (bx < 0 || bx >= COLS || by >= ROWS) return true;
                    if (by >= 0 && this.grid[by][bx] !== 0) return true;
                }
            }
            return false;
        }

        merge(shape, x, y) {
            for (let sy = 0; sy < shape.length; sy++) {
                for (let sx = 0; sx < shape[sy].length; sx++) {
                    const v = shape[sy][sx];
                    if (!v) continue;
                    const by = y + sy;
                    const bx = x + sx;
                    if (by >= 0 && by < ROWS && bx >= 0 && bx < COLS) {
                        this.grid[by][bx] = v;
                    }
                }
            }
        }

        sweep() {
            let cleared = 0;
            outer: for (let y = this.grid.length - 1; y > 0; --y) {
                for (let x = 0; x < this.grid[y].length; ++x) {
                    if (this.grid[y][x] === 0) continue outer;
                }
                const row = this.grid.splice(y, 1)[0].fill(0);
                this.grid.unshift(row);
                cleared++;
                y++;
            }
            return cleared;
        }
    }

    // ---------- 상태 ----------
    const board = new Board();

    let phase = 'ready'; // 'ready' | 'playing' | 'paused' | 'over'
    let currentType = 1;
    let currentShape = SHAPES[1];
    let px = 3;
    let py = 0;
    let nextType = 0;
    let holdType = null;
    let canHold = true;
    let bag = [];

    let score = 0;
    let best = 0;
    let lines = 0;
    let level = 1;
    let dropCounter = 0;
    let dropInterval = 1000;
    let lastTime = 0;
    let rafId = null;

    // ---------- 캔버스 크기 / DPR ----------
    let dpr = 1;

    function setupCanvases() {
        dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        canvas.width = Math.round(CANVAS_W * dpr);
        canvas.height = Math.round(CANVAS_H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        [[nextCanvas, nextCtx], [holdCanvas, holdCtx]].forEach(function (pair) {
            const c = pair[0];
            const cctx = pair[1];
            c.width = Math.round(PREVIEW_W * dpr);
            c.height = Math.round(PREVIEW_W * dpr);
            cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        });
    }

    function fitBoard() {
        if (!wrap) return;
        const availW = wrap.clientWidth;
        const availH = wrap.clientHeight;
        if (!availW || !availH) return;
        const w = Math.max(120, Math.min(availW, availH / 2, MAX_BOARD_W));
        frame.style.width = Math.floor(w) + 'px';
        frame.style.height = Math.floor(w * 2) + 'px';
    }

    // ---------- 그리기 ----------
    function drawCell(c, x, y, size, color) {
        c.fillStyle = color;
        c.fillRect(x, y, size, size);

        const lw = Math.max(1, size * 0.07);
        c.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        c.lineWidth = lw;
        c.strokeRect(x + lw / 2, y + lw / 2, size - lw, size - lw);

        const pad = Math.max(1.5, size * 0.07);
        c.fillStyle = 'rgba(0, 0, 0, 0.12)';
        c.fillRect(x + pad, y + pad, size - pad * 2, size - pad * 2);
    }

    function drawShape(c, shape, x0, y0, color, size) {
        for (let y = 0; y < shape.length; y++) {
            for (let x = 0; x < shape[y].length; x++) {
                if (shape[y][x]) {
                    drawCell(c, (x0 + x) * size, (y0 + y) * size, size, color);
                }
            }
        }
    }

    function drawGhost() {
        let gy = py;
        while (!board.collide(currentShape, px, gy + 1)) gy++;
        if (gy === py) return;
        ctx.save();
        ctx.globalAlpha = 0.2;
        ctx.fillStyle = COLORS[currentType];
        for (let y = 0; y < currentShape.length; y++) {
            for (let x = 0; x < currentShape[y].length; x++) {
                if (currentShape[y][x]) {
                    ctx.fillRect((px + x) * BLOCK + 2, (gy + y) * BLOCK + 2, BLOCK - 4, BLOCK - 4);
                }
            }
        }
        ctx.restore();
    }

    function draw() {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // 은은한 격자
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 1; x < COLS; x++) {
            ctx.moveTo(x * BLOCK + 0.5, 0);
            ctx.lineTo(x * BLOCK + 0.5, CANVAS_H);
        }
        for (let y = 1; y < ROWS; y++) {
            ctx.moveTo(0, y * BLOCK + 0.5);
            ctx.lineTo(CANVAS_W, y * BLOCK + 0.5);
        }
        ctx.stroke();

        for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
                const v = board.grid[y][x];
                if (v) drawCell(ctx, x * BLOCK, y * BLOCK, BLOCK, COLORS[v]);
            }
        }

        if (phase === 'playing' || phase === 'paused') {
            drawGhost();
            drawShape(ctx, currentShape, px, py, COLORS[currentType], BLOCK);
        }
    }

    function drawPreview(c, cctx, typeId) {
        cctx.fillStyle = '#0a0b14';
        cctx.fillRect(0, 0, PREVIEW_W, PREVIEW_W);
        if (!typeId) return;

        const shape = SHAPES[typeId];
        let minX = 99, maxX = -1, minY = 99, maxY = -1;
        for (let y = 0; y < shape.length; y++) {
            for (let x = 0; x < shape[y].length; x++) {
                if (shape[y][x]) {
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                }
            }
        }
        const w = maxX - minX + 1;
        const h = maxY - minY + 1;
        const ox = (PREVIEW_W - w * PREVIEW_CELL) / 2 - minX * PREVIEW_CELL;
        const oy = (PREVIEW_W - h * PREVIEW_CELL) / 2 - minY * PREVIEW_CELL;
        const color = COLORS[typeId];
        for (let y = 0; y < shape.length; y++) {
            for (let x = 0; x < shape[y].length; x++) {
                if (shape[y][x]) {
                    drawCell(cctx, ox + x * PREVIEW_CELL, oy + y * PREVIEW_CELL, PREVIEW_CELL, color);
                }
            }
        }
        void c;
    }

    function drawNextPreview() {
        drawPreview(nextCanvas, nextCtx, nextType);
    }

    function drawHoldPreview() {
        drawPreview(holdCanvas, holdCtx, holdType);
    }

    // ---------- HUD / 기록 ----------
    function loadBest() {
        try {
            const v = parseInt(localStorage.getItem(BEST_KEY), 10);
            return Number.isFinite(v) && v > 0 ? v : 0;
        } catch (err) {
            return 0;
        }
    }

    function saveBest() {
        try {
            localStorage.setItem(BEST_KEY, String(best));
        } catch (err) { /* 저장소를 못 쓰는 환경은 조용히 무시 */ }
    }

    function updateHud() {
        if (score > best) best = score;
        scoreEl.textContent = score.toLocaleString();
        bestEl.textContent = best.toLocaleString();
        levelEl.textContent = String(level);
        linesEl.textContent = lines + '줄';
    }

    function updateDropInterval() {
        dropInterval = Math.max(80, 1000 * Math.pow(0.82, level - 1));
    }

    // ---------- 블록 ----------
    function nextFromBag() {
        if (bag.length === 0) {
            bag = [1, 2, 3, 4, 5, 6, 7];
            for (let i = bag.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = bag[i];
                bag[i] = bag[j];
                bag[j] = tmp;
            }
        }
        return bag.pop();
    }

    function spawnType(type) {
        currentType = type;
        currentShape = SHAPES[type];
        px = Math.floor((COLS - currentShape[0].length) / 2);
        py = 0;
        if (board.collide(currentShape, px, py)) {
            gameOver();
            return false;
        }
        return true;
    }

    function moveHoriz(dir) {
        if (phase !== 'playing') return;
        if (!board.collide(currentShape, px + dir, py)) {
            px += dir;
            draw();
        }
    }

    function rotateMatrix(m) {
        return m[0].map(function (_, i) {
            return m.map(function (row) { return row[i]; }).reverse();
        });
    }

    function rotatePiece(dir) {
        if (phase !== 'playing') return;
        let rotated = rotateMatrix(currentShape);
        if (dir < 0) {
            rotated = rotateMatrix(rotateMatrix(rotated));
        }
        const kicks = [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [0, -1], [-1, -1], [1, -1]];
        const oldShape = currentShape;
        const oldX = px;
        const oldY = py;
        currentShape = rotated;
        for (let i = 0; i < kicks.length; i++) {
            px = oldX + kicks[i][0];
            py = oldY + kicks[i][1];
            if (!board.collide(currentShape, px, py)) {
                draw();
                return;
            }
        }
        currentShape = oldShape;
        px = oldX;
        py = oldY;
    }

    function stepDown(manual) {
        if (phase !== 'playing') return;
        if (!board.collide(currentShape, px, py + 1)) {
            py += 1;
            if (manual) {
                score += 1;
                updateHud();
            }
            dropCounter = 0;
            draw();
        } else {
            lockAndNext();
        }
    }

    function hardDrop() {
        if (phase !== 'playing') return;
        let dist = 0;
        while (!board.collide(currentShape, px, py + 1)) {
            py += 1;
            dist += 1;
        }
        score += dist * 2;
        lockAndNext();
        dropCounter = 0;
        draw();
    }

    function lockAndNext() {
        board.merge(currentShape, px, py);
        const cleared = board.sweep();
        if (cleared > 0) {
            lines += cleared;
            score += LINE_POINTS[cleared] * level;
            const newLevel = Math.floor(lines / 10) + 1;
            if (newLevel !== level) {
                level = newLevel;
                updateDropInterval();
            }
        }
        canHold = true;
        updateHud();
        if (score > best) saveBest();

        const incoming = nextType;
        nextType = nextFromBag();
        drawNextPreview();

        if (!spawnType(incoming)) return;
        dropCounter = 0;
    }

    function holdPiece() {
        if (phase !== 'playing' || !canHold) return;
        const current = currentType;
        if (holdType === null) {
            holdType = current;
            const incoming = nextType;
            nextType = nextFromBag();
            drawNextPreview();
            if (!spawnType(incoming)) {
                drawHoldPreview();
                return;
            }
        } else {
            const swap = holdType;
            holdType = current;
            if (!spawnType(swap)) {
                drawHoldPreview();
                return;
            }
        }
        canHold = false;
        dropCounter = 0;
        drawHoldPreview();
        draw();
    }

    // ---------- 게임 흐름 ----------
    function tick(time) {
        if (phase !== 'playing') return;
        const dt = Math.min(time - lastTime, 150);
        lastTime = time;
        dropCounter += dt;
        if (dropCounter >= dropInterval) {
            dropCounter = 0;
            stepDown(false);
        }
        draw();
        rafId = requestAnimationFrame(tick);
    }

    function showOverlay(title, text, btnLabel, isOver) {
        overlayTitle.textContent = title;
        overlayTitle.classList.toggle('over', !!isOver);
        overlayText.textContent = text;
        startBtn.textContent = btnLabel;
        overlay.classList.remove('hidden');
    }

    function hideOverlay() {
        overlay.classList.add('hidden');
    }

    function updatePauseButton() {
        if (phase === 'paused') {
            pauseBtn.textContent = '▶';
            pauseBtn.setAttribute('aria-label', '계속하기');
            pauseBtn.title = '계속하기 (P)';
        } else {
            pauseBtn.textContent = '⏸';
            pauseBtn.setAttribute('aria-label', '일시정지');
            pauseBtn.title = '일시정지 (P)';
        }
    }

    function startGame() {
        cancelAnimationFrame(rafId);
        rafId = null;

        board.reset();
        score = 0;
        lines = 0;
        level = 1;
        updateDropInterval();
        dropCounter = 0;
        bag = [];
        holdType = null;
        canHold = true;
        phase = 'playing';

        nextType = nextFromBag();
        drawNextPreview();
        drawHoldPreview();
        updateHud();
        hideOverlay();
        updatePauseButton();

        if (spawnType(nextFromBag())) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(tick);
        }
        draw();
    }

    function pauseGame() {
        if (phase !== 'playing') return;
        phase = 'paused';
        cancelAnimationFrame(rafId);
        rafId = null;
        showOverlay('일시정지', '잠시 멈췄어요.', '계속하기', false);
        updatePauseButton();
        draw();
    }

    function resumeGame() {
        if (phase !== 'paused') return;
        phase = 'playing';
        lastTime = performance.now();
        dropCounter = 0;
        hideOverlay();
        updatePauseButton();
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
    }

    function togglePause() {
        if (phase === 'playing') pauseGame();
        else if (phase === 'paused') resumeGame();
    }

    function gameOver() {
        phase = 'over';
        cancelAnimationFrame(rafId);
        rafId = null;
        if (score > best) best = score;
        saveBest();
        updateHud();
        updatePauseButton();
        showOverlay('게임 오버', '점수 ' + score.toLocaleString() + ' · 최고 ' + best.toLocaleString(), '다시 시작', true);
        draw();
    }

    // ---------- 키보드 ----------
    document.addEventListener('keydown', function (event) {
        const k = event.key;

        if (k === 'ArrowLeft') {
            event.preventDefault();
            moveHoriz(-1);
        } else if (k === 'ArrowRight') {
            event.preventDefault();
            moveHoriz(1);
        } else if (k === 'ArrowDown') {
            event.preventDefault();
            stepDown(true);
        } else if (k === 'ArrowUp' || k === 'x' || k === 'X') {
            event.preventDefault();
            if (!event.repeat) rotatePiece(1);
        } else if (k === 'z' || k === 'Z') {
            event.preventDefault();
            if (!event.repeat) rotatePiece(-1);
        } else if (k === ' ' || k === 'Spacebar') {
            event.preventDefault();
            if (!event.repeat) hardDrop();
        } else if (k === 'p' || k === 'P' || k === 'Escape') {
            event.preventDefault();
            if (!event.repeat) togglePause();
        } else if (k === 'c' || k === 'C' || k === 'Shift') {
            event.preventDefault();
            if (!event.repeat) holdPiece();
        } else if (k === 'Enter') {
            if (phase === 'ready' || phase === 'over') {
                event.preventDefault();
                startGame();
            } else if (phase === 'paused') {
                event.preventDefault();
                resumeGame();
            }
        }
    });

    // ---------- 터치 버튼 ----------
    function doAction(action) {
        if (phase !== 'playing') return;
        if (action === 'left') moveHoriz(-1);
        else if (action === 'right') moveHoriz(1);
        else if (action === 'softdrop') stepDown(true);
        else if (action === 'rotate') rotatePiece(1);
        else if (action === 'harddrop') hardDrop();
        else if (action === 'hold') holdPiece();
    }

    let repeatDelayTimer = null;
    let repeatIntervalTimer = null;

    function stopRepeat() {
        if (repeatDelayTimer !== null) {
            clearTimeout(repeatDelayTimer);
            repeatDelayTimer = null;
        }
        if (repeatIntervalTimer !== null) {
            clearInterval(repeatIntervalTimer);
            repeatIntervalTimer = null;
        }
        const pressed = controls.querySelectorAll('.ctrl.is-pressed');
        for (let i = 0; i < pressed.length; i++) pressed[i].classList.remove('is-pressed');
    }

    controls.addEventListener('pointerdown', function (event) {
        const btn = event.target.closest ? event.target.closest('.ctrl') : null;
        if (!btn) return;
        event.preventDefault();
        if (phase !== 'playing') return;

        const action = btn.dataset.action;
        stopRepeat();
        btn.classList.add('is-pressed');
        if (btn.setPointerCapture && event.pointerId !== undefined) {
            try { btn.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
        }

        doAction(action);

        if (REPEAT_ACTIONS[action]) {
            const delay = action === 'softdrop' ? 140 : 170;
            const interval = action === 'softdrop' ? 45 : 60;
            repeatDelayTimer = setTimeout(function () {
                repeatDelayTimer = null;
                repeatIntervalTimer = setInterval(function () {
                    if (phase !== 'playing') {
                        stopRepeat();
                        return;
                    }
                    doAction(action);
                }, interval);
            }, delay);
        }
    });

    controls.addEventListener('click', function (event) {
        const btn = event.target.closest ? event.target.closest('.ctrl') : null;
        if (!btn) return;
        // 키보드로 활성화한 클릭(detail === 0)만 처리. 포인터 탭은 pointerdown에서 이미 처리됨.
        if (event.detail === 0) doAction(btn.dataset.action);
    });

    controls.addEventListener('contextmenu', function (event) {
        event.preventDefault();
    });

    window.addEventListener('pointerup', stopRepeat);
    window.addEventListener('pointercancel', stopRepeat);
    window.addEventListener('blur', stopRepeat);

    // ---------- 게임판 스와이프 / 탭 ----------
    let gesture = null;

    canvas.addEventListener('pointerdown', function (event) {
        if (phase !== 'playing') return;
        event.preventDefault();
        try {
            if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
        } catch (err) { /* ignore */ }

        const rect = canvas.getBoundingClientRect();
        gesture = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startTime: performance.now(),
            cellW: Math.max(14, rect.width / COLS),
            cellH: Math.max(14, rect.height / ROWS),
            movedX: 0,
            movedY: 0,
        };
    });

    canvas.addEventListener('pointermove', function (event) {
        if (!gesture || event.pointerId !== gesture.id) return;
        event.preventDefault();
        if (phase !== 'playing') {
            gesture = null;
            return;
        }
        const dx = event.clientX - gesture.startX;
        const dy = event.clientY - gesture.startY;

        // 가로 스와이프: 한 칸 폭마다 좌/우 이동
        const targetX = dx >= 0 ? Math.floor(dx / (gesture.cellW * 0.85)) : Math.ceil(dx / (gesture.cellW * 0.85));
        while (gesture.movedX < targetX) {
            gesture.movedX++;
            moveHoriz(1);
            if (phase !== 'playing') { gesture = null; return; }
        }
        while (gesture.movedX > targetX) {
            gesture.movedX--;
            moveHoriz(-1);
            if (phase !== 'playing') { gesture = null; return; }
        }

        // 세로로 충분히 내렸을 때만 소프트 드롭(가로 스와이프 중 오작동 방지)
        if (dy > 0 && dy > Math.abs(dx)) {
            const targetY = Math.floor(dy / (gesture.cellH * 0.85));
            while (gesture.movedY < targetY) {
                gesture.movedY++;
                stepDown(true);
                if (phase !== 'playing') { gesture = null; return; }
            }
        }
    });

    function endGesture(event) {
        if (!gesture || event.pointerId !== gesture.id) return;
        const g = gesture;
        gesture = null;
        if (phase !== 'playing') return;

        const dx = event.clientX - g.startX;
        const dy = event.clientY - g.startY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const dt = performance.now() - g.startTime;

        // 짧게 톡 → 회전
        if (dist < 14 && dt < 400) {
            rotatePiece(1);
            return;
        }
        // 아래로 빠르게 튕기기 → 하드 드롭
        const vy = dy / Math.max(dt, 1);
        if (dy > 56 && dy > Math.abs(dx) * 1.2 && vy > 0.55 && dt < 400) {
            hardDrop();
        }
    }

    canvas.addEventListener('pointerup', endGesture);
    canvas.addEventListener('pointercancel', function (event) {
        if (gesture && event.pointerId === gesture.id) gesture = null;
    });

    // ---------- 버튼 연결 ----------
    startBtn.addEventListener('click', function () {
        if (phase === 'paused') resumeGame();
        else startGame();
    });

    pauseBtn.addEventListener('click', function () {
        togglePause();
    });

    restartBtn.addEventListener('click', function () {
        startGame();
    });

    // ---------- 브라우저 제스처 차단(확대·스크롤·길게 눌러 메뉴) ----------
    document.addEventListener('touchstart', function (event) {
        const target = event.target;
        if (target && target.closest && target.closest('.controls, #game-board')) {
            if (event.cancelable) event.preventDefault();
        }
    }, { passive: false });

    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = Date.now();
        if (now - lastTouchEnd <= 350 && event.cancelable) {
            event.preventDefault(); // 더블탭 확대 방지
        }
        lastTouchEnd = now;
    }, { passive: false });

    document.addEventListener('gesturestart', function (event) {
        event.preventDefault();
    });

    document.addEventListener('visibilitychange', function () {
        if (document.hidden && phase === 'playing') pauseGame();
    });

    window.addEventListener('pagehide', function () {
        if (score > best) {
            best = score;
            saveBest();
        }
    });

    window.addEventListener('resize', function () {
        setupCanvases();
        fitBoard();
        draw();
        drawNextPreview();
        drawHoldPreview();
    });

    window.addEventListener('orientationchange', function () {
        setTimeout(function () {
            setupCanvases();
            fitBoard();
            draw();
            drawNextPreview();
            drawHoldPreview();
        }, 120);
    });

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', fitBoard);
    }

    if (typeof ResizeObserver !== 'undefined' && wrap) {
        new ResizeObserver(fitBoard).observe(wrap);
    }

    // ---------- 시작 ----------
    best = loadBest();
    setupCanvases();
    fitBoard();
    updateHud();
    updatePauseButton();
    draw();
    drawNextPreview();
    drawHoldPreview();
    showOverlay(
        '테트리스',
        '스와이프 · 탭 또는 아래 버튼으로 조작하세요.\n키보드: ← → ↓ ↑ · Space 하드드롭 · P 일시정지',
        '게임 시작',
        false
    );
})();
