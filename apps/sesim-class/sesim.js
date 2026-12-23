/* ============================================================
   세심교실 구성하기 — sesim.js
   출처: 한국조세재정연구원(KIPF) 「함께하는 세심교실」 초등 활동지 및 조세교육포털
        수업 기록: 다온파파의 네이버 블로그 (blog.naver.com/kithkyh?categoryNo=9)
   모든 기록은 브라우저 localStorage에만 저장됩니다. (Zero-DB)
   ============================================================ */

(function () {
    'use strict';

    var STORAGE_KEY = 'daon-sesim-class-v1';

    /* ---------------- 활동지 기반 데이터 ---------------- */

    var BILLS = [
        { id: 'toll', no: '2-1', name: '통행세', clause: function (cur) { return '시청으로 들어오는 모든 국민은 통행세로 200' + cur + '을 낸다.'; } },
        { id: 'consumption', no: '2-2', name: '소비세', clause: function () { return '물건을 사거나 서비스를 이용할 때 물건 값의 10%를 세금으로 낸다.'; } },
        { id: 'education', no: '2-3', name: '교육세', clause: function (cur) { return '학교와 학원에 다니는 모든 국민은 300' + cur + '을 낸다.'; } },
        { id: 'income', no: '2-4', name: '소득세', clause: function () { return '내가 버는 돈의 10%를 세금으로 낸다.'; } },
        { id: 'toilet', no: '2-5', name: '화장실세', clause: function (cur) { return '화장실을 이용하려면 100' + cur + '을 세금으로 낸다.'; } }
    ];
    var BILL_IDX = { toll: 1, consumption: 2, education: 3, income: 4, toilet: 5 };
    var BILL_KEYS = ['toll', 'consumption', 'education', 'income', 'toilet'];

    var FACILITIES = [
        { id: 'cityhall', icon: '🏛️', name: '○○시청', answer: 'public', fact: '지역 행정을 맡아요. 세금으로 운영됩니다.' },
        { id: 'health', icon: '🏥', name: '○○보건소', answer: 'public', fact: '예방접종·진료를 적은 돈으로 이용해요. 세금으로 운영!' },
        { id: 'fire', icon: '🚒', name: '○○소방서', answer: 'public', fact: '119 불 끄기·구조. 세금으로 운영!' },
        { id: 'police', icon: '🚓', name: '○○경찰서', answer: 'public', fact: '우리 동네 안전을 지켜요. 세금으로 운영!' },
        { id: 'school', icon: '🏫', name: 'School (학교)', answer: 'public', fact: '모두의 교육을 위해 세금이 쓰여요.' },
        { id: 'post', icon: '📮', name: '우체국', answer: 'public', fact: '편지·소포·우편 서비스를 운영해요. 세금으로 운영!' },
        { id: 'park', icon: '🌳', name: '호수공원', answer: 'public', fact: '호수·벤치·산책길을 누구나 무료로 이용해요.' },
        { id: 'building', icon: '🏢', name: '☆☆빌딩', answer: 'private', fact: '개인이나 회사가 세운 건물이에요.' },
        { id: 'carcare', icon: '🔧', name: '★★카센터', answer: 'private', fact: '자동차를 고쳐 주고 이용료를 받아요.' },
        { id: 'restaurant', icon: '🍜', name: '▲▲식당', answer: 'private', fact: '음식값을 내고 이용해요.' },
        { id: 'realty', icon: '🏘️', name: '□□부동산', answer: 'private', fact: '집·땅 거래를 돕고 수수료를 받아요.' },
        { id: 'stationery', icon: '✏️', name: '□□문구점', answer: 'private', fact: '학용품을 사서 써요.' },
        { id: 'mart', icon: '🛒', name: 'MART', answer: 'private', fact: '물건값을 내고 물건을 사요.' },
        { id: 'land', icon: '🎡', name: '♣♣랜드', answer: 'private', fact: '놀이기구 이용료를 내고 즐겨요.' }
    ];

    var OPINIONS = [
        { key: 'sejong', who: '🦁 세종', party: '평등주의', quote: '“지금 우리가 처음으로 받은 돈은 모두 다 똑같으니까, 세금을 모두가 공평하게 똑같이 내자!”' },
        { key: 'soin', who: '🙋 소인', party: '신체조건설', quote: '“키가 큰 사람은 세금을 많이 내고, 작은 사람은 세금을 적게 내자! 키가 크면 에어컨에 가까우니까 더 시원하잖아.”' },
        { key: 'muchul', who: '🍚 무출', party: '원인자 부담', quote: '“급식을 많이 먹는 친구들이 세금을 더 많이 내자! 우리가 먹는 급식도 세금이 쓰이니까 말이야!”' },
        { key: 'yami', who: '📝 야미', party: '능력주의', quote: '“칠판은 공부 잘하는 사람이 많이 보니까, 시험을 봐서 성적순으로 세금을 더 많이 내자!”' }
    ];

    var ECO_QUIZ = [
        { id: 'ipdo', desc: '제주도를 찾는 모든 관광객에게 생활폐기물과 하수 처리 비용 등을 위해 세금을 부과하는 ‘환경보전분담금’ 입법을 추진하고 있어요.', answer: '입도세' },
        { id: 'stay', desc: '관광객이 버리는 쓰레기 때문에 고심하던 로마는 시내 호텔에서 숙박하는 관광객들에게 호텔 등급에 따라 적게는 1유로부터 많게는 7유로까지 세금을 부과하고 있어요.', answer: '숙박세' },
        { id: 'air', desc: '온실가스를 배출하는 항공기 이용을 억제하기 위해 공항을 이용하는 항공편 승객에게 세금을 부과하고 있어요.', answer: '항공환경세' }
    ];

    var SAVE_QUIZ = [
        { id: 'q1', q: '현금으로 물건을 사고 현금영수증을 받았어요.', answer: 'save', why: '현금영수증을 발급받으면 소비한 금액을 더 많이 인정받아 절세 효과가 있어요.' },
        { id: 'q2', q: '가족카드를 만들어 가족이 함께 사용했어요.', answer: 'save', why: '가족끼리 가족카드를 함께 사용하면 소비한 금액을 더 많이 인정받아 절세 효과가 있어요.' },
        { id: 'q3', q: '세금 혜택을 받을 수 있는 저축 상품을 잘 살펴보고 가입했어요.', answer: 'save', why: '은행의 다양한 금융상품을 살펴보고 세금 혜택이 있는 저축에 가입하는 것도 똑똑한 절세법이에요.' },
        { id: 'q4', q: '물건값을 깎아 달라며 영수증을 받지 않고 현금으로 냈어요.', answer: 'evade', why: '판매 내역을 숨겨 세금을 덜 내는 것은 법을 어기는 탈세예요.' },
        { id: 'q5', q: '내야 할 세금을 일부러 신고하지 않았어요.', answer: 'evade', why: '법을 어겨가며 세금을 내지 않는 탈세는 성실한 납세자의 의욕을 떨어뜨려요.' },
        { id: 'q6', q: '장사가 안 된다며 손님이 낸 돈 일부를 장부에 적지 않았어요.', answer: 'evade', why: '수입을 누락해 세금을 내지 않는 탈세는 필요한 곳에 쓰일 세금을 충분히 확보하기 어렵게 만들어요.' }
    ];

    var TAX_QUIZ = [
        { id: 'p1', q: '우리나라 소득세가 한 해 동안 70조원이 걷힐 것으로 예상했습니다. 그런데, 경기가 나빠지면서 올해 초에 예상했던 것보다 실업자가 많았어요.', answer: 'less', why: '일자리가 줄어 소득이 줄면 소득세도 예상보다 적게 걷혀요. → 소득세는 예상보다 더 적게 걷혔다' },
        { id: 'p2', q: '우리나라의 부가가치세가 한 해 동안 80조원 걷힐 것으로 예상했습니다. 그런데, 올해 경기가 좋아지면서 소비가 예상보다 크게 늘었어요.', answer: 'more', why: '소비가 늘면 물건을 살 때 내는 부가가치세도 더 많이 걷혀요. → 부가가치세는 예상보다 더 많이 걷혔다' },
        { id: 'p3', q: '어떤 나라에서 국민의 건강을 위해 ‘설탕세’를 만들었습니다. 당류가 들어있는 음료를 사면 100원씩 세금을 내야 했고, 작년 음료 소비량을 기준으로 설탕세가 10조원 걷힐 것으로 예상했습니다. 그런데 설탕세가 부과되자 국민들이 작년보다 당류가 들어간 음료를 덜 마시게 되었습니다.', answer: 'less', why: '음료를 덜 마시게 되면 설탕세도 예상보다 적게 걷혀요. → 설탕세는 예상보다 더 적게 걷혔다' }
    ];

    var LESSONS = [
        { n: 0, tab: 'step-0', title: '세심교실을 만들어요!', activity: '우리 반 국가(세심나라) 만들기', desc: '나라 이름·화폐 단위·기본 소득·정부 부서를 정해 교실 속 작은 정부를 세웁니다.' },
        { n: 1, tab: 'step-1', title: '우리 모두를 위한 세금이 필요해!', activity: '마을 속 숨은 공공 시설을 찾아라! · <세금 브이로그>를 찍어봐!', desc: '마을 지도 속 공공 시설과 공공 서비스를 찾아 동그라미하고, 사용해 본 경험을 나누며 세금 브이로그를 기획합니다.', blog: 'https://blog.naver.com/kithkyh/224333525279', blogLabel: '1차시 후기' },
        { n: 2, tab: 'step-2', title: '세금을 어떻게 정할까?', activity: '세심나라 세금을 찾아라! · 세금 수정 제안서 · 세심회의로 첫 세금을 정하다!', desc: '세심나라 세법을 살펴 세금 수정 제안서를 쓰고, 세종·소인·무출·야미의 의견을 모아 세심회의로 첫 세금을 정한 뒤 납부확인증을 받습니다.', blog: 'https://blog.naver.com/kithkyh/224333564293', blogLabel: '2차시 후기' },
        { n: 3, tab: 'step-3', title: '세금, 공평하게 내려면?', activity: '수학적 사고 쏙쏙! 정액세와 비례세 계산하기 · 세법 정하기', desc: 'A(연소득 9,500만)와 B(500만)로 정액세·비례세의 세금과 부담률을 비교하고, 공평(똑같이 vs 차이를 고려)을 토론한 뒤 우리 반 소득세율과 추가 세금을 정합니다.', blog: 'https://blog.naver.com/kithkyh/224333571997', blogLabel: '3차시 후기' },
        { n: 4, tab: 'step-4', title: '세금, 어디에 쓸까요?', activity: '세금 사용 놀이 · 세심교실의 세금을 이렇게 쓰고 싶어요!', desc: '카드게임과 몸으로 말해요로 세금 사용처를 익히고, 부서별 계획 활동과 예산을 100%로 나눠 예산안을 발표합니다.' },
        { n: 5, tab: 'step-5', title: '물건을 살 때도 세금을 내요!', activity: '영수증 속 세금 찾아보기 · 환경을 위한 세금 · 새로운 세금을 만들어 보아요!', desc: '영수증에서 세금을 찾고, 입도세·숙박세·항공환경세를 알아본 뒤 세금제안서(세심 신문고)로 새로운 세금을 만듭니다.' },
        { n: 6, tab: 'step-6', title: '회사도 세금을 낸다고?', activity: '기업에 세제 혜택을 준다면?! · 법인세 내기, 어렵지 않아요!', desc: '사업보고서로 수입·비용·이익을 정리하고, 회의로 정한 법인세율로 법인세와 순이익을 계산합니다.' },
        { n: 7, tab: 'step-7', title: '집을 살 때, 갖고 있을 때 내는 세금', activity: '세금왕 게임 · 취득세와 재산세를 정해봅시다', desc: '취득세와 재산세를 알아보고 세금왕 게임으로 체험한 뒤, 우리 반의 취득세율·재산세율·납부주기를 정합니다.' },
        { n: 8, tab: 'step-8', title: '세금을 안 내려 한다고?', activity: '똑똑하고 정당하게 세금 절약하기 · 성실 납세자가 되어요 · 도와줘요, 세금공무원! · 성실납세 서약하기', desc: '절세와 탈세를 구분하고, 세금공무원 놀이와 성실납세 서약으로 성실한 납세자의 태도를 다집니다.' },
        { n: 9, tab: 'step-9', title: '한 해 동안 걷고 쓴 세금을 결산해요', activity: '세금이 더 걷힐까? · 리멤버 세심교실! 세금을 결산해요', desc: '세금이 예상보다 더 걷힐지 적게 걷힐지 풀고, 세입·세출을 정리해 국고 잔액을 확인하며 4차시 예산과 비교합니다.' },
        { n: 10, tab: 'step-10', title: '안녕! 진짜 세금내는 세상!', activity: '굿바이 세심교실! · 세법전 정리', desc: '가장 기억에 남는 차시와 소감을 남기고, 우리 반 세법전·헌법 요약을 정리해 인쇄하거나 PDF로 저장합니다.' }
    ];

    var TAB_IDS = ['step-0', 'step-1', 'step-2', 'step-3', 'step-4', 'step-5', 'step-6', 'step-7', 'step-8', 'step-9', 'step-10', 'check'];

    /* ---------------- 기본 상태 ---------------- */

    function defaultState() {
        var bills = {};
        BILL_KEYS.forEach(function (k) { bills[k] = { vote: '', reason: '', amend: '' }; });
        return {
            v: 1,
            meta: { updatedAt: '' },
            country: {
                name: '세심나라', currency: '심', className: '', students: 24, income: 500, period: 'weekly',
                departments: [
                    { id: 'd1', name: '국세청', role: '세금을 걷고 납부확인증에 확인 도장을 찍어요' },
                    { id: 'd2', name: '기획재정부', role: '우리 반 예산을 짜고 국고를 관리해요' },
                    { id: 'd3', name: '행정부', role: '학급 시설과 물품을 관리해요' },
                    { id: 'd4', name: '국회', role: '세심회의를 열어 세법을 만들고 고쳐요' },
                    { id: 'd5', name: '법원', role: '세금 분쟁을 공평하게 재판해요' },
                    { id: 'd6', name: '은행', role: '화폐를 발행하고 저축·세심기입장(통장)을 관리해요' }
                ]
            },
            lesson1: {
                classify: {}, showAnswer: false,
                qa: { place: '', national: '', service: '' },
                discussion: '',
                vlog: { format: '브이로그', title: '', scene: '' }
            },
            lesson2: {
                bills: bills,
                opinions: { sejong: 0, soin: 0, muchul: 0, yami: 0 },
                newIdeaCount: 0,
                first: { name: '', amount: '', how: '', when: '' },
                paymentNote: '', spendHope: '', notes: ''
            },
            lesson3: {
                incomeA: 9500, incomeB: 500, flatTax: 500, rate: 10,
                equalityVotes: 0, equityVotes: 0, why: '', discussion: '',
                ourChoice: 'proportional', ourRate: 10,
                extraTaxes: [{ id: 'e1', name: '', how: '', amount: '', reason: '' }]
            },
            lesson4: {
                total: 0, memo: '', fundingIdea: '',
                items: [
                    { id: 'b1', label: '학급 비품·보드게임', activity: '모두가 같이 쓸 보드게임 구입', pct: 25 },
                    { id: 'b2', label: '부서 활동비', activity: '부서별 활동 재료 준비', pct: 25 },
                    { id: 'b3', label: '행사·시상', activity: '학급 행사와 시상 준비', pct: 20 },
                    { id: 'b4', label: '예비비', activity: '예상치 못한 지출을 위해 모아 두기', pct: 15 },
                    { id: 'b5', label: '나눔·기부', activity: '어려운 이웃과 나누기', pct: 15 }
                ]
            },
            lesson5: {
                rate: 10, price: 1000, taxable: '', exempt: '', receiptNote: '',
                ecoQuiz: {},
                proposal: { dept: '', related: '환경부', issue: '', proposal: '', how: '', amount: '' }
            },
            lesson6: {
                company: '', period: '', staff: '', product: '',
                revenue: 5000, materialCost: 2000, adminCost: 1000, rate: 10, benefitIdeas: ''
            },
            lesson7: { price: 5000, acqRate: 3, propRate: 1, propPeriod: 'monthly', useWhere: '', useHow: '' },
            lesson8: {
                due: '매주 금요일', collect: 'self', incentiveType: 'reduce', incentiveValue: 2,
                lateRate: 5, nonpay: 'double', nonpayNote: '', sampleTax: 500,
                evadeStory: '', quiz: {}, pledgeDate: '', pledgeName: ''
            },
            lesson9: {
                revenue: [
                    { label: '소득세', amount: 0 }, { label: '소비세', amount: 0 }, { label: '법인세', amount: 0 },
                    { label: '취득세·재산세', amount: 0 }, { label: '기타', amount: 0 }
                ],
                expense: [
                    { label: '학급 비품·보드게임', activity: '모두가 같이 쓸 보드게임 구입', amount: 0 },
                    { label: '부서 활동비', activity: '부서별 활동 재료 준비', amount: 0 },
                    { label: '행사·시상', activity: '학급 행사와 시상 준비', amount: 0 },
                    { label: '예비비', activity: '예상치 못한 지출을 위해 모아 두기', amount: 0 },
                    { label: '나눔·기부', activity: '어려운 이웃과 나누기', amount: 0 }
                ],
                memo: '', taxQuiz: {}, kingName: '', kingNote: '',
                reflect: { feel: '', best: '', diff: '', next: '' }
            },
            lesson10: { bestLesson: '', reflection: '' },
            progress: {}
        };
    }

    var state = null;
    var currentTab = 'step-0';

    /* ---------------- 유틸 ---------------- */

    function $(id) { return document.getElementById(id); }
    function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function num(value) { var n = parseFloat(value); return isFinite(n) ? n : 0; }
    function fmt(n) { return Math.round(n).toLocaleString('ko-KR'); }
    function fmtDec(n, d) {
        var m = Math.pow(10, d == null ? 1 : d);
        return (Math.round(n * m) / m).toLocaleString('ko-KR');
    }
    function pctText(x) { return fmtDec(x, 1) + '%'; }

    function uid() { return 'x' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3); }

    function clone(v) { return JSON.parse(JSON.stringify(v)); }

    function getPath(obj, path) {
        return String(path).split('.').reduce(function (o, k) { return (o == null ? undefined : o[k]); }, obj);
    }

    function setPath(obj, path, value) {
        var keys = String(path).split('.');
        var cur = obj;
        for (var i = 0; i < keys.length - 1; i++) {
            var k = keys[i];
            if (cur[k] == null || typeof cur[k] !== 'object') {
                cur[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
            }
            cur = cur[k];
        }
        cur[keys[keys.length - 1]] = value;
    }

    function mergeDeep(base, extra) {
        if (Array.isArray(base)) {
            if (!Array.isArray(extra)) return clone(base);
            return extra.map(function (item) {
                if (item && typeof item === 'object' && !Array.isArray(item) && base[0] && typeof base[0] === 'object') {
                    return mergeDeep(base[0], item);
                }
                return clone(item);
            });
        }
        if (base && typeof base === 'object') {
            var out = {};
            Object.keys(base).forEach(function (k) { out[k] = clone(base[k]); });
            if (extra && typeof extra === 'object' && !Array.isArray(extra)) {
                Object.keys(extra).forEach(function (k) {
                    if (!(k in out)) { out[k] = clone(extra[k]); return; }
                    var b = out[k], e = extra[k];
                    if (b && typeof b === 'object' && e && typeof e === 'object') out[k] = mergeDeep(b, e);
                    else if (e !== undefined && e !== null && typeof e !== 'object') out[k] = e;
                });
            }
            return out;
        }
        return extra === undefined ? base : extra;
    }

    /* ---------------- 저장 · 토스트 ---------------- */

    var saveTimer = null;
    var toastTimer = null;

    function timeStr() {
        var d = new Date();
        return [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (x) { return String(x).padStart(2, '0'); }).join(':');
    }

    function setSaveStatus(text) { var n = $('save-status'); if (n) n.textContent = text; }

    function scheduleSave() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveNow, 250);
    }

    function saveNow() {
        try {
            state.meta.updatedAt = new Date().toISOString();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            setSaveStatus('저장됨 · ' + timeStr());
        } catch (e) {
            setSaveStatus('저장할 수 없음 (브라우저 저장소 확인)');
        }
    }

    function toast(msg) {
        var n = $('toast');
        if (!n) return;
        n.textContent = msg;
        n.classList.add('is-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { n.classList.remove('is-on'); }, 2800);
    }

    function loadState() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultState();
            var parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return defaultState();
            return mergeDeep(defaultState(), parsed);
        } catch (e) {
            return defaultState();
        }
    }

    /* ---------------- 인쇄용 세법전 문구 ---------------- */

    function consumptionClause(L5) {
        var s = '물건을 사거나 서비스를 이용할 때 물건값의 ' + fmtDec(num(L5.rate), 1) + '%를 소비세로 낸다.';
        if ((L5.taxable || '').trim()) s += ' 세금을 붙이는 것: ' + L5.taxable.trim() + '.';
        if ((L5.exempt || '').trim()) s += ' 세금을 붙이지 않는 것: ' + L5.exempt.trim() + '.';
        return s;
    }

    function corporateClause(L6) {
        var nm = (L6.company || '').trim();
        return (nm ? nm + ' 등 ' : '') + '회사가 이익을 내면 이익의 ' + fmtDec(num(L6.rate), 1) + '%를 법인세로 낸다. 이익이 없으면 법인세를 내지 않는다.';
    }

    function propertyClause(L7) {
        var monthly = L7.propPeriod === 'monthly';
        return '물건이나 집을 살 때 가격의 ' + fmtDec(num(L7.acqRate), 1) + '%를 취득세로 한 번 내고, 갖고 있는 동안 ' +
            (monthly ? '한 달에 한 번' : '해마다') + ' 가격의 ' + fmtDec(num(L7.propRate), 1) + '%를 재산세로 낸다.';
    }

    function incentiveText(L8) {
        var cur = state.country.currency || '심';
        var v = Math.max(0, num(L8.incentiveValue));
        if (L8.incentiveType === 'reduce') return '기한 안에 내면 세금이 ' + fmtDec(v, 1) + '% 감면된다.';
        if (L8.incentiveType === 'bonus') return '기한 안에 내면 보너스 ' + fmt(v) + cur + '을 받는다.';
        return '기한 안에 내면 칭찬 포인트 ' + fmt(v) + '개를 받는다.';
    }

    function nonpayText(L8) {
        var map = {
            'double': '다음 납부일에 2배로 낸다',
            'restrict': '낼 때까지 부서 활동을 쉰다',
            'counsel': '국세청(세금 공무원)과 상담한다',
            'custom': (L8.nonpayNote || '').trim() || '직접 정한 규칙을 적어 보세요'
        };
        return map[L8.nonpay] || '';
    }

    function payClause(L8) {
        var collect = L8.collect === 'withholding' ? '급여에서 미리 떼는 원천징수' : '납부확인증에 확인 도장을 받는 직접 납부';
        return '세금은 ' + ((L8.due || '').trim() || '정한 기한') + ' 안에 ' + collect + '로 낸다. 기한을 넘기면 가산세 ' +
            fmtDec(num(L8.lateRate), 1) + '%가 붙는다. 세금을 내지 않으려 하면 ' + nonpayText(L8) + '. ' + incentiveText(L8);
    }

    function budgetTotal() {
        var c = state.country;
        var auto = Math.max(0, num(c.students)) * Math.max(0, num(c.income)) * (c.period === 'weekly' ? 4 : 1);
        return num(state.lesson4.total) > 0 ? num(state.lesson4.total) : auto;
    }

    function billResolution(b, st) {
        var cur = state.country.currency || '심';
        var vote = st.vote || '';
        if (vote === 'keep') return { verdict: '유지', tagCls: 'tag--keep', body: b.clause(cur) };
        if (vote === 'repeal') return { verdict: '폐지', tagCls: 'tag--repeal', body: '이 세금은 폐지한다.' };
        if (vote === 'amend') {
            var am = (st.amend || '').trim();
            return {
                verdict: '수정', tagCls: 'tag--amend',
                body: am ? am + ' (원안: ' + b.clause(cur) + ')' : b.clause(cur) + ' → 수정하여 정한다.'
            };
        }
        return { verdict: '심의 전', tagCls: '', body: b.clause(cur) + ' (아직 정하지 않았다.)' };
    }

    /* ---------------- 렌더링: 동적 목록 ---------------- */

    function renderDepartments() {
        var wrap = $('dept-list');
        if (!wrap) return;
        wrap.innerHTML = state.country.departments.map(function (d, i) {
            return '<div class="dept-row">' +
                '<input type="text" data-dyn="country.departments.' + i + '.name" value="' + esc(d.name) + '" aria-label="부서 이름" placeholder="부서 이름 (예: 국세청)">' +
                '<input type="text" data-dyn="country.departments.' + i + '.role" value="' + esc(d.role) + '" aria-label="부서 역할" placeholder="역할 (예: 세금을 걷고 납부확인증에 확인 도장을 찍어요)">' +
                '<button type="button" class="icon-x" data-action="remove-dept" data-id="' + esc(d.id) + '" aria-label="부서 삭제">✕</button>' +
                '</div>';
        }).join('');
    }

    function renderFacilities() {
        var wrap = $('facility-grid');
        if (!wrap) return;
        var c = state.lesson1.classify || {};
        var show = !!state.lesson1.showAnswer;
        var correct = 0, answered = 0;
        var html = FACILITIES.map(function (f) {
            var sel = c[f.id] || '';
            if (sel) answered++;
            if (show && sel === f.answer) correct++;
            var mark = show ? (sel ? (sel === f.answer ? '⭕' : '❌') : '❔') : '';
            var cls = 'facility';
            if (show) cls += ' is-checked';
            if (show && sel === f.answer) cls += ' is-right';
            if (show && sel && sel !== f.answer) cls += ' is-wrong';
            return '<div class="' + cls + '" data-state="' + esc(sel) + '">' +
                '<div class="facility__top">' +
                    '<span class="facility__icon" aria-hidden="true">' + f.icon + '</span>' +
                    '<span class="facility__name">' + esc(f.name) + '</span>' +
                    '<span class="facility__mark" aria-hidden="true">' + mark + '</span>' +
                '</div>' +
                '<div class="seg" role="group" aria-label="' + esc(f.name) + ' 분류">' +
                    '<button type="button" data-action="classify" data-id="' + f.id + '" data-value="public" aria-pressed="' + (sel === 'public') + '">공공</button>' +
                    '<button type="button" data-action="classify" data-id="' + f.id + '" data-value="private" aria-pressed="' + (sel === 'private') + '">민간</button>' +
                '</div>' +
                '<p class="facility__fact">' + (show ? esc(f.fact) : '') + '</p>' +
                '</div>';
        }).join('');
        wrap.innerHTML = html;
        var score = $('facility-score');
        if (score) {
            if (show) {
                score.hidden = false;
                score.textContent = '⭕ ' + correct + ' / ' + FACILITIES.length + ' 정답이에요!' +
                    (answered < FACILITIES.length ? ' (아직 고르지 않은 카드 ' + (FACILITIES.length - answered) + '장)' : '');
                score.classList.toggle('is-great', correct === FACILITIES.length);
            } else {
                score.hidden = true;
            }
        }
    }

    function renderBills() {
        var wrap = $('bill-list');
        if (!wrap) return;
        var cur = state.country.currency || '심';
        wrap.innerHTML = BILLS.map(function (b) {
            var st = state.lesson2.bills[b.id] || {};
            var vote = st.vote || '';
            var showAmend = vote === 'amend';
            return '<article class="bill" data-bill="' + b.id + '" data-vote="' + esc(vote) + '">' +
                '<div class="bill__head">' +
                    '<span class="bill__no">' + b.no + '</span>' +
                    '<h4 class="bill__name">' + esc(b.name) + '</h4>' +
                '</div>' +
                '<p class="bill__clause">' + esc(b.clause(cur)) + '</p>' +
                '<div class="bill__body">' +
                    '<div class="seg seg--3" role="group" aria-label="' + esc(b.name) + ' 투표">' +
                        '<button type="button" data-action="vote" data-bill="' + b.id + '" data-value="keep" aria-pressed="' + (vote === 'keep') + '">유지</button>' +
                        '<button type="button" data-action="vote" data-bill="' + b.id + '" data-value="amend" aria-pressed="' + (vote === 'amend') + '">수정</button>' +
                        '<button type="button" data-action="vote" data-bill="' + b.id + '" data-value="repeal" aria-pressed="' + (vote === 'repeal') + '">폐지</button>' +
                    '</div>' +
                    '<label class="field"><span>왜 이 법을 고쳐야 할까요? (이유)</span>' +
                        '<textarea data-dyn="lesson2.bills.' + b.id + '.reason" rows="2" placeholder="이유를 적어 보세요.">' + esc(st.reason || '') + '</textarea>' +
                    '</label>' +
                    '<label class="field"' + (showAmend ? '' : ' hidden') + '>' +
                        '<span>어떻게 고쳐야 할까요? (수정안)</span>' +
                        '<input type="text" data-dyn="lesson2.bills.' + b.id + '.amend" value="' + esc(st.amend || '') + '" maxlength="120" placeholder="예: 화장실세는 폐지하고, 누구나 무료로 이용한다.">' +
                    '</label>' +
                '</div>' +
                '</article>';
        }).join('');
    }

    function renderOpinions() {
        var wrap = $('opinion-grid');
        if (!wrap) return;
        wrap.innerHTML = OPINIONS.map(function (o) {
            var count = num(getPath(state, 'lesson2.opinions.' + o.key));
            return '<div class="opinion-card">' +
                '<h4 class="opinion-card__who">' + o.who + ' <small>' + esc(o.party) + '</small></h4>' +
                '<p class="opinion-card__quote">' + esc(o.quote) + '</p>' +
                '<div class="counter" role="group" aria-label="' + esc(o.who) + ' 의견에 동의하는 친구 수">' +
                    '<button type="button" class="counter-btn" data-action="count" data-path="lesson2.opinions.' + o.key + '" data-delta="-1" aria-label="' + esc(o.who) + ' 동의 수 줄이기">−</button>' +
                    '<span>동의하는 친구 <b data-count="lesson2.opinions.' + o.key + '">' + fmt(count) + '</b>명</span>' +
                    '<button type="button" class="counter-btn" data-action="count" data-path="lesson2.opinions.' + o.key + '" data-delta="1" aria-label="' + esc(o.who) + ' 동의 수 늘리기">+1</button>' +
                '</div>' +
                '</div>';
        }).join('');
    }

    function renderExtraTaxes() {
        var wrap = $('extra-list');
        if (!wrap) return;
        var items = state.lesson3.extraTaxes || [];
        var html = '<div class="extra-row extra-row__head" aria-hidden="true"><span>세금 이름</span><span>어떻게 세금을 매길까?</span><span>액수</span><span>만든 이유</span><span></span></div>';
        html += items.map(function (t, i) {
            return '<div class="extra-row">' +
                '<input type="text" data-dyn="lesson3.extraTaxes.' + i + '.name" value="' + esc(t.name) + '" placeholder="예: 환경 보호세" aria-label="세금 이름">' +
                '<input type="text" data-dyn="lesson3.extraTaxes.' + i + '.how" value="' + esc(t.how) + '" placeholder="예: 급식을 남기는 만큼 세금 내기" aria-label="매기는 방법">' +
                '<input type="text" data-dyn="lesson3.extraTaxes.' + i + '.amount" value="' + esc(t.amount) + '" placeholder="예: 남긴 반찬 개수마다 10심" aria-label="액수">' +
                '<input type="text" data-dyn="lesson3.extraTaxes.' + i + '.reason" value="' + esc(t.reason) + '" placeholder="예: 음식물 쓰레기를 처리하는 데 세금이 쓰임" aria-label="만든 이유">' +
                '<button type="button" class="icon-x" data-action="remove-extra" data-index="' + i + '" aria-label="세금 삭제">✕</button>' +
                '</div>';
        }).join('');
        if (!items.length) {
            html += '<p class="hint">아직 추가한 세금이 없어요. ‘예시 넣기’를 누르거나 ‘+ 세금 추가’로 새 세금을 만들어 보세요.</p>';
        }
        wrap.innerHTML = html;
    }

    function renderBudgetItems() {
        var wrap = $('budget-list');
        if (!wrap) return;
        var items = state.lesson4.items || [];
        var html = '<div class="budget-row budget-row__head" aria-hidden="true"><span>부서 · 분야</span><span>계획 활동 (한 가지)</span><span>비율 슬라이더</span><span>비율 %</span><span class="budget-row__amount">금액</span><span></span></div>';
        html += items.map(function (it, i) {
            return '<div class="budget-row">' +
                '<input type="text" class="budget-row__label" data-dyn="lesson4.items.' + i + '.label" value="' + esc(it.label) + '" placeholder="부서·분야" aria-label="부서·분야">' +
                '<input type="text" data-dyn="lesson4.items.' + i + '.activity" value="' + esc(it.activity) + '" placeholder="계획 활동 한 가지" aria-label="계획 활동">' +
                '<input type="range" data-dyn="lesson4.items.' + i + '.pct" data-type="number" data-range="1" min="0" max="100" step="1" value="' + num(it.pct) + '" aria-label="배분 비율 슬라이더">' +
                '<input type="number" data-dyn="lesson4.items.' + i + '.pct" data-type="number" min="0" max="100" step="1" inputmode="numeric" value="' + num(it.pct) + '" aria-label="배분 비율 (%)">' +
                '<span class="budget-row__amount" data-out-budget="' + i + '"></span>' +
                '<button type="button" class="icon-x" data-action="remove-budget" data-index="' + i + '" aria-label="항목 삭제">✕</button>' +
                '</div>';
        }).join('');
        wrap.innerHTML = html;
    }

    function renderLedgers() {
        var rev = $('rev-list');
        var exp = $('exp-list');
        if (rev) {
            rev.innerHTML = '<div class="ledger-row ledger-row__head" aria-hidden="true"><span>세금 종류</span><span>총납부액</span><span></span></div>' +
                state.lesson9.revenue.map(function (r, i) {
                    return '<div class="ledger-row">' +
                        '<input type="text" data-dyn="lesson9.revenue.' + i + '.label" value="' + esc(r.label) + '" placeholder="세금 종류" aria-label="세금 종류">' +
                        '<div class="input-unit"><input type="number" data-dyn="lesson9.revenue.' + i + '.amount" data-type="number" min="0" step="10" inputmode="numeric" value="' + num(r.amount) + '" aria-label="총납부액"><span class="js-cur"></span></div>' +
                        '<button type="button" class="icon-x" data-action="remove-rev" data-index="' + i + '" aria-label="세입 항목 삭제">✕</button>' +
                        '</div>';
                }).join('');
        }
        if (exp) {
            exp.innerHTML = '<div class="ledger-row ledger-row--exp ledger-row__head" aria-hidden="true"><span>부서명</span><span>1년간 했던 활동</span><span>세출 금액</span><span></span></div>' +
                state.lesson9.expense.map(function (r, i) {
                    return '<div class="ledger-row ledger-row--exp">' +
                        '<input type="text" data-dyn="lesson9.expense.' + i + '.label" value="' + esc(r.label) + '" placeholder="부서명" aria-label="부서명">' +
                        '<input type="text" data-dyn="lesson9.expense.' + i + '.activity" value="' + esc(r.activity) + '" placeholder="1년간 했던 활동" aria-label="1년간 했던 활동">' +
                        '<div class="input-unit"><input type="number" data-dyn="lesson9.expense.' + i + '.amount" data-type="number" min="0" step="10" inputmode="numeric" value="' + num(r.amount) + '" aria-label="세출 금액"><span class="js-cur"></span></div>' +
                        '<button type="button" class="icon-x" data-action="remove-exp" data-index="' + i + '" aria-label="세출 항목 삭제">✕</button>' +
                        '</div>';
                }).join('');
        }
    }

    function renderQuizzes() {
        var eco = $('eco-quiz');
        if (eco) {
            eco.innerHTML = ECO_QUIZ.map(function (item) {
                var shown = !!(state.lesson5.ecoQuiz && state.lesson5.ecoQuiz[item.id]);
                return '<div class="quiz-card' + (shown ? ' is-revealed' : '') + '">' +
                    '<p>' + esc(item.desc) + '</p>' +
                    '<button type="button" class="btn-sm" data-action="eco-reveal" data-id="' + item.id + '"' + (shown ? ' disabled' : '') + '>' + (shown ? '정답을 확인했어요' : '세금 이름 보기') + '</button>' +
                    '<div class="quiz-card__answer">정답: ' + esc(item.answer) + '</div>' +
                    '</div>';
            }).join('');
        }

        var save = $('save-quiz');
        if (save) {
            save.innerHTML = SAVE_QUIZ.map(function (item, idx) {
                var ans = (state.lesson8.quiz || {})[item.id] || '';
                var cls = ans ? (ans === item.answer ? ' is-right' : ' is-wrong') : '';
                var fb = ans ? '<p class="quiz-feedback">' + (ans === item.answer ? '⭕ 맞아요! ' : '❌ 다시 생각해 보세요. ') + esc(item.why) + '</p>' : '';
                return '<div class="quiz-item' + cls + '">' +
                    '<p class="quiz-item__q"><span class="quiz-no">Q' + (idx + 1) + '</span>' + esc(item.q) + '</p>' +
                    '<div class="quiz-item__choices">' +
                        '<button type="button" class="quiz-choice" data-action="quiz-answer" data-quiz="save" data-id="' + item.id + '" data-value="save" aria-pressed="' + (ans === 'save') + '">절세</button>' +
                        '<button type="button" class="quiz-choice" data-action="quiz-answer" data-quiz="save" data-id="' + item.id + '" data-value="evade" aria-pressed="' + (ans === 'evade') + '">탈세</button>' +
                    '</div>' + fb +
                    '</div>';
            }).join('');
        }

        var tax = $('tax-quiz');
        if (tax) {
            tax.innerHTML = TAX_QUIZ.map(function (item, idx) {
                var ans = (state.lesson9.taxQuiz || {})[item.id] || '';
                var cls = ans ? (ans === item.answer ? ' is-right' : ' is-wrong') : '';
                var fb = ans ? '<p class="quiz-feedback">' + (ans === item.answer ? '⭕ 맞아요! ' : '❌ 다시 생각해 보세요. ') + esc(item.why) + '</p>' : '';
                return '<div class="quiz-item' + cls + '">' +
                    '<p class="quiz-item__q"><span class="quiz-no">문제 ' + (idx + 1) + '</span>' + esc(item.q) + '</p>' +
                    '<div class="quiz-item__choices">' +
                        '<button type="button" class="quiz-choice" data-action="quiz-answer" data-quiz="tax" data-id="' + item.id + '" data-value="more" aria-pressed="' + (ans === 'more') + '">예상보다 더 많이 걷혔다</button>' +
                        '<button type="button" class="quiz-choice" data-action="quiz-answer" data-quiz="tax" data-id="' + item.id + '" data-value="less" aria-pressed="' + (ans === 'less') + '">예상보다 더 적게 걷혔다</button>' +
                    '</div>' + fb +
                    '</div>';
            }).join('');
        }
    }

    function renderProgress() {
        var wrap = $('progress-list');
        if (!wrap) return;
        wrap.innerHTML = LESSONS.map(function (l) {
            var done = !!state.progress[l.n];
            return '<div class="prog-row' + (done ? ' is-done' : '') + '" data-prog-row="' + l.n + '">' +
                '<label class="prog-toggle" title="완료 표시">' +
                    '<input type="checkbox" data-progress="' + l.n + '"' + (done ? ' checked' : '') + ' aria-label="' + l.n + '차시 수업 완료">' +
                    '<span class="prog-toggle__box" aria-hidden="true">✓</span>' +
                '</label>' +
                '<div class="prog-row__num">' + l.n + '차시</div>' +
                '<div class="prog-row__body">' +
                    '<h4>' + esc(l.title) + '<span>' + esc(l.activity) + '</span></h4>' +
                    '<p>' + esc(l.desc) + '</p>' +
                    '<div class="prog-row__links">' +
                        '<button type="button" class="link-btn" data-action="goto" data-tab="' + l.tab + '">이 차시 도구 열기 →</button>' +
                        (l.blog ? '<a href="' + l.blog + '" target="_blank" rel="noopener">' + esc(l.blogLabel) + ' ↗</a>' : '') +
                    '</div>' +
                '</div>' +
                '</div>';
        }).join('');
    }

    /* ---------------- 계산 · 파생 값 ---------------- */

    function syncInputs() {
        var active = document.activeElement;
        $$('[data-bind]').forEach(function (el) {
            if (el === active) return;
            var v = getPath(state, el.dataset.bind);
            if (el.type === 'checkbox') el.checked = !!v;
            else if (el.type === 'range') el.value = clampRange(el, num(v));
            else el.value = v == null ? '' : v;
        });
        $$('[data-dyn]').forEach(function (el) {
            if (el === active) return;
            var v = getPath(state, el.dataset.dyn);
            if (el.type === 'range') el.value = clampRange(el, num(v));
            else el.value = v == null ? '' : v;
        });
    }

    function clampRange(el, v) {
        var min = el.min !== '' ? parseFloat(el.min) : -Infinity;
        var max = el.max !== '' ? parseFloat(el.max) : Infinity;
        if (isFinite(min) && v < min) v = min;
        if (isFinite(max) && v > max) v = max;
        return v;
    }

    function updateProgress() {
        var total = LESSONS.length;
        var done = LESSONS.filter(function (l) { return state.progress[l.n]; }).length;
        var count = $('progress-count');
        if (count) count.textContent = total + '차시 중 ' + done + '차시 완료';
        var bar = $('progress-bar');
        if (bar) bar.style.width = (total ? (done / total) * 100 : 0) + '%';
    }

    function updateCountry() {
        var c = state.country, cur = c.currency || '심';
        var students = Math.max(0, num(c.students));
        var income = Math.max(0, num(c.income));
        var weeks = c.period === 'weekly' ? 4 : 1;
        var monthly = students * income * weeks;

        var monthlyEl = $('c-monthly');
        if (monthlyEl) monthlyEl.textContent = fmt(monthly) + cur;
        var formula = $('c-monthly-formula');
        if (formula) {
            formula.textContent = c.period === 'weekly'
                ? fmt(students) + '명 × ' + fmt(income) + cur + ' × 4주 = ' + fmt(monthly) + cur
                : fmt(students) + '명 × ' + fmt(income) + cur + ' = ' + fmt(monthly) + cur;
        }
        var preview = $('c-preview');
        if (preview) {
            var cls = (c.className || '').trim();
            var label = c.period === 'weekly' ? '기본 주급' : '기본 월급';
            preview.innerHTML =
                '<div class="country-card__flag" aria-hidden="true">🏳️</div>' +
                '<p class="country-card__name">' + esc((c.name || '').trim() || '이름 없는 나라') + '</p>' +
                '<p class="country-card__sub">' + (cls ? esc(cls) + ' · ' : '') + '화폐 단위 1 ' + esc(cur) + '</p>' +
                '<div class="country-card__stats">' +
                    '<span>학생 ' + fmt(students) + '명</span>' +
                    '<span>' + label + ' ' + fmt(income) + esc(cur) + '</span>' +
                    '<span>한 달 소득 ' + fmt(monthly) + esc(cur) + '</span>' +
                    '<span>부서 ' + state.country.departments.length + '개</span>' +
                '</div>' +
                '<div class="country-card__depts">' + state.country.departments.map(function (d) {
                    return '<span>' + esc((d.name || '').trim() || '부서') + '</span>';
                }).join('') + '</div>';
        }
    }

    function updateLesson2() {
        var cur = state.country.currency || '심';
        var el2 = $('l2-current-income');
        if (el2) {
            var inc = num(state.country.income), st = Math.max(0, num(state.country.students));
            el2.textContent = (st > 0 && inc > 0)
                ? '우리 반은 지금 돈을 어떻게 벌고 있나요? → 지금까지는 모두가 ' + fmt(inc) + cur + '씩 공평하게 받고 있어요. (' + st + '명)'
                : '우리 반은 지금 돈을 어떻게 벌고 있나요? → 0차시에서 기본 소득을 먼저 정해 보세요.';
        }
        $$('[data-count]').forEach(function (n) {
            n.textContent = fmt(num(getPath(state, n.dataset.count)));
        });

        var draft = $('law-draft');
        if (draft) {
            var billsHtml = BILLS.map(function (b) {
                var st = state.lesson2.bills[b.id] || {};
                var res = billResolution(b, st);
                var reason = (st.reason || '').trim();
                return '<li><strong>제' + BILL_IDX[b.id] + '조 (' + esc(b.name) + ')</strong> <span class="tag ' + res.tagCls + '">' + res.verdict + '</span> — ' +
                    esc(res.body) + (reason ? ' <span class="hint">이유: ' + esc(reason) + '</span>' : '') + '</li>';
            }).join('');
            var first = state.lesson2.first || {};
            var firstLi;
            if ((first.name || '').trim()) {
                var parts = [
                    (first.amount || '').trim() ? '금액: ' + first.amount.trim() : '',
                    (first.how || '').trim() ? '방법: ' + first.how.trim() : '',
                    (first.when || '').trim() ? '시기: ' + first.when.trim() : ''
                ].filter(Boolean).join(' · ');
                firstLi = '<li><strong>제6조 (우리 반 첫 세금 · ' + esc(first.name.trim()) + ')</strong> — ' + esc(parts || '내용을 더 적어 보세요.') + '</li>';
            } else {
                firstLi = '<li><strong>제6조 (우리 반 첫 세금)</strong> — 세심회의에서 정한 첫 세금의 이름·금액·방법·시기를 적으면 이곳에 들어와요.</li>';
            }
            draft.innerHTML = '<ol>' + billsHtml + firstLi + '</ol>';
        }
    }

    function setCells(map) {
        Object.keys(map).forEach(function (k) {
            var el = document.querySelector('[data-cell="' + k + '"]');
            if (el) el.textContent = map[k];
        });
    }

    function setBar(barId, valId, burden, danger) {
        var bar = $(barId), val = $(valId);
        if (bar) {
            bar.style.width = (burden === null ? 0 : Math.max(0, Math.min(100, burden))) + '%';
            bar.classList.toggle('is-danger', !!danger);
        }
        if (val) val.textContent = burden === null ? '—' : pctText(burden);
    }

    function updateLesson3() {
        var L = state.lesson3, cur = state.country.currency || '심';
        var A = Math.max(0, num(L.incomeA)), B = Math.max(0, num(L.incomeB));
        var flat = Math.max(0, num(L.flatTax)), rate = Math.max(0, num(L.rate));

        var mk = function (income, tax) {
            return {
                income: income, tax: tax,
                burden: income > 0 ? (tax / income) * 100 : null,
                remain: income - tax
            };
        };
        var fA = mk(A, flat), fB = mk(B, flat);
        var pA = mk(A, A * rate / 100), pB = mk(B, B * rate / 100);

        var money = function (v) { return fmt(v) + '만 ' + cur; };
        var burdenStr = function (x) { return x === null ? '—' : pctText(x); };

        setCells({
            'flat-a-income': money(fA.income), 'flat-a-tax': money(fA.tax), 'flat-a-burden': burdenStr(fA.burden), 'flat-a-remain': money(fA.remain),
            'flat-b-income': money(fB.income), 'flat-b-tax': money(fB.tax), 'flat-b-burden': burdenStr(fB.burden), 'flat-b-remain': money(fB.remain),
            'prop-a-income': money(pA.income), 'prop-a-tax': money(pA.tax), 'prop-a-burden': burdenStr(pA.burden), 'prop-a-remain': money(pA.remain),
            'prop-b-income': money(pB.income), 'prop-b-tax': money(pB.tax), 'prop-b-burden': burdenStr(pB.burden), 'prop-b-remain': money(pB.remain)
        });

        var flatTotal = $('l3-flat-total');
        if (flatTotal) flatTotal.textContent = '총 세금 — A: ' + money(fA.tax) + ' · B: ' + money(fB.tax) + ' (합계 ' + money(fA.tax + fB.tax) + ')';
        var propTotal = $('l3-prop-total');
        if (propTotal) propTotal.textContent = '총 세금 — A: ' + money(pA.tax) + ' · B: ' + money(pB.tax) + ' (합계 ' + money(pA.tax + pB.tax) + ')';

        var flatNote = $('l3-flat-note');
        if (flatNote) {
            var txt;
            if (flat <= 0) txt = '정액세가 0이면 아무도 세금을 내지 않아요.';
            else if (A <= 0 || B <= 0) txt = 'A와 B의 연소득을 0보다 크게 넣어 보세요.';
            else if (fB.burden > 100) txt = 'B가 내는 세금(' + money(fB.tax) + ')이 소득(' + money(fB.income) + ')보다 많아요! 번 돈을 모두 세금으로 내고도 ' + money(-fB.remain) + '만큼 모자라요.';
            else if (Math.abs(fB.burden - 100) < 0.05) txt = 'B는 번 돈 ' + money(fB.income) + '을 모두 세금으로 내고 0' + cur + '이 남아요. A의 부담률은 ' + pctText(fA.burden) + '예요.';
            else {
                var ratio = fA.burden > 0 ? fB.burden / fA.burden : 0;
                txt = 'B의 부담률(' + pctText(fB.burden) + ')은 A의 부담률(' + pctText(fA.burden) + ')의 ' + fmtDec(ratio, 1) + '배예요.';
            }
            flatNote.textContent = txt;
            flatNote.classList.toggle('is-danger', fB.burden !== null && fB.burden >= 100);
        }
        var propNote = $('l3-prop-note');
        if (propNote) {
            propNote.textContent = 'A와 B 모두 똑같이 ' + fmtDec(rate, 1) + '%를 내요. 소득이 많은 A가 세금 액수(' + money(pA.tax) + ')는 더 많이 냅니다.';
        }

        setBar('bar-flat-a', 'bar-flat-a-val', fA.burden, fA.remain < 0);
        setBar('bar-flat-b', 'bar-flat-b-val', fB.burden, fB.remain < 0);
        setBar('bar-prop-a', 'bar-prop-a-val', pA.burden, false);
        setBar('bar-prop-b', 'bar-prop-b-val', pB.burden, false);

        var warn = $('l3-warn');
        if (warn) {
            var msgs = [];
            if (flat > 0 && fB.burden !== null && fB.burden >= 100) {
                msgs.push('⚠️ 정액세 ' + money(flat) + '을 걷으면 B의 소득 ' + money(B) + '이 세금으로 다 나가요. 세금을 내고 남은 소득은 ' + money(fB.remain) + '이에요.');
            }
            if (fB.remain < 0) msgs.push('B의 남은 소득이 마이너스예요. 살아갈 돈이 없을 만큼 세금이 너무 무거워요.');
            if (rate > 0 && fA.burden !== null && fB.burden !== null && fB.burden > 0 && Math.abs(fB.burden - fA.burden) > 0.5) {
                msgs.push('비례세는 A와 B 모두 ' + fmtDec(rate, 1) + '%로 같지만, 정액세에서는 A ' + pctText(fA.burden) + ' · B ' + pctText(fB.burden) + '로 다르게 나타나요.');
            }
            warn.hidden = msgs.length === 0;
            warn.innerHTML = msgs.map(function (m) { return '<div>' + esc(m) + '</div>'; }).join('');
        }

        var eq = $('equality-count'), eqx = $('equity-count');
        if (eq) eq.textContent = fmt(num(L.equalityVotes)) + '표';
        if (eqx) eqx.textContent = fmt(num(L.equityVotes)) + '표';

        var echo = $('l3-echo');
        if (echo) {
            echo.innerHTML = L.ourChoice === 'flat'
                ? '<strong>세법전 (소득세)</strong> — 우리 반의 소득세는 <strong>정액세</strong>로 걷는다. 소득이 많든 적든 모두 같은 금액을 낸다.'
                : '<strong>세법전 (소득세)</strong> — 우리 반의 소득세는 <strong>비례세</strong>로 걷는다. 번 소득의 ' + fmtDec(num(L.ourRate), 1) + '%를 낸다.';
        }
    }

    function updateLesson4() {
        var L4 = state.lesson4, c = state.country, cur = c.currency || '심';
        var autoTotal = Math.max(0, num(c.students)) * Math.max(0, num(c.income)) * (c.period === 'weekly' ? 4 : 1);
        var total = num(L4.total) > 0 ? num(L4.total) : autoTotal;

        var totalEl = $('l4-total');
        if (totalEl) totalEl.textContent = fmt(total) + cur;
        var hintEl = $('l4-auto-hint');
        if (hintEl) hintEl.textContent = num(L4.total) > 0 ? '직접 넣은 예산' : '기본값 · 한 달 기본 소득 총액 ' + fmt(autoTotal) + cur;

        var items = L4.items || [];
        var sum = 0;
        items.forEach(function (it, i) {
            var p = Math.max(0, num(it.pct));
            sum += p;
            var out = document.querySelector('[data-out-budget="' + i + '"]');
            if (out) out.textContent = fmt(total * p / 100) + cur;
        });

        var sumEl = $('l4-sum'), sumHint = $('l4-sum-hint');
        if (sumEl) {
            sumEl.textContent = '합계 ' + fmtDec(sum, 1) + '%';
            sumEl.classList.remove('is-ok', 'is-warn', 'is-over');
            if (Math.abs(sum - 100) < 0.01) { sumEl.classList.add('is-ok'); if (sumHint) sumHint.textContent = '딱 맞아요! 100%로 나누었어요.'; }
            else if (sum < 100) { sumEl.classList.add('is-warn'); if (sumHint) sumHint.textContent = fmtDec(100 - sum, 1) + '%p 더 나눠야 해요.'; }
            else { sumEl.classList.add('is-over'); if (sumHint) sumHint.textContent = fmtDec(sum - 100, 1) + '%p 초과했어요. 하나를 줄여 보세요.'; }
        }

        var colors = ['#4f46e5', '#0d9488', '#f59e0b', '#e11d48', '#7c3aed', '#0891b2', '#65a30d', '#db2777', '#2563eb', '#ea580c'];
        var chart = $('l4-chart');
        if (chart) {
            var denom = Math.max(sum, 100);
            var html = items.map(function (it, i) {
                var p = Math.max(0, num(it.pct));
                if (p <= 0) return '';
                return '<div class="stack-seg" style="width:' + (p / denom * 100) + '%;background:' + colors[i % colors.length] + '" title="' +
                    esc((it.label || '항목 ' + (i + 1)) + ' ' + fmtDec(p, 1) + '%') + '"></div>';
            }).join('');
            if (sum < 100) html += '<div class="stack-seg__rest" style="width:' + ((100 - sum) / denom * 100) + '%"></div>';
            chart.innerHTML = html;
        }
        var legend = $('l4-legend');
        if (legend) {
            legend.innerHTML = items.map(function (it, i) {
                var p = Math.max(0, num(it.pct));
                return '<tr>' +
                    '<td><span class="legend-dot" style="background:' + colors[i % colors.length] + '"></span>' + esc(it.label || '—') + '</td>' +
                    '<td>' + esc(it.activity || '—') + '</td>' +
                    '<td class="num">' + fmtDec(p, 1) + '%</td>' +
                    '<td class="num">' + fmt(total * p / 100) + esc(cur) + '</td>' +
                    '</tr>';
            }).join('') || '<tr><td colspan="4">항목을 추가해 보세요.</td></tr>';
        }
        var sp = $('l4-sum-pct'); if (sp) sp.textContent = fmtDec(sum, 1) + '%';
        var lt = $('l4-legend-total'); if (lt) lt.textContent = fmt(total * sum / 100) + cur;
    }

    function updateLesson5() {
        var L5 = state.lesson5, cur = state.country.currency || '심';
        var rate = Math.max(0, num(L5.rate)), price = Math.max(0, num(L5.price));
        var tax = price * rate / 100, total = price + tax;
        var a = $('l5-price-out'); if (a) a.textContent = fmt(price) + cur;
        var b = $('l5-rate-tag'); if (b) b.textContent = '· ' + fmtDec(rate, 1) + '%';
        var c = $('l5-tax-out'); if (c) c.textContent = fmt(tax) + cur;
        var d = $('l5-total-out'); if (d) d.textContent = fmt(total) + cur;
        var taxShare = total > 0 ? (tax / total) * 100 : 0;
        var bt = $('l5-bar-tax'); if (bt) bt.style.width = taxShare + '%';
        var bp = $('l5-bar-price'); if (bp) bp.style.width = (100 - taxShare) + '%';
        var clause = $('l5-clause');
        if (clause) clause.innerHTML = '<strong>세법전 (소비세)</strong> — ' + esc(consumptionClause(L5));
    }

    function updateLesson6() {
        var L6 = state.lesson6, cur = state.country.currency || '심';
        var rev = Math.max(0, num(L6.revenue));
        var cost = Math.max(0, num(L6.materialCost)) + Math.max(0, num(L6.adminCost));
        var profit = rev - cost;
        var rate = Math.max(0, num(L6.rate));
        var tax = profit > 0 ? profit * rate / 100 : 0;
        var net = profit - tax;
        var set = function (id, text) { var el = $(id); if (el) el.textContent = text; };
        set('l6-profit', fmt(profit) + cur);
        set('l6-rate-out', fmtDec(rate, 1) + '%');
        set('l6-tax', fmt(tax) + cur);
        set('l6-net', fmt(net) + cur);
        var warn = $('l6-warn'); if (warn) warn.hidden = profit > 0;
        var clause = $('l6-clause');
        if (clause) clause.innerHTML = '<strong>세법전 (법인세)</strong> — ' + esc(corporateClause(L6));
    }

    function updateLesson7() {
        var L7 = state.lesson7, cur = state.country.currency || '심';
        var price = Math.max(0, num(L7.price));
        var acq = price * Math.max(0, num(L7.acqRate)) / 100;
        var prop = price * Math.max(0, num(L7.propRate)) / 100;
        var monthly = L7.propPeriod === 'monthly';
        var propYear = monthly ? prop * 12 : prop;
        var set = function (id, text) { var el = $(id); if (el) el.textContent = text; };
        set('l7-acq', fmt(acq) + cur);
        set('l7-prop', fmt(prop) + cur);
        set('l7-prop-year', fmt(propYear) + cur);
        set('l7-total', fmt(acq + propYear) + cur);
        set('l7-period-label', monthly ? '1달에 1번' : '1년에 1번');
        var clause = $('l7-clause');
        if (clause) clause.innerHTML = '<strong>세법전 (취득세·재산세)</strong> — ' + esc(propertyClause(L7));
    }

    function updateLesson8() {
        var L8 = state.lesson8, cur = state.country.currency || '심';
        var sample = Math.max(0, num(L8.sampleTax));
        var lateRate = Math.max(0, num(L8.lateRate));
        var incVal = Math.max(0, num(L8.incentiveValue));
        var lateAdd = sample * lateRate / 100;

        var incUnit = $('l8-inc-unit');
        if (incUnit) incUnit.textContent = L8.incentiveType === 'reduce' ? '%' : (L8.incentiveType === 'bonus' ? cur : '개');

        var incText;
        if (L8.incentiveType === 'reduce') incText = '기한 안에 내면 ' + fmtDec(incVal, 1) + '% 감면되어 ' + fmt(sample - sample * incVal / 100) + cur + '만 내요.';
        else if (L8.incentiveType === 'bonus') incText = '기한 안에 내면 보너스 ' + fmt(incVal) + cur + '을 받아요.';
        else incText = '기한 안에 내면 칭찬 포인트 ' + fmt(incVal) + '개를 받아요.';

        var preview = $('l8-preview');
        if (preview) {
            preview.textContent = '예) 세금 ' + fmt(sample) + cur + '을 늦게 내면 가산세 ' + fmtDec(lateRate, 1) + '%(' + fmt(lateAdd) + cur + ')가 붙어 ' +
                fmt(sample + lateAdd) + cur + '을 내요. ' + incText;
        }

        var noteField = $('l8-nonpay-note-field');
        if (noteField) noteField.style.opacity = L8.nonpay === 'custom' ? '1' : '0.65';

        var clause = $('l8-clause');
        if (clause) clause.innerHTML = '<strong>세법전 (납부 규칙)</strong> — ' + esc(payClause(L8));
    }

    function updateLesson9() {
        var cur = state.country.currency || '심';
        var sum = function (arr) { return (arr || []).reduce(function (a, r) { return a + Math.max(0, num(r.amount)); }, 0); };
        var r = sum(state.lesson9.revenue), e = sum(state.lesson9.expense), bal = r - e;
        var set = function (id, text) { var el = $(id); if (el) el.textContent = text; };
        set('l9-rev-total', fmt(r) + cur);
        set('l9-exp-total', fmt(e) + cur);
        set('l9-rev-big', fmt(r) + cur);
        set('l9-exp-big', fmt(e) + cur);
        set('l9-balance', fmt(bal) + cur);
        var badge = $('l9-balance-badge');
        if (badge) badge.textContent = (r === 0 && e === 0) ? '기록 전' : (bal >= 0 ? '흑자' : '적자');
        var box = $('l9-balance') ? $('l9-balance').closest('.balance-card__item') : null;
        if (box) {
            box.classList.toggle('is-positive', !(r === 0 && e === 0) && bal >= 0);
            box.classList.toggle('is-negative', bal < 0);
        }
    }

    function updateLesson10() {
        var out = $('l10-best');
        if (!out) return;
        var v = state.lesson10.bestLesson;
        var l = LESSONS.filter(function (x) { return String(x.n) === String(v); })[0];
        out.textContent = l ? l.n + '차시 · ' + l.title : '아직 고르지 않았어요';
    }

    /* ---------------- 세법전 ---------------- */

    function hasReflection(R) {
        return ['feel', 'best', 'diff', 'next'].some(function (k) { return ((R && R[k]) || '').trim(); });
    }

    function renderLawbook() {
        var box = $('lawbook');
        if (!box) return;
        var c = state.country, cur = c.currency || '심';
        var L2 = state.lesson2, L3 = state.lesson3, L4 = state.lesson4, L5 = state.lesson5, L6 = state.lesson6,
            L7 = state.lesson7, L8 = state.lesson8, L9 = state.lesson9, L10 = state.lesson10;

        var today = new Date();
        var dateStr = today.getFullYear() + '년 ' + (today.getMonth() + 1) + '월 ' + today.getDate() + '일';
        var students = Math.max(0, num(c.students)), income = Math.max(0, num(c.income));
        var weeks = c.period === 'weekly' ? 4 : 1;
        var monthly = students * income * weeks;
        var periodLabel = c.period === 'weekly' ? '주급 (매주)' : '월급 (매월)';
        var cls = (c.className || '').trim();

        var deptRows = c.departments.filter(function (d) { return (d.name || '').trim() || (d.role || '').trim(); }).map(function (d) {
            return '<tr><td>' + esc((d.name || '').trim() || '—') + '</td><td>' + esc((d.role || '').trim() || '—') + '</td></tr>';
        }).join('') || '<tr><td colspan="2">부서를 아직 편성하지 않았어요.</td></tr>';

        var clauses = [];
        BILLS.forEach(function (b) {
            var st = L2.bills[b.id] || {};
            var res = billResolution(b, st);
            var reason = (st.reason || '').trim();
            clauses.push({
                title: '제' + BILL_IDX[b.id] + '조 (' + b.name + ')',
                tag: res.verdict, tagCls: res.tagCls,
                body: res.body + (reason ? ' (이유: ' + reason + ')' : '')
            });
        });
        var first = L2.first || {};
        if ((first.name || '').trim()) {
            var fparts = [first.amount, first.how, first.when].map(function (x) { return (x || '').trim(); }).filter(Boolean).join(' · ');
            clauses.push({ title: '제6조 (우리 반 첫 세금 · ' + first.name.trim() + ')', tag: '세심회의', tagCls: '', body: fparts || '내용 미정' });
        } else {
            clauses.push({ title: '제6조 (우리 반 첫 세금)', tag: '심의 전', tagCls: '', body: '세심회의에서 정한 첫 세금을 2차시에 적어 주세요.' });
        }

        var incomeBody = L3.ourChoice === 'flat'
            ? '우리 반의 소득세는 정액세로 걷는다. 소득이 많든 적든 모두 같은 금액을 낸다.'
            : '우리 반의 소득세는 비례세로 걷는다. 번 소득의 ' + fmtDec(num(L3.ourRate), 1) + '%를 낸다.';
        clauses.push({ title: '제7조 (우리 반 소득세)', tag: '세법 정하기', tagCls: '', body: incomeBody });

        var clauseNo = 8;
        (L3.extraTaxes || []).forEach(function (t) {
            if (!((t.name || '').trim())) return;
            var bits = [];
            if ((t.how || '').trim()) bits.push(t.how.trim());
            if ((t.amount || '').trim()) bits.push('액수: ' + t.amount.trim());
            if ((t.reason || '').trim()) bits.push('이유: ' + t.reason.trim());
            clauses.push({ title: '제' + clauseNo + '조 (' + t.name.trim() + ')', tag: '추가 세금', tagCls: '', body: bits.join(' · ') || '내용 미정' });
            clauseNo++;
        });

        clauses.push({ title: '제' + clauseNo + '조 (소비세)', tag: '소비세', tagCls: '', body: consumptionClause(L5) });
        clauseNo++;

        var P = L5.proposal || {};
        if ((P.issue || '').trim() || (P.proposal || '').trim() || (P.how || '').trim()) {
            var pbits = [];
            if ((P.related || '').trim()) pbits.push('관련 부서: ' + P.related.trim());
            if ((P.issue || '').trim()) pbits.push('교정이 필요한 상황: ' + P.issue.trim());
            if ((P.proposal || '').trim()) pbits.push('제안: ' + P.proposal.trim());
            if ((P.how || '').trim()) pbits.push('방법: ' + P.how.trim());
            if ((P.amount || '').trim()) pbits.push('액수: ' + P.amount.trim());
            clauses.push({ title: '제' + clauseNo + '조 (새로운 세금 제안 · 세심 신문고)', tag: '세금제안서', tagCls: '', body: pbits.join(' · ') });
            clauseNo++;
        }

        clauses.push({ title: '제' + clauseNo + '조 (법인세)', tag: '법인세', tagCls: '', body: corporateClause(L6) });
        clauseNo++;
        clauses.push({ title: '제' + clauseNo + '조 (취득세·재산세)', tag: '취득세·재산세', tagCls: '', body: propertyClause(L7) });
        clauseNo++;
        clauses.push({ title: '제' + clauseNo + '조 (성실 납세와 납부 규칙)', tag: '성실 납세', tagCls: '', body: payClause(L8) });

        var clauseHtml = clauses.map(function (cl) {
            return '<p class="law-clause"><strong>' + esc(cl.title) + '</strong> <span class="tag ' + cl.tagCls + '">' + esc(cl.tag) + '</span> ' + esc(cl.body) + '</p>';
        }).join('');

        var total4 = budgetTotal();
        var bItems = L4.items || [];
        var budgetSum = bItems.reduce(function (a, it) { return a + Math.max(0, num(it.pct)); }, 0);
        var budgetRows = bItems.map(function (it) {
            return '<tr><td>' + esc(it.label || '—') + '</td><td>' + esc(it.activity || '—') + '</td><td class="num">' + fmtDec(num(it.pct), 1) + '%</td><td class="num">' + fmt(total4 * num(it.pct) / 100) + esc(cur) + '</td></tr>';
        }).join('') || '<tr><td colspan="4">예산을 아직 나누지 않았어요.</td></tr>';

        var revArr = L9.revenue || [], expArr = L9.expense || [];
        var revRows = revArr.filter(function (r) { return (r.label || '').trim() || num(r.amount) > 0; }).map(function (r) {
            return '<tr><td>' + esc(r.label || '—') + '</td><td class="num">' + fmt(num(r.amount)) + esc(cur) + '</td></tr>';
        }).join('') || '<tr><td colspan="2">세입 내역이 없어요.</td></tr>';
        var expRows = expArr.filter(function (r) { return (r.label || '').trim() || num(r.amount) > 0; }).map(function (r) {
            return '<tr><td>' + esc(r.label || '—') + '</td><td>' + esc(r.activity || '—') + '</td><td class="num">' + fmt(num(r.amount)) + esc(cur) + '</td></tr>';
        }).join('') || '<tr><td colspan="3">세출 내역이 없어요.</td></tr>';
        var sumAmt = function (arr) { return (arr || []).reduce(function (a, r) { return a + Math.max(0, num(r.amount)); }, 0); };
        var revTotal = sumAmt(revArr), expTotal = sumAmt(expArr), bal = revTotal - expTotal;
        var balLabel = (revTotal === 0 && expTotal === 0) ? '아직 기록하지 않음' : (bal >= 0 ? '흑자 ' + fmt(bal) + cur : '적자 ' + fmt(-bal) + cur);

        var best = LESSONS.filter(function (x) { return String(x.n) === String(L10.bestLesson); })[0];
        var reflection = (L10.reflection || '').trim();
        var pledgeName = (L8.pledgeName || '').trim();
        var pledgeDate = (L8.pledgeDate || '').trim();
        var R = L9.reflect || {};

        box.innerHTML =
            '<header class="lawbook__cover">' +
                '<p class="lawbook__eyebrow">함께하는 세심교실 · 우리 반 세법전</p>' +
                '<h2>' + esc((c.name || '').trim() || '우리 반') + ' 세법전</h2>' +
                '<p class="lawbook__meta">' + (cls ? esc(cls) + ' · ' : '') + dateStr + ' · 화폐 단위 1 ' + esc(cur) + '</p>' +
            '</header>' +

            '<section class="law-section">' +
                '<h3>제1편 · 헌법 요약</h3>' +
                '<dl class="law-dl">' +
                    '<div><dt>나라 이름</dt><dd>' + esc((c.name || '').trim() || '세심나라') + '</dd></div>' +
                    '<div><dt>화폐 단위</dt><dd>1 ' + esc(cur) + '</dd></div>' +
                    '<div><dt>학생 수</dt><dd>' + fmt(students) + '명</dd></div>' +
                    '<div><dt>기본 소득</dt><dd>' + periodLabel + ' ' + fmt(income) + esc(cur) + ' (한 달 기준 ' + fmt(monthly) + esc(cur) + ')</dd></div>' +
                '</dl>' +
                '<p class="law-quote"><strong>조세법률주의</strong> — 세금은 국민의 뜻에 따라 법으로 정한다.<br>대한민국 헌법 제38조 “모든 국민은 법률이 정하는 바에 의하여 납세의 의무를 진다.” · 제59조 “조세의 종목과 세율은 법률로 정한다.”</p>' +
                '<h4>우리 반 정부 부서와 역할</h4>' +
                '<table><thead><tr><th>부서</th><th>역할</th></tr></thead><tbody>' + deptRows + '</tbody></table>' +
            '</section>' +

            '<section class="law-section">' +
                '<h3>제2편 · 세법</h3>' + clauseHtml +
            '</section>' +

            '<section class="law-section">' +
                '<h3>제3편 · 예산 배분</h3>' +
                '<p class="law-clause"><strong>총 예상 지출 금액</strong> — ' + fmt(total4) + esc(cur) + ' (배분 합계 ' + fmtDec(budgetSum, 1) + '%)</p>' +
                '<table><thead><tr><th>부서 · 분야</th><th>계획 활동</th><th class="num">비율</th><th class="num">지출 금액</th></tr></thead><tbody>' + budgetRows + '</tbody></table>' +
                ((L4.fundingIdea || '').trim() ? '<p class="law-clause"><strong>예산을 마련할 세금 아이디어</strong> — ' + esc(L4.fundingIdea.trim()) + '</p>' : '') +
            '</section>' +

            '<section class="law-section">' +
                '<h3>제4편 · 한 해 결산</h3>' +
                '<h4>세입 (세금 종류별 총납부액)</h4>' +
                '<table><thead><tr><th>세금 종류</th><th class="num">총납부액</th></tr></thead><tbody>' + revRows +
                    '<tr><th>총납부액</th><td class="num"><strong>' + fmt(revTotal) + esc(cur) + '</strong></td></tr></tbody></table>' +
                '<h4>세출 (부서별 세출 금액)</h4>' +
                '<table><thead><tr><th>부서명</th><th>1년간 했던 활동</th><th class="num">세출 금액</th></tr></thead><tbody>' + expRows +
                    '<tr><th colspan="2">총 세출 금액</th><td class="num"><strong>' + fmt(expTotal) + esc(cur) + '</strong></td></tr></tbody></table>' +
                '<p class="law-clause"><strong>국고 잔액</strong> — ' + esc(balLabel) + '</p>' +
                ((L9.kingName || '').trim() ? '<p class="law-clause"><strong>우리 반 세금왕</strong> — ' + esc(L9.kingName.trim()) + ((L9.kingNote || '').trim() ? ' · “' + esc(L9.kingNote.trim()) + '”' : '') + '</p>' : '') +
                (hasReflection(R) ? '<h4>결산을 해 보면서</h4>' +
                    ((R.feel || '').trim() ? '<p class="law-clause"><strong>떠오른 생각</strong> — ' + esc(R.feel.trim()) + '</p>' : '') +
                    ((R.best || '').trim() ? '<p class="law-clause"><strong>가장 잘 쓴 활동</strong> — ' + esc(R.best.trim()) + '</p>' : '') +
                    ((R.diff || '').trim() ? '<p class="law-clause"><strong>예상과 달랐던 점</strong> — ' + esc(R.diff.trim()) + '</p>' : '') +
                    ((R.next || '').trim() ? '<p class="law-clause"><strong>내년에 보완할 점</strong> — ' + esc(R.next.trim()) + '</p>' : '') : '') +
            '</section>' +

            '<section class="law-section">' +
                '<h3>별지 · 굿바이 세심교실!</h3>' +
                '<p class="law-clause"><strong>가장 기억에 남는 차시</strong> — ' + (best ? best.n + '차시 · ' + esc(best.title) : '아직 고르지 않았다.') + '</p>' +
                (reflection ? '<p class="law-clause"><strong>세금에 대해 알게 된 점</strong> — ' + esc(reflection) + '</p>' : '') +
                '<div class="law-sign">' +
                    '<div>교사 확인</div>' +
                    '<div>학급 대표</div>' +
                    '<div>' + (pledgeName ? esc(pledgeName) : '성실 납세자') + '</div>' +
                '</div>' +
                '<div class="law-sign" style="margin-top:8px">' +
                    '<div>서약 날짜' + (pledgeDate ? ' · ' + esc(pledgeDate) : '') + '</div>' +
                    '<div>우리 반 세법전 게시 장소</div>' +
                    '<div>다온파파 허브 · 경제교실</div>' +
                '</div>' +
                '<p class="lawbook__foot">출처: 한국조세재정연구원(KIPF) 「함께하는 세심교실」 초등 활동지 및 조세교육포털(kipf.re.kr/sesim) · 수업 기록: 다온파파의 네이버 블로그(blog.naver.com/kithkyh?categoryNo=9)를 바탕으로 우리 반이 직접 작성한 세법전입니다. 활동지 원문은 수록하지 않았습니다.</p>' +
            '</section>';
    }

    /* ---------------- 전체 갱신 ---------------- */

    function updateDerived() {
        var cur = state.country.currency || '심';
        $$('.js-cur').forEach(function (n) { n.textContent = cur; });
        $$('[data-action="choice"]').forEach(function (b) {
            b.setAttribute('aria-pressed', String(getPath(state, b.dataset.path) === b.dataset.value));
        });
        updateCountry();
        updateLesson2();
        updateLesson3();
        updateLesson4();
        updateLesson5();
        updateLesson6();
        updateLesson7();
        updateLesson8();
        updateLesson9();
        updateLesson10();
        updateProgress();
        renderLawbook();
        syncInputs();
        scheduleSave();
    }

    function renderAll() {
        renderDepartments();
        renderOpinions();
        renderBills();
        renderFacilities();
        renderExtraTaxes();
        renderBudgetItems();
        renderLedgers();
        renderQuizzes();
        renderProgress();
        updateDerived();
    }

    /* ---------------- 탭 ---------------- */

    function showTab(id, opts) {
        if (TAB_IDS.indexOf(id) === -1) id = 'step-0';
        currentTab = id;
        $$('.step-tab').forEach(function (b) {
            var on = b.dataset.tab === id;
            b.setAttribute('aria-selected', String(on));
            b.tabIndex = on ? 0 : -1;
        });
        $$('.panel').forEach(function (p) { p.hidden = p.dataset.panel !== id; });
        if (!opts || opts.updateHash !== false) {
            try { history.replaceState(null, '', '#' + id); } catch (e) { /* ignore */ }
        }
        var bar = $('step-tabs');
        var activeBtn = document.querySelector('.step-tab[data-tab="' + id + '"]');
        if (bar && activeBtn) {
            try {
                bar.scrollTo({ left: Math.max(0, activeBtn.offsetLeft - bar.clientWidth / 2 + activeBtn.offsetWidth / 2), behavior: 'smooth' });
            } catch (e) { /* ignore */ }
        }
        if (!opts || !opts.keepScroll) {
            try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { /* ignore */ }
        }
    }

    function tabFromHash() {
        var h = (location.hash || '').replace(/^#/, '');
        return TAB_IDS.indexOf(h) !== -1 ? h : null;
    }

    /* ---------------- 입력 이벤트 ---------------- */

    function onFieldEvent(ev) {
        var t = ev.target;
        if (!t || !t.dataset) return;

        if (t.dataset.bind !== undefined && t.matches && t.matches('input, select, textarea')) {
            var val;
            if (t.type === 'checkbox') val = t.checked;
            else if (t.dataset.type === 'number') val = num(t.value);
            else val = t.value;
            setPath(state, t.dataset.bind, val);
            if (t.dataset.bind === 'country.currency') renderBills();
            updateDerived();
            return;
        }

        if (t.dataset.dyn !== undefined && t.matches && t.matches('input, select, textarea')) {
            var dval = t.dataset.type === 'number' ? num(t.value) : t.value;
            setPath(state, t.dataset.dyn, dval);
            updateDerived();
            return;
        }

        if (t.dataset && t.dataset.progress !== undefined) {
            var n = t.dataset.progress;
            state.progress[n] = t.checked;
            var row = t.closest('.prog-row');
            if (row) row.classList.toggle('is-done', t.checked);
            updateProgress();
            scheduleSave();
        }
    }

    /* ---------------- 버튼 동작 ---------------- */

    function focusLast(selector) {
        var list = $$(selector);
        var last = list[list.length - 1];
        if (last && last.focus) { try { last.focus(); } catch (e) { /* ignore */ } }
    }

    function normalizeBudget() {
        var items = state.lesson4.items;
        if (!items.length) return;
        var vals = items.map(function (it) { return Math.max(0, num(it.pct)); });
        var sum = vals.reduce(function (a, b) { return a + b; }, 0);
        if (sum === 0) {
            var base = Math.floor(100 / items.length);
            items.forEach(function (it, i) { it.pct = base + (i === 0 ? 100 - base * items.length : 0); });
        } else {
            var acc = 0;
            items.forEach(function (it, i) {
                if (i === items.length - 1) { it.pct = Math.max(0, 100 - acc); return; }
                var v = Math.round(vals[i] / sum * 100);
                it.pct = v; acc += v;
            });
        }
        renderBudgetItems();
        updateDerived();
        toast('합계가 100%가 되도록 자동으로 맞췄어요.');
    }

    function fillRevenueExample() {
        var c = state.country, L3 = state.lesson3, L5 = state.lesson5, L6 = state.lesson6, L7 = state.lesson7;
        var students = Math.max(0, num(c.students)), income = Math.max(0, num(c.income));
        var weeks = c.period === 'weekly' ? 4 : 1;
        var monthlyIncome = students * income * weeks;
        var incomeTax = monthlyIncome * Math.max(0, num(L3.ourRate)) / 100;
        var consumption = monthlyIncome * 0.5 * Math.max(0, num(L5.rate)) / 100;
        var profit = Math.max(0, num(L6.revenue) - num(L6.materialCost) - num(L6.adminCost));
        var corpTax = profit * Math.max(0, num(L6.rate)) / 100;
        var price7 = Math.max(0, num(L7.price));
        var prop = price7 * Math.max(0, num(L7.propRate)) / 100 * (L7.propPeriod === 'monthly' ? 12 : 1);
        var acq = price7 * Math.max(0, num(L7.acqRate)) / 100;
        var labels = ['소득세', '소비세', '법인세', '취득세·재산세', '기타'];
        var amounts = [Math.round(incomeTax), Math.round(consumption), Math.round(corpTax), Math.round(prop + acq), 0];
        state.lesson9.revenue = labels.map(function (label, i) { return { label: label, amount: amounts[i] }; });
        renderLedgers();
        updateDerived();
        toast('설정값으로 세입 예시를 채웠어요. (한 달 기준 어림값)');
    }

    function fillExpenseFromBudget() {
        var total = budgetTotal();
        state.lesson9.expense = (state.lesson4.items || []).map(function (it) {
            return {
                label: it.label || '',
                activity: it.activity || '',
                amount: Math.round(total * Math.max(0, num(it.pct)) / 100)
            };
        });
        renderLedgers();
        updateDerived();
        toast('4차시 예산 배분으로 세출을 채웠어요.');
    }

    function fillExtraExample() {
        var cur = state.country.currency || '심';
        if (!state.lesson3.extraTaxes.length) {
            state.lesson3.extraTaxes.push({ id: uid(), name: '', how: '', amount: '', reason: '' });
        }
        var t = state.lesson3.extraTaxes[0];
        t.name = '환경 보호세';
        t.how = '급식을 남기는 만큼 세금 내기';
        t.amount = '음식을 남긴 반찬의 개수마다 10' + cur;
        t.reason = '음식물 쓰레기를 처리하는 데 세금이 쓰임';
        renderExtraTaxes();
        updateDerived();
    }

    function printLaw() {
        showTab('step-10', { updateHash: false });
        setTimeout(function () { window.print(); }, 90);
    }

    function copyLaw() {
        var box = $('lawbook');
        if (!box) return;
        var text = box.innerText.replace(/\n{3,}/g, '\n\n').trim();
        var done = function () { toast('세법전 텍스트를 복사했어요.'); };
        var fail = function () { toast('복사하지 못했어요. 세법전을 길게 눌러 복사해 주세요.'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done, fail); });
        } else {
            fallbackCopy(text, done, fail);
        }
    }

    function fallbackCopy(text, done, fail) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { fail(); }
        ta.remove();
    }

    function resetAll() {
        if (!window.confirm('이 브라우저에 저장된 세심교실 구성 내용을 모두 지우고 처음 상태로 되돌릴까요? (되돌릴 수 없어요)')) return;
        state = defaultState();
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
        renderAll();
        showTab('step-0');
        toast('처음 상태로 되돌렸어요.');
    }

    function exportJson() {
        var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var d = new Date();
        var name = 'sesim-class-' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '.json';
        var a = document.createElement('a');
        a.href = url; a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        toast('JSON 파일로 내보냈어요.');
    }

    function importFile(file) {
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
            try {
                var parsed = JSON.parse(String(reader.result));
                if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('bad');
                state = mergeDeep(defaultState(), parsed);
                saveNow();
                renderAll();
                toast('불러왔어요! 내용을 확인해 보세요.');
            } catch (e) {
                toast('불러오지 못했어요. 이 앱에서 내보낸 JSON 파일인지 확인해 주세요.');
            }
        };
        reader.onerror = function () { toast('파일을 읽지 못했어요.'); };
        reader.readAsText(file);
    }

    function onClick(ev) {
        var btn = ev.target.closest ? ev.target.closest('[data-action]') : null;
        if (!btn) return;
        var action = btn.dataset.action;

        if (action === 'goto') { showTab(btn.dataset.tab); return; }

        if (action === 'quick') { setPath(state, btn.dataset.path, btn.dataset.value); updateDerived(); return; }
        if (action === 'set-value') { setPath(state, btn.dataset.path, num(btn.dataset.value)); updateDerived(); return; }
        if (action === 'choice') { setPath(state, btn.dataset.path, btn.dataset.value); updateDerived(); return; }

        if (action === 'reset-l3') {
            state.lesson3.incomeA = 9500; state.lesson3.incomeB = 500; state.lesson3.flatTax = 500; state.lesson3.rate = 10;
            updateDerived(); return;
        }
        if (action === 'reset-l7') {
            state.lesson7.price = 5000; state.lesson7.acqRate = 3; state.lesson7.propRate = 1; state.lesson7.propPeriod = 'monthly';
            updateDerived(); return;
        }

        if (action === 'add-dept') {
            state.country.departments.push({ id: uid(), name: '', role: '' });
            renderDepartments(); updateDerived();
            focusLast('#dept-list [data-dyn$=".name"]');
            return;
        }
        if (action === 'remove-dept') {
            state.country.departments = state.country.departments.filter(function (d) { return d.id !== btn.dataset.id; });
            renderDepartments(); updateDerived(); return;
        }

        if (action === 'classify') {
            state.lesson1.classify[btn.dataset.id] = btn.dataset.value;
            renderFacilities(); updateDerived(); return;
        }
        if (action === 'check-facilities') { state.lesson1.showAnswer = true; renderFacilities(); scheduleSave(); return; }
        if (action === 'reset-facilities') { state.lesson1.classify = {}; state.lesson1.showAnswer = false; renderFacilities(); scheduleSave(); return; }

        if (action === 'vote') {
            var bid = btn.dataset.bill;
            if (state.lesson2.bills[bid]) state.lesson2.bills[bid].vote = btn.dataset.value;
            renderBills(); updateDerived(); return;
        }
        if (action === 'count') {
            var p = btn.dataset.path;
            var next = Math.max(0, num(getPath(state, p)) + num(btn.dataset.delta));
            setPath(state, p, next);
            updateDerived(); return;
        }
        if (action === 'vote-count') {
            var key = btn.dataset.key;
            if (key === 'equalityVotes' || key === 'equityVotes') {
                state.lesson3[key] = num(state.lesson3[key]) + 1;
                updateDerived();
            }
            return;
        }
        if (action === 'reset-votes') {
            state.lesson3.equalityVotes = 0; state.lesson3.equityVotes = 0;
            updateDerived(); toast('표를 초기화했어요.'); return;
        }

        if (action === 'add-extra') {
            state.lesson3.extraTaxes.push({ id: uid(), name: '', how: '', amount: '', reason: '' });
            renderExtraTaxes(); updateDerived();
            focusLast('#extra-list [data-dyn$=".name"]');
            return;
        }
        if (action === 'remove-extra') {
            var ei = parseInt(btn.dataset.index, 10);
            state.lesson3.extraTaxes.splice(ei, 1);
            renderExtraTaxes(); updateDerived(); return;
        }
        if (action === 'fill-extra-example') { fillExtraExample(); return; }

        if (action === 'normalize-budget') { normalizeBudget(); return; }
        if (action === 'add-budget') {
            state.lesson4.items.push({ id: uid(), label: '', activity: '', pct: 0 });
            renderBudgetItems(); updateDerived();
            focusLast('#budget-list [data-dyn$=".label"]');
            return;
        }
        if (action === 'remove-budget') {
            var bi = parseInt(btn.dataset.index, 10);
            state.lesson4.items.splice(bi, 1);
            renderBudgetItems(); updateDerived(); return;
        }
        if (action === 'fill-budget-total') {
            state.lesson4.total = Math.max(0, num(state.country.students)) * Math.max(0, num(state.country.income)) * (state.country.period === 'weekly' ? 4 : 1);
            updateDerived(); toast('한 달 기본 소득 총액을 예산으로 넣었어요.'); return;
        }

        if (action === 'eco-reveal') { state.lesson5.ecoQuiz[btn.dataset.id] = true; renderQuizzes(); scheduleSave(); return; }
        if (action === 'quiz-answer') {
            var quiz = btn.dataset.quiz, qid = btn.dataset.id, qval = btn.dataset.value;
            if (quiz === 'save') state.lesson8.quiz[qid] = qval;
            else if (quiz === 'tax') state.lesson9.taxQuiz[qid] = qval;
            renderQuizzes(); updateDerived(); return;
        }

        if (action === 'add-rev') {
            state.lesson9.revenue.push({ label: '', amount: 0 });
            renderLedgers(); updateDerived(); focusLast('#rev-list [data-dyn$=".label"]'); return;
        }
        if (action === 'remove-rev') { state.lesson9.revenue.splice(parseInt(btn.dataset.index, 10), 1); renderLedgers(); updateDerived(); return; }
        if (action === 'add-exp') {
            state.lesson9.expense.push({ label: '', activity: '', amount: 0 });
            renderLedgers(); updateDerived(); focusLast('#exp-list [data-dyn$=".label"]'); return;
        }
        if (action === 'remove-exp') { state.lesson9.expense.splice(parseInt(btn.dataset.index, 10), 1); renderLedgers(); updateDerived(); return; }
        if (action === 'fill-revenue-example') { fillRevenueExample(); return; }
        if (action === 'fill-expense-from-budget') { fillExpenseFromBudget(); return; }

        if (action === 'print-law') { printLaw(); return; }
        if (action === 'copy-law') { copyLaw(); return; }
        if (action === 'reset-all') { resetAll(); return; }
    }

    /* ---------------- 테마 ---------------- */

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;
        var btn = $('btn-theme');
        if (btn) {
            var dark = theme === 'dark';
            btn.textContent = dark ? '☀️' : '🌙';
            btn.setAttribute('aria-pressed', String(dark));
            btn.setAttribute('aria-label', dark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기');
        }
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1120' : '#f8fafc');
    }

    /* ---------------- 시작 ---------------- */

    function bindEvents() {
        $$('.step-tab').forEach(function (b) {
            b.addEventListener('click', function () { showTab(b.dataset.tab); });
        });

        document.addEventListener('input', onFieldEvent);
        document.addEventListener('change', onFieldEvent);
        document.addEventListener('click', onClick);

        window.addEventListener('hashchange', function () {
            var t = tabFromHash();
            if (t) showTab(t, { updateHash: false });
        });
        window.addEventListener('beforeprint', function () {
            if (currentTab !== 'step-10') showTab('step-10', { updateHash: false, keepScroll: true });
        });

        var themeBtn = $('btn-theme');
        if (themeBtn) {
            themeBtn.addEventListener('click', function () {
                var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                try { localStorage.setItem('hub-theme', next); } catch (e) { /* ignore */ }
            });
        }

        var exportBtn = $('btn-export');
        if (exportBtn) exportBtn.addEventListener('click', exportJson);
        var importBtn = $('btn-import');
        var importInput = $('import-file');
        if (importBtn && importInput) {
            importBtn.addEventListener('click', function () { importInput.click(); });
            importInput.addEventListener('change', function () {
                if (importInput.files && importInput.files[0]) importFile(importInput.files[0]);
                importInput.value = '';
            });
        }
        var printBtn = $('btn-print');
        if (printBtn) printBtn.addEventListener('click', printLaw);
    }

    function init() {
        state = loadState();
        applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
        bindEvents();
        renderAll();
        var t = tabFromHash();
        showTab(t || 'step-0', { updateHash: false, keepScroll: true });
        setSaveStatus(state.meta && state.meta.updatedAt ? '저장된 내용 불러옴' : '이 브라우저에 자동 저장');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
