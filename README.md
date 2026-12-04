# 가사 읽기 노트

일본어 노래 가사를 읽고, 필요한 정보만 켜 보고, 가사 위에 직접 필기하며 공부하는 개인용 웹입니다.
React + TypeScript + Vite 정적 사이트이며 서버·로그인·외부 API가 없습니다. 필기와 표시 설정은 기기(localStorage)에 저장됩니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm test         # 가사 데이터 형식 검사
npm run build    # dist/ 에 정적 빌드
```

Cloudflare Workers: 빌드 명령 `npm run build`, 배포 명령 `npx wrangler deploy` (설정은 `wrangler.jsonc`). Cloudflare Pages로 올릴 때는 빌드 명령 `npm run build`, 출력 디렉터리 `dist`.

## 기능

- **읽기 모드**: 원문은 항상 표시. `히라가나`(한자 위 후리가나), `한글 발음`, `번역`을 각각 켜고 끕니다. 옵션을 바꿔도 읽던 소절은 같은 높이에 머뭅니다.
- **단어 뜻풀이**: 단어를 누르면 바로 곁에 가사 형태·읽기·기본형·뜻이 뜹니다. 바깥을 누르거나 Esc로 닫습니다.
- **문법**: 점선 밑줄이 있는 단어를 누르면 `문법 보기`가 나타나고, 누르면 설명이 펼쳐지며 관련 구절이 옅게 강조됩니다.
- **필기 모드**: 펜·지우개·실행 취소, 이전/다음 소절 이동. 손가락·스타일러스·마우스로 씁니다. 오른쪽 여백(점선)이나 소절 사이를 끌면 스크롤되고, 가사 위에서는 두 손가락으로 스크롤합니다.
- **필기 저장**: 곡별·소절별로 자동 저장됩니다. 획은 가장 가까운 단어에 연결되어(단어 기준 em 좌표) 화면 폭이 바뀌어 줄바꿈이 달라져도 같은 단어를 따라갑니다.

## 곡 추가하기

1. `src/content/songs/sample-reading.ts`를 복사해 `src/content/songs/<곡-id>.ts`를 만듭니다.
2. `id`, `title`, `album`을 바꾸고 `lines`에 소절을 곡 순서대로 넣습니다.
   - 소절 `id`는 등장 위치마다 다르게(`l01`, `l02` …). 반복 후렴도 등장할 때마다 새 소절·새 ID로 넣습니다.
   - 단어 `form`에는 원문을 한 번만 쓰고, 한자 구간만 `{한자|읽기}`로 감쌉니다: `{読|よ}んだ`, `{手|て}{紙|がみ}`, `{昨日|きのう}`.
   - `reading`(전체 읽기)은 생략하면 `form`에서 자동 생성, `base`(기본형)는 활용형일 때만 적습니다.
   - 문장부호는 `{ punct: "。" }`.
   - 문법은 소절의 `grammar`에 `triggers`(누를 단어 ID들), `target`(설명 대상 표현), `span`(함께 강조할 단어 ID, 선택), `explanation`으로 넣습니다.
3. `src/content/index.ts`의 `songs` 배열에 import해서 추가합니다.
4. `npm test`로 ID 중복, 없는 단어 ID 참조, 후리가나가 빠진 한자를 점검합니다.

> 곡·소절·단어 ID는 필기 저장 키입니다. 필기를 한 뒤에는 바꾸지 마세요.

## 구조

```
src/content/types.ts           데이터 타입(곡·소절·단어·문법)
src/content/songs/*.ts         곡 데이터
src/content/index.ts           곡 목록 등록
src/content/furigana.ts        {한자|읽기} 표기 해석
src/content/validate.ts        데이터 점검
src/components/                상단 도구, 소절, 뜻풀이, 필기 도구 막대
src/ink/                       필기 레이어, 좌표 계산, 저장
```

## 브라우저 검증

`npm run build && npm run preview` 후 다른 터미널에서 `node scripts/verify-e2e.cjs`를 실행하면 휴대폰 폭(390px) 기준 주요 흐름을 Playwright(Chromium)로 확인하고 `test-results/shots/`에 스크린샷을 남깁니다. (Playwright가 설치되어 있어야 합니다.)
