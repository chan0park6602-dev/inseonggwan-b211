# 인성관B211

인성관B211 선생님 전용 사이트입니다. 과목별 과외 운영(학생, 수업 일지), 데이터 보관(자료실, 학생별 보관 자료), 수업 개발(수업안), 매출 정산(소유자 · 관리자만)에 씁니다. (GitHub Pages + Firebase)
주소: https://chan0park6602-dev.github.io/inseonggwan-b211/

- `index.html` 화면 전체
- `config.js` Firebase 연결 값과 소유자 이메일
- `fb.js` Firebase 연결부 (자동 생성 파일, 직접 고치지 않기)
- `firestore.rules` 저장소 권한 규칙 (Firebase 콘솔에 붙여 넣는 내용)
- `fonts/`, `icons/`, `og.png`, `manifest.webmanifest`, `sw.js` 글꼴·아이콘·홈 화면 앱 설정
- `NOTES.md` 구조와 편집 안내

가입과 로그인은 구글 계정으로만 합니다. 가입한 뒤 소유자가 승인해야 들어갈 수 있습니다.

학생 정보는 Firebase에만 있고 이 저장소에는 없습니다. 백업 파일(.json)이나 학생 자료를 이 저장소에 올리지 마세요.

## 처음 한 번 해야 하는 설정

1. [Firebase 콘솔](https://console.firebase.google.com)에서 새 프로젝트를 만든다. (일루민 프로젝트와 따로 만든다. 같이 쓰면 데이터가 섞인다.)
2. Authentication → 로그인 방법 → **Google** 사용 설정.
3. Authentication → 설정 → 승인된 도메인에 `chan0park6602-dev.github.io` 추가.
4. Firestore Database 만들기(프로덕션 모드) → 규칙 탭에 `firestore.rules` 내용을 붙여 넣고 게시.
5. 프로젝트 설정 → 일반 → 내 앱 → 웹 앱 추가 → 나오는 값을 `config.js`의 `firebase`에 넣고, `ownerEmails`에 소유자 구글 이메일을 넣는다.
6. 이 저장소 Settings → Pages → Branch를 `main` / `(root)`로 저장.
7. 사이트를 열어 소유자 구글 계정으로 로그인하고 이름·전화번호를 적는다. 관리자 → 과목에서 과목을 먼저 넣는다. 이후 다른 선생님이 가입하면 관리자 → 회원 관리에서 승인한다.
