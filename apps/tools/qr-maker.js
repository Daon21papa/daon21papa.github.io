/* 수업용 QR 코드 생성기 — 브라우저 로컬에서 인코딩, 서버 전송 없음 */
(function () {
    'use strict';

    var els = {
        text: document.getElementById('qr-text'),
        size: document.getElementById('qr-size'),
        ec: document.getElementById('qr-ec'),
        margin: document.getElementById('qr-margin'),
        status: document.getElementById('qr-status'),
        download: document.getElementById('qr-download'),
        clear: document.getElementById('qr-clear'),
        sample: document.getElementById('qr-sample'),
        empty: document.getElementById('qr-empty'),
        canvas: document.getElementById('qr-canvas'),
        meta: document.getElementById('qr-meta')
    };

    if (!els.canvas) return;

    var current = null;
    var debounceId = null;
    var SAMPLE = 'https://example.com/class-activity';

    function setStatus(message, kind) {
        els.status.textContent = message;
        els.status.className = 'status-msg' + (kind ? ' status-msg--' + kind : '');
    }

    function clearCanvas() {
        current = null;
        els.canvas.hidden = true;
        els.empty.hidden = false;
        els.download.disabled = true;
        var ctx = els.canvas.getContext('2d');
        ctx.clearRect(0, 0, els.canvas.width, els.canvas.height);
        els.canvas.width = 0;
        els.canvas.height = 0;
    }

    function clamp(value, min, max) {
        if (!isFinite(value)) return min;
        return Math.min(max, Math.max(min, value));
    }

    function generate() {
        if (typeof qrcode === 'undefined' || !qrcode.stringToBytesFuncs) {
            setStatus('QR 라이브러리를 불러오지 못했습니다. 페이지를 새로고침해 주세요.', 'over');
            return;
        }

        var text = els.text.value.trim();
        if (!text) {
            clearCanvas();
            els.meta.textContent = '512 × 512 px · 오류 정정 M · 여백 4';
            setStatus('내용을 입력하면 QR 코드가 만들어집니다.');
            return;
        }

        var level = els.ec.value || 'M';
        var size = parseInt(els.size.value, 10) || 512;
        var margin = clamp(parseInt(els.margin.value, 10), 0, 10);
        if (String(margin) !== els.margin.value) els.margin.value = String(margin);

        try {
            // 한글 등 비ASCII 문자를 UTF-8 바이트로 인코딩합니다.
            qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];

            var qr = qrcode(0, level); // 0 = 내용에 맞게 버전 자동 선택
            qr.addData(text, 'Byte');
            qr.make();

            var count = qr.getModuleCount();
            var totalModules = count + margin * 2;
            var scale = Math.max(1, Math.floor(size / totalModules));
            var px = scale * totalModules;

            var canvas = els.canvas;
            canvas.width = px;
            canvas.height = px;
            var ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, px, px);
            ctx.fillStyle = '#000000';
            for (var r = 0; r < count; r += 1) {
                for (var c = 0; c < count; c += 1) {
                    if (qr.isDark(r, c)) {
                        ctx.fillRect((c + margin) * scale, (r + margin) * scale, scale, scale);
                    }
                }
            }

            current = { px: px, count: count, level: level, margin: margin };
            canvas.hidden = false;
            els.empty.hidden = true;
            els.download.disabled = false;
            els.meta.textContent = px + ' × ' + px + ' px · ' + count + '×' + count + ' 모듈 · 오류 정정 ' + level + ' · 여백 ' + margin;
            setStatus('QR 코드가 만들어졌습니다. ‘PNG 다운로드’로 저장하세요.', 'ok');
        } catch (err) {
            current = null;
            clearCanvas();
            var msg = String(err && err.message ? err.message : err);
            if (/overflow|too long|length|code length/i.test(msg)) {
                setStatus('내용이 너무 길어 QR 코드 하나에 담을 수 없습니다. 주소를 짧게 줄이거나 오류 정정 수준을 낮춰 보세요.', 'over');
            } else {
                setStatus('QR 코드를 만들지 못했습니다. 내용을 확인한 뒤 다시 시도해 주세요.', 'over');
            }
            console.error('QR 생성 오류:', err);
        }
    }

    function scheduleGenerate() {
        clearTimeout(debounceId);
        debounceId = setTimeout(generate, 180);
    }

    els.text.addEventListener('input', scheduleGenerate);
    els.size.addEventListener('change', generate);
    els.ec.addEventListener('change', generate);
    els.margin.addEventListener('input', scheduleGenerate);

    els.sample.addEventListener('click', function () {
        els.text.value = SAMPLE;
        els.text.focus();
        generate();
    });

    els.clear.addEventListener('click', function () {
        els.text.value = '';
        els.text.focus();
        clearCanvas();
        els.meta.textContent = '512 × 512 px · 오류 정정 M · 여백 4';
        setStatus('내용을 입력하면 QR 코드가 만들어집니다.');
    });

    function triggerDownload(url, filename) {
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    els.download.addEventListener('click', function () {
        if (!current) return;
        var canvas = els.canvas;
        var filename = 'qr-code-' + current.px + 'px.png';
        if (canvas.toBlob) {
            canvas.toBlob(function (blob) {
                if (!blob) {
                    triggerDownload(canvas.toDataURL('image/png'), filename);
                    return;
                }
                var url = URL.createObjectURL(blob);
                triggerDownload(url, filename);
                setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
            }, 'image/png');
        } else {
            triggerDownload(canvas.toDataURL('image/png'), filename);
        }
        setStatus('PNG 파일을 내려받았습니다. (' + filename + ')', 'ok');
    });

    setStatus('내용을 입력하면 QR 코드가 만들어집니다.');
})();
