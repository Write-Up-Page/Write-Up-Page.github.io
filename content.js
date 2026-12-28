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
  ["assets/2026/11.jpg","회장 스터디 · 발표","President’s study session · Presentation"],
  ["assets/2026/12.jpg","회장 스터디 · 토론","President’s study session · Discussion"],
  ["assets/2026/13.jpg","회장 스터디 · 실습","President’s study session · Practice"],
  ["assets/2026/14.jpg","종강 CTF","End-of-semester CTF"],
  ["assets/2026/15.jpg","2학기 종강 모임 · 회장 인사","Fall wrap-up · President’s remarks"],
  ["assets/2026/16.jpg","프로젝트 발표 · 한 학기 돌아보기","Project presentation · Semester recap"],
  ["assets/2026/17.jpg","프로젝트 발표 · LLM과 코드 이해","Project presentation · How LLMs read code"],
  ["assets/2026/18.jpg","2학기 종강 모임 · 활동 보고","Fall wrap-up · Club activities"],
  ["assets/2026/19.jpg","멤버들과 함께한 식사","Dinner with club members"]
].map(([src,ko,en,portrait=false])=>({id:"photo-"+src.split("/").pop().slice(0,-4),src,title:[ko,en],portrait}));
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
const categories=[["전체","All"],["기술","Tech"],["활동","Activities"],["소식","News"]];
// 최근 글부터 배치합니다. cat은 기술 1, 활동 2, 소식 3입니다.
// 사진 표지는 원본 번호인 "photo-18" 형식으로 지정합니다.
const posts=[
  {id:"fall-2026",cat:2,date:"2026",by:"Write-Up",cover:"photo-18",
   title:["세 팀과 세 스터디가 보낸 한 학기","A semester with three project teams and three study groups"],
   text:[
     ["2026년 2학기에는 프로젝트 세 팀에 10명, 스터디 세 그룹에 18명이 참여했습니다.","In fall 2026, ten members worked across three project teams and eighteen took part in three study groups."],
     ["종강 모임에서는 프로젝트 팀이 먼저 한 학기를 돌아봤습니다. 한 팀은 처음에는 낯설던 코드도 여러 번 읽다 보니 구조가 보이기 시작했다고 이야기했습니다. 다음에는 서비스가 작동하는 흐름을 먼저 파악하고, 가설을 하나씩 확인해 보겠다는 계획도 나눴습니다.","At the semester wrap-up, one team described how the structure of an unfamiliar codebase emerged after several readings. Next time, they plan to map out how the service works before testing their assumptions one by one."],
     ["이어서 논문 팀이 코드에서 이름과 같은 단서를 지웠을 때 언어 모델이 함수를 어떻게 분류하는지 발표했습니다. 발표가 끝난 뒤에는 총회에서 한 해의 활동을 함께 돌아봤습니다.","The research team then presented its work on how language models classify functions when names and other clues are removed. We closed the year with our general meeting."]]},
  {id:"code-clues",cat:1,date:"2026",by:"Write-Up",cover:"lines",
   title:["LLM은 힌트가 지워진 코드를 어떻게 읽을까?","How do language models read code without familiar clues?"],
   text:[
     ["함수 이름이 모두 FUN_1처럼 바뀌면, 언어 모델은 무엇을 보고 함수의 역할을 판단할까요?","If a function has a name like FUN_1, what tells a language model what it does?"],
     ["이름만으로 역할을 짐작할 수 있는 함수가 있습니다. 이름을 지우면 함수에 전달되는 값이나 결과가 쓰이는 곳을 살펴봐야 합니다. 코드 곳곳에 같은 의미를 알려 주는 단서가 남아 있을 수도 있습니다.","A descriptive function name can suggest its purpose immediately. Without it, a reader might look at the inputs or how the return value is used. Several parts of the code may carry the same information."],
     ["2학기 프로젝트 발표에서 논문 팀은 이 질문을 바이너리 함수 분류 문제로 다뤘습니다. 여러 단서가 얼마나 겹치는지, 또 모델마다 어떤 단서에 의존하는지가 연구의 주제였습니다.","In our fall project presentation, the research team explored this question through binary function classification. The study focused on how much the clues overlap and which clues different models rely on."]]},
  {id:"semester-ctf",cat:2,date:"2026",by:"Write-Up",cover:"photo-14",
   title:["종강 CTF로 마무리한 스터디","From study groups to the end-of-semester CTF"],
   text:[
     ["스터디에서 함께 공부하던 멤버들이 종강 CTF를 위해 강의실에 모였습니다.","Members gathered in the lecture hall for our end-of-semester CTF."],
     ["CTF는 주어진 문제를 풀고 정답에 해당하는 문자열인 플래그를 제출해 점수를 얻는 대회입니다. 이번 대회에서는 강의실 앞 화면에 시간에 따른 점수 변화를 띄워 두고 진행 상황을 함께 확인했습니다.","In a capture the flag competition, participants solve challenges and submit a string called a flag to earn points. A graph at the front of the room showed how scores changed throughout the event."]]},
  {id:"forensics-2026",cat:3,date:"2026",by:"Write-Up",cover:"dots",
   title:["디지털포렌식 대회에서 전한 세 가지 수상 소식","Three awards in digital forensics"],
   text:[
     ["HSPACE Digital Forensics Challenge에서 Write-Up 멤버가 1위로 대상을 받았습니다.","A Write-Up member earned first place and the grand prize in the HSPACE Digital Forensics Challenge."],
     ["AI 과학수사 챌린지에서는 3위로 우수상을, 제12회 디지털 범인을 찾아라 대회에서는 장려상을 받았습니다.","Our members also earned third place and an Excellence Award in the AI Forensic Science Challenge, and an Encouragement Award in the 12th Find the Digital Criminal competition."]]},
  {id:"education-2026",cat:3,date:"2026",by:"Write-Up",cover:"stack",
   title:["BoB와 화이트햇 스쿨에 함께한 멤버들","Our members in BoB and White Hat School"],
   text:[
     ["2026년에는 Write-Up에서 BoB 2명, 화이트햇 스쿨 1명을 배출했습니다.","In 2026, two Write-Up members completed BoB and one completed White Hat School."],
     ["동아리 창설 이후 2026년까지 차세대 보안리더 양성 프로그램(BoB) 누적 배출 인원은 12명, 화이트햇 스쿨(WHS)은 9명입니다.","Through 2026, twelve members have completed Best of the Best (BoB) and nine have completed White Hat School (WHS)."]]},
  {id:"spring-2026",cat:2,date:"2026",by:"Write-Up",cover:"photo-02",
   title:["1학기 오리엔테이션과 멘토 특강","Spring orientation and a guest lecture"],
   text:[
     ["3월 27일 오리엔테이션으로 Write-Up의 2026년 1학기를 시작했습니다.","Write-Up opened the spring semester with orientation on March 27."],
     ["이번 학기에는 종민 멘토님을 강의실에 모셨습니다. 멘토님은 직접 대회에 참가한 경험과 팀을 이끈 경험을 소개했습니다. 특강이 끝난 뒤에는 멤버들과 함께 식사하며 이야기를 이어갔습니다.","We also welcomed Jongmin for a guest lecture. He shared his experiences as both a competitor and a team leader. After the lecture, members continued the conversation over dinner."]]}
];
