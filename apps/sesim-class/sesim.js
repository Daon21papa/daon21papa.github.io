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
    var TOOL_IDS = ['timer', 'picker', 'score', 'vote', 'guide'];
    var TOOL_TITLES = { timer: '⏱️ 수업 타이머', picker: '🎲 랜덤 뽑기 · 순서 정하기', score: '🏆 모둠 점수판', vote: '🗳️ 실시간 투표', guide: '🧭 교사용 발문 · 유의점 가이드' };

    /* ---------------- 수업 운영 메타데이터 (허브와 같은 내용) ---------------- */

    var LESSON_META = [
        {
            n: 0, tags: ['도입'], minutes: 20,
            question: '우리 반 나라의 이름과 화폐, 기본 소득은 어떻게 정할까요?',
            missions: ['세심나라 이름·화폐 단위 정하기', '기본 소득과 지급 주기 정하기', '정부 부서와 역할 편성하기'],
            guide: {
                questions: [
                    '우리 반만의 나라를 세운다면 이름은 무엇으로 하고 싶나요? 그 까닭은요?',
                    '나라를 운영하려면 꼭 있어야 하는 일(부서)은 무엇일까요?',
                    '모두에게 똑같이 주는 기본 소득은 얼마면 좋을까요?'
                ],
                time: '도입 5분 · 나라 만들기 10분 · 부서 편성 5분 (20분)',
                tips: [
                    '화폐 단위는 1~2글자로 짧게(예: 심) 정하면 계산기와 세법전 문장이 읽기 쉬워요.',
                    '부서 이름은 실제 나라처럼(국세청·기획재정부 등) 정하되, 역할은 학생 눈높이 말로 적게 하세요.',
                    '여기서 정한 나라 이름·화폐 단위가 이후 모든 차시 문장에 자동으로 반영된다는 점을 알려 주세요.'
                ]
            }
        },
        {
            n: 1, tags: ['개념'], minutes: 40,
            question: '세금이 없다면 우리 마을에서 무엇을 할 수 없을까요?',
            missions: ['마을 속 공공 시설·민간 시설 분류하기', '공공 시설과 공공 서비스 경험 나누기', '〈세금 브이로그〉 장면 기획하기'],
            guide: {
                questions: [
                    '학교·도서관·소방서는 왜 돈을 내지 않아도 이용할 수 있을까요?',
                    '세금이 없다면 우리 마을에서 가장 먼저 사라질 것은 무엇일까요?',
                    '공공 시설과 민간 시설은 어떻게 구별할 수 있을까요?'
                ],
                time: '도입 5분 · 공공 시설 찾기 15분 · 경험 나누기 10분 · 브이로그 기획 10분 (40분)',
                tips: [
                    '‘무료’가 아니라 ‘이미 세금으로 낸 돈’이라는 점을 짚어 주세요.',
                    '정답 확인 전에 모둠별로 공공·민간이 갈리는 시설(예: 우체국, 문구점)을 먼저 토론하게 하면 좋아요.',
                    '브이로그 촬영이 어려우면 웹툰·포스터·카드뉴스로 바꿔도 됩니다.'
                ]
            }
        },
        {
            n: 2, tags: ['토의'], minutes: 45,
            question: '세금은 누가, 어떤 절차로 정해야 공평할까요?',
            missions: ['세심나라 5대 세법 읽고 수정 제안서 쓰기', '세심회의로 우리 반 첫 세금 정하기', '납부확인증에 확인 도장 받기'],
            guide: {
                questions: [
                    '통행세·화장실세처럼 이상한 세금은 왜 문제일까요?',
                    '세금은 누가, 어떤 절차로 정해야 할까요?',
                    '세심회의에서 우리가 꼭 고쳐야 할 세금은 무엇이라고 생각하나요?'
                ],
                time: '도입 5분 · 세법 읽기·수정 제안 15분 · 세심회의 투표 15분 · 납부확인증 10분 (45분)',
                tips: [
                    '조세법률주의(헌법 제38조·제59조)는 “세금은 법으로 정한다”는 한 문장으로 먼저 정리하세요.',
                    '의견 카운터는 손을 든 친구 수를 세는 용도로 쓰고, 과반수 기준을 먼저 정해 두면 회의가 빨라집니다.',
                    '수정 투표에서는 모둠별 수정안을 꼭 적게 하세요. 비워 두면 “수정하여 정한다”로만 남습니다.'
                ]
            }
        },
        {
            n: 3, tags: ['개념', '토의'], minutes: 50,
            question: '같은 금액(정액세)과 같은 비율(비례세), 어느 쪽이 더 공평할까요?',
            missions: ['정액세·비례세 계산표와 부담률 비교하기', '평등(똑같이) vs 형평(차이를 고려) 투표·토론', '우리 반 소득세 방식과 세율 정하기'],
            guide: {
                questions: [
                    '같은 금액(정액세)과 같은 비율(비례세), 어느 쪽이 더 공평할까요?',
                    'A와 B의 부담률이 달라지는 까닭은 무엇일까요?',
                    '우리 반의 소득세는 어떤 방식으로 정할까요?'
                ],
                time: '도입 5분 · 정액세·비례세 계산 15분 · 공평 토론 15분 · 세법 정하기 15분 (50분)',
                tips: [
                    '정액세 슬라이더를 올려 B의 부담률이 100%를 넘는 순간을 보여 주면 “세금이 너무 무거우면?”이라는 질문을 자연스럽게 이끌 수 있어요.',
                    '부담률(%)과 세금 액수(만 심)를 구분해서 말하게 하세요. A가 더 많이 내도 부담률은 같을 수 있어요.',
                    '평등(똑같이)과 형평(차이를 고려)은 활동지 그림의 두 장면을 가리키며 정리하세요.'
                ]
            }
        },
        {
            n: 4, tags: ['체험', '토의'], minutes: 45,
            question: '세금이 가장 먼저 쓰여야 할 곳은 어디인가요?',
            missions: ['세금 사용 놀이(카드게임·몸으로 말해요)', '부서별 계획 활동과 예산 비율 정하기', '예산안 발표하고 100% 맞추기'],
            guide: {
                questions: [
                    '세금이 가장 먼저 쓰여야 할 곳은 어디인가요?',
                    '예산을 100%로 나눌 때 양보할 수 있는 항목은 무엇인가요?',
                    '예산이 모자라면 어떤 세금을 더 걷을 수 있을까요?'
                ],
                time: '도입 5분 · 세금 사용 놀이 15분 · 부서별 예산안 15분 · 발표 10분 (45분)',
                tips: [
                    '합계가 100%가 되지 않으면 바로 자동 맞추기보다, 왜 남았는지(순위·필요성) 먼저 이야기하게 하세요.',
                    '‘기본값 넣기’는 한 달 기본 소득 총액을 계산해 줍니다.',
                    '예비비와 나눔·기부 항목을 0%로 두지 않게 권해 보세요.'
                ]
            }
        },
        {
            n: 5, tags: ['개념', '체험'], minutes: 45,
            question: '물건을 살 때 우리는 언제 세금을 함께 내고 있을까요?',
            missions: ['영수증 속 세금 찾아보기', '소비세율 정하고 물건값·세금 계산하기', '환경세 이름 맞히고 새 세금 제안서 쓰기'],
            guide: {
                questions: [
                    '물건값을 낼 때 우리는 언제 세금을 함께 내고 있을까요?',
                    '세금으로 사람들의 행동을 바꿀 수 있을까요?',
                    '우리 반에 꼭 필요한 새로운 세금은 무엇일까요?'
                ],
                time: '도입 5분 · 영수증 속 세금 10분 · 소비세 계산 10분 · 환경세·세금제안서 20분 (45분)',
                tips: [
                    '부가가치세는 영수증에 따로 적혀 있지 않아도 가격에 ‘포함’되어 있다는 점이 핵심이에요.',
                    '입도세·숙박세·항공환경세는 “왜 그 행동을 줄이려 할까?”를 먼저 묻고 정답을 확인하게 하세요.',
                    '세금제안서는 교정이 필요한 상황 → 세금 이름 → 방법 → 액수 순서로 쓰게 하세요.'
                ]
            }
        },
        {
            n: 6, tags: ['개념', '체험'], minutes: 40,
            question: '회사는 번 돈 전부에 대해 세금을 낼까요?',
            missions: ['사업보고서로 매출·비용·이익 정리하기', '법인세율을 정하고 법인세·순이익 계산하기', '세제 혜택을 줄 기업 토의하기'],
            guide: {
                questions: [
                    '회사는 번 돈 전부에 대해 세금을 낼까요?',
                    '이익이 나지 않으면 법인세는 얼마일까요?',
                    '여러분이라면 어떤 기업에 세제 혜택을 주고 싶나요?'
                ],
                time: '도입 5분 · 사업보고서·법인세 계산 20분 · 법인세율 회의 10분 · 세제 혜택 토의 5분 (40분)',
                tips: [
                    '‘매출 ≠ 이익’을 강조하세요. 매출이 커도 비용이 더 크면 법인세는 0이에요.',
                    '법인세율 슬라이더를 0→30%로 움직이며 세금과 순이익이 어떻게 바뀌는지 표로 함께 보게 하세요.',
                    '세제 혜택은 “착한 기업”을 만드는 도구라는 관점으로 정리하세요.'
                ]
            }
        },
        {
            n: 7, tags: ['체험'], minutes: 45,
            question: '집을 살 때와 가질 때, 각각 어떤 세금을 낼까요?',
            missions: ['취득세·재산세 개념 정리하기', '세금왕 게임으로 재산 취득·보유 세금 체험하기', '우리 반 취득세율·재산세율·납부주기 정하기'],
            guide: {
                questions: [
                    '집을 살 때와 가질 때, 각각 어떤 세금을 낼까요?',
                    '5월 31일에 주택을 팔면 왜 그해 재산세를 내지 않을까요?',
                    '세금왕 게임에서 세금을 가장 많이 낸 사람이 이기는 까닭은 무엇일까요?'
                ],
                time: '도입 5분 · 취득세·재산세 개념 10분 · 세금왕 게임 20분 · 우리 반 세율 정하기 10분 (45분)',
                tips: [
                    '‘취득세는 살 때 한 번, 재산세는 가진 동안’을 표로 정리해 주세요.',
                    '세금왕 게임에서 세금을 많이 냈다는 것은 경제활동(재산 취득·보유)을 많이 했다는 뜻임을 짚어 주세요.',
                    '재산세 납부주기를 바꾸면 1년 재산세가 12배 달라지는 것을 직접 보여 주세요.'
                ]
            }
        },
        {
            n: 8, tags: ['토의', '평가'], minutes: 40,
            question: '절세와 탈세를 가르는 기준은 무엇일까요?',
            missions: ['절세·탈세 구분 퀴즈 풀기 (퀴즈쇼 모드)', '탈세로 생길 문제 표현하기 · 세금공무원 놀이', '성실납세 서약하기'],
            guide: {
                questions: [
                    '절세와 탈세를 가르는 기준은 무엇일까요?',
                    '세금을 내지 않으면 우리 생활에 어떤 문제가 생길까요?',
                    '성실 납세자로서 내가 실천할 수 있는 일은 무엇인가요?'
                ],
                time: '도입 5분 · 절세/탈세 퀴즈 15분 · 세금공무원 놀이 10분 · 성실납세 서약 10분 (40분)',
                tips: [
                    '퀴즈쇼 모드를 켜면 정답과 해설이 숨겨져, 손을 들어 고른 뒤 ‘정답 공개’로 함께 확인할 수 있어요.',
                    '현금영수증·가족카드는 합법적 절세, 매출 누락은 탈세라는 경계를 분명히 해 주세요.',
                    '서약서에는 실명 대신 반·모둠명을 적게 하세요.'
                ]
            }
        },
        {
            n: 9, tags: ['평가'], minutes: 40,
            question: '한 해 동안 걷은 세금과 쓴 세금을 비교하면 국고에는 무엇이 남을까요?',
            missions: ['세금이 더 걷힐까 퀴즈로 원인 찾기', '세입·세출 원장 정리하기', '국고 잔액 확인하고 결산 성찰 쓰기'],
            guide: {
                questions: [
                    '예상보다 세금이 덜 걷히는 이유는 무엇일까요?',
                    '세입과 세출이 같지 않을 때 국고에는 어떤 일이 생길까요?',
                    '올해 우리 반 세금은 잘 쓰였나요?'
                ],
                time: '도입 5분 · 세금이 더 걷힐까 퀴즈 10분 · 세입·세출 정리 15분 · 국고 잔액·성찰 10분 (40분)',
                tips: [
                    '‘설정값으로 예시 채우기’는 한 달 기준 어림값(소비세는 소득의 절반을 쓴다고 가정)이라는 점을 알려 주세요.',
                    '국고 잔액이 적자이면 다음 해 예산을 어떻게 고칠지 함께 물어보세요.',
                    '세금왕은 세금을 많이 낸 친구를 축하하며 ‘경제활동을 많이 했다’는 의미를 다시 짚어 주세요.'
                ]
            }
        },
        {
            n: 10, tags: ['평가'], minutes: 40,
            question: '세심교실에서 가장 기억에 남는 것은 무엇이고, 세금에 대해 무엇을 알게 되었나요?',
            missions: ['가장 기억에 남는 차시와 소감 나누기', '0~9차시 내용을 우리 반 세법전으로 정리하기', '세법전 인쇄·PDF 저장하고 서명하기'],
            guide: {
                questions: [
                    '세심교실에서 가장 기억에 남는 차시는 언제인가요?',
                    '세금에 대해 새로 알게 된 점은 무엇인가요?',
                    '우리 반 세법전에 꼭 남기고 싶은 조항은 무엇인가요?'
                ],
                time: '도입 5분 · 소감 나누기 10분 · 세법전 완성·인쇄 20분 · 정리 5분 (40분)',
                tips: [
                    '인쇄 전에 2·3·5·6·7·8차시에서 적은 내용이 세법전에 모두 들어갔는지 훑어보세요.',
                    '인쇄 창에서 ‘PDF로 저장’을 고르면 파일로 보관할 수 있어요.',
                    '세법전의 ‘교사 확인 · 학급 대표’ 서명란을 함께 채워 보세요.'
                ]
            }
        }
    ];

    var GUIDE_CHECK = {
        title: '진도 체크 · 수업 정리',
        questions: [
            '아직 완료하지 않은 차시는 무엇인가요?',
            '수업 후 보충이 필요한 차시는 있나요?'
        ],
        time: '수업 후 5분',
        tips: [
            '완료 표시는 이 브라우저에 자동 저장되고 경제교실 허브의 수업 운영 대시보드와도 함께 동기화돼요.',
            '공용 PC에서는 수업 후 JSON으로 내보내 백업하거나 ‘처음부터 다시’로 기록을 지워 주세요.'
        ]
    };

    function defaultGroups(n) {
        var out = [];
        for (var i = 0; i < n; i++) out.push({ id: 'g' + (i + 1), name: (i + 1) + '모둠', score: 0 });
        return out;
    }

    /* ---------------- 기본 상태 ---------------- */

    function defaultState() {
        var bills = {};
        BILL_KEYS.forEach(function (k) { bills[k] = { vote: '', reason: '', amend: '' }; });
        return {
            v: 2,
            meta: { updatedAt: '', app: 'sesim-class', exportedAt: '' },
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
                equalityVotes: 0, equityVotes: 0, voteLog: [], why: '', discussion: '',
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
            progress: {},
            workspace: {
                groups: 6,
                currencyName: '세심칩',
                timer: { minutes: 3, seconds: 0, sound: true },
                picker: { mode: 'student', noRepeat: true, drawn: [], history: [], last: '' },
                vote: {
                    question: '세심회의 · 우리 반 첫 세금은 무엇으로 정할까요?',
                    options: [
                        { id: 'v1', label: '소득세', count: 0 },
                        { id: 'v2', label: '소비세', count: 0 },
                        { id: 'v3', label: '교육세', count: 0 },
                        { id: 'v4', label: '통행세', count: 0 }
                    ],
                    log: []
                },
                groupsData: defaultGroups(6),
                quizShow: {
                    save: { on: false, revealed: false },
                    tax: { on: false, revealed: false }
                }
            }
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
    var suppressSave = false;

    function timeStr() {
        var d = new Date();
        return [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (x) { return String(x).padStart(2, '0'); }).join(':');
    }

    function setSaveStatus(text) { var n = $('save-status'); if (n) n.textContent = text; }

    function scheduleSave() {
        if (suppressSave) return;
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveNow, 250);
    }

    function showSaveWarn(msg) {
        var box = $('saveWarn');
        if (!box) return;
        if (!msg) { box.hidden = true; return; }
        var m = $('saveWarn-msg');
        if (m) m.textContent = msg;
        box.hidden = false;
    }

    function saveErrorMessage(e) {
        var isQuota = e && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e.code === 22 || e.code === 1014);
        return isQuota
            ? '저장 공간이 가득 찼어요. 상단의 JSON 내보내기로 백업한 뒤, 쓰지 않는 기록을 정리해 주세요.'
            : '브라우저가 저장을 막았어요(시크릿 모드·저장 설정 확인). 상단의 JSON 내보내기로 백업해 두세요.';
    }

    function saveNow() {
        try {
            state.meta.updatedAt = new Date().toISOString();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            setSaveStatus('저장됨 · ' + timeStr());
            showSaveWarn('');
            return true;
        } catch (e) {
            setSaveStatus('저장 실패 · JSON 백업 필요');
            showSaveWarn(saveErrorMessage(e));
            return false;
        }
    }

    function toast(msg, ms) {
        var n = $('toast');
        if (!n) return;
        n.textContent = msg;
        n.classList.add('is-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { n.classList.remove('is-on'); }, ms || 2800);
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

    function groupLabel(g, i) {
        var nm = g && typeof g.name === 'string' ? g.name.trim() : '';
        return nm || ((i + 1) + '모둠');
    }

    function quizAwardHtml(quizKey) {
        var opts = (state.workspace.groupsData || []).map(function (g, i) {
            return '<option value="' + esc(g.id) + '">' + esc(groupLabel(g, i)) + '</option>';
        }).join('');
        if (!opts) return '';
        return '<div class="quiz-award">' +
            '<span class="quiz-award__label">🏆 모둠 점수 주기</span>' +
            '<select class="quiz-award__select" aria-label="점수를 줄 모둠">' + opts + '</select>' +
            '<button type="button" class="btn-sm" data-action="quiz-award" data-quiz="' + quizKey + '">+1점</button>' +
            '</div>';
    }

    function quizHiddenMode(quizKey) {
        var qs = state.workspace.quizShow && state.workspace.quizShow[quizKey];
        return !!(qs && qs.on && !qs.revealed);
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
            var hideSave = quizHiddenMode('save');
            save.innerHTML = SAVE_QUIZ.map(function (item, idx) {
                var ans = (state.lesson8.quiz || {})[item.id] || '';
                var isRight = ans === item.answer;
                var cls = ans && !hideSave ? (isRight ? ' is-right' : ' is-wrong') : '';
                var fb = ans && !hideSave ? '<p class="quiz-feedback">' + (isRight ? '⭕ 맞아요! ' : '❌ 다시 생각해 보세요. ') + esc(item.why) + '</p>' + (isRight ? quizAwardHtml('save') : '') : '';
                return '<div class="quiz-item' + cls + '" data-quiz-item="save-' + item.id + '">' +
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
            var hideTax = quizHiddenMode('tax');
            tax.innerHTML = TAX_QUIZ.map(function (item, idx) {
                var ans = (state.lesson9.taxQuiz || {})[item.id] || '';
                var isRight = ans === item.answer;
                var cls = ans && !hideTax ? (isRight ? ' is-right' : ' is-wrong') : '';
                var fb = ans && !hideTax ? '<p class="quiz-feedback">' + (isRight ? '⭕ 맞아요! ' : '❌ 다시 생각해 보세요. ') + esc(item.why) + '</p>' + (isRight ? quizAwardHtml('tax') : '') : '';
                return '<div class="quiz-item' + cls + '" data-quiz-item="tax-' + item.id + '">' +
                    '<p class="quiz-item__q"><span class="quiz-no">문제 ' + (idx + 1) + '</span>' + esc(item.q) + '</p>' +
                    '<div class="quiz-item__choices">' +
                        '<button type="button" class="quiz-choice" data-action="quiz-answer" data-quiz="tax" data-id="' + item.id + '" data-value="more" aria-pressed="' + (ans === 'more') + '">예상보다 더 많이 걷혔다</button>' +
                        '<button type="button" class="quiz-choice" data-action="quiz-answer" data-quiz="tax" data-id="' + item.id + '" data-value="less" aria-pressed="' + (ans === 'less') + '">예상보다 더 적게 걷혔다</button>' +
                    '</div>' + fb +
                    '</div>';
            }).join('');
        }
        updateQuizBars();
    }

    function updateQuizBars() {
        [
            { key: 'save', items: SAVE_QUIZ, answers: state.lesson8.quiz || {} },
            { key: 'tax', items: TAX_QUIZ, answers: state.lesson9.taxQuiz || {} }
        ].forEach(function (cfg) {
            var st = state.workspace.quizShow[cfg.key];
            var toggle = $('qs-' + cfg.key + '-toggle');
            var reveal = $('qs-' + cfg.key + '-reveal');
            var score = $('qs-' + cfg.key + '-score');
            if (toggle) {
                toggle.setAttribute('aria-pressed', String(!!st.on));
                toggle.textContent = st.on ? '🎬 퀴즈쇼 모드 켜짐' : '🎬 퀴즈쇼 모드';
            }
            if (reveal) {
                reveal.hidden = !st.on;
                reveal.setAttribute('aria-pressed', String(!!st.revealed));
                reveal.textContent = st.revealed ? '🙈 정답 다시 가리기' : '✅ 정답 공개';
            }
            if (score) {
                var answered = 0, correct = 0;
                cfg.items.forEach(function (item) {
                    var a = cfg.answers[item.id];
                    if (a) { answered++; if (a === item.answer) correct++; }
                });
                score.textContent = (st.on && !st.revealed)
                    ? ('푼 문제 ' + answered + ' / ' + cfg.items.length)
                    : ('맞힌 문제 ' + correct + ' / ' + cfg.items.length + ' · 푼 문제 ' + answered);
            }
        });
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

        renderL3Svg(fA, fB, pA, pB, cur);
        renderL3VoteTally();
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
        renderL4Donut(items, sum, total, cur);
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
        renderL5Svg(price, tax, total, cur, rate);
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

    /* ---------------- SVG 차트 ---------------- */

    var CHART_COLORS = ['#4f46e5', '#0d9488', '#f59e0b', '#e11d48', '#7c3aed', '#0891b2', '#65a30d', '#db2777', '#2563eb', '#ea580c'];

    function renderL3Svg(fA, fB, pA, pB, cur) {
        var box = $('l3-svg');
        if (!box) return;
        var bars = [
            { label: '정액세', sub: 'A 고소득', val: fA.burden, danger: fA.remain < 0, cls: 'fill-a' },
            { label: '정액세', sub: 'B 저소득', val: fB.burden, danger: fB.remain < 0, cls: 'fill-b' },
            { label: '비례세', sub: 'A 고소득', val: pA.burden, danger: false, cls: 'fill-a' },
            { label: '비례세', sub: 'B 저소득', val: pB.burden, danger: false, cls: 'fill-b' }
        ];
        var maxVal = 0;
        bars.forEach(function (b) { if (b.val !== null && isFinite(b.val)) maxVal = Math.max(maxVal, b.val); });
        var scale = Math.max(100, Math.ceil(maxVal / 50) * 50);
        var W = 560, H = 198, left = 40, top = 20, plotH = 126;
        var baseY = top + plotH;
        var plotW = W - left - 12;
        var slotW = plotW / bars.length;
        var barW = 54;
        var html = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="svg-chart__svg" aria-hidden="true" focusable="false">';
        for (var k = 0; k <= 4; k++) {
            var gv = scale * k / 4;
            var gy = baseY - (gv / scale) * plotH;
            html += '<line class="svg-grid" x1="' + left + '" y1="' + gy.toFixed(1) + '" x2="' + (W - 12) + '" y2="' + gy.toFixed(1) + '"/>';
            html += '<text class="svg-axis" x="' + (left - 6) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end">' + Math.round(gv) + '%</text>';
        }
        bars.forEach(function (b, i) {
            var val = (b.val === null || !isFinite(b.val)) ? 0 : Math.max(0, b.val);
            var shown = Math.min(val, scale);
            var h = (shown / scale) * plotH;
            var x = left + i * slotW + (slotW - barW) / 2;
            var y = baseY - h;
            html += '<rect class="svg-bar ' + b.cls + (b.danger ? ' is-danger' : '') + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW + '" height="' + Math.max(0, h).toFixed(1) + '" rx="6"><title>' + esc(b.label + ' ' + b.sub + ' 부담률') + '</title></rect>';
            var txt = b.val === null ? '—' : pctText(b.val);
            html += '<text class="svg-val" x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle">' + esc(txt) + '</text>';
            html += '<text class="svg-cat" x="' + (x + barW / 2).toFixed(1) + '" y="' + (baseY + 17) + '" text-anchor="middle">' + esc(b.label) + '</text>';
            html += '<text class="svg-sub" x="' + (x + barW / 2).toFixed(1) + '" y="' + (baseY + 32) + '" text-anchor="middle">' + esc(b.sub) + '</text>';
        });
        html += '</svg>';
        box.innerHTML = html;
        box.setAttribute('aria-label', '부담률 비교 막대그래프 · 정액세 A ' + (fA.burden === null ? '—' : pctText(fA.burden)) + ', B ' + (fB.burden === null ? '—' : pctText(fB.burden)) + ' · 비례세 A ' + (pA.burden === null ? '—' : pctText(pA.burden)) + ', B ' + (pB.burden === null ? '—' : pctText(pB.burden)));
    }

    function renderL3VoteTally() {
        var box = $('l3-vote-chart');
        if (!box) return;
        var L = state.lesson3;
        var eq = Math.max(0, num(L.equalityVotes)), eqx = Math.max(0, num(L.equityVotes));
        var total = eq + eqx;
        if (!total) {
            box.innerHTML = '<p class="hint vote-tally__empty">아직 표가 없어요. 왼쪽·오른쪽 그림 중 더 공평하다고 생각하는 쪽 버튼을 눌러 주세요.</p>';
            return;
        }
        var max = Math.max(eq, eqx);
        var tie = eq === eqx;
        var rows = [
            { label: '🟰 똑같이 (Equality)', n: eq, p: eq / total * 100, lead: eq === max, cls: 'fill-a' },
            { label: '🪜 차이를 고려 (Equity)', n: eqx, p: eqx / total * 100, lead: eqx === max, cls: 'fill-b' }
        ];
        var html = rows.map(function (r) {
            return '<div class="vote-tally__row' + (r.lead ? ' is-leader' : '') + '">' +
                '<span class="vote-tally__label">' + esc(r.label) + (r.lead ? ' <b class="vote-tally__badge">' + (tie ? '공동 1위' : '1위') + '</b>' : '') + '</span>' +
                '<div class="vote-tally__track"><div class="vote-tally__fill ' + r.cls + '" style="width:' + r.p.toFixed(1) + '%"></div></div>' +
                '<span class="vote-tally__val">' + fmt(r.n) + '표 · ' + pctText(r.p) + '</span>' +
                '</div>';
        }).join('');
        html += '<p class="vote-tally__total">합계 ' + fmt(total) + '표' + (tie ? ' · 지금은 두 쪽이 똑 같아요!' : '') + '</p>';
        box.innerHTML = html;
    }

    function renderL4Donut(items, sum, total, cur) {
        var box = $('l4-svg');
        if (!box) return;
        var active = [];
        (items || []).forEach(function (it, i) {
            var p = Math.max(0, num(it.pct));
            if (p > 0) active.push({ label: (it.label || '').trim() || ('항목 ' + (i + 1)), p: p, color: CHART_COLORS[i % CHART_COLORS.length] });
        });
        if (!active.length || sum <= 0) {
            box.innerHTML = '<p class="hint">비율을 정하면 예산 배분 도넛 차트가 그려져요.</p>';
            box.setAttribute('aria-label', '예산 배분 도넛 차트 (아직 비율이 없어요)');
            return;
        }
        var r = 52, cx = 74, cy = 74, C = 2 * Math.PI * r;
        var denom = Math.max(sum, 100);
        var offset = 0;
        var segs = active.map(function (a) {
            var len = a.p / denom * C;
            var seg = '<circle class="donut-seg" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + a.color + '" stroke-width="22" stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
            offset += len;
            return seg;
        }).join('');
        box.innerHTML = '<svg viewBox="0 0 148 148" class="svg-chart__svg svg-donut" aria-hidden="true" focusable="false">' +
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--surface-3)" stroke-width="22"/>' + segs +
            '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" class="svg-donut__value">' + esc(fmtDec(sum, 1) + '%') + '</text>' +
            '<text x="' + cx + '" y="' + (cy + 15) + '" text-anchor="middle" class="svg-donut__sub">' + esc(fmt(total * sum / 100) + cur) + '</text>' +
            '</svg>';
        box.setAttribute('aria-label', '예산 배분 도넛 차트 · ' + active.map(function (a) { return a.label + ' ' + fmtDec(a.p, 1) + '%'; }).join(', '));
    }

    function renderL5Svg(price, tax, total, cur) {
        var box = $('l5-svg');
        if (!box) return;
        var W = 560, rowH = 30, gap = 14, top = 6, left = 68, rightPad = 128, plotW = W - left - rightPad;
        var rows = [
            { label: '물건값', val: price, cls: 'fill-a' },
            { label: '소비세', val: tax, cls: 'fill-rose' }
        ];
        var H = top + rows.length * (rowH + gap) + 4;
        var html = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="svg-chart__svg" aria-hidden="true" focusable="false">';
        rows.forEach(function (r, i) {
            var y = top + i * (rowH + gap);
            var w = total > 0 ? Math.max(0, Math.min(1, r.val / total)) * plotW : 0;
            var pct = total > 0 ? r.val / total * 100 : 0;
            html += '<text class="svg-cat" x="0" y="' + (y + rowH / 2 + 5) + '">' + esc(r.label) + '</text>' +
                '<rect class="svg-track" x="' + left + '" y="' + y + '" width="' + plotW + '" height="' + rowH + '" rx="7"/>' +
                (w > 0 ? '<rect class="svg-bar ' + r.cls + '" x="' + left + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + rowH + '" rx="7"/>' : '') +
                '<text class="svg-val" x="' + (left + plotW + 8) + '" y="' + (y + rowH / 2 + 5) + '">' + esc(fmt(r.val) + cur + ' · ' + pctText(pct)) + '</text>';
        });
        html += '</svg>';
        box.innerHTML = html;
        var pp = total > 0 ? price / total * 100 : 0, tp = total > 0 ? tax / total * 100 : 0;
        box.setAttribute('aria-label', '물건값 ' + fmt(price) + cur + ' (' + pctText(pp) + '), 소비세 ' + fmt(tax) + cur + ' (' + pctText(tp) + ')');
    }

    /* ---------------- 수업 운영 워크스페이스 ---------------- */

    function normalizeGroups() {
        if (!state.workspace || typeof state.workspace !== 'object') state.workspace = defaultState().workspace;
        var w = state.workspace;
        var defW = defaultState().workspace;
        if (!w.timer || typeof w.timer !== 'object') w.timer = defW.timer;
        if (!w.picker || typeof w.picker !== 'object') w.picker = defW.picker;
        if (!w.vote || typeof w.vote !== 'object') w.vote = defW.vote;
        if (!w.quizShow || typeof w.quizShow !== 'object') w.quizShow = defW.quizShow;
        ['save', 'tax'].forEach(function (k) {
            if (!w.quizShow[k] || typeof w.quizShow[k] !== 'object') w.quizShow[k] = { on: false, revealed: false };
            w.quizShow[k].on = !!w.quizShow[k].on;
            w.quizShow[k].revealed = !!w.quizShow[k].revealed;
        });
        var n = Math.round(num(w.groups));
        if (!isFinite(n) || n < 1) n = 6;
        if (n > 12) n = 12;
        w.groups = n;
        var arr = Array.isArray(w.groupsData) ? w.groupsData : [];
        var out = [], used = {};
        for (var i = 0; i < n; i++) {
            var g = (arr[i] && typeof arr[i] === 'object') ? arr[i] : {};
            var id = (typeof g.id === 'string' && g.id && !used[g.id]) ? g.id : ('g' + (i + 1));
            while (used[id]) id = 'g' + (i + 1) + '_' + Math.floor(Math.random() * 1000);
            used[id] = true;
            var name = typeof g.name === 'string' ? g.name.slice(0, 16) : ((i + 1) + '모둠');
            var score = Math.round(num(g.score));
            out.push({ id: id, name: name, score: isFinite(score) ? score : 0 });
        }
        w.groupsData = out;
        if (typeof w.currencyName !== 'string') w.currencyName = '세심칩';
        w.currencyName = w.currencyName.slice(0, 12);
        var v = w.vote;
        if (typeof v.question !== 'string') v.question = '';
        v.question = v.question.slice(0, 80);
        if (!Array.isArray(v.options)) v.options = clone(defW.vote.options);
        v.options = v.options.filter(function (o) { return o && typeof o === 'object'; }).slice(0, 20).map(function (o, idx) {
            return {
                id: (typeof o.id === 'string' && o.id) ? o.id : ('v' + (idx + 1)),
                label: typeof o.label === 'string' ? o.label.slice(0, 30) : '',
                count: Math.max(0, Math.round(num(o.count)))
            };
        });
        if (!Array.isArray(v.log)) v.log = [];
        v.log = v.log.filter(function (e) { return e && typeof e === 'object' && typeof e.id === 'string' && typeof e.delta === 'number'; }).slice(-200);
        if (!Array.isArray(w.picker.drawn)) w.picker.drawn = [];
        if (!Array.isArray(w.picker.history)) w.picker.history = [];
        w.picker.drawn = w.picker.drawn.filter(function (x) { return typeof x === 'string' || typeof x === 'number'; }).map(String).slice(0, 100);
        w.picker.history = w.picker.history.filter(function (x) { return typeof x === 'string' || typeof x === 'number'; }).map(String).slice(0, 12);
        if (w.picker.mode !== 'group') w.picker.mode = 'student';
        w.picker.noRepeat = w.picker.noRepeat !== false;
        if (typeof w.picker.last !== 'string') w.picker.last = '';
        var tm = Math.round(num(w.timer.minutes)), ts = Math.round(num(w.timer.seconds));
        if (!isFinite(tm) || tm < 0) tm = 0;
        if (tm > 60) tm = 60;
        if (!isFinite(ts) || ts < 0) ts = 0;
        if (ts > 59) ts = 59;
        if (tm === 0 && ts === 0) { tm = 3; ts = 0; }
        w.timer.minutes = tm; w.timer.seconds = ts; w.timer.sound = w.timer.sound !== false;
    }

    function renderScoreboard() {
        var wrap = $('group-scoreboard');
        if (!wrap) return;
        var groups = state.workspace.groupsData || [];
        var maxScore = 0;
        groups.forEach(function (g) { if (num(g.score) > maxScore) maxScore = num(g.score); });
        wrap.innerHTML = groups.map(function (g, i) {
            var leader = maxScore > 0 && num(g.score) === maxScore;
            var label = groupLabel(g, i);
            return '<div class="score-row' + (leader ? ' is-leader' : '') + '" data-score-row="' + i + '">' +
                '<span class="score-row__crown" aria-hidden="true">' + (leader ? '👑' : '') + '</span>' +
                '<input type="text" class="score-row__name" data-score-name="' + i + '" value="' + esc(g.name || '') + '" maxlength="16" placeholder="' + esc((i + 1) + '모둠') + '" aria-label="' + (i + 1) + '번째 모둠 이름">' +
                '<span class="score-row__score" data-score-val="' + i + '">' + fmt(num(g.score)) + '</span>' +
                '<div class="score-row__btns">' +
                    '<button type="button" class="score-btn score-btn--minus" data-action="score-delta" data-index="' + i + '" data-delta="-1" aria-label="' + esc(label) + ' 1점 빼기">−1</button>' +
                    '<button type="button" class="score-btn" data-action="score-delta" data-index="' + i + '" data-delta="1" aria-label="' + esc(label) + ' 1점 더하기">+1</button>' +
                    '<button type="button" class="score-btn" data-action="score-delta" data-index="' + i + '" data-delta="5" aria-label="' + esc(label) + ' 5점 더하기">+5</button>' +
                '</div>' +
                '</div>';
        }).join('');
        var gc = $('group-count');
        if (gc && document.activeElement !== gc) gc.value = state.workspace.groups;
        var sc = $('score-currency');
        if (sc) sc.textContent = '학급 화폐 이름: ' + (state.workspace.currencyName || '세심칩') + ' · 모둠 이름은 바로 고칠 수 있고, 점수는 이 브라우저에 자동 저장됩니다.';
        renderPresentScore();
    }

    function renderPresentScore() {
        var grid = $('present-score-grid');
        if (!grid) return;
        var groups = state.workspace.groupsData || [];
        var maxScore = 0;
        groups.forEach(function (g) { if (num(g.score) > maxScore) maxScore = num(g.score); });
        grid.innerHTML = groups.map(function (g, i) {
            var leader = maxScore > 0 && num(g.score) === maxScore;
            return '<div class="present-score-card' + (leader ? ' is-leader' : '') + '">' +
                '<span class="present-score-card__name">' + (leader ? '👑 ' : '') + esc(groupLabel(g, i)) + '</span>' +
                '<strong class="present-score-card__score">' + fmt(num(g.score)) + '</strong>' +
                '</div>';
        }).join('');
    }

    function setGroupCount(val) {
        var n = Math.round(num(val));
        if (!isFinite(n) || n < 1) n = 1;
        if (n > 12) n = 12;
        state.workspace.groups = n;
        normalizeGroups();
        state.workspace.picker.drawn = [];
        renderScoreboard();
        if (drawerTool === 'picker') renderPicker();
        if (presentOpen) renderPresentScore();
        scheduleSave();
    }

    /* ---------------- 랜덤 뽑기 ---------------- */

    var pickerRolling = false;

    function pickerCandidates() {
        if (state.workspace.picker.mode === 'group') {
            return (state.workspace.groupsData || []).map(function (g, i) { return groupLabel(g, i); });
        }
        var n = Math.max(1, Math.min(60, Math.round(num(state.country.students)) || 1));
        var arr = [];
        for (var i = 1; i <= n; i++) arr.push(i + '번');
        return arr;
    }

    function pickerPool() {
        var all = pickerCandidates();
        var pk = state.workspace.picker;
        if (!pk.noRepeat) return all.slice();
        var drawn = pk.drawn || [];
        return all.filter(function (c) { return drawn.indexOf(c) === -1; });
    }

    function renderPicker() {
        var pk = state.workspace.picker;
        $$('#ops-pane-picker [data-action="picker-mode"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === pk.mode)); });
        var nr = $('picker-norepeat');
        if (nr) nr.checked = !!pk.noRepeat;
        var all = pickerCandidates(), pool = pickerPool();
        var unit = pk.mode === 'group' ? '모둠' : '명';
        var poolEl = $('picker-pool');
        if (poolEl) {
            poolEl.textContent = pk.noRepeat
                ? ('전체 ' + all.length + unit + ' 중 ' + (all.length - pool.length) + unit + ' 뽑음 · 남은 후보 ' + pool.length + unit)
                : ('전체 ' + all.length + unit + ' · 중복 제외가 꺼져 있어 매번 모두가 후보예요.');
        }
        var drawBtn = $('picker-draw');
        if (drawBtn) drawBtn.disabled = pool.length === 0;
        var hist = $('picker-history');
        if (hist) {
            var h = pk.history || [];
            hist.innerHTML = h.length
                ? '<span class="picker-history__label">최근 뽑힘</span>' + h.map(function (x, i) { return '<span class="picker-chip' + (i === 0 ? ' is-latest' : '') + '">' + esc(x) + '</span>'; }).join('')
                : '<span class="picker-history__label">아직 뽑힌 사람·모둠이 없어요.</span>';
        }
        var res = $('picker-result');
        if (res && !pickerRolling) {
            res.classList.remove('is-rolling');
            if (pool.length === 0 && !pk.last) {
                res.textContent = '모두 뽑았어요! ‘다시 채우기’를 눌러 주세요.';
            } else if (pk.last) {
                res.textContent = pk.last;
                res.classList.add('is-on');
            } else {
                res.classList.remove('is-on');
                res.textContent = pk.mode === 'group' ? '🎲 뽑기를 눌러 모둠을 골라 보세요' : '🎲 뽑기를 눌러 번호를 골라 보세요';
            }
        }
    }

    function pickerDraw() {
        if (pickerRolling) return;
        var pk = state.workspace.picker;
        var pool = pickerPool();
        var res = $('picker-result');
        if (!pool.length) { toast('남은 후보가 없어요. ‘다시 채우기’를 눌러 주세요.'); return; }
        var finalPick = pool[Math.floor(Math.random() * pool.length)];
        var reduce = false;
        try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { /* ignore */ }
        var finish = function () {
            pickerRolling = false;
            if (pk.noRepeat && pk.drawn.indexOf(finalPick) === -1) pk.drawn.push(finalPick);
            pk.history = [finalPick].concat((pk.history || []).filter(function (x) { return x !== finalPick; })).slice(0, 12);
            pk.last = finalPick;
            if (res) { res.textContent = finalPick; res.classList.remove('is-rolling'); res.classList.add('is-on'); }
            var pane = $('ops-pane-picker');
            if (pane && !reduce) {
                pane.classList.add('is-flash');
                setTimeout(function () { pane.classList.remove('is-flash'); }, 420);
            }
            renderPicker();
            scheduleSave();
        };
        if (reduce) { finish(); return; }
        pickerRolling = true;
        if (res) { res.classList.remove('is-on'); res.classList.add('is-rolling'); }
        var ticks = 0;
        var id = setInterval(function () {
            ticks++;
            if (res) res.textContent = pool[Math.floor(Math.random() * pool.length)] || pool[0];
            if (ticks >= 9) { clearInterval(id); finish(); }
        }, 55);
    }

    function pickerRefill() {
        state.workspace.picker.drawn = [];
        renderPicker();
        scheduleSave();
        toast('뽑을 수 있는 사람·모둠을 다시 채웠어요.');
    }

    /* ---------------- 실시간 투표 ---------------- */

    function voteStats() {
        var v = state.workspace.vote;
        var opts = (v.options || []).map(function (o, i) {
            return { id: o.id, label: (o.label || '').trim() || ('후보 ' + (i + 1)), count: Math.max(0, num(o.count)) };
        });
        var total = opts.reduce(function (a, o) { return a + o.count; }, 0);
        var max = 0;
        opts.forEach(function (o) { if (o.count > max) max = o.count; });
        var leaders = max > 0 ? opts.filter(function (o) { return o.count === max; }) : [];
        opts.forEach(function (o) { o.pct = total > 0 ? o.count / total * 100 : 0; o.lead = max > 0 && o.count === max; });
        return { opts: opts, total: total, max: max, leaders: leaders };
    }

    function renderVote() {
        var v = state.workspace.vote;
        var q = $('vote-question');
        if (q && document.activeElement !== q) q.value = v.question || '';
        var list = $('vote-list');
        if (list) {
            list.innerHTML = v.options.map(function (o, i) {
                var label = (o.label || '').trim() || ('후보 ' + (i + 1));
                return '<div class="vote-row" data-vote-row="' + i + '">' +
                    '<input type="text" class="vote-row__label" data-vote-label="' + i + '" value="' + esc(o.label || '') + '" maxlength="30" placeholder="후보 ' + (i + 1) + '" aria-label="' + (i + 1) + '번째 후보 이름">' +
                    '<span class="vote-row__count" data-vote-count="' + i + '">' + fmt(num(o.count)) + '표</span>' +
                    '<div class="vote-row__btns">' +
                        '<button type="button" class="score-btn score-btn--minus" data-action="vote-tally" data-id="' + esc(o.id) + '" data-delta="-1" aria-label="' + esc(label) + ' 표 1 빼기">−1</button>' +
                        '<button type="button" class="score-btn" data-action="vote-tally" data-id="' + esc(o.id) + '" data-delta="1" aria-label="' + esc(label) + ' 표 1 더하기">+1</button>' +
                    '</div>' +
                    '<button type="button" class="icon-x" data-action="vote-remove" data-id="' + esc(o.id) + '" aria-label="' + esc(label) + ' 후보 삭제">✕</button>' +
                    '</div>';
            }).join('') || '<p class="hint">후보가 없어요. ‘+ 후보 추가’로 후보를 만들어 주세요.</p>';
        }
        renderVoteSummary();
    }

    function updateVoteCountsDom() {
        state.workspace.vote.options.forEach(function (o, i) {
            var el = document.querySelector('[data-vote-count="' + i + '"]');
            if (el) el.textContent = fmt(num(o.count)) + '표';
        });
    }

    function renderVoteSummary() {
        var sum = $('vote-summary');
        var svgBox = $('vote-svg');
        var st = voteStats();
        if (sum) {
            if (!st.total) sum.textContent = '아직 표가 없어요. 후보 옆 +1을 눌러 표를 세어 주세요.';
            else if (st.leaders.length === 1) sum.textContent = '🏆 1위 ' + st.leaders[0].label + ' · ' + fmt(st.leaders[0].count) + '표 (' + pctText(st.leaders[0].pct) + ') · 전체 ' + fmt(st.total) + '표';
            else sum.textContent = '공동 1위 ' + st.leaders.map(function (o) { return o.label; }).join(', ') + ' · ' + fmt(st.max) + '표 (' + pctText(st.leaders[0].pct) + ') · 전체 ' + fmt(st.total) + '표';
        }
        if (!svgBox) return;
        if (!st.opts.length) { svgBox.innerHTML = ''; svgBox.setAttribute('aria-label', '투표 결과 막대그래프 (후보 없음)'); return; }
        var maxCount = Math.max(1, st.max);
        var W = 380, rowH = 30, gap = 8, top = 6, left = 96, plotW = W - left - 62;
        var H = top + st.opts.length * (rowH + gap) + 2;
        var html = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="svg-chart__svg" aria-hidden="true" focusable="false">';
        st.opts.forEach(function (o, i) {
            var y = top + i * (rowH + gap);
            var w = o.count / maxCount * plotW;
            var label = o.label.length > 8 ? o.label.slice(0, 8) + '…' : o.label;
            html += '<text class="svg-cat" x="0" y="' + (y + rowH / 2 + 5) + '">' + esc(label) + '</text>' +
                '<rect class="svg-track" x="' + left + '" y="' + y + '" width="' + plotW + '" height="' + rowH + '" rx="7"/>' +
                (w > 0 ? '<rect class="svg-bar ' + (o.lead ? 'fill-win' : 'fill-a') + '" x="' + left + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + rowH + '" rx="7"/>' : '') +
                '<text class="svg-val" x="' + W + '" y="' + (y + rowH / 2 + 5) + '" text-anchor="end">' + esc(fmt(o.count) + '표 · ' + pctText(o.pct)) + '</text>';
        });
        html += '</svg>';
        svgBox.innerHTML = html;
        svgBox.setAttribute('aria-label', '투표 결과 막대그래프 · ' + st.opts.map(function (o) { return o.label + ' ' + fmt(o.count) + '표'; }).join(', '));
    }

    /* ---------------- 타이머 ---------------- */

    var timer = { running: false, remainMs: 0, totalMs: 0, endAt: 0, tickId: null };
    var audioCtx = null;

    function timerConfigMs() {
        var t = state.workspace.timer;
        return (Math.max(0, num(t.minutes)) * 60 + Math.max(0, num(t.seconds))) * 1000;
    }

    function fmtClock(ms) {
        var s = Math.max(0, Math.ceil(ms / 1000));
        var m = Math.floor(s / 60), r = s % 60;
        return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
    }

    function syncTimerInputs() {
        var t = state.workspace.timer;
        var mi = $('timer-min'), se = $('timer-sec');
        if (mi && document.activeElement !== mi) mi.value = t.minutes;
        if (se && document.activeElement !== se) se.value = t.seconds;
    }

    function ensureAudio() {
        try {
            var AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            if (!audioCtx) audioCtx = new AC();
            if (audioCtx.state === 'suspended') audioCtx.resume();
            return audioCtx;
        } catch (e) { return null; }
    }

    function beep() {
        if (!state.workspace.timer.sound) return;
        var ctx = ensureAudio();
        if (!ctx) return;
        try {
            var now = ctx.currentTime;
            [0, 0.22, 0.44].forEach(function (off) {
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.value = 880;
                gain.gain.setValueAtTime(0.0001, now + off);
                gain.gain.exponentialRampToValueAtTime(0.22, now + off + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.16);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + off);
                osc.stop(now + off + 0.18);
            });
        } catch (e) { /* 소리를 낼 수 없어도 타이머는 계속 동작 */ }
    }

    function updateTimerUI() {
        var txt = fmtClock(timer.remainMs);
        var t = state.workspace.timer;
        var percent = timer.totalMs > 0 ? Math.max(0, Math.min(100, (timer.totalMs - timer.remainMs) / timer.totalMs * 100)) : 0;
        var ending = timer.running && timer.remainMs <= 10000;
        ['timer-display', 'present-timer'].forEach(function (id) {
            var el = $(id);
            if (el) { el.textContent = txt; el.classList.toggle('is-ending', ending); }
        });
        ['timer-fill', 'present-timer-fill'].forEach(function (id) {
            var el = $(id);
            if (el) el.style.width = percent + '%';
        });
        var badge = $('ops-bar-timer');
        if (badge) {
            var active = timer.running || (timer.remainMs < timer.totalMs && timer.remainMs > 0);
            badge.hidden = !active;
            badge.textContent = (timer.running ? '⏱️ ' : '⏸ ') + txt;
        }
        var startLabel = timer.running ? '⏸ 일시정지' : ((timer.remainMs < timer.totalMs && timer.remainMs > 0) ? '▶ 계속' : '▶ 시작');
        ['timer-start', 'present-timer-toggle'].forEach(function (id) {
            var b = $(id);
            if (b) b.textContent = startLabel;
        });
        var soundBtn = $('timer-sound');
        if (soundBtn) {
            soundBtn.setAttribute('aria-pressed', String(!!t.sound));
            soundBtn.textContent = t.sound ? '🔔 소리 켜짐' : '🔕 소리 꺼짐';
        }
        $$('#ops-pane-timer [data-action="timer-preset"], #present [data-action="timer-preset"]').forEach(function (b) {
            b.setAttribute('aria-pressed', String(num(b.dataset.min) === num(t.minutes) && num(t.seconds) === 0));
        });
    }

    function timerReset(silent) {
        if (timer.tickId) { clearInterval(timer.tickId); timer.tickId = null; }
        timer.running = false;
        timer.totalMs = timerConfigMs();
        timer.remainMs = timer.totalMs;
        syncTimerInputs();
        updateTimerUI();
        if (!silent) toast('타이머를 처음 시간으로 되돌렸어요.');
    }

    function timerToggle() {
        if (timer.running) {
            timer.remainMs = Math.max(0, timer.endAt - Date.now());
            timer.running = false;
            if (timer.tickId) { clearInterval(timer.tickId); timer.tickId = null; }
            updateTimerUI();
            return;
        }
        if (timer.remainMs <= 0) { timer.totalMs = timerConfigMs(); timer.remainMs = timer.totalMs; }
        if (timer.remainMs <= 0) { toast('시간을 1초 이상으로 정해 주세요.'); return; }
        ensureAudio();
        timer.running = true;
        timer.endAt = Date.now() + timer.remainMs;
        if (timer.tickId) clearInterval(timer.tickId);
        timer.tickId = setInterval(timerTick, 200);
        updateTimerUI();
    }

    function timerTick() {
        var remain = Math.max(0, timer.endAt - Date.now());
        timer.remainMs = remain;
        if (remain <= 0) {
            timer.running = false;
            if (timer.tickId) { clearInterval(timer.tickId); timer.tickId = null; }
            updateTimerUI();
            beep();
            toast('⏰ 시간이 끝났어요!');
            return;
        }
        updateTimerUI();
    }

    function setTimerPreset(min) {
        var m = Math.max(0, Math.min(60, Math.round(num(min))));
        state.workspace.timer.minutes = m;
        state.workspace.timer.seconds = 0;
        timerReset(true);
        scheduleSave();
        toast('타이머를 ' + m + '분으로 맞췄어요.');
    }

    function setTimerFromInputs() {
        var mi = $('timer-min'), se = $('timer-sec');
        var m = Math.round(num(mi && mi.value)), s = Math.round(num(se && se.value));
        if (!isFinite(m) || m < 0) m = 0;
        if (m > 60) m = 60;
        if (!isFinite(s) || s < 0) s = 0;
        if (s > 59) s = 59;
        if (m === 0 && s === 0) {
            toast('시간을 1초 이상으로 정해 주세요.');
            return;
        }
        state.workspace.timer.minutes = m;
        state.workspace.timer.seconds = s;
        timerReset(true);
        scheduleSave();
    }

    function toggleTimerSound() {
        state.workspace.timer.sound = !state.workspace.timer.sound;
        if (state.workspace.timer.sound) ensureAudio();
        updateTimerUI();
        scheduleSave();
        toast(state.workspace.timer.sound ? '타이머 종료 알림음을 켰어요.' : '타이머 알림음을 껐어요.');
    }

    /* ---------------- 교사용 가이드 ---------------- */

    function guideForTab(tab) {
        if (tab === 'check') return GUIDE_CHECK;
        var n = parseInt(String(tab || '').replace('step-', ''), 10);
        var meta = LESSON_META.filter(function (m) { return m.n === n; })[0] || LESSON_META[0];
        var lesson = LESSONS.filter(function (l) { return l.n === meta.n; })[0];
        return { title: meta.n + '차시 · ' + (lesson ? lesson.title : ''), question: meta.question, guide: meta.guide };
    }

    function renderGuide() {
        var box = $('guide-body');
        if (!box) return;
        var g = guideForTab(currentTab);
        var body = g.guide ? g.guide : g;
        box.innerHTML =
            '<p class="guide-title">' + esc(g.title || '수업 정리') + '</p>' +
            (g.question ? '<p class="guide-question">핵심 질문 — ' + esc(g.question) + '</p>' : '') +
            '<details class="guide-details" open><summary>💬 핵심 발문</summary><ul>' + body.questions.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></details>' +
            '<details class="guide-details" open><summary>⏱️ 시간 배분</summary><p>' + esc(body.time) + '</p></details>' +
            '<details class="guide-details" open><summary>⚠️ 흔한 오개념 · 수업 팁</summary><ul>' + body.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></details>';
    }

    /* ---------------- 수업 운영 툴바 · 발표 모드 ---------------- */

    var drawerTool = '';
    var presentOpen = false;
    var presentLesson = 0;
    var presentView = 'lesson';
    var presentOpener = null;

    function openDrawer(tool) {
        if (TOOL_IDS.indexOf(tool) === -1 || presentOpen) return;
        drawerTool = tool;
        var drawer = $('ops-drawer');
        if (drawer) drawer.hidden = false;
        TOOL_IDS.forEach(function (id) { var p = $('ops-pane-' + id); if (p) p.hidden = id !== tool; });
        $$('#ops-bar [data-action="tool-open"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.tool === tool)); });
        var title = $('ops-drawer-title');
        if (title) title.textContent = TOOL_TITLES[tool] || '수업 운영 도구';
        if (tool === 'timer') { syncTimerInputs(); updateTimerUI(); }
        else if (tool === 'picker') renderPicker();
        else if (tool === 'score') renderScoreboard();
        else if (tool === 'vote') renderVote();
        else if (tool === 'guide') renderGuide();
    }

    function closeDrawer() {
        if (!drawerTool) return;
        drawerTool = '';
        var drawer = $('ops-drawer');
        if (drawer) drawer.hidden = true;
        $$('#ops-bar [data-action="tool-open"]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    }

    function parseHash() {
        var h = (location.hash || '').replace(/^#/, '');
        var res = { tab: null, tool: null };
        if (!h) return res;
        var parts = h.split('&');
        if (TAB_IDS.indexOf(parts[0]) !== -1) res.tab = parts[0];
        parts.forEach(function (p) {
            var m = /^tool=([a-z]+)$/.exec(p);
            if (m && TOOL_IDS.indexOf(m[1]) !== -1) res.tool = m[1];
        });
        return res;
    }

    function updatePresent() {
        if (!presentOpen) return;
        var meta = LESSON_META.filter(function (m) { return m.n === presentLesson; })[0] || LESSON_META[0];
        var lesson = LESSONS.filter(function (l) { return l.n === presentLesson; })[0];
        var chip = $('present-chip');
        if (chip) chip.textContent = meta.n + '차시 / 10';
        var title = $('present-title');
        if (title) title.textContent = lesson ? lesson.title : '';
        var q = $('present-question');
        if (q) q.textContent = meta.question;
        var list = $('present-missions');
        if (list) list.innerHTML = meta.missions.map(function (m, i) { return '<li><span>' + (i + 1) + '</span>' + esc(m) + '</li>'; }).join('');
        var lessonView = $('present-lesson'), scoreView = $('present-score');
        if (lessonView) lessonView.hidden = presentView !== 'lesson';
        if (scoreView) scoreView.hidden = presentView !== 'score';
        var vt = $('present-view-toggle');
        if (vt) {
            vt.setAttribute('aria-pressed', String(presentView === 'score'));
            vt.textContent = presentView === 'score' ? '📖 수업 화면 보기' : '🏆 모둠 점수판 보기';
        }
        var prev = document.querySelector('#present [data-action="present-prev"]');
        var next = document.querySelector('#present [data-action="present-next"]');
        if (prev) prev.disabled = presentLesson <= 0;
        if (next) next.disabled = presentLesson >= 10;
        renderPresentScore();
        updateTimerUI();
    }

    function openPresent(view) {
        presentOpener = document.activeElement;
        presentOpen = true;
        if (typeof view === 'string') presentView = view;
        var m = /^step-(\d+)$/.exec(currentTab);
        if (m) presentLesson = Math.max(0, Math.min(10, parseInt(m[1], 10)));
        closeDrawer();
        var overlay = $('present');
        if (!overlay) return;
        overlay.hidden = false;
        document.body.classList.add('present-on');
        ['main', '.app-bar', '.app-footer', '#ops-bar'].forEach(function (sel) {
            var el = document.querySelector(sel);
            if (el) el.setAttribute('inert', '');
        });
        var btn = $('btn-present');
        if (btn) btn.setAttribute('aria-pressed', 'true');
        updatePresent();
        try { overlay.focus({ preventScroll: true }); } catch (e) { try { overlay.focus(); } catch (e2) { /* ignore */ } }
    }

    function closePresent() {
        if (!presentOpen) return;
        presentOpen = false;
        var overlay = $('present');
        if (overlay) overlay.hidden = true;
        document.body.classList.remove('present-on');
        ['main', '.app-bar', '.app-footer', '#ops-bar'].forEach(function (sel) {
            var el = document.querySelector(sel);
            if (el) el.removeAttribute('inert');
        });
        var btn = $('btn-present');
        if (btn) btn.setAttribute('aria-pressed', 'false');
        if (presentOpener && presentOpener.focus) { try { presentOpener.focus(); } catch (e) { /* ignore */ } }
    }

    function setPresentLesson(n) {
        var next = Math.max(0, Math.min(10, n));
        if (next === presentLesson) return;
        presentLesson = next;
        showTab('step-' + next, { keepScroll: true });
        updatePresent();
    }

    function togglePresentView() {
        presentView = presentView === 'score' ? 'lesson' : 'score';
        updatePresent();
    }

    /* ---------------- 결과 정리 · CSV · 인쇄 요약 ---------------- */

    function csvCell(v) {
        var s = String(v == null ? '' : v);
        if (/^[=+\-@\t\r＝＋－＠]/.test(s)) s = "'" + s;
        if (/[",\r\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
        return s;
    }

    function sumAmount(arr) {
        return (arr || []).reduce(function (a, r) { return a + Math.max(0, num(r.amount)); }, 0);
    }

    function buildSummaryRows() {
        var c = state.country, w = state.workspace, cur = c.currency || '심';
        var rows = [['구분', '항목', '값']];
        var add = function (a, b, val) { rows.push([a, b, val == null ? '' : String(val)]); };
        add('기본', '반 이름', c.className || '');
        add('기본', '나라 이름', c.name || '');
        add('기본', '학생 수', c.students);
        add('기본', '모둠 수', w.groups);
        add('기본', '학급 화폐 이름', w.currencyName || '');
        add('기본', '화폐 단위', cur);
        var done = LESSONS.filter(function (l) { return state.progress[l.n]; }).length;
        add('진도', '완료 차시', done + ' / ' + LESSONS.length);
        LESSONS.forEach(function (l) { add('차시', l.n + '차시 ' + l.title, state.progress[l.n] ? '완료' : '미완료'); });
        (w.groupsData || []).forEach(function (g, i) { add('모둠 점수', groupLabel(g, i), num(g.score)); });
        var vs = voteStats();
        add('투표', '질문', w.vote.question || '');
        vs.opts.forEach(function (o) { add('투표', o.label, fmt(o.count) + '표 (' + pctText(o.pct) + ')'); });
        add('투표', '공평 토론 · 똑같이(Equality)', fmt(num(state.lesson3.equalityVotes)) + '표');
        add('투표', '공평 토론 · 차이를 고려(Equity)', fmt(num(state.lesson3.equityVotes)) + '표');
        var saveAnswered = 0, saveCorrect = 0;
        SAVE_QUIZ.forEach(function (it) { var a = (state.lesson8.quiz || {})[it.id]; if (a) { saveAnswered++; if (a === it.answer) saveCorrect++; } });
        add('퀴즈', '절세·탈세 맞힌 문제', saveCorrect + ' / ' + SAVE_QUIZ.length + ' (푼 문제 ' + saveAnswered + ')');
        var taxAnswered = 0, taxCorrect = 0;
        TAX_QUIZ.forEach(function (it) { var a = (state.lesson9.taxQuiz || {})[it.id]; if (a) { taxAnswered++; if (a === it.answer) taxCorrect++; } });
        add('퀴즈', '세금이 더 걷힐까 맞힌 문제', taxCorrect + ' / ' + TAX_QUIZ.length + ' (푼 문제 ' + taxAnswered + ')');
        var total4 = budgetTotal();
        add('예산', '총 예상 지출 금액', fmt(total4) + cur);
        (state.lesson4.items || []).forEach(function (it) { add('예산', (it.label || '항목'), fmtDec(num(it.pct), 1) + '% · ' + fmt(total4 * Math.max(0, num(it.pct)) / 100) + cur); });
        var rev = sumAmount(state.lesson9.revenue), exp = sumAmount(state.lesson9.expense);
        add('결산', '총 세입', fmt(rev) + cur);
        add('결산', '총 세출', fmt(exp) + cur);
        add('결산', '국고 잔액', fmt(rev - exp) + cur);
        return rows;
    }

    function downloadBlob(content, mime, filename) {
        var blob = new Blob([content], { type: mime });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    }

    function dateStamp() {
        var d = new Date();
        return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    }

    function exportCsv() {
        try {
            var rows = buildSummaryRows();
            var csv = '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n';
            downloadBlob(csv, 'text/csv;charset=utf-8', 'sesim-class-summary-' + dateStamp() + '.csv');
            toast('수업 요약 CSV를 내보냈어요.');
        } catch (e) {
            toast('CSV를 만들지 못했어요. 브라우저 다운로드 설정을 확인해 주세요.', 5000);
        }
    }

    function printSummary() {
        var box = $('print-summary');
        if (!box) return;
        var rows = buildSummaryRows();
        var groups = [];
        rows.slice(1).forEach(function (r) {
            var g = null;
            groups.forEach(function (x) { if (x.name === r[0]) g = x; });
            if (!g) { g = { name: r[0], rows: [] }; groups.push(g); }
            g.rows.push(r);
        });
        var d = new Date();
        var dateStr = d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
        box.innerHTML = '<header class="print-summary__head"><p class="print-summary__eyebrow">다온파파 허브 · 경제교실 · 함께하는 세심교실</p><h1>세심교실 수업 운영 요약</h1><p>' + esc(dateStr) + '</p></header>' +
            groups.map(function (g) {
                return '<section class="print-summary__sec"><h2>' + esc(g.name) + '</h2><table><thead><tr><th>항목</th><th>값</th></tr></thead><tbody>' +
                    g.rows.map(function (r) { return '<tr><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') +
                    '</tbody></table></section>';
            }).join('') +
            '<p class="print-summary__foot">출처: 한국조세재정연구원(KIPF) 「함께하는 세심교실」 초등 활동지 및 조세교육포털. 학생 실명 없이 번호·모둠명만 기록했습니다.</p>';
        document.body.classList.add('print-summary');
        setTimeout(function () { window.print(); }, 80);
    }

    /* ---------------- 백업 검증 ---------------- */

    var MAX_IMPORT_BYTES = 1024 * 1024;

    function typeCheck(value, template, path) {
        if (Array.isArray(template)) {
            if (!Array.isArray(value)) return '‘' + path + '’ 항목은 배열이어야 해요.';
            if (value.length > 500) return '‘' + path + '’ 항목이 너무 많아요.';
            var itemTpl = template.length ? template[0] : null;
            for (var i = 0; i < value.length; i++) {
                var it = value[i];
                if (itemTpl && typeof itemTpl === 'object') {
                    var e = typeCheck(it, itemTpl, path + '[' + i + ']');
                    if (e) return e;
                } else if (itemTpl === null) {
                    if (it !== null && typeof it === 'object') return '‘' + path + '’에는 간단한 값만 들어갈 수 있어요.';
                    if (typeof it === 'string' && it.length > 50000) return '‘' + path + '’ 값이 너무 길어요.';
                } else {
                    var e2 = typeCheck(it, itemTpl, path + '[' + i + ']');
                    if (e2) return e2;
                }
            }
            return '';
        }
        if (template && typeof template === 'object') {
            if (value === null || typeof value !== 'object' || Array.isArray(value)) return '‘' + path + '’ 항목은 객체여야 해요.';
            var vkeys = Object.keys(value);
            if (vkeys.length > 200) return '‘' + path + '’ 항목의 키가 너무 많아요.';
            for (var j = 0; j < vkeys.length; j++) {
                var vk = vkeys[j];
                if (Object.prototype.hasOwnProperty.call(template, vk)) {
                    var e3 = typeCheck(value[vk], template[vk], path + '.' + vk);
                    if (e3) return e3;
                } else {
                    var uv = value[vk];
                    if (uv !== null && typeof uv === 'object') return '‘' + path + '.' + vk + '’에 알 수 없는 형식이 들어 있어요.';
                    if (typeof uv === 'string' && uv.length > 50000) return '‘' + path + '.' + vk + '’ 값이 너무 길어요.';
                }
            }
            return '';
        }
        if (typeof template === 'string') {
            if (typeof value !== 'string') return '‘' + path + '’은(는) 문자열이어야 해요.';
            if (value.length > 50000) return '‘' + path + '’ 값이 너무 길어요.';
            return '';
        }
        if (typeof template === 'number') {
            if (typeof value !== 'number' || !isFinite(value)) return '‘' + path + '’은(는) 숫자여야 해요.';
            return '';
        }
        if (typeof template === 'boolean') {
            if (typeof value !== 'boolean') return '‘' + path + '’은(는) true/false 값이어야 해요.';
            return '';
        }
        return '';
    }

    function validateBackup(obj) {
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return '백업 파일의 최상위가 객체 형식이 아니에요.';
        var base = defaultState();
        var presentKeys = Object.keys(base).filter(function (k) { return Object.prototype.hasOwnProperty.call(obj, k); });
        if (!presentKeys.length) return '세심교실 백업 파일이 아닌 것 같아요. 알려진 항목이 없어요.';
        for (var i = 0; i < presentKeys.length; i++) {
            var k = presentKeys[i];
            var err = typeCheck(obj[k], base[k], k);
            if (err) return err;
        }
        return '';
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
        normalizeGroups();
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
        renderScoreboard();
        renderVote();
        renderPicker();
        renderGuide();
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
        renderGuide();
        if (presentOpen) updatePresent();
    }

    function tabFromHash() {
        return parseHash().tab;
    }

    /* ---------------- 입력 이벤트 ---------------- */

    function onFieldEvent(ev) {
        var t = ev.target;
        if (!t || !t.dataset) return;

        if (t.id === 'vote-question') { state.workspace.vote.question = t.value; scheduleSave(); return; }
        if (t.id === 'picker-norepeat') {
            if (ev.type === 'change') {
                state.workspace.picker.noRepeat = !!t.checked;
                state.workspace.picker.drawn = [];
                renderPicker();
                scheduleSave();
            }
            return;
        }
        if (t.id === 'group-count') {
            if (ev.type === 'change') setGroupCount(t.value);
            return;
        }
        if (t.id === 'timer-min' || t.id === 'timer-sec') {
            if (ev.type === 'change') setTimerFromInputs();
            return;
        }
        if (t.dataset.scoreName !== undefined) {
            if (ev.type === 'input') {
                var si = parseInt(t.dataset.scoreName, 10);
                if (state.workspace.groupsData[si]) state.workspace.groupsData[si].name = t.value.slice(0, 16);
                renderPresentScore();
                scheduleSave();
            }
            return;
        }
        if (t.dataset.voteLabel !== undefined) {
            if (ev.type === 'input') {
                var vi = parseInt(t.dataset.voteLabel, 10);
                if (state.workspace.vote.options[vi]) state.workspace.vote.options[vi].label = t.value.slice(0, 30);
                renderVoteSummary();
                scheduleSave();
            }
            return;
        }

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
        closePresent();
        closeDrawer();
        state = defaultState();
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
        try {
            var hubRaw = localStorage.getItem('daon-econ-hub-v1');
            if (hubRaw) {
                var hubObj = JSON.parse(hubRaw);
                if (hubObj && typeof hubObj === 'object' && !Array.isArray(hubObj)) {
                    hubObj.progress = {};
                    if (hubObj.profile && typeof hubObj.profile === 'object') {
                        hubObj.profile.className = '';
                        hubObj.profile.students = 24;
                        hubObj.profile.groups = 6;
                        hubObj.profile.currencyName = '세심칩';
                        hubObj.profile.unit = '심';
                    }
                    localStorage.setItem('daon-econ-hub-v1', JSON.stringify(hubObj));
                }
            }
        } catch (e) { /* ignore */ }
        showSaveWarn('');
        renderAll();
        timerReset(true);
        showTab('step-0');
        toast('처음 상태로 되돌렸어요.');
    }

    function exportJson() {
        state.meta.app = 'sesim-class';
        state.meta.exportedAt = new Date().toISOString();
        var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url; a.download = 'sesim-class-' + dateStamp() + '.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        toast('JSON 파일로 내보냈어요.');
    }

    function importFile(file) {
        if (!file) return;
        if (file.size > MAX_IMPORT_BYTES) {
            toast('파일이 너무 커요. 1MB 이하의 세심교실 JSON 백업만 불러올 수 있어요.', 6000);
            return;
        }
        var reader = new FileReader();
        reader.onload = function () {
            var parsed;
            try {
                parsed = JSON.parse(String(reader.result));
            } catch (e) {
                toast('불러오지 못했어요. JSON 파일 형식이 올바르지 않아요.', 6000);
                return;
            }
            var err = validateBackup(parsed);
            if (err) {
                toast('불러오지 못했어요. ' + err, 7000);
                return;
            }
            if (!window.confirm('불러오면 지금 이 브라우저에 저장된 세심교실 내용이 백업 파일로 덮어써져요. 계속할까요?')) return;
            state = mergeDeep(defaultState(), parsed);
            normalizeGroups();
            saveNow();
            renderAll();
            timerReset(true);
            showTab(currentTab, { updateHash: false, keepScroll: true });
            toast('불러왔어요! 내용을 확인해 보세요.');
        };
        reader.onerror = function () { toast('파일을 읽지 못했어요. 다른 파일로 다시 시도해 주세요.', 6000); };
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
                if (!Array.isArray(state.lesson3.voteLog)) state.lesson3.voteLog = [];
                state.lesson3.voteLog.push(key === 'equalityVotes' ? 'equality' : 'equity');
                if (state.lesson3.voteLog.length > 500) state.lesson3.voteLog.shift();
                updateDerived();
            }
            return;
        }
        if (action === 'undo-vote') {
            var vlog = Array.isArray(state.lesson3.voteLog) ? state.lesson3.voteLog : [];
            var lastVote = vlog.pop();
            if (!lastVote) { toast('되돌릴 표가 없어요.'); return; }
            if (lastVote === 'equality') state.lesson3.equalityVotes = Math.max(0, num(state.lesson3.equalityVotes) - 1);
            else state.lesson3.equityVotes = Math.max(0, num(state.lesson3.equityVotes) - 1);
            updateDerived();
            toast('방금 누른 표를 되돌렸어요.');
            return;
        }
        if (action === 'reset-votes') {
            if (num(state.lesson3.equalityVotes) + num(state.lesson3.equityVotes) > 0 && !window.confirm('공평 토론 투표를 모두 0으로 되돌릴까요?')) return;
            state.lesson3.equalityVotes = 0; state.lesson3.equityVotes = 0; state.lesson3.voteLog = [];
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
        if (action === 'quizshow-toggle') {
            var qk = btn.dataset.quiz;
            var qs = state.workspace.quizShow[qk];
            if (!qs) return;
            qs.on = !qs.on;
            qs.revealed = false;
            renderQuizzes();
            scheduleSave();
            toast(qs.on ? '퀴즈쇼 모드를 켰어요. 선택만 보이고 정답은 ‘정답 공개’로 확인해요.' : '퀴즈쇼 모드를 껐어요.');
            return;
        }
        if (action === 'quizshow-reveal') {
            var rk = btn.dataset.quiz;
            var rs = state.workspace.quizShow[rk];
            if (!rs || !rs.on) return;
            rs.revealed = !rs.revealed;
            renderQuizzes();
            scheduleSave();
            return;
        }
        if (action === 'quiz-retry-wrong') {
            var rq = btn.dataset.quiz;
            var store = rq === 'save' ? state.lesson8.quiz : state.lesson9.taxQuiz;
            var qitems = rq === 'save' ? SAVE_QUIZ : TAX_QUIZ;
            var removed = 0;
            qitems.forEach(function (it) {
                var a = store[it.id];
                if (a && a !== it.answer) { delete store[it.id]; removed++; }
            });
            if (!removed) { toast('틀린 문제가 없어요! 모두 맞혔어요.'); return; }
            if (state.workspace.quizShow[rq] && state.workspace.quizShow[rq].on) state.workspace.quizShow[rq].revealed = false;
            renderQuizzes();
            scheduleSave();
            toast('틀린 문제 ' + removed + '개를 다시 풀 수 있게 지웠어요.');
            return;
        }
        if (action === 'quiz-award') {
            var awWrap = btn.closest('.quiz-item');
            var awSel = awWrap ? awWrap.querySelector('select') : null;
            var awId = awSel ? awSel.value : '';
            var awGrp = null, awIdx = -1;
            (state.workspace.groupsData || []).forEach(function (g, gi) { if (g.id === awId) { awGrp = g; awIdx = gi; } });
            if (!awGrp) { toast('점수를 줄 모둠을 골라 주세요.'); return; }
            awGrp.score = num(awGrp.score) + 1;
            btn.disabled = true;
            btn.textContent = '✓ +1점 줬어요';
            renderScoreboard();
            scheduleSave();
            toast(groupLabel(awGrp, awIdx) + '에 +1점!');
            return;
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

        /* ---- 수업 운영 도구 ---- */
        if (action === 'tool-open') {
            var tool = btn.dataset.tool;
            if (drawerTool === tool) closeDrawer(); else openDrawer(tool);
            return;
        }
        if (action === 'tool-close') { closeDrawer(); return; }
        if (action === 'timer-preset') { setTimerPreset(btn.dataset.min); return; }
        if (action === 'timer-toggle') { timerToggle(); return; }
        if (action === 'timer-reset') { timerReset(false); return; }
        if (action === 'timer-sound') { toggleTimerSound(); return; }
        if (action === 'picker-mode') {
            var pmode = btn.dataset.mode === 'group' ? 'group' : 'student';
            if (state.workspace.picker.mode !== pmode) {
                state.workspace.picker.mode = pmode;
                state.workspace.picker.drawn = [];
                state.workspace.picker.last = '';
                renderPicker();
                scheduleSave();
            }
            return;
        }
        if (action === 'picker-draw') { pickerDraw(); return; }
        if (action === 'picker-refill') { pickerRefill(); return; }
        if (action === 'score-delta') {
            var sgi = parseInt(btn.dataset.index, 10);
            var sdelta = num(btn.dataset.delta);
            var sgrp = state.workspace.groupsData[sgi];
            if (!sgrp) return;
            sgrp.score = num(sgrp.score) + sdelta;
            renderScoreboard();
            scheduleSave();
            var againBtn = document.querySelector('[data-action="score-delta"][data-index="' + sgi + '"][data-delta="' + sdelta + '"]');
            if (againBtn && againBtn.focus) { try { againBtn.focus(); } catch (e) { /* ignore */ } }
            return;
        }
        if (action === 'score-reset') {
            if (!window.confirm('모둠 점수판의 모든 점수를 0으로 되돌릴까요? 모둠 이름은 그대로 남아요.')) return;
            (state.workspace.groupsData || []).forEach(function (g) { g.score = 0; });
            renderScoreboard();
            scheduleSave();
            toast('모둠 점수판을 초기화했어요.');
            return;
        }
        if (action === 'present-score') { openPresent('score'); return; }
        if (action === 'present-open') { openPresent('lesson'); return; }
        if (action === 'present-close') { closePresent(); return; }
        if (action === 'present-prev') { setPresentLesson(presentLesson - 1); return; }
        if (action === 'present-next') { setPresentLesson(presentLesson + 1); return; }
        if (action === 'present-view') { togglePresentView(); return; }
        if (action === 'vote-tally') {
            var vid = btn.dataset.id, vdelta = num(btn.dataset.delta);
            var vopt = null;
            state.workspace.vote.options.forEach(function (o) { if (o.id === vid) vopt = o; });
            if (!vopt) return;
            var before = num(vopt.count);
            var nextCount = Math.max(0, before + vdelta);
            if (nextCount !== before) {
                vopt.count = nextCount;
                state.workspace.vote.log.push({ id: vid, delta: nextCount - before });
                if (state.workspace.vote.log.length > 200) state.workspace.vote.log.shift();
                updateVoteCountsDom();
                renderVoteSummary();
                scheduleSave();
            }
            return;
        }
        if (action === 'vote-add') {
            if (state.workspace.vote.options.length >= 20) { toast('후보는 최대 20개까지 만들 수 있어요.'); return; }
            state.workspace.vote.options.push({ id: uid(), label: '', count: 0 });
            renderVote();
            focusLast('#vote-list [data-vote-label]');
            scheduleSave();
            return;
        }
        if (action === 'vote-remove') {
            var rid = btn.dataset.id;
            if (state.workspace.vote.options.length <= 2) { toast('후보는 2개 이상 남겨 주세요.'); return; }
            state.workspace.vote.options = state.workspace.vote.options.filter(function (o) { return o.id !== rid; });
            state.workspace.vote.log = state.workspace.vote.log.filter(function (e) { return e.id !== rid; });
            renderVote();
            scheduleSave();
            return;
        }
        if (action === 'vote-undo') {
            var und = state.workspace.vote.log.pop();
            if (!und) { toast('되돌릴 표가 없어요.'); return; }
            state.workspace.vote.options.forEach(function (o) { if (o.id === und.id) o.count = Math.max(0, num(o.count) - und.delta); });
            updateVoteCountsDom();
            renderVoteSummary();
            scheduleSave();
            toast('방금 누른 표를 되돌렸어요.');
            return;
        }
        if (action === 'vote-reset') {
            if (voteStats().total > 0 && !window.confirm('투표 결과를 모두 0으로 되돌릴까요? 질문과 후보 이름은 그대로 남아요.')) return;
            state.workspace.vote.options.forEach(function (o) { o.count = 0; });
            state.workspace.vote.log = [];
            updateVoteCountsDom();
            renderVoteSummary();
            scheduleSave();
            toast('투표 결과를 초기화했어요.');
            return;
        }
        if (action === 'l5-example') {
            state.lesson5.rate = 10;
            state.lesson5.price = 1000;
            updateDerived();
            toast('활동지 예시 값(물건값 1,000 · 소비세율 10%)을 넣었어요.');
            return;
        }
        if (action === 'export-csv') { exportCsv(); return; }
        if (action === 'print-summary') { printSummary(); return; }
        if (action === 'export-json') { exportJson(); return; }
        if (action === 'import-json') { var imp = $('import-file'); if (imp) imp.click(); return; }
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
            var hs = parseHash();
            if (hs.tab) showTab(hs.tab, { updateHash: false });
            if (hs.tool) openDrawer(hs.tool);
        });
        window.addEventListener('beforeprint', function () {
            if (document.body.classList.contains('print-summary')) return;
            if (currentTab !== 'step-10') showTab('step-10', { updateHash: false, keepScroll: true });
        });
        window.addEventListener('afterprint', function () {
            document.body.classList.remove('print-summary');
        });
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape') {
                if (presentOpen) { ev.preventDefault(); closePresent(); return; }
                if (drawerTool) { ev.preventDefault(); closeDrawer(); return; }
            }
            if (presentOpen) {
                var t = ev.target;
                if (t && t.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
                if (ev.key === 'ArrowRight') { ev.preventDefault(); setPresentLesson(presentLesson + 1); }
                else if (ev.key === 'ArrowLeft') { ev.preventDefault(); setPresentLesson(presentLesson - 1); }
            }
        });
        /* 다른 탭(경제교실 허브)에서 바뀐 진도·학급 프로필을 반영합니다. */
        window.addEventListener('storage', function (ev) {
            if (ev.key !== STORAGE_KEY || !ev.newValue) return;
            try {
                var incoming = JSON.parse(ev.newValue);
                if (!incoming || typeof incoming !== 'object') return;
                var changed = false;
                if (incoming.country && typeof incoming.country === 'object') {
                    if (typeof incoming.country.className === 'string') { state.country.className = incoming.country.className; changed = true; }
                    if (typeof incoming.country.students === 'number') { state.country.students = incoming.country.students; changed = true; }
                    if (typeof incoming.country.currency === 'string' && incoming.country.currency) { state.country.currency = incoming.country.currency; changed = true; }
                }
                if (incoming.workspace && typeof incoming.workspace === 'object') {
                    if (typeof incoming.workspace.groups === 'number') { state.workspace.groups = incoming.workspace.groups; changed = true; }
                    if (typeof incoming.workspace.currencyName === 'string') { state.workspace.currencyName = incoming.workspace.currencyName; changed = true; }
                }
                if (incoming.progress && typeof incoming.progress === 'object' && !Array.isArray(incoming.progress)) {
                    Object.keys(incoming.progress).forEach(function (k) {
                        if (TAB_IDS.indexOf('step-' + k) !== -1 || /^\d+$/.test(k)) {
                            state.progress[k] = !!incoming.progress[k];
                        }
                    });
                    changed = true;
                }
                if (changed) {
                    suppressSave = true;
                    normalizeGroups();
                    renderAll();
                    if (drawerTool === 'score') renderScoreboard();
                    if (drawerTool === 'picker') renderPicker();
                    suppressSave = false;
                    toast('다른 탭에서 바뀐 내용을 반영했어요.');
                }
            } catch (e) { /* 다른 탭의 저장값을 읽을 수 없으면 무시 */ }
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
        normalizeGroups();
        applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
        bindEvents();
        renderAll();
        timerReset(true);
        var hs = parseHash();
        showTab(hs.tab || 'step-0', { updateHash: false, keepScroll: true });
        if (hs.tool) openDrawer(hs.tool);
        setSaveStatus(state.meta && state.meta.updatedAt ? '저장된 내용 불러옴' : '이 브라우저에 자동 저장');
        try {
            localStorage.setItem('daon-sesim-test', '1');
            localStorage.removeItem('daon-sesim-test');
        } catch (e) {
            setSaveStatus('저장 실패 · JSON 백업 필요');
            showSaveWarn(saveErrorMessage(e));
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
