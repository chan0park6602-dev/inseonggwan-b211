// 인성관B211 설정
// firebase: Firebase 콘솔 > 프로젝트 설정 > 일반 > 내 앱(웹 앱)에 나오는 값. 공개돼도 되는 값이에요(보안은 firestore.rules가 맡아요).
// ownerEmails: 소유자(최고 관리자)의 구글 계정 이메일. 바꾸면 firestore.rules의 같은 목록도 똑같이 바꿔야 해요.
window.B211_FIREBASE = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  ownerEmails: []
};
