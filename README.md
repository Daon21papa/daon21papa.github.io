# 다온파파 허브 · 교실에 Google과 AI를 더하는 초등교사 실무 노트

현직 초등교사 **다온파파**([@Daon21papa](https://github.com/Daon21papa) · AI융합교육)의 교직 실무 칼럼, 무설치 브라우저 도구, AI융합교육 웹앱 허브입니다.
GitHub Pages로 배포하며 주소는 **https://daon21papa.github.io/** 입니다.

## 허브 바로가기

| 페이지 | 주소 | 내용 |
| --- | --- | --- |
| 홈 | https://daon21papa.github.io/ | 소개 · 도구 · 칼럼 · 앱 허브 한눈에 보기 |
| 무설치 도구 | https://daon21papa.github.io/apps/tools/ | 로그인 없이 브라우저에서만 동작하는 7개 도구 |
| 실무 칼럼 | https://daon21papa.github.io/articles/ | 교직 실무 가이드 6편 |
| 경제교실 | https://daon21papa.github.io/economics.html | 「함께하는 세심교실」 0~10차시 로드맵과 세심교실 구성하기 앱 |
| 블로그 아카이브 | https://daon21papa.github.io/blog.html | 네이버 블로그 「다온파파의 행복한 학급 만들기」 공개 글 28편 주제별 정리 |
| 앱 허브 | https://daon21papa.github.io/#apps | `apps.json`으로 그리는 웹앱 목록 |
| 소개·보안원칙 | https://daon21papa.github.io/about.html | 운영자 소개 · Zero-DB 원칙 · FAQ |

## 무설치 브라우저 도구 (`apps/tools/`)

설치·회원가입·서버 저장 없이 브라우저 안에서만 계산합니다. 입력값은 외부로 전송되지 않습니다.

| 도구 | 파일 | 기능 |
| --- | --- | --- |
| 나이스 바이트·글자수 계산기 | `apps/tools/byte-counter.html` | 한글 3B·영숫자 1B·줄바꿈 2B 계산, 행특·창체·교과 세특 1500B 프리셋, 초과 경고, 원클릭 복사 |
| 교실 전자칠판 집중 타이머 | `apps/tools/timer.html` | 1·3·5·10·25분 프리셋, 분·초 직접 설정, 전체화면, Web Audio 알림음, 진행률 막대 |
| 수업용 QR 코드 생성기 | `apps/tools/qr-maker.html` | URL·문구 → QR 즉시 생성, 크기·오류 정정·여백 조절, PNG 다운로드 (오프라인 동작) |
| 학급 자리 배치 & 랜덤 추첨기 | `apps/tools/seat-random.html` | 명렬 붙여넣기, 행·열 설정, 자리 섞기, 발표자 랜덤 추첨, 제외 옵션, 좌석표 인쇄·복사 |
| 투명 도장 & 자필 서명 PNG | `apps/tools/stamp-sign.html` | 성명으로 원형·사각·타원 도장 생성, 마우스·터치 서명, 투명 배경 PNG 다운로드 |
| 반편성 프로그램 | `apps/tools/class-assign.html` | 명단 붙여넣기·표 입력, 분리/함께 쌍(모순 검사), 배려 유형·성별·수준·전년도 겹침 분산, 특수학생 정원 감축, 고정(📌), 가명 보기, 게시용/내부 협의용 인쇄, 게시용/내부용 복사·CSV·JSON 백업 |
| 새 학급 홈페이지 | `class-home.html` | 공지·시간표·수업 자료·과제 안내를 한곳에 모은 새 학급 홈페이지 틀 |

- QR 인코딩은 자체 호스팅한 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)(MIT, `apps/tools/vendor/qrcode.min.js`)를 사용합니다.
- 명렬·타이머 설정 등 편의 값은 이 브라우저의 `localStorage`에만 저장됩니다.

## 교직 실무 칼럼 (`articles/`)

| 제목 | 파일 | 주제 |
| --- | --- | --- |
| 교실에 Google 워크스페이스와 AI 더하기 | `articles/google-ai-classroom-guide.html` | AI·수업 |
| 학년말 초등 생활기록부 마감 전 교차 점검 체크리스트 | `articles/year-end-saenggibu-check.html` | 생활기록부 |
| 초등 행특·창체 작성법과 나이스 바이트(Byte) 계산 원리 | `articles/neis-byte-and-haengteuk.html` | 생활기록부 |
| 교사가 웹앱·AI를 쓸 때 지키는 학생 개인정보 Zero-DB 원칙 | `articles/student-privacy-zero-db.html` | 개인정보 |
| 새 학기 첫 한 달, 초등 교실 디지털 루틴 만들기 | `articles/digital-class-routine.html` | 학급경영 |
| 공문서·가정통신문 PDF 관리와 투명 서명·도장 실무 팁 | `articles/hwp-pdf-admin-tips.html` | 행정·문서 |

## 경제교실 (`economics.html`) · 세심교실 구성하기 (`apps/sesim-class/`)

한국조세재정연구원(KIPF) **「함께하는 세심교실」 초등 활동지**의 0~10차시 차시 구성과 활동 이름·사례·숫자를 교실에서 바로 쓸 수 있는 웹앱으로 재구성했습니다.

- **경제교실 페이지** (`economics.html`): 세심교실 구성하기 소개, 0~10차시 로드맵(차시별 딥링크 `apps/sesim-class/#step-N`), 실제 수업 후기 4편, 함께 쓰는 도구, 출처 안내
- **세심교실 구성하기** (`apps/sesim-class/`, 100% 브라우저 실행 · `localStorage` 자동 저장 · JSON 내보내기/불러오기 · 인쇄/PDF):
  - 0차시 우리 반 국가 만들기 — 나라 이름·화폐 단위·기본 소득·정부 부서 편성
  - 1차시 마을 속 숨은 공공 시설을 찾아라! — 마을 지도 시설 공공/민간 분류 카드, Q&amp;A, &lt;세금 브이로그&gt; 기획
  - 2차시 세금 수정 제안서·세심회의 — 세심나라 5대 세법(통행세·소비세·교육세·소득세·화장실세) 유지·수정·폐지 투표, 세종·소인·무출·야미 의견 모으기, 첫 세금 조항, 납부확인증, 세법전 자동 초안
  - 3차시 정액세 vs 비례세 계산 실험실 — A(연소득 9,500만)·B(500만), 인당 500만 정액세 vs 10% 비례세의 세금·부담률·남은 소득 자동 계산, Equality vs Equity 토론, 우리 반 소득세율·추가 세금(환경 보호세 등)
  - 4차시 예산 배분 — 부서별 계획 활동과 예산 100% 슬라이더·막대 차트·예산안 발표 표
  - 5차시 소비세 — 영수증 속 세금, 소비세율 계산기, 입도세·숙박세·항공환경세 퀴즈, 세금제안서(세심 신문고)
  - 6차시 법인세 — 사업보고서(매출액·재료비·판매비와 관리비)로 이익·법인세·순이익 계산
  - 7차시 취득세·재산세 — 세금왕 게임 규칙·재산 카드 예시, 취득세율·재산세율·납부주기 계산
  - 8차시 성실 납세 — 절세 vs 탈세 퀴즈, 도와줘요 세금공무원!, 성실납세 서약서, 우리 반 납부 규칙
  - 9차시 결산 — 세금이 더 걷힐까? 퀴즈, 세입·세출 계산기와 국고 잔액, 우리 반 세금왕, 결산 성찰 4문항
  - 10차시 우리 반 세법전 — 0~9차시 내용을 세법전·헌법 요약으로 자동 정리, 인쇄/PDF 저장, 진도 체크리스트
- **출처**: 한국조세재정연구원(KIPF) 「함께하는 세심교실」 초등 활동지 및 조세교육포털(https://kipf.re.kr/sesim/index.do · https://kipf.re.kr/sesim/Teacher_Board.do), 다온파파의 네이버 블로그 수업 기록(https://blog.naver.com/kithkyh?categoryNo=9). 활동지 원문은 저작물이므로 저장소에 올리지 않습니다.

## 네이버 블로그 아카이브 (`blog.html`)

네이버 블로그 **[다온파파의 행복한 학급 만들기](https://blog.naver.com/kithkyh)** — “다온파파의 행복한 학급을 만들기 위한 에듀테크를 비롯한 다양한 꿀팁 적응기” — 에 공개된 글을 주제별로 정리한 아카이브입니다.

- 블로그 주소: https://blog.naver.com/kithkyh · 모바일 https://m.blog.naver.com/kithkyh · RSS https://rss.blog.naver.com/kithkyh.xml
- 2026-12-23 기준 공개 글 28편 · 블로그 카테고리 5개

| 블로그 카테고리 | 공개 글 수 | 아카이브 대표 주제 |
| --- | --- | --- |
| ZEPSchool | 17편 | ZEP School · ZEP QUIZ 수업과 계기교육, 교사 연수 |
| 갤럭시 티처랩 | 4편 | 갤럭시 AI 수업·평가 활용, 교무·행정 꿀팁 |
| 키위티키위런 | 3편 | 키위티-키위런 AI 글쓰기와 과정 중심 평가 |
| 세심교실 | 3편 | 한국조세재정연구원 [함께하는 세심교실] 학급 경제 프로젝트 1~3차시 (+ 연수 현장 글 1편) |
| 여러가지 교육소식 | 1편 | 지능형 과학실 ON 공동탐구 전국대회 |

아카이브 페이지(`blog.html`)의 필터 칩은 `전체 / 세심교실 / 에듀테크 수업 / ZEP School·퀴즈 / AI 글쓰기 / 갤럭시 티처랩 / 교무·행정 / 교육소식`이며, `blog.html?cat=sesim`처럼 주소로 바로 특정 주제를 열 수 있습니다. 카드의 제목을 누르면 해당 네이버 블로그 원문으로 이동합니다.

## 웹앱 목록 (`apps.json`)

현재 카드 9개가 등록되어 있습니다. `apps.json`의 `apps` 배열만 고치면 카드·카테고리 필터·검색·개수가 자동으로 바뀝니다.

| 앱 | 주소 |
| --- | --- |
| 🎓 제101회 금천초 졸업식 업무 안내 및 관리 | https://daon21papa.github.io/geumcheon-graduation-101/ (별도 저장소 [Daon21papa/geumcheon-graduation-101](https://github.com/Daon21papa/geumcheon-graduation-101)) |
| 🏛️ 세심교실 구성하기 | `apps/sesim-class/` |
| ✨ AI 수업 프롬프트 스튜디오 | `apps/prompt-studio/` |
| 📋 학급 행정·관리 데스크 | `apps/class-desk/dashboard.html#efficiency` |
| 💚 학생 케어 데스크 | `apps/class-desk/dashboard.html#care` |
| 📣 학급 소통 데스크 | `apps/class-desk/dashboard.html#connection` |
| 🎲 학급 문화 데스크 | `apps/class-desk/dashboard.html#culture` |
| 🗂️ 연수·연구 기록장 | `apps/research-log/` |
| 🎮 테트리스 | `apps/tetris/` |

### 새 웹앱 추가하기

1. 앱 파일을 `apps/<앱이름>/index.html` 형태로 올리거나, 이미 배포된 외부 주소를 준비합니다.
2. `apps.json`의 `apps` 배열에 항목을 하나 추가합니다.

```json
{
  "id": "my-app",
  "title": "앱 이름",
  "desc": "한 줄 소개",
  "url": "apps/my-app/",
  "icon": "🧪",
  "categories": ["AI융합교육"],
  "tags": ["검색에 걸릴 낱말"],
  "badge": "NEW"
}
```

| 필드 | 설명 |
| --- | --- |
| `id` | 고유 이름(영문·하이픈) |
| `url` | 앱 주소. `apps/...` 하위 경로나 외부 `https://` 주소 모두 가능 |
| `categories` | 카테고리. `categoryOrder` 순서대로 필터 칩이 만들어지고, 새 이름을 쓰면 자동으로 칩이 늘어납니다 |
| `tags` | 검색에 걸리는 낱말 |
| `badge` | `NEW` 등 짧은 표식 (선택) |

3. 커밋 후 `main`에 푸시하면 1분 안에 GitHub Pages에 반영됩니다.

## Zero-DB 보안 원칙

- **서버 데이터베이스 없음** — 도구와 웹앱은 브라우저 안에서만 계산·저장합니다.
- **기록은 내 기기에만** — 저장이 필요한 앱은 `localStorage`를 쓰며 다른 기기와 동기화되지 않습니다.
- **외부 요청은 공개 급식 데이터만** — 학급경영 데스크의 오늘의 급식 위젯은 NEIS 공개 API(`open.neis.go.kr`)를 학교 코드만으로 조회합니다.
- **공개 저장소에 개인정보 없음** — 운영자의 연락처·주소·생년월일, 학생 명렬·상담 자료는 저장소에 올리지 않습니다.

## 구조

```
.
├── index.html            # 허브 홈 (히어로 · 도구 · 칼럼 · 블로그 · 경제교실 · 앱 허브 · Zero-DB 배너)
├── economics.html        # 경제교실 — 「함께하는 세심교실」 0~10차시 로드맵 · 후기 · 출처
├── blog.html             # 네이버 블로그 아카이브 (글 28편 · 주제 필터)
├── about.html            # 소개·보안원칙 · FAQ
├── 404.html              # 없는 페이지 안내
├── style.css             # 공용 디자인 시스템 (라이트/다크, 반응형)
├── script.js             # 테마 · 모바일 메뉴 · 칼럼·블로그 필터 · apps.json 렌더링
├── apps.json             # ★ 앱 목록
├── articles/             # 교직 실무 칼럼 6편 + index.html
├── apps/
│   ├── tools/            # 무설치 도구 7개 + tools.css + vendor/qrcode.min.js
│   ├── sesim-class/      # 세심교실 구성하기 (경제교실 · 0~10차시 교실용 웹앱)
│   ├── prompt-studio/    # AI 수업 프롬프트 스튜디오
│   ├── research-log/     # 연수·연구 기록장
│   ├── class-desk/       # 다온파파의 학급경영 (Teacher's Desk)
│   └── tetris/           # 테트리스
└── .nojekyll
```

## 메모

- 「제101회 금천초 졸업식 업무 안내 및 관리」는 별도 저장소 [Daon21papa/geumcheon-graduation-101](https://github.com/Daon21papa/geumcheon-graduation-101)에서 배포하며, `apps.json`의 `url`에 전체 주소를 적어 연결했습니다. 그 저장소를 고치면 허브 카드는 그대로 두어도 최신 내용이 열립니다.
- 학급경영 앱의 `오늘의 급식` 위젯 기본 학교는 금천초등학교(전남 나주, 교육청 코드 `Q10` / 학교 코드 `8532033`)이며, 카드의 ‘학교 변경’ 버튼으로 다른 학교 코드를 이 브라우저에만 저장해 바꿀 수 있습니다.
- 2026-12-15 이전의 메인 페이지(테트리스)와 `daonpapa.github.io` 저장소의 학급경영 앱은 각각 `apps/tetris/`, `apps/class-desk/`로 옮겨 보존했습니다.
