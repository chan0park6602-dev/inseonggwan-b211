# 인성관B211 — 편집 안내

GitHub Pages + Firebase로 돌아가는 인성관B211 학원 행정 사이트다. 일루민스터디 사이트(`chan0park6602-dev/illuminestudy`)와 기능은 같고 디자인만 다르다.
이 저장소(`chan0park6602-dev/inseonggwan-b211`)의 `main`에 올리면 곧 사이트에 반영된다. 어느 대화에서든 이 저장소를 붙이고 고칠 내용을 말하면 이어서 편집할 수 있다.

## 디자인을 고칠 때
- `index.html` 안의 `<style id="b211-design">` 한 블록이 색 · 글자 · 모양을 정한다. 그 앞의 스타일 블록들은 배치와 세부 부품이고, 겹치면 이 블록이 이긴다.
- 색과 둥글기는 그 블록 맨 위 `:root` 토큰: `--bg` 흰 바탕, `--surface` 카드 회색, `--ink` 검정, `--acc` 파랑(#2957e2), `--r-xl/lg/md/sm` 둥글기.
- 로고는 글자다: `.logo::before{content:"인성관B211"}` 와 `.logo::after{content:"."}`.
- 701px 이상은 위쪽 알약 메뉴, 700px 이하는 아래 탭바 + "더보기" 시트. 밝은 화면 하나만 쓴다.
- 디자인 기준: freesentation.blog/paperlogyfont — 흰 바탕, 검정, 파랑 하나, ExtraBold 큰 제목, 크게 둥근 검정 덩어리, 알약 모양 테두리.
- 글꼴은 Paperlogy 1.000을 woff2로 바꾼 것(`fonts/Paperlogy-300…800.woff2`).

## 기능을 고칠 때
- 스크립트는 `index.html` 맨 아래 `<script>` 하나. `/* ---------- 이름 ---------- */` 주석으로 구역이 나뉜다:
  대문(로그인), 홈 현황판, 전형일정, 내 면접, 내 멘티, 학생, 피드백지, 출석부, 명단·설정(관리자), 통계, 출제 가이드, 면접 복기 설문, 휴게실·흡연장(미니게임), 합불 조사, B211 홈, 합격 후 프로그램, 화면 전환.
- Firebase는 `fb.js`가 만든 `window.fbx`로만 쓴다(`fbx.db.doc()/collection()`, `fbx.google()`, `fbx.onAuth()` 등). `fb.js`는 Firebase SDK를 묶은 파일이라 직접 고치지 않는다. 설정은 `window.B211_FIREBASE`(`config.js`)에서 읽는다.
- 로그인은 구글 계정만 받는다. 이메일 가입·로그인 화면은 없앴고, `register()`·`login()`은 바로 돌아가게 막아 두었다.
- 새 컬렉션을 쓰면 `firestore.rules`에도 규칙을 넣고 Firebase 콘솔에 다시 게시해야 한다.
- 브라우저 저장 이름은 `b211.` / `b211-fb` / 캐시 `b211-v1`을 쓴다(같은 github.io 주소의 일루민 사이트와 겹치지 않게).
- 프로그램 이름(2027 모의면접), 전형일정, 출제 가이드 같은 내용은 일루민 것을 그대로 옮겨 온 상태다.
- 이미 저장된 데이터가 계속 열리도록, 컬렉션 이름과 항목 이름은 바꾸지 않는다.
