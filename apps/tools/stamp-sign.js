/* 투명 도장 & 자필 서명 PNG 생성기 — 캔버스 로컬 처리, 서버 전송 없음 */
(function () {
    'use strict';

    var els = {
        tabStamp: document.getElementById('tab-stamp'),
        tabSign: document.getElementById('tab-sign'),
        panelStamp: document.getElementById('panel-stamp'),
        panelSign: document.getElementById('panel-sign'),

        stampName: document.getElementById('stamp-name'),
        stampShape: document.getElementById('stamp-shape'),
        stampLayout: document.getElementById('stamp-layout-mode'),
        stampColor: document.getElementById('stamp-color'),
        stampFont: document.getElementById('stamp-font'),
        stampStatus: document.getElementById('stamp-status'),
        stampDownload: document.getElementById('stamp-download'),
        stampClear: document.getElementById('stamp-clear'),
        stampCanvas: document.getElementById('stamp-canvas'),

        signColor: document.getElementById('sign-color'),
        signWidth: document.getElementById('sign-width'),
        signWidthOut: document.getElementById('sign-width-out'),
        signStatus: document.getElementById('sign-status'),
        signDownload: document.getElementById('sign-download'),
        signUndo: document.getElementById('sign-undo'),
        signClear: document.getElementById('sign-clear'),
        signCanvas: document.getElementById('sign-canvas'),

        toast: document.getElementById('toast')
    };

    if (!els.stampCanvas || !els.signCanvas) return;

    var toastTimer = null;
    function showToast(msg) {
        if (!els.toast) return;
        els.toast.textContent = msg;
        els.toast.classList.add('is-show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { els.toast.classList.remove('is-show'); }, 1900);
    }

    function setStatus(node, msg, kind) {
        node.textContent = msg;
        node.className = 'status-msg' + (kind ? ' status-msg--' + kind : '');
    }

    function downloadBlob(blob, filename, url) {
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    /* ---------- 탭 전환 ---------- */

    function setTab(name) {
        var isStamp = name === 'stamp';
        els.tabStamp.setAttribute('aria-selected', String(isStamp));
        els.tabSign.setAttribute('aria-selected', String(!isStamp));
        els.panelStamp.hidden = !isStamp;
        els.panelSign.hidden = isStamp;
    }
    els.tabStamp.addEventListener('click', function () { setTab('stamp'); });
    els.tabSign.addEventListener('click', function () { setTab('sign'); });

    /* ============================================================
       도장
       ============================================================ */

    var sctx = els.stampCanvas.getContext('2d');
    var STAMP_SIZE = 512;
    var stampReady = false;

    function roundRectPath(ctx, x, y, w, h, r) {
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(x, y, w, h, r);
            return;
        }
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    function computeStampLayout(chars, mode, shape) {
        var n = chars.length;
        var layout = mode;
        if (layout === 'auto') layout = n <= 2 ? 'horizontal' : (n === 3 ? 'vertical' : 'grid4');
        if (layout === 'grid4' && n < 4) layout = 'horizontal';

        var scale = shape === 'ellipse' ? 0.86 : 1;
        var cx = STAMP_SIZE / 2;
        var cy = STAMP_SIZE / 2;
        var fontSize;
        var positions = [];

        if (layout === 'horizontal') {
            var fs = n === 1 ? 220 : n === 2 ? 176 : n === 3 ? 128 : 96;
            var gap = fs * 1.04;
            var startX = cx - gap * (n - 1) / 2;
            for (var i = 0; i < n; i += 1) positions.push({ x: startX + i * gap, y: cy });
            fontSize = fs;
        } else if (layout === 'vertical') {
            var fs2 = n === 1 ? 220 : n === 2 ? 170 : n === 3 ? 118 : 94;
            var gap2 = fs2 * 1.06;
            var startY = cy - gap2 * (n - 1) / 2;
            for (var j = 0; j < n; j += 1) positions.push({ x: cx, y: startY + j * gap2 });
            fontSize = fs2;
        } else {
            fontSize = 122;
            var dx = 74;
            var dy = 80;
            positions = [
                { x: cx + dx, y: cy - dy },
                { x: cx + dx, y: cy + dy },
                { x: cx - dx, y: cy - dy },
                { x: cx - dx, y: cy + dy }
            ].slice(0, n);
        }

        return {
            fontSize: Math.max(12, Math.round(fontSize * scale)),
            positions: positions.map(function (p) {
                return { x: cx + (p.x - cx) * scale, y: cy + (p.y - cy) * scale };
            })
        };
    }

    function stampFontStack(kind) {
        if (kind === 'serif') {
            return "'Batang', '바탕', 'AppleMyungjo', 'Nanum Myeongjo', 'Noto Serif KR', serif";
        }
        return "'Pretendard Variable', Pretendard, 'Malgun Gothic', '맑은 고딕', 'Apple SD Gothic Neo', sans-serif";
    }

    function drawStamp() {
        var name = els.stampName.value.replace(/\s+/g, '');
        sctx.clearRect(0, 0, STAMP_SIZE, STAMP_SIZE);

        if (!name) {
            stampReady = false;
            els.stampDownload.disabled = true;
            setStatus(els.stampStatus, '성명을 입력하면 도장 미리보기가 나타납니다.');
            return;
        }

        var chars = Array.from(name).slice(0, 4);
        var truncated = Array.from(name).length > 4;
        var shape = els.stampShape.value;
        var color = els.stampColor.value;
        var layoutMode = els.stampLayout.value;
        var fontKind = els.stampFont.value;
        var cx = STAMP_SIZE / 2;
        var cy = STAMP_SIZE / 2;

        sctx.save();
        sctx.strokeStyle = color;
        sctx.fillStyle = color;
        sctx.lineJoin = 'round';
        sctx.lineCap = 'round';

        // 테두리
        if (shape === 'circle') {
            sctx.lineWidth = 20;
            sctx.beginPath();
            sctx.arc(cx, cy, 222, 0, Math.PI * 2);
            sctx.stroke();
            sctx.lineWidth = 3.5;
            sctx.beginPath();
            sctx.arc(cx, cy, 202, 0, Math.PI * 2);
            sctx.stroke();
        } else if (shape === 'ellipse') {
            sctx.lineWidth = 20;
            sctx.beginPath();
            sctx.ellipse(cx, cy, 228, 194, 0, 0, Math.PI * 2);
            sctx.stroke();
            sctx.lineWidth = 3.5;
            sctx.beginPath();
            sctx.ellipse(cx, cy, 210, 176, 0, 0, Math.PI * 2);
            sctx.stroke();
        } else {
            sctx.lineWidth = 20;
            roundRectPath(sctx, 32, 32, 448, 448, 16);
            sctx.stroke();
            sctx.lineWidth = 3.5;
            roundRectPath(sctx, 54, 54, 404, 404, 8);
            sctx.stroke();
        }

        // 글자
        var layout = computeStampLayout(chars, layoutMode, shape);
        sctx.font = (fontKind === 'gothic' ? '800 ' : '700 ') + layout.fontSize + 'px ' + stampFontStack(fontKind);
        sctx.textAlign = 'center';
        sctx.textBaseline = 'middle';
        for (var i = 0; i < chars.length; i += 1) {
            sctx.fillText(chars[i], layout.positions[i].x, layout.positions[i].y + layout.fontSize * 0.03);
        }
        sctx.restore();

        stampReady = true;
        els.stampDownload.disabled = false;
        setStatus(els.stampStatus, truncated
            ? '도장은 4자까지 표시됩니다. 미리보기를 확인하고 PNG로 저장하세요.'
            : '도장이 만들어졌습니다. ‘투명 PNG 다운로드’로 저장하세요.', 'ok');
    }

    els.stampName.addEventListener('input', drawStamp);
    els.stampShape.addEventListener('change', drawStamp);
    els.stampLayout.addEventListener('change', drawStamp);
    els.stampColor.addEventListener('change', drawStamp);
    els.stampFont.addEventListener('change', drawStamp);

    els.stampClear.addEventListener('click', function () {
        els.stampName.value = '';
        els.stampName.focus();
        drawStamp();
    });

    els.stampDownload.addEventListener('click', function () {
        if (!stampReady) return;
        var safeName = els.stampName.value.replace(/\s+/g, '') || 'stamp';
        var filename = 'stamp-' + safeName + '.png';
        var canvas = els.stampCanvas;
        if (canvas.toBlob) {
            canvas.toBlob(function (blob) {
                if (!blob) {
                    downloadBlob(null, filename, canvas.toDataURL('image/png'));
                    return;
                }
                var url = URL.createObjectURL(blob);
                downloadBlob(blob, filename, url);
                setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
            }, 'image/png');
        } else {
            downloadBlob(null, filename, canvas.toDataURL('image/png'));
        }
        showToast('도장 PNG를 내려받았습니다. (' + filename + ')');
    });

    /* ============================================================
       서명
       ============================================================ */

    var sigCtx = els.signCanvas.getContext('2d');
    var strokes = [];
    var currentStroke = null;
    var drawing = false;

    function signColor() { return els.signColor.value || '#1e3a8a'; }
    function signWidth() {
        var w = parseInt(els.signWidth.value, 10);
        return isFinite(w) ? Math.min(16, Math.max(2, w)) : 6;
    }

    function pointerPos(ev) {
        var rect = els.signCanvas.getBoundingClientRect();
        var sx = els.signCanvas.width / rect.width;
        var sy = els.signCanvas.height / rect.height;
        return {
            x: (ev.clientX - rect.left) * sx,
            y: (ev.clientY - rect.top) * sy
        };
    }

    function drawStroke(ctx, stroke) {
        var pts = stroke.points;
        ctx.save();
        ctx.strokeStyle = stroke.color;
        ctx.fillStyle = stroke.color;
        ctx.lineWidth = stroke.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (pts.length === 1) {
            ctx.beginPath();
            ctx.arc(pts[0].x, pts[0].y, Math.max(0.8, stroke.width / 2), 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            if (pts.length === 2) {
                ctx.lineTo(pts[1].x, pts[1].y);
            } else {
                for (var i = 1; i < pts.length - 1; i += 1) {
                    var midX = (pts[i].x + pts[i + 1].x) / 2;
                    var midY = (pts[i].y + pts[i + 1].y) / 2;
                    ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
                }
                var last = pts[pts.length - 1];
                ctx.lineTo(last.x, last.y);
            }
            ctx.stroke();
        }
        ctx.restore();
    }

    function updateSignStatus() {
        if (strokes.length === 0) {
            setStatus(els.signStatus, '아래 서명 칸에 마우스나 손가락으로 서명을 그려 보세요.');
        } else {
            setStatus(els.signStatus, '서명 획 ' + strokes.length + '개가 그려졌습니다. ‘투명 PNG 다운로드’로 저장하세요.', 'ok');
        }
    }

    function redrawSign() {
        sigCtx.clearRect(0, 0, els.signCanvas.width, els.signCanvas.height);
        strokes.forEach(function (stroke) { drawStroke(sigCtx, stroke); });
        if (currentStroke) drawStroke(sigCtx, currentStroke);
        updateSignStatus();
    }

    els.signCanvas.addEventListener('pointerdown', function (ev) {
        if (ev.button !== undefined && ev.button !== 0 && ev.pointerType === 'mouse') return;
        ev.preventDefault();
        drawing = true;
        currentStroke = {
            color: signColor(),
            width: signWidth(),
            points: [pointerPos(ev)]
        };
        try { els.signCanvas.setPointerCapture(ev.pointerId); } catch (e) { }
        redrawSign();
    });

    els.signCanvas.addEventListener('pointermove', function (ev) {
        if (!drawing || !currentStroke) return;
        ev.preventDefault();
        var pt = pointerPos(ev);
        var prev = currentStroke.points[currentStroke.points.length - 1];
        var dist = Math.abs(pt.x - prev.x) + Math.abs(pt.y - prev.y);
        if (dist < 1.2) return;
        currentStroke.points.push(pt);

        sigCtx.save();
        sigCtx.strokeStyle = currentStroke.color;
        sigCtx.lineWidth = currentStroke.width;
        sigCtx.lineCap = 'round';
        sigCtx.lineJoin = 'round';
        sigCtx.beginPath();
        sigCtx.moveTo(prev.x, prev.y);
        sigCtx.lineTo(pt.x, pt.y);
        sigCtx.stroke();
        sigCtx.restore();
    });

    function endStroke(ev) {
        if (!drawing) return;
        drawing = false;
        if (currentStroke && currentStroke.points.length > 0) {
            strokes.push(currentStroke);
        }
        currentStroke = null;
        try { els.signCanvas.releasePointerCapture(ev.pointerId); } catch (e) { }
        redrawSign();
    }

    els.signCanvas.addEventListener('pointerup', endStroke);
    els.signCanvas.addEventListener('pointercancel', endStroke);

    els.signWidth.addEventListener('input', function () {
        els.signWidthOut.textContent = String(signWidth());
    });

    els.signUndo.addEventListener('click', function () {
        if (strokes.length === 0) return;
        strokes.pop();
        redrawSign();
    });

    els.signClear.addEventListener('click', function () {
        strokes = [];
        currentStroke = null;
        redrawSign();
    });

    function exportSign() {
        if (strokes.length === 0) {
            showToast('먼저 서명을 그려 주세요.');
            return;
        }
        var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, maxW = 0;
        strokes.forEach(function (stroke) {
            maxW = Math.max(maxW, stroke.width);
            stroke.points.forEach(function (p) {
                if (p.x < minX) minX = p.x;
                if (p.y < minY) minY = p.y;
                if (p.x > maxX) maxX = p.x;
                if (p.y > maxY) maxY = p.y;
            });
        });

        var pad = 28 + maxW / 2;
        var sx = Math.max(0, Math.floor(minX - pad));
        var sy = Math.max(0, Math.floor(minY - pad));
        var ex = Math.min(els.signCanvas.width, Math.ceil(maxX + pad));
        var ey = Math.min(els.signCanvas.height, Math.ceil(maxY + pad));
        var w = Math.max(1, ex - sx);
        var h = Math.max(1, ey - sy);

        var off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        var octx = off.getContext('2d');
        octx.drawImage(els.signCanvas, sx, sy, w, h, 0, 0, w, h);

        var filename = 'signature.png';
        if (off.toBlob) {
            off.toBlob(function (blob) {
                if (!blob) {
                    downloadBlob(null, filename, off.toDataURL('image/png'));
                    return;
                }
                var url = URL.createObjectURL(blob);
                downloadBlob(blob, filename, url);
                setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
            }, 'image/png');
        } else {
            downloadBlob(null, filename, off.toDataURL('image/png'));
        }
        showToast('서명 PNG를 내려받았습니다. (' + w + ' × ' + h + ' px, 여백 자동 정리)');
    }

    els.signDownload.addEventListener('click', exportSign);

    // 초기 상태
    drawStamp();
    redrawSign();
})();
