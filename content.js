// 닉네임 뒤의 숫자는 1이 회장, 2가 부회장입니다. 일반 멤버는 숫자를 생략합니다.
const club = {
  name:"Write-Up", logo:"assets/wordmark.png", artwork:"assets/writeup-3d.png",
  since:2023,
  location:["ICT 융합대학 519호","College of ICT Convergence, Room 519"],
  members:[
    ["amier_ge",1],["hyeni",2],["l2e.jy"],["suehah"],["sent1nel0x"],
    ["Sung_1.02"],["FiatLux"],["som"],["Ludivi"]
  ]
};
// 2026년 활동 사진. 원본 파일 번호순이며 카카오톡 파일은 끝 번호 19를 사용합니다.
const album = [
  ["assets/2026/01.jpg","1학기 오리엔테이션","Spring orientation"],
  ["assets/2026/02.jpg","종민 멘토님 특강","Guest lecture by mentor Jongmin"],
  ["assets/2026/03.jpg","종민 멘토님 특강 뒤풀이","Dinner after Jongmin’s lecture"],
  ["assets/2026/04.jpg","임원진의 일상","Club officers off duty",true],
  ["assets/2026/05.jpg","2학기 OT · 부회장 발표","Fall orientation · Vice president",true],
  ["assets/2026/07.jpg","2학기 OT 뒤풀이","Dinner after fall orientation"],
  ["assets/2026/08.jpg","선배 특강 뒤풀이","Dinner after a senior member’s talk"],
  ["assets/2026/09.jpg","간식 사는 임원진","Club officers shopping for snacks",true],
  ["assets/2026/10.jpg","부회장이 진행한 스터디","Study session led by the vice president"],
  ["assets/2026/11.png","회장 스터디 · 발표","President’s study session · Presentation"],
  ["assets/2026/12.png","회장 스터디 · 토론","President’s study session · Discussion"],
  ["assets/2026/13.jpg","회장 스터디 · 실습","President’s study session · Practice"],
  ["assets/2026/14.jpg","종강 CTF","End-of-semester CTF"],
  ["assets/2026/15.jpg","2학기 종강 모임 · 회장 인사","Fall wrap-up · President’s remarks"],
  ["assets/2026/16.jpg","프로젝트 발표 · 한 학기 돌아보기","Project presentation · Semester recap"],
  ["assets/2026/17.jpg","프로젝트 발표 · LLM과 코드 이해","Project presentation · How LLMs read code"],
  ["assets/2026/18.jpg","2학기 종강 모임 · 활동 보고","Fall wrap-up · Club activities"],
  ["assets/2026/19.jpg","멤버들과 함께한 식사","Dinner with club members"]
].map(([src,ko,en,portrait=false])=>({src,title:[ko,en],portrait}));
const education = [
  {name:"BoB",title:["차세대 보안리더 양성 프로그램","Best of the Best"],before:2025,prior:8,years:{2025:2,2026:2}},
  {name:"WHS",title:["화이트햇 스쿨","WhiteHat School"],before:2026,prior:8,years:{2026:1}}
];
// 연도별 최신순. 교육 과정은 약칭으로 인원을 조회하고, 수상 내역만 합산합니다.
const historyEntries = [
  [2026,["CTFtime 1위 · amier_ge (TeamH4C 소속)","CTFtime 1st place · amier_ge (TeamH4C)"]],
  [2026,["제12회 디지털 범인을 찾아라","12th Find the Digital Criminal Competition"],[["장려상","Encouragement Award"]]],
  [2026,["한이음 프로젝트","Hanium Project"],[["장려상","Encouragement Award"]]],
  [2026,["한국융합보안학회 추계학술대회","Korea Convergence Security Society Fall Conference"],[["우수논문상","Excellent Paper Award"]]],
  [2026,["미래융합인재 발굴 소프트웨어 챌린지","Future Convergence Talent Software Challenge"],[["최우수상","Top Excellence Award"]]],
  [2026,["AI 과학수사 챌린지","AI Forensic Science Challenge"],[["3위(우수상)","3rd Place (Excellence Award)"]]],
  [2026,["한이음 드림업 공모전","Hanium Dream Up Contest"],[["장려상","Encouragement Award"]]],
  [2026,["HSPACE SpaceWar (WEB)","HSPACE SpaceWar (Web)"],[["3위","3rd Place"]]],
  [2026,["AI 바이브 해커톤","AI Vibe Hackathon"],[["우수상","Excellence Award"]]],
  [2026,["교내 NEXT JOB 아이디어톤","Campus NEXT JOB Ideathon"],[["대상","Grand Prize"]]],
  [2026,["멋쟁이사자처럼 대학 중앙해커톤","LIKELION University Hackathon"],[["4위","4th Place"]]],
  [2026,["HSPACE Digital Forensics Challenge","HSPACE Digital Forensics Challenge"],[["1위(대상)","1st Place (Grand Prize)"]]],
  [2026,"BoB"],
  [2026,"WHS"],
  [2025,["한국디지털포렌식학회","Korean Society of Digital Forensics"],[["우수논문상(한국디지털포렌식학회장상)","Excellent Paper Award (President’s Award of the Korean Society of Digital Forensics)"]]],
  [2025,"BoB"],
  [2025,["교내 AI 활용 해커톤","University of Suwon AI Hackathon"],[["대상","Grand Prize"],["최우수상","Top Excellence Award"]]],
  [2024,["정보보호정책제안 공모전","Information Security Policy Proposal Contest"],[["대상","Grand Prize"],["최우수상","Top Excellence Award"]]],
  [2024,["한국정보통신학회","Korea Institute of Information and Communication Engineering"],[["학생우수논문상","Outstanding Student Paper Award"]]],
  [2024,["세종대학교 창업캠프 창업아이템 경진대회","Sejong University Startup Camp Business Idea Competition"],[["최우수상","Top Excellence Award"]]],
  [club.since,["정보보안 동아리 Write-Up 창설","Founded the Write-Up cybersecurity club"]],
  [null,["경영혁신 대학생 공모전","University Business Innovation Contest"],[["장려상","Encouragement Award"]]]
];

// 새 글은 배열 맨 앞에 추가합니다. id는 게시글 주소에 사용됩니다.
const posts=[
  {
    id:"welcome", date:"2026-12-28", author:"Write-Up", category:["소식","News"],
    title:["Write-Up 공식 홈페이지를 열었습니다","Welcome to the new Write-Up website"],
    paragraphs:[
      ["안녕하세요, 정보보안 동아리 Write-Up입니다.","Hello from Write-Up, our university cybersecurity club!"],
      ["2023년, 정보보안과 해킹을 좋아하는 사람들이 모여 Write-Up을 시작했습니다. 그동안 함께한 활동과 멤버들을 소개하고 싶어 공식 홈페이지를 열었습니다.","We started Write-Up in 2023 as a group of students who love cybersecurity and hacking. We built this website to introduce our members and share what we’ve done together."],
      ["앞으로 이곳에 스터디에서 배운 것들, 프로젝트를 진행하며 마주친 고민, 대회에 다녀온 이야기를 하나씩 남기겠습니다. 찾아주셔서 감사합니다!","On this blog, we’ll share what we learn in our study groups, the questions we run into during projects, and stories from competitions. Thanks for stopping by!"]
    ]
  }
];
