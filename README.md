# 다온파파의 AI융합교육 웹앱 허브

17년차 초등교사 **다온파파**(GitHub [@Daon21papa](https://github.com/Daon21papa))의 교실 웹앱 아카이브입니다.
GitHub Pages로 배포되며 주소는 **https://daon21papa.github.io/** 입니다.

## 구조

```
.
├── index.html          # 허브 화면 (헤더 · 검색 · 카테고리 필터 · 카드 목록)
├── style.css           # 허브 스타일 (라이트/다크, 반응형)
├── script.js           # apps.json을 읽어 카드를 그리고 검색·필터 처리
├── apps.json           # ★ 앱 목록 (여기만 고치면 허브가 바뀝니다)
└── apps/
    ├── prompt-studio/  # AI 수업 프롬프트 스튜디오
    ├── research-log/   # 연수·연구 기록장
    ├── class-desk/     # 다온파파의 학급경영 (Teacher's Desk)
    └── tetris/         # 테트리스
```

## 새 웹앱 추가하기

1. 앱 파일을 `apps/<앱이름>/index.html` 형태로 올립니다.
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
| `categories` | 카테고리. `categoryOrder`에 적힌 순서대로 필터 칩이 만들어지고, 새 이름을 쓰면 자동으로 칩이 늘어납니다 |
| `tags` | 검색에 걸리는 낱말 |
| `badge` | `NEW` 등 짧은 표식 (선택) |

3. 커밋 후 `main`에 푸시하면 1분 안에 GitHub Pages에 반영됩니다.

## 메모

- 각 앱은 서버 없이 브라우저에서만 동작합니다. 저장이 필요한 앱(연수·연구 기록장, 졸업식 업무 관리)은 `localStorage`를 쓰므로 기기마다 따로 보관됩니다.
- 「제101회 금천초 졸업식 업무 안내 및 관리」는 별도 저장소 [Daon21papa/geumcheon-graduation-101](https://github.com/Daon21papa/geumcheon-graduation-101)에서 배포되며, `apps.json`의 `url`에 전체 주소(`https://daon21papa.github.io/geumcheon-graduation-101/`)를 적어 연결했습니다. 그 저장소를 고치면 허브 카드는 그대로 두어도 최신 내용이 열립니다.
- 2026-12-15 이전의 메인 페이지(테트리스)와 `daonpapa.github.io` 저장소의 학급경영 앱은 각각 `apps/tetris/`, `apps/class-desk/`로 옮겨 보존했습니다.
