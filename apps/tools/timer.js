/* 교실 전자칠판 집중 타이머 — 브라우저 안에서만 동작, 서버 전송 없음 */
(function () {
    'use strict';

    var els = {
        stage: document.getElementById('timer-stage'),
        label: document.getElementById('timer-label'),
        display: document.getElementById('timer-display'),
        meter: document.getElementById('timer-meter'),
        meterBar: document.getElementById('timer-meter-bar'),
        hint: document.getElementById('timer-hint'),
        presets: document.getElementById('timer-presets'),
        min: document.getElementById('timer-min'),
        sec: document.getElementById('timer-sec'),
        caption: document.getElementById('timer-caption'),
        toggle: document.getElementById('timer-toggle'),
        reset: document.getElementById('timer-reset'),
        fs: document.getElementById('timer-fs'),
        status: document.getElementById('timer-status')
    };

    if (!els.display) return;

    var originalTitle = document.title;
    var totalMs = 25 * 60 * 1000;
    var remainingMs = totalMs;
    var running = false;
    var endAt = 0;
    var tickId = null;
    var audioCtx = null;

    function format(ms) {
        var totalSec = Math.max(0, Math.ceil(ms / 1000));
        var h = Math.floor(totalSec / 3600);
        var m = Math.floor((totalSec % 3600) / 60);
        var s = totalSec % 60;
        var mm = (h > 0 && m < 10 ? '0' : '') + m;
        var ss = (s < 10 ? '0' : '') + s;
        return h > 0 ? h + ':' + mm + ':' + ss : mm + ':' + ss;
    }

    function render() {
        var text = format(remainingMs);
        els.display.textContent = text;
        var ratio = totalMs > 0 ? (totalMs - remainingMs) / totalMs : 0;
        var pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
        els.meterBar.style.width = pct + '%';
        els.meter.setAttribute('aria-valuenow', String(pct));
        els.meter.classList.toggle('meter--over', remainingMs <= 0 && running === false && totalMs > 0);
        var caption = els.caption.value.trim();
        els.label.textContent = caption || (remainingMs <= 0 ? '시간 종료!' : '집중 시간');
        document.title = running ? text + ' · ' + (caption || '집중 타이머') : originalTitle;
    }

    function ensureAudio() {
        try {
            var AC = window.AudioContext || window.webkitAudioContext;
            if (!audioCtx && AC) audioCtx = new AC();
            if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
        } catch (e) { /* 소리를 낼 수 없는 환경은 무시 */ }
    }

    function playBeep() {
        if (!audioCtx) return;
        try {
            var now = audioCtx.currentTime;
            for (var i = 0; i < 3; i += 1) {
                var osc = audioCtx.createOscillator();
                var gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.value = i === 2 ? 1175 : 880;
                var t = now + i * 0.34;
                gain.gain.setValueAtTime(0.0001, t);
                gain.gain.linearRampToValueAtTime(0.28, t + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(t);
                osc.stop(t + 0.28);
            }
        } catch (e) { /* 무시 */ }
        if (navigator.vibrate) {
            try { navigator.vibrate([180, 90, 180]); } catch (e) { /* 무시 */ }
        }
    }

    function stopTicking() {
        if (tickId !== null) {
            clearInterval(tickId);
            tickId = null;
        }
    }

    function finish() {
        stopTicking();
        running = false;
        remainingMs = 0;
        els.display.classList.remove('is-done');
        // 애니메이션을 다시 시작하기 위해 리플로우를 한 번 강제합니다.
        void els.display.offsetWidth;
        els.display.classList.add('is-done');
        els.toggle.textContent = '다시 시작';
        els.status.textContent = '시간이 끝났습니다! 알림음을 확인하세요.';
        els.status.className = 'status-msg status-msg--over';
        render();
        playBeep();
    }

    function tick() {
        var left = endAt - Date.now();
        if (left <= 0) {
            finish();
            return;
        }
        remainingMs = left;
        render();
    }

    function start() {
        ensureAudio();
        if (remainingMs <= 0) {
            remainingMs = totalMs;
        }
        if (totalMs <= 0) return;
        els.display.classList.remove('is-done');
        running = true;
        endAt = Date.now() + remainingMs;
        stopTicking();
        tickId = setInterval(tick, 100);
        els.toggle.textContent = '일시정지';
        els.status.textContent = '진행 중입니다. ‘일시정지’를 누르면 멈춥니다.';
        els.status.className = 'status-msg';
        render();
    }

    function pause() {
        if (!running) return;
        remainingMs = Math.max(0, endAt - Date.now());
        stopTicking();
        running = false;
        els.toggle.textContent = '계속';
        els.status.textContent = '일시정지되었습니다. ‘계속’을 눌러 이어서 진행하세요.';
        render();
    }

    function toggle() {
        if (running) pause(); else start();
    }

    function reset() {
        stopTicking();
        running = false;
        remainingMs = totalMs;
        els.display.classList.remove('is-done');
        els.toggle.textContent = '시작';
        els.status.textContent = format(totalMs) + '으로 준비되어 있습니다.';
        els.status.className = 'status-msg';
        render();
    }

    function readInputs() {
        var m = parseInt(els.min.value, 10);
        var s = parseInt(els.sec.value, 10);
        if (!isFinite(m) || m < 0) m = 0;
        if (m > 180) m = 180;
        if (!isFinite(s) || s < 0) s = 0;
        if (s > 59) s = 59;
        if (m === 0 && s === 0) s = 1;
        els.min.value = String(m);
        els.sec.value = String(s);
        totalMs = (m * 60 + s) * 1000;
        var presetMatch = String(Math.round(totalMs / 60000));
        els.presets.querySelectorAll('.preset-btn').forEach(function (b) {
            b.setAttribute('aria-pressed', String((totalMs % 60000 === 0) && b.dataset.minutes === presetMatch));
        });
    }

    els.min.addEventListener('change', function () { readInputs(); reset(); });
    els.sec.addEventListener('change', function () { readInputs(); reset(); });
    els.min.addEventListener('input', function () { readInputs(); reset(); });
    els.sec.addEventListener('input', function () { readInputs(); reset(); });

    els.caption.addEventListener('input', render);

    els.toggle.addEventListener('click', toggle);
    els.reset.addEventListener('click', reset);

    els.presets.addEventListener('click', function (ev) {
        var btn = ev.target.closest('.preset-btn');
        if (!btn) return;
        var mins = parseInt(btn.dataset.minutes, 10) || 0;
        els.min.value = String(mins);
        els.sec.value = '0';
        readInputs();
        reset();
        // 프리셋을 누르면 바로 시작하도록 합니다.
        start();
    });

    function toggleFullscreen() {
        var stage = els.stage;
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else if (stage.requestFullscreen) {
            stage.requestFullscreen().catch(function () {
                els.status.textContent = '전체화면으로 바꾸지 못했습니다. 브라우저 설정을 확인해 주세요.';
            });
        } else if (stage.webkitRequestFullscreen) {
            stage.webkitRequestFullscreen();
        } else {
            els.status.textContent = '이 브라우저는 전체화면을 지원하지 않습니다.';
        }
    }

    function syncFullscreenButton() {
        var isFs = !!document.fullscreenElement;
        els.fs.textContent = isFs ? '전체화면 나가기' : '전체화면';
        els.hint.textContent = isFs
            ? 'ESC 키를 누르면 전체화면에서 나옵니다.'
            : '시작을 누르면 카운트다운이 시작됩니다. 전체화면에서는 ESC로 빠져나옵니다.';
    }

    els.fs.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', syncFullscreenButton);
    document.addEventListener('webkitfullscreenchange', syncFullscreenButton);

    document.addEventListener('keydown', function (ev) {
        if (ev.code !== 'Space') return;
        var t = ev.target;
        var tag = t && t.tagName ? t.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'SELECT' || (t && t.isContentEditable)) return;
        ev.preventDefault();
        toggle();
    });

    // 시작 전에 오디오 컨텍스트를 미리 만들어 둡니다.
    els.toggle.addEventListener('pointerdown', ensureAudio, { once: true });

    readInputs();
    render();
})();
