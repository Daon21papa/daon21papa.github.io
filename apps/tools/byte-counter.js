/* 나이스 바이트·글자수 계산기 — 100% 브라우저 로컬 계산 (서버 전송 없음) */
(function () {
    'use strict';

    var els = {
        presets: document.getElementById('limit-presets'),
        customLimit: document.getElementById('custom-limit'),
        limitLabel: document.getElementById('limit-label'),
        text: document.getElementById('text-input'),
        meter: document.getElementById('meter'),
        meterBar: document.getElementById('meter-bar'),
        statBytes: document.getElementById('stat-bytes'),
        statRemain: document.getElementById('stat-remain'),
        outBytes: document.getElementById('out-bytes'),
        outBytesSub: document.getElementById('out-bytes-sub'),
        outRemainLabel: document.getElementById('out-remain-label'),
        outRemain: document.getElementById('out-remain'),
        outChars: document.getElementById('out-chars'),
        outCharsSub: document.getElementById('out-chars-sub'),
        outLines: document.getElementById('out-lines'),
        status: document.getElementById('status-msg'),
        copyBtn: document.getElementById('copy-btn'),
        sampleBtn: document.getElementById('sample-btn'),
        clearBtn: document.getElementById('clear-btn'),
        toast: document.getElementById('toast')
    };

    if (!els.text) return;

    var currentLabel = '행동특성 및 종합의견';
    var toastTimer = null;

    var SAMPLE = '학급 환경 정리 봉사를 자발적으로 맡아 매일 아침 교실을 깔끔하게 정돈함. 모둠 활동에서 친구의 의견을 끝까지 듣고 자신의 생각을 차분하게 전달하며 갈등을 대화로 해결하는 모습을 보임. 어려운 문제를 만나도 포기하지 않고 풀이 과정을 차근차근 설명해 해결하는 등 자기주도적 학습 태도가 돋보임.';

    function countText(text) {
        var bytes = 0, hangul = 0, ascii = 0, newlines = 0, chars = 0;
        for (var i = 0; i < text.length; i += 1) {
            var code = text.charCodeAt(i);
            // 서로게이트 쌍(이모지 등)은 한 글자로 묶어 셉니다.
            if (code >= 0xd800 && code <= 0xdbff && i + 1 < text.length) {
                var next = text.charCodeAt(i + 1);
                if (next >= 0xdc00 && next <= 0xdfff) i += 1;
                bytes += 3;
                hangul += 1;
                chars += 1;
                continue;
            }
            chars += 1;
            if (code === 10) {
                bytes += 2;
                newlines += 1;
            } else if (code === 13) {
                // CRLF로 붙여넣은 경우는 LF 하나로 처리
                continue;
            } else if (code <= 0x7f) {
                bytes += 1;
                ascii += 1;
            } else {
                bytes += 3;
                hangul += 1;
            }
        }
        return {
            bytes: bytes,
            hangul: hangul,
            ascii: ascii,
            newlines: newlines,
            chars: chars,
            charsNoSpace: text.replace(/\s/g, '').length,
            lines: text.length ? newlines + 1 : 0
        };
    }

    function currentLimit() {
        var value = parseInt(els.customLimit.value, 10);
        if (!isFinite(value) || value < 1) value = 1500;
        return value;
    }

    function update() {
        var text = els.text.value;
        var limit = currentLimit();
        var c = countText(text);
        var remain = limit - c.bytes;
        var ratio = limit > 0 ? c.bytes / limit : 0;
        var pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));

        els.outBytes.textContent = String(c.bytes);
        els.outBytesSub.textContent = '/ ' + limit + ' B';
        els.outRemain.textContent = String(Math.abs(remain));
        els.outChars.textContent = String(c.chars);
        els.outCharsSub.textContent = '공백 포함 · 공백 제외 ' + c.charsNoSpace;
        els.outLines.textContent = String(c.lines);
        els.limitLabel.textContent = currentLabel + ' · ' + limit + ' Byte 한도';

        els.meterBar.style.width = pct + '%';
        els.meter.setAttribute('aria-valuenow', String(pct));
        els.meter.classList.remove('meter--warn', 'meter--over');
        els.statBytes.classList.remove('stat--ok', 'stat--warn', 'stat--over');
        els.statRemain.classList.remove('stat--ok', 'stat--warn', 'stat--over');
        els.status.classList.remove('status-msg--ok', 'status-msg--warn', 'status-msg--over');

        if (c.bytes === 0) {
            els.status.textContent = '내용을 입력하면 ' + limit + 'B 한도와 비교해 알려 드립니다.';
            els.outRemain.textContent = String(limit);
            els.outRemainLabel.textContent = '남은 분량';
            els.statRemain.classList.add('stat--ok');
            return;
        }

        if (c.bytes > limit) {
            els.outRemainLabel.textContent = '초과 분량';
            els.meter.classList.add('meter--over');
            els.statBytes.classList.add('stat--over');
            els.statRemain.classList.add('stat--over');
            els.status.classList.add('status-msg--over');
            els.status.textContent = '한도를 ' + (c.bytes - limit) + '바이트 초과했습니다. ' + limit + 'B 안으로 줄여 주세요.';
        } else if (ratio >= 0.9) {
            els.outRemainLabel.textContent = '남은 분량';
            els.meter.classList.add('meter--warn');
            els.statBytes.classList.add('stat--warn');
            els.statRemain.classList.add('stat--warn');
            els.status.classList.add('status-msg--warn');
            els.status.textContent = '한도의 ' + pct + '%를 채웠습니다. 남은 ' + remain + '바이트를 확인하세요.';
        } else {
            els.outRemainLabel.textContent = '남은 분량';
            els.statBytes.classList.add('stat--ok');
            els.statRemain.classList.add('stat--ok');
            els.status.classList.add('status-msg--ok');
            els.status.textContent = '한도 안에 들어옵니다. 남은 분량은 ' + remain + '바이트(' + pct + '% 사용)입니다.';
        }
    }

    function selectPreset(btn) {
        els.presets.querySelectorAll('.preset-btn').forEach(function (b) {
            b.setAttribute('aria-pressed', String(b === btn));
        });
        els.customLimit.value = btn.dataset.limit;
        currentLabel = btn.dataset.label || '직접 입력';
        update();
    }

    els.presets.addEventListener('click', function (ev) {
        var btn = ev.target.closest('.preset-btn');
        if (!btn) return;
        selectPreset(btn);
    });

    els.customLimit.addEventListener('input', function () {
        els.presets.querySelectorAll('.preset-btn').forEach(function (b) {
            b.setAttribute('aria-pressed', String(parseInt(b.dataset.limit, 10) === currentLimit()));
        });
        currentLabel = '직접 입력';
        update();
    });

    els.text.addEventListener('input', update);

    els.sampleBtn.addEventListener('click', function () {
        els.text.value = SAMPLE;
        els.text.focus();
        update();
    });

    els.clearBtn.addEventListener('click', function () {
        els.text.value = '';
        els.text.focus();
        update();
    });

    function showToast(msg) {
        if (!els.toast) return;
        els.toast.textContent = msg;
        els.toast.classList.add('is-show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { els.toast.classList.remove('is-show'); }, 1800);
    }

    els.copyBtn.addEventListener('click', function () {
        var text = els.text.value;
        if (!text) {
            showToast('복사할 내용이 없습니다.');
            return;
        }
        var done = function () { showToast('내용을 클립보드에 복사했습니다.'); };
        var fail = function () {
            try {
                els.text.select();
                document.execCommand('copy');
                done();
            } catch (e) {
                showToast('복사하지 못했습니다. 직접 선택해 복사해 주세요.');
            }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, fail);
        } else {
            fail();
        }
    });

    update();
})();
