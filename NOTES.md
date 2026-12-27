# 인성관B211 — 편집 안내

과목별 과외 운영, 데이터 보관, 수업 개발을 위한 선생님 전용 사이트다. GitHub Pages + Firebase로 돌아간다.
이 저장소(`chan0park6602-dev/inseonggwan-b211`)의 `main`에 올리면 1~2분 뒤 https://chan0park6602-dev.github.io/inseonggwan-b211/ 에 반영된다.
어느 대화에서든 이 저장소를 붙이고 고칠 내용을 말하면 이어서 편집할 수 있다.

모의면접용 일루민 사이트와는 별개다. 게시판, 면접, 휴게실 같은 기능은 일부러 넣지 않았고 회원과 Firebase 프로젝트(`hongpark-88859`)도 따로다.

## 화면
- 홈: 이번 주 수업 수, 최근 수업 일지, 내 담당 학생, 새 자료
- 학생: 목록 + 학생별 수업 기록 · 보관 자료(상담, 성적, 과제) · 기본 정보
- 수업 일지: 날짜, 과목, 학생, 출석, 진도, 숙제 기록
- 자료실: 과목 · 단원 · 종류별 교안, 문제, 해설. 파일은 링크(구글 드라이브 등)로 붙인다
- 수업 개발: 수업안을 아이디어 → 초안 → 검토 중 → 완성 단계로 관리하고 의견을 남긴다
- 매출(소유자 · 관리자만): 월별 정산(학생별 청구액, 입금 확인) · 통계(연 합계, 월별 그래프와 표, 미수금 목록, 선생님별) · 수업료 설정(학생별 월 정액 또는 회당)
- 관리자: 회원 승인(소유자만), 과목 목록, 데이터 백업

## 디자인을 고칠 때
- `index.html` 위쪽 `<style>` 하나가 전부다. 색과 둥글기는 맨 위 `:root` 토큰: `--bg` 흰 바탕, `--surface` 카드 회색, `--ink` 검정, `--acc` 파랑(#2957e2), `--r-xl/lg/md/sm`.
- 디자인 기준: freesentation.blog/paperlogyfont — 흰 바탕, 검정, 파랑 하나, ExtraBold 큰 제목, 크게 둥근 면, 알약 모양 버튼.
- 로고는 글자다: `.logo::before{content:"인성관B211"}` 와 `.logo::after{content:"."}`.
- 글꼴은 Paperlogy(`fonts/Paperlogy-300…800.woff2`). 밝은 화면 하나만 쓴다.

## 기능을 고칠 때
- 스크립트는 `index.html` 맨 아래 `<script>` 하나. `/* ---------- 이름 ---------- */` 주석으로 구역이 나뉜다: 공통 부품, 로그인, 홈, 학생, 수업 일지, 자료실, 수업 개발, 매출, 관리자, 화면 전환, 시작.
- 화면은 `st`(상태)를 바꾸고 `draw()`를 부르면 다시 그려진다. 요소는 `h(tag, props, ...kids)`로 만든다.
- Firebase는 `fb.js`가 만든 `window.fbx`로만 쓴다(`fbx.db.doc()/collection()`, `fbx.google()`, `fbx.onAuth()`, `fbx.isOwner()`). `fb.js`는 Firebase SDK를 묶은 파일이라 직접 고치지 않는다. 설정은 `config.js`의 `window.B211_FIREBASE`.
- 컬렉션: `members/{uid}` 선생님 가입 정보, `admins/list` 승인 · 관리자 · 이용 중지 명단, `config/main` 과목 목록, `students`, `lessons`, `materials`, `plans`, `records`(학생별 보관 자료), `fees/{학생 id}` 학생별 수업료 설정, `payments/{YYYY-MM}_{학생 id}` 월별 정산 기록.
- 매출 계산: 그 달 정산 대상은 정산 기록이 있는 학생 + 그 달 수업 일지에 있는 학생 + (이번 달이면) 수강 중인 학생이다(`bills()`). 청구액은 월 정액이면 그 금액, 회당이면 금액 × 그 달 수업 횟수(결석 제외)로 자동 계산하고, 입금을 확인하면 그때 금액이 `payments`에 굳는다. 직접 고친 금액은 `manual: true`로 남는다.
- `fees`와 `payments`는 소유자 · 관리자만 읽고 쓴다(`firestore.rules`의 `admin()`). 그래서 구독도 관리자일 때만 켠다(`moneySubs()`). 소유자 · 관리자 전용 화면은 `ADMIN_VIEWS`에 적는다.
- 컬렉션을 늘리거나 권한을 바꾸면 `firestore.rules`도 고치고 Firebase 콘솔에 다시 게시해야 한다.
- 로그인은 구글 계정만. 처음 들어오면 이름 · 전화번호를 적고, 소유자가 관리자 화면에서 승인해야 쓸 수 있다.
- 파일 직접 올리기는 없다(Firebase Storage는 유료 요금제가 필요). 필요해지면 Storage를 켜고 자료 양식에 업로드를 붙인다.

## 확인하는 법
- `test.html`(저장소에 올리지 않음)은 `index.html`에서 `boot();` 앞에 `window.__t={st,draw};`를 넣은 사본이다. Playwright로 열어 `st`에 예시 데이터를 넣고 화면을 찍어 본다.

## 지킬 것
- 학생 개인정보는 Firebase에만 둔다. 백업 `.json`이나 학생 자료 파일을 이 저장소에 올리지 않는다(공개 저장소).
- 일루민 사이트의 Firebase 프로젝트를 여기에 쓰지 않는다.
